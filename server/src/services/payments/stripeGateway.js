'use strict';

const Stripe = require('stripe');
const env = require('../../config/env');
const logger = require('../../utils/logger');
const { toGatewayAmount } = require('./currency');
const { PAYMENT_STATUS } = require('./gateway');

let stripeClient = null;
function client() {
  if (!env.STRIPE_SECRET_KEY) return null;
  if (!stripeClient) stripeClient = new Stripe(env.STRIPE_SECRET_KEY, { apiVersion: '2024-06-20' });
  return stripeClient;
}

// Stripe PaymentIntent status -> our canonical status
const STATUS_MAP = {
  requires_payment_method: PAYMENT_STATUS.CREATED,
  requires_confirmation: PAYMENT_STATUS.CREATED,
  requires_action: PAYMENT_STATUS.PROCESSING,
  processing: PAYMENT_STATUS.PROCESSING,
  requires_capture: PAYMENT_STATUS.PROCESSING,
  succeeded: PAYMENT_STATUS.SUCCEEDED,
  canceled: PAYMENT_STATUS.FAILED,
};

const name = 'stripe';

function isConfigured() {
  return Boolean(env.STRIPE_SECRET_KEY);
}

async function createPayment({ order, amountMajor, currency }) {
  const stripe = client();
  if (!stripe) throw new Error('Stripe is not configured');

  const intent = await stripe.paymentIntents.create({
    amount: toGatewayAmount(amountMajor, currency),
    currency: currency.toLowerCase(),
    automatic_payment_methods: { enabled: true },
    metadata: {
      orderId: order.id,
      userId: order.userId || '',
      customerName: order.customerName || '',
    },
    receipt_email: order.email || undefined,
  });

  return {
    gatewayPaymentId: intent.id,
    clientSecret: intent.client_secret,
    raw: intent,
  };
}

/**
 * Verifies the Stripe webhook signature and normalizes the event into our
 * canonical shape. Throws if the signature doesn't check out — callers
 * must treat that as a rejected webhook (400), never process the body.
 */
function parseWebhookEvent({ rawBody, signatureHeader }) {
  const stripe = client();
  if (!stripe) throw new Error('Stripe is not configured');
  if (!env.STRIPE_WEBHOOK_SECRET) {
    throw new Error('STRIPE_WEBHOOK_SECRET is not set — cannot safely verify webhooks');
  }

  const event = stripe.webhooks.constructEvent(rawBody, signatureHeader, env.STRIPE_WEBHOOK_SECRET);
  const intent = event.data.object;

  let status = STATUS_MAP[intent.status] || PAYMENT_STATUS.PROCESSING;
  if (event.type === 'payment_intent.payment_failed') status = PAYMENT_STATUS.FAILED;
  if (event.type === 'charge.refunded') status = intent.amount_refunded >= intent.amount ? PAYMENT_STATUS.REFUNDED : PAYMENT_STATUS.PARTIALLY_REFUNDED;

  const gatewayPaymentId = event.type.startsWith('charge.') ? intent.payment_intent : intent.id;

  return { type: event.type, gatewayPaymentId, status, raw: event };
}

async function retrievePayment(gatewayPaymentId) {
  const stripe = client();
  if (!stripe) throw new Error('Stripe is not configured');
  const intent = await stripe.paymentIntents.retrieve(gatewayPaymentId);
  return { status: STATUS_MAP[intent.status] || PAYMENT_STATUS.PROCESSING, raw: intent };
}

async function refundPayment({ gatewayPaymentId, amountMajor, currency }) {
  const stripe = client();
  if (!stripe) throw new Error('Stripe is not configured');
  const refund = await stripe.refunds.create({
    payment_intent: gatewayPaymentId,
    ...(amountMajor ? { amount: toGatewayAmount(amountMajor, currency) } : {}),
  });
  logger.info({ refundId: refund.id, gatewayPaymentId }, '[stripeGateway] Refund created');
  return {
    refundId: refund.id,
    status: refund.status === 'succeeded' ? PAYMENT_STATUS.REFUNDED : PAYMENT_STATUS.PROCESSING,
    raw: refund,
  };
}

module.exports = {
  name,
  isConfigured,
  createPayment,
  parseWebhookEvent,
  retrievePayment,
  refundPayment,
  // exported for tests / advanced use only
  _client: client,
  _STATUS_MAP: STATUS_MAP,
};
