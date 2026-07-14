'use strict';

const express = require('express');
const ApiError = require('../utils/ApiError');
const asyncHandler = require('../utils/asyncHandler');
const paymentService = require('../services/payments/paymentService');

const router = express.Router();

/**
 * Mounted in app.js with express.raw() BEFORE the global express.json()
 * middleware — Stripe's signature verification needs the exact raw
 * request body bytes, not a re-serialized JSON object.
 */
router.post(
  '/stripe',
  asyncHandler(async (req, res) => {
    const signatureHeader = req.headers['stripe-signature'];
    if (!signatureHeader) throw ApiError.badRequest('Missing stripe-signature header');
    if (!Buffer.isBuffer(req.body)) {
      throw ApiError.badRequest('Webhook body must be raw (not JSON-parsed)');
    }

    let result;
    try {
      result = await paymentService.handleWebhook({
        gatewayName: 'stripe',
        rawBody: req.body,
        signatureHeader,
      });
    } catch (err) {
      // Signature failures and malformed events must return 400, not 500 —
      // Stripe will retry a 5xx, which is wrong when the payload itself
      // is the problem.
      throw ApiError.badRequest(`Webhook rejected: ${err.message}`);
    }

    res.json({ received: true, duplicate: Boolean(result.duplicate) });
  })
);

module.exports = router;
