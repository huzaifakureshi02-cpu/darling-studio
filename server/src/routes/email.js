'use strict';

/**
 * PHASE 4 — TRANSACTIONAL EMAIL
 * ───────────────────────────────
 * Most email isn't sent via a direct API call — it's queued from other
 * backend events (payment webhook, refund, order-status change) via
 * src/services/email/index.js, then delivered by the background worker
 * (src/services/email/worker.js, started in index.js). The endpoints here
 * cover: things the frontend genuinely needs to trigger itself (welcome
 * email after signup, order-placed after checkout, status-change after
 * an admin action, low-stock after a stock edit), admin visibility into
 * the queue, and newsletter/promotional sends to subscribers.
 */

const express = require('express');
const { z } = require('zod');
const { requireAuth, requireAdmin } = require('../middleware/auth');
const asyncHandler = require('../utils/asyncHandler');
const ApiError = require('../utils/ApiError');
const env = require('../config/env');
const email = require('../services/email');
const queue = require('../services/email/queue');
const orders = require('../services/orders');
const firebaseAdmin = require('../config/firebaseAdmin');
const timeline = require('../services/orderTimeline');
const inventory = require('../services/inventory');
const logger = require('../utils/logger');

const router = express.Router();
router.use(requireAuth);

router.use((req, res, next) => {
  if (!email.isConfigured()) {
    return next(
      ApiError.serviceUnavailable(
        'Email is not configured yet. Add RESEND_API_KEY (or SMTP_*) env vars to enable this route.'
      )
    );
  }
  return next();
});

/** POST /api/email/welcome — fire after signup, sends to the calling user's own verified email. */
router.post(
  '/welcome',
  asyncHandler(async (req, res) => {
    if (!req.user.email) throw ApiError.badRequest('No email on this account');
    await email.sendWelcome({ email: req.user.email, fullName: req.body?.name });
    res.status(202).json({ queued: true });
  })
);

const orderRefSchema = z.object({ orderId: z.string().min(1) });

/** POST /api/email/order-placed — { orderId }, owner or admin. */
router.post(
  '/order-placed',
  asyncHandler(async (req, res) => {
    const parsed = orderRefSchema.safeParse(req.body);
    if (!parsed.success) throw ApiError.badRequest('Invalid request body', parsed.error.flatten());
    const order = await orders.getOrder(parsed.data.orderId);
    orders.assertOwnerOrAdmin(order, req.user);
    await email.sendOrderPlaced(order, parsed.data.orderId);
    res.status(202).json({ queued: true });
  })
);

const statusSchema = z.object({ orderId: z.string().min(1), status: z.string().min(1) });

/**
 * POST /api/email/order-status — { orderId, status }, admin only (mirrors the admin panel's own action).
 * Also the point where a cancellation restocks inventory and every status
 * change gets a persisted timeline entry — since the admin panel writes
 * the actual `status` field straight to Firestore (unchanged from before
 * Phase 6), this endpoint is what the frontend calls right after that
 * write to handle everything Firestore-only can't: email, restock, timeline.
 */
router.post(
  '/order-status',
  requireAdmin,
  asyncHandler(async (req, res) => {
    const parsed = statusSchema.safeParse(req.body);
    if (!parsed.success) throw ApiError.badRequest('Invalid request body', parsed.error.flatten());
    const order = await orders.getOrder(parsed.data.orderId);

    await timeline.appendEntry(parsed.data.orderId, {
      type: 'status-change',
      note: `Status changed to ${parsed.data.status}`,
      actorEmail: req.user.email,
    });

    if (parsed.data.status === 'cancelled') {
      inventory.restockOrder(order, parsed.data.orderId).catch((err) =>
        logger.warn({ err, orderId: parsed.data.orderId }, '[email route] Restock on cancellation failed')
      );
    }

    await email.sendOrderStatusUpdate(order, parsed.data.orderId, parsed.data.status);
    res.status(202).json({ queued: true });
  })
);

const lowStockSchema = z.object({
  productId: z.string().min(1),
  name: z.string().min(1),
  stock: z.number(),
  sku: z.string().optional(),
});

/** POST /api/email/low-stock — admin only, alerts the store's notification address. */
router.post(
  '/low-stock',
  requireAdmin,
  asyncHandler(async (req, res) => {
    const parsed = lowStockSchema.safeParse(req.body);
    if (!parsed.success) throw ApiError.badRequest('Invalid request body', parsed.error.flatten());
    await email.sendLowStockAlert(parsed.data, env.ADMIN_NOTIFICATION_EMAIL);
    res.status(202).json({ queued: true });
  })
);

const newsletterSchema = z.object({
  subject: z.string().min(1),
  contentHtml: z.string().min(1),
  contentText: z.string().optional(),
  kind: z.enum(['newsletter', 'promotional']).default('newsletter'),
  headline: z.string().optional(),
  ctaLabel: z.string().optional(),
  ctaUrl: z.string().optional(),
});

/**
 * POST /api/email/newsletter — admin only. Sends to every address in the
 * existing Firestore `newsletter` collection (the one the storefront's
 * footer signup form already writes to).
 */
router.post(
  '/newsletter',
  requireAdmin,
  asyncHandler(async (req, res) => {
    const parsed = newsletterSchema.safeParse(req.body);
    if (!parsed.success) throw ApiError.badRequest('Invalid request body', parsed.error.flatten());

    const fs = firebaseAdmin.getFirestore();
    if (!fs) throw ApiError.serviceUnavailable('Database is not configured yet');
    const snap = await fs.collection('newsletter').get();
    const recipients = snap.docs.map((d) => d.data().email).filter(Boolean);

    if (!recipients.length) {
      return res.status(200).json({ queued: 0, message: 'No newsletter subscribers yet' });
    }

    const { subject, contentHtml, contentText, kind, headline, ctaLabel, ctaUrl } = parsed.data;
    if (kind === 'promotional') {
      await email.sendPromotional(recipients, subject, headline || subject, contentHtml, ctaLabel, ctaUrl);
    } else {
      await email.sendNewsletter(recipients, subject, contentHtml, contentText);
    }
    res.status(202).json({ queued: recipients.length });
  })
);

/** GET /api/email/queue — admin only, visibility into recent sends for debugging. */
router.get(
  '/queue',
  requireAdmin,
  asyncHandler(async (req, res) => {
    const items = await queue.listRecent({ limit: Math.min(Number(req.query.limit) || 50, 200) });
    res.json({ items });
  })
);

module.exports = router;
