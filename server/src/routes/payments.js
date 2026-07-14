'use strict';

/**
 * PHASE 2 — PAYMENTS
 * ───────────────────
 * Gateway-agnostic checkout endpoints. Stripe is the only gateway wired
 * up today; adding PayFast/JazzCash/Easypaisa later means implementing
 * src/services/payments/<name>Gateway.js against the interface in
 * gateway.js and registering it in registry.js — nothing in this file
 * needs to change.
 *
 * The webhook endpoint (POST /api/payments/webhook/stripe) is NOT in this
 * file — see routes/paymentsWebhook.js, mounted separately in app.js with
 * a raw body parser, since signature verification needs the exact bytes.
 */

const express = require('express');
const { z } = require('zod');
const { requireAuth } = require('../middleware/auth');
const { paymentLimiter } = require('../middleware/rateLimit');
const asyncHandler = require('../utils/asyncHandler');
const ApiError = require('../utils/ApiError');
const env = require('../config/env');
const registry = require('../services/payments/registry');
const paymentService = require('../services/payments/paymentService');

const router = express.Router();
router.use(paymentLimiter);

/** GET /api/payments/config — publishable (safe-for-browser) config + which gateways are live */
router.get(
  '/config',
  asyncHandler(async (req, res) => {
    res.json({
      // Currency payments are actually charged in. The frontend should only
      // offer card payment when this matches its own display currency —
      // otherwise a PKR-priced order could get charged as if it were USD.
      currency: paymentService.DEFAULT_CURRENCY,
      gateways: registry.listGateways(),
      stripePublishableKey: env.STRIPE_PUBLISHABLE_KEY || null,
    });
  })
);

const intentSchema = z.object({
  orderId: z.string().min(1),
  gateway: z.string().optional(),
});

/** POST /api/payments/intent — start (or restart) a payment for an existing order */
router.post(
  '/intent',
  requireAuth,
  asyncHandler(async (req, res) => {
    const parsed = intentSchema.safeParse(req.body);
    if (!parsed.success) throw ApiError.badRequest('Invalid request body', parsed.error.flatten());

    const result = await paymentService.startPayment({
      orderId: parsed.data.orderId,
      gatewayName: parsed.data.gateway,
      user: req.user,
    });
    res.status(201).json(result);
  })
);

/** GET /api/payments/order/:orderId — payment history for one order (owner or admin) */
router.get(
  '/order/:orderId',
  requireAuth,
  asyncHandler(async (req, res) => {
    const payments = await paymentService.getPaymentHistoryForOrder({
      orderId: req.params.orderId,
      user: req.user,
    });
    res.json({ payments });
  })
);

/** GET /api/payments/history — the calling customer's own payment history */
router.get(
  '/history',
  requireAuth,
  asyncHandler(async (req, res) => {
    const payments = await paymentService.getPaymentHistoryForUser(req.user);
    res.json({ payments });
  })
);

const retrySchema = z.object({ gateway: z.string().optional() });

/** POST /api/payments/:orderId/retry — retry a failed payment */
router.post(
  '/:orderId/retry',
  requireAuth,
  asyncHandler(async (req, res) => {
    const parsed = retrySchema.safeParse(req.body || {});
    const result = await paymentService.retryPayment({
      orderId: req.params.orderId,
      gatewayName: parsed.success ? parsed.data.gateway : undefined,
      user: req.user,
    });
    res.status(201).json(result);
  })
);

const refundSchema = z.object({ amount: z.number().positive().optional() });

/** POST /api/payments/:orderId/refund — admin-only, full or partial refund */
router.post(
  '/:orderId/refund',
  requireAuth,
  asyncHandler(async (req, res) => {
    const parsed = refundSchema.safeParse(req.body || {});
    if (!parsed.success) throw ApiError.badRequest('Invalid request body', parsed.error.flatten());

    const result = await paymentService.refundPayment({
      orderId: req.params.orderId,
      amountMajor: parsed.data.amount,
      user: req.user,
    });
    res.json(result);
  })
);

module.exports = router;
