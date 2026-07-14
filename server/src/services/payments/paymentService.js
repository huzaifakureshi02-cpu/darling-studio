'use strict';

const env = require('../../config/env');
const logger = require('../../utils/logger');
const ApiError = require('../../utils/ApiError');
const orders = require('../orders');
const auditLog = require('../auditLog');
const registry = require('./registry');
const paymentStore = require('./paymentStore');
const { PAYMENT_STATUS } = require('./gateway');
const email = require('../email');
const inventory = require('../inventory');
const timeline = require('../orderTimeline');

const DEFAULT_CURRENCY = (env.PAYMENT_CURRENCY || 'usd').toLowerCase();

/**
 * Starts (or restarts, for a retry) a payment for an existing order.
 * The order must already exist in Firestore (created the same way it is
 * today, via the existing checkout flow) — this does not create orders.
 */
async function startPayment({ orderId, gatewayName, user }) {
  const gateway = registry.getGateway(gatewayName);
  if (!gateway) throw ApiError.badRequest(`Unknown payment gateway: ${gatewayName}`);
  if (!gateway.isConfigured()) {
    throw ApiError.serviceUnavailable(`${gateway.name} is not configured yet`);
  }

  const order = await orders.getOrder(orderId);
  orders.assertOwnerOrAdmin(order, user);

  if (order.paymentStatus === PAYMENT_STATUS.SUCCEEDED) {
    throw ApiError.conflict('This order has already been paid');
  }
  if (!order.total || order.total <= 0) {
    throw ApiError.badRequest('Order has no payable total');
  }

  const currency = order.currency || DEFAULT_CURRENCY;
  const result = await gateway.createPayment({ order, amountMajor: order.total, currency });

  const paymentId = await paymentStore.createPaymentRecord({
    orderId,
    userId: order.userId,
    gateway: gateway.name,
    gatewayPaymentId: result.gatewayPaymentId,
    amountMajor: order.total,
    currency,
    status: PAYMENT_STATUS.CREATED,
  });

  await orders.updateOrderPayment(orderId, {
    paymentStatus: PAYMENT_STATUS.CREATED,
    paymentGateway: gateway.name,
    paymentIntentId: result.gatewayPaymentId,
    currency,
  });

  logger.info({ orderId, paymentId, gateway: gateway.name }, '[paymentService] Payment started');

  return {
    paymentId,
    clientSecret: result.clientSecret,
    redirectUrl: result.redirectUrl,
    gateway: gateway.name,
  };
}

/**
 * Handles a verified webhook event from a gateway. Idempotent — safe to
 * call multiple times with the same event id.
 */
async function handleWebhook({ gatewayName, rawBody, signatureHeader }) {
  const gateway = registry.getGateway(gatewayName);
  if (!gateway) throw ApiError.badRequest(`Unknown payment gateway: ${gatewayName}`);

  const event = gateway.parseWebhookEvent({ rawBody, signatureHeader });
  const eventId = event.raw?.id || `${event.gatewayPaymentId}:${event.type}:${Date.now()}`;

  const isNew = await paymentStore.markWebhookEventProcessed(eventId);
  if (!isNew) {
    logger.info({ eventId }, '[paymentService] Duplicate webhook event ignored');
    return { duplicate: true };
  }

  const payment = await paymentStore.updatePaymentStatusByGatewayId(gateway.name, event.gatewayPaymentId, {
    status: event.status,
    ...(event.status === PAYMENT_STATUS.FAILED
      ? { failureReason: event.raw?.data?.object?.last_payment_error?.message || 'Payment failed' }
      : {}),
  });

  if (payment) {
    await orders.updateOrderPayment(payment.orderId, { paymentStatus: event.status });
    await auditLog.record({
      action: 'payment.webhook',
      target: `orders/${payment.orderId}`,
      metadata: { gateway: gateway.name, status: event.status, eventType: event.type },
    });
    if (event.status === PAYMENT_STATUS.SUCCEEDED) {
      try {
        const order = await orders.getOrder(payment.orderId);
        await email.sendPaymentSuccessful(order, payment.orderId);
      } catch (err) {
        logger.warn({ err, orderId: payment.orderId }, '[paymentService] Could not queue payment-successful email');
      }
    }
    if (event.status === PAYMENT_STATUS.FAILED) {
      try {
        const order = await orders.getOrder(payment.orderId);
        await inventory.restockOrder(order, payment.orderId);
      } catch (err) {
        logger.warn({ err, orderId: payment.orderId }, '[paymentService] Could not restock after failed payment');
      }
    }
    timeline
      .appendEntry(payment.orderId, { type: 'payment-webhook', note: `Payment ${event.status}`, metadata: { gateway: gateway.name } })
      .catch(() => {});
    logger.info(
      { orderId: payment.orderId, status: event.status, eventType: event.type },
      '[paymentService] Order payment status synced from webhook'
    );
  } else {
    logger.warn(
      { gatewayPaymentId: event.gatewayPaymentId },
      '[paymentService] Webhook for unknown payment (no matching record) — ignoring'
    );
  }

  return { duplicate: false, status: event.status };
}

