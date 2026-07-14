'use strict';

/**
 * PHASE 6 — CONTACT FORM & SUPPORT TICKETS
 * ───────────────────────────────────────────
 * POST /contact is public (no account needed — matches the storefront's
 * existing "Contact Us" page, which is currently just static text with a
 * WhatsApp/email listed). The rest requires auth, for a signed-in
 * customer's own ticket history.
 */

const express = require('express');
const { z } = require('zod');
const { requireAuth } = require('../middleware/auth');
const { authLimiter } = require('../middleware/rateLimit');
const asyncHandler = require('../utils/asyncHandler');
const ApiError = require('../utils/ApiError');
const support = require('../services/support');
const email = require('../services/email');
const env = require('../config/env');

const router = express.Router();

const contactSchema = z.object({
  name: z.string().min(1),
  email: z.string().email(),
  subject: z.string().min(1),
  message: z.string().min(1),
  orderId: z.string().optional(),
});

/** POST /api/support/contact — public contact form, no account required. */
router.post(
  '/contact',
  authLimiter,
  asyncHandler(async (req, res) => {
    const parsed = contactSchema.safeParse(req.body);
    if (!parsed.success) throw ApiError.badRequest('Invalid request body', parsed.error.flatten());

    const { name, email: fromEmail, subject, message, orderId } = parsed.data;
    const id = await support.createTicket({ userId: null, name, email: fromEmail, subject, message, orderId });

    email.sendSupportTicketReceived(fromEmail, name, subject).catch(() => {});
    // Also alert the store — a contact-form message is otherwise invisible
    // until someone checks the admin panel.
    email
      .sendSupportTicketReply(env.ADMIN_NOTIFICATION_EMAIL, 'Admin', `New contact form message: ${subject}`, message)
      .catch(() => {});

    res.status(201).json({ id });
  })
);

router.use(requireAuth);

const ticketSchema = z.object({
  subject: z.string().min(1),
  message: z.string().min(1),
  orderId: z.string().optional(),
});

/** POST /api/support/tickets — a signed-in customer opening a ticket. */
router.post(
  '/tickets',
  asyncHandler(async (req, res) => {
    const parsed = ticketSchema.safeParse(req.body);
    if (!parsed.success) throw ApiError.badRequest('Invalid request body', parsed.error.flatten());

    const id = await support.createTicket({
      userId: req.user.uid,
      name: req.body.name || req.user.email,
      email: req.user.email,
      subject: parsed.data.subject,
      message: parsed.data.message,
      orderId: parsed.data.orderId,
    });
    email.sendSupportTicketReceived(req.user.email, req.body.name, parsed.data.subject).catch(() => {});

    res.status(201).json({ id });
  })
);

/** GET /api/support/tickets — the calling customer's own tickets. */
router.get(
  '/tickets',
  asyncHandler(async (req, res) => {
    const items = await support.listForUser(req.user.uid);
    res.json({ items });
  })
);

module.exports = router;
