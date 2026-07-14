'use strict';

const express = require('express');
const { requireAuth } = require('../middleware/auth');
const { authLimiter } = require('../middleware/rateLimit');
const asyncHandler = require('../utils/asyncHandler');
const sessionStore = require('../services/sessionStore');

const router = express.Router();
router.use(authLimiter);

/**
 * GET /api/auth/me
 * Confirms the caller's identity/role as seen by the server.
 * The frontend can call this after Firebase sign-in to double-check
 * role (admin vs customer) against a source the client can't spoof.
 */
router.get(
  '/me',
  requireAuth,
  asyncHandler(async (req, res) => {
    res.json({ uid: req.user.uid, email: req.user.email, role: req.user.isAdmin ? 'admin' : 'customer' });
  })
);

/**
 * POST /api/auth/session
 * Call this right after a successful sign-in so the device shows up
 * in "manage devices". Body: { rememberMe: boolean }
 */
router.post(
  '/session',
  requireAuth,
  asyncHandler(async (req, res) => {
    const sessionId = await sessionStore.recordSession({
      uid: req.user.uid,
      userAgent: req.headers['user-agent'],
      ip: req.ip,
    });
    res.status(201).json({ sessionId });
  })
);

/** GET /api/auth/sessions — list this user's active devices */
router.get(
  '/sessions',
  requireAuth,
  asyncHandler(async (req, res) => {
    const sessions = await sessionStore.listSessions(req.user.uid);
    res.json({ sessions });
  })
);

/** DELETE /api/auth/sessions/:id — sign out one specific device */
router.delete(
  '/sessions/:id',
  requireAuth,
  asyncHandler(async (req, res) => {
    await sessionStore.revokeSession(req.user.uid, req.params.id);
    res.status(204).end();
  })
);

/** POST /api/auth/sessions/revoke-all — sign out everywhere (e.g. "this wasn't me") */
router.post(
  '/sessions/revoke-all',
  requireAuth,
  asyncHandler(async (req, res) => {
    await sessionStore.revokeAllSessions(req.user.uid);
    res.status(204).end();
  })
);

module.exports = router;