async function retryPayment({ orderId, gatewayName, user }) {
  const order = await orders.getOrder(orderId);
  orders.assertOwnerOrAdmin(order, user);
  if (order.paymentStatus !== PAYMENT_STATUS.FAILED && order.paymentStatus !== undefined) {
    if (order.paymentStatus === PAYMENT_STATUS.SUCCEEDED) {
      throw ApiError.conflict('This order has already been paid');
    }
  }
  return startPayment({ orderId, gatewayName: gatewayName || order.paymentGateway, user });
}

async function refundPayment({ orderId, amountMajor, user }) {
  if (!user.isAdmin) throw ApiError.forbidden('Only an admin can issue a refund');
  const order = await orders.getOrder(orderId);
  if (!order.paymentIntentId || !order.paymentGateway) {
    throw ApiError.badRequest('This order has no associated payment to refund');
  }
  const gateway = registry.getGateway(order.paymentGateway);
  if (!gateway) throw ApiError.badRequest(`Unknown payment gateway: ${order.paymentGateway}`);

  const result = await gateway.refundPayment({
    gatewayPaymentId: order.paymentIntentId,
    amountMajor,
    currency: order.currency || DEFAULT_CURRENCY,
  });

  await paymentStore.updatePaymentStatusByGatewayId(gateway.name, order.paymentIntentId, {
    status: result.status,
  });
  await orders.updateOrderPayment(orderId, { paymentStatus: result.status });
  await auditLog.record({
    actorUid: user.uid,
    actorEmail: user.email,
    action: 'payment.refund',
    target: `orders/${orderId}`,
    metadata: { refundId: result.refundId, amountMajor: amountMajor || 'full' },
  });
  try {
    await email.sendRefundInitiated(order, orderId, amountMajor);
  } catch (err) {
    logger.warn({ err, orderId }, '[paymentService] Could not queue refund-initiated email');
  }
  // A full refund (no partial amount given) means the customer is getting
  // everything back — restock the items too. A partial refund is treated
  // as a goodwill/discount adjustment, not a return, so stock stays as-is.
  if (!amountMajor) {
    try {
      await inventory.restockOrder(order, orderId);
    } catch (err) {
      logger.warn({ err, orderId }, '[paymentService] Could not restock after full refund');
    }
  }
  timeline.appendEntry(orderId, { type: 'refund', note: 'Refund issued', actorEmail: user.email }).catch(() => {});

  return result;
}

async function getPaymentHistoryForOrder({ orderId, user }) {
  const order = await orders.getOrder(orderId);
  orders.assertOwnerOrAdmin(order, user);
  return paymentStore.listPaymentsForOrder(orderId);
}

async function getPaymentHistoryForUser(user) {
  return paymentStore.listPaymentsForUser(user.uid);
}

module.exports = {
  startPayment,
  handleWebhook,
  retryPayment,
  refundPayment,
  getPaymentHistoryForOrder,
  getPaymentHistoryForUser,
  DEFAULT_CURRENCY,
};
