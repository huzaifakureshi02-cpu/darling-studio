'use strict';

const express = require('express');
const { z } = require('zod');
const { requireAuth, requireAdmin } = require('../middleware/auth');
const asyncHandler = require('../utils/asyncHandler');
const ApiError = require('../utils/ApiError');
const auditLog = require('../services/auditLog');
const returns = require('../services/returns');
const support = require('../services/support');
const newsletter = require('../services/newsletter');
const orders = require('../services/orders');
const timeline = require('../services/orderTimeline');
const email = require('../services/email');
const paymentService = require('../services/payments/paymentService');

const router = express.Router();
router.use(requireAuth, requireAdmin);

/** GET /api/admin/audit-logs?cursor=&limit= */
router.get(
  '/audit-logs',
  asyncHandler(async (req, res) => {
    const limit = Math.min(Number(req.query.limit) || 50, 200);
    const { items, nextCursor } = await auditLog.list({ limit, cursor: req.query.cursor });
    res.json({ items, nextCursor });
  })
);

// ── Return / refund requests ──────────────────────────
router.get(
  '/return-requests',
  asyncHandler(async (req, res) => {
    const items = await returns.listAll({ status: req.query.status });
    res.json({ items });
  })
);

const returnDecisionSchema = z.object({ decision: z.enum(['approved', 'rejected']), refund: z.boolean().optional() });

/**
 * POST /return-requests/:id/decision — approve (optionally auto-refunding
 * via the existing Stripe refund flow) or reject.
 */
router.post(
  '/return-requests/:id/decision',
  asyncHandler(async (req, res) => {
    const parsed = returnDecisionSchema.safeParse(req.body);
    if (!parsed.success) throw ApiError.badRequest('Invalid request body', parsed.error.flatten());

    const request = await returns.getRequest(req.params.id);
    if (request.status !== 'requested') throw ApiError.conflict(`This request was already ${request.status}`);

    await returns.updateStatus(req.params.id, parsed.data.decision, { decidedBy: req.user.email });
    const order = await orders.getOrder(request.orderId);
    await timeline.appendEntry(request.orderId, {
      type: `return-${parsed.data.decision}`,
      actorEmail: req.user.email,
    });
    email.sendReturnRequestDecision(order, request.orderId, parsed.data.decision).catch(() => {});

    let refundResult = null;
    if (parsed.data.decision === 'approved' && parsed.data.refund) {
      refundResult = await paymentService.refundPayment({ orderId: request.orderId, user: req.user });
      await returns.updateStatus(req.params.id, 'completed');
    }

    res.json({ decision: parsed.data.decision, refund: refundResult });
  })
);

// ── Support tickets ────────────────────────────────────
router.get(
  '/support/tickets',
  asyncHandler(async (req, res) => {
    const items = await support.listAll({ status: req.query.status });
    res.json({ items });
  })
);

const replySchema = z.object({ message: z.string().min(1) });

router.post(
  '/support/tickets/:id/reply',
  asyncHandler(async (req, res) => {
    const parsed = replySchema.safeParse(req.body);
    if (!parsed.success) throw ApiError.badRequest('Invalid request body', parsed.error.flatten());

    const ticket = await support.addReply(req.params.id, { fromAdmin: true, authorEmail: req.user.email, message: parsed.data.message });
    email.sendSupportTicketReply(ticket.email, ticket.name, ticket.subject, parsed.data.message).catch(() => {});

    res.status(201).json({ replied: true });
  })
);

router.post(
  '/support/tickets/:id/close',
  asyncHandler(async (req, res) => {
    await support.closeTicket(req.params.id);
    res.status(204).end();
  })
);

// ── Newsletter subscriber management ──────────────────
router.get(
  '/newsletter/subscribers',
  asyncHandler(async (req, res) => {
    const items = await newsletter.listSubscribers();
    res.json({ items });
  })
);

router.delete(
  '/newsletter/subscribers/:id',
  asyncHandler(async (req, res) => {
    await newsletter.removeSubscriber(req.params.id);
    res.status(204).end();
  })
);

module.exports = router;
