'use strict';

/**
 * PHASE 6 — ORDER LIFECYCLE (stock correctness, invoices, timeline, returns)
 * ────────────────────────────────────────────────────────────────────────
 * The order document itself is still created by the existing frontend
 * checkout flow, writing straight to Firestore exactly as before — this
 * route is what the frontend calls immediately *after* that succeeds, to
 * get everything a real store needs that a client-only write can't safely
 * do: an atomic stock check (so two people can't buy the last item),
 * a persisted timeline, and PDF invoices.
 */

const express = require('express');
const { z } = require('zod');
const { requireAuth } = require('../middleware/auth');
const asyncHandler = require('../utils/asyncHandler');
const ApiError = require('../utils/ApiError');
const orders = require('../services/orders');
const inventory = require('../services/inventory');
const timeline = require('../services/orderTimeline');
const returns = require('../services/returns');
const email = require('../services/email');
const { generateInvoicePdf } = require('../services/invoice/pdfInvoice');
const paymentStore = require('../services/payments/paymentStore');
const logger = require('../utils/logger');

const router = express.Router();
router.use(requireAuth);

/**
 * POST /:orderId/place — call right after the frontend creates the order
 * doc in Firestore. Reserves stock (atomic, rejects with 409 + details if
 * anything's out of stock), records the first timeline entry, and queues
 * the order-placed email. Safe to call more than once (idempotent).
 */
router.post(
  '/:orderId/place',
  asyncHandler(async (req, res) => {
    const order = await orders.getOrder(req.params.orderId);
    orders.assertOwnerOrAdmin(order, req.user);

    const result = await inventory.reserveStockForOrder(order, req.params.orderId);
    await timeline.appendEntry(req.params.orderId, {
      type: 'placed',
      note: result.reserved ? 'Order placed — stock reserved' : `Order placed (${result.reason})`,
      actorEmail: req.user.email,
    });
    email.sendOrderPlaced(order, req.params.orderId).catch((err) =>
      logger.warn({ err }, '[orders] Could not queue order-placed email')
    );

    res.status(200).json(result);
  })
);

/** GET /:orderId/timeline — owner or admin */
router.get(
  '/:orderId/timeline',
  asyncHandler(async (req, res) => {
    const order = await orders.getOrder(req.params.orderId);
    orders.assertOwnerOrAdmin(order, req.user);
    const entries = await timeline.listEntries(req.params.orderId);
    res.json({ entries });
  })
);

/**
 * POST /:orderId/cancel — customer self-service cancellation. Restocks
 * items reserved at checkout. (The frontend still enforces its own
 * cancel-window UI rule; this is the backend counterpart that actually
 * reverses inventory, which the old client-only cancel never did.)
 */
router.post(
  '/:orderId/cancel',
  asyncHandler(async (req, res) => {
    const order = await orders.getOrder(req.params.orderId);
    orders.assertOwnerOrAdmin(order, req.user);
    if (['cancelled', 'delivered'].includes(order.status)) {
      throw ApiError.conflict(`Order is already ${order.status}`);
    }

    await orders.updateOrderPayment(req.params.orderId, { status: 'cancelled' });
    const restockResult = await inventory.restockOrder(order, req.params.orderId);
    await timeline.appendEntry(req.params.orderId, {
      type: 'cancelled',
      note: restockResult.restocked ? 'Order cancelled — stock restored' : 'Order cancelled',
      actorEmail: req.user.email,
    });
    email.sendOrderStatusUpdate(order, req.params.orderId, 'cancelled').catch(() => {});

    res.json({ cancelled: true, ...restockResult });
  })
);

/** GET /:orderId/invoice — PDF download, owner or admin */
router.get(
  '/:orderId/invoice',
  asyncHandler(async (req, res) => {
    const order = await orders.getOrder(req.params.orderId);
    orders.assertOwnerOrAdmin(order, req.user);
    const payments = await paymentStore.listPaymentsForOrder(req.params.orderId);

    const pdf = await generateInvoicePdf({ order, orderId: req.params.orderId, payments });
    res.setHeader('Content-Type', 'application/pdf');
    res.setHeader('Content-Disposition', `attachment; filename="invoice-${req.params.orderId.slice(-6).toUpperCase()}.pdf"`);
    res.send(pdf);
  })
);

const returnRequestSchema = z.object({
  reason: z.string().min(3),
  items: z.array(z.object({ pid: z.string(), name: z.string().optional() })).optional(),
});

/** POST /:orderId/return-request — customer requests a return/refund for a delivered order */
router.post(
  '/:orderId/return-request',
  asyncHandler(async (req, res) => {
    const order = await orders.getOrder(req.params.orderId);
    orders.assertOwnerOrAdmin(order, req.user);
    if (order.status !== 'delivered') {
      throw ApiError.badRequest('Return requests can only be made for delivered orders');
    }
    const parsed = returnRequestSchema.safeParse(req.body);
    if (!parsed.success) throw ApiError.badRequest('Invalid request body', parsed.error.flatten());

    const id = await returns.createRequest({
      orderId: req.params.orderId,
      userId: req.user.uid,
      reason: parsed.data.reason,
      items: parsed.data.items,
    });
    await timeline.appendEntry(req.params.orderId, { type: 'return-requested', note: parsed.data.reason, actorEmail: req.user.email });
    email.sendReturnRequestReceived(order, req.params.orderId, parsed.data.reason).catch(() => {});

    res.status(201).json({ id });
  })
);

/** GET /return-requests/mine — the calling customer's own return requests */
router.get(
  '/return-requests/mine',
  asyncHandler(async (req, res) => {
    const items = await returns.listForUser(req.user.uid);
    res.json({ items });
  })
);

module.exports = router;
