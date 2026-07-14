'use strict';

const firebaseAdmin = require('../config/firebaseAdmin');
const ApiError = require('../utils/ApiError');
const asyncHandler = require('../utils/asyncHandler');

const ADMIN_EMAIL = 'abdulrehman150775@gmail.com'; // matches the client-side check in index.html

/**
 * Verifies the Firebase ID token sent by the existing frontend
 * (Authorization: Bearer <idToken>, obtained from firebase.auth().currentUser.getIdToken()).
 * Does NOT change how users sign in — Firebase Auth on the client remains
 * the source of truth for sessions and refresh tokens. This middleware
 * just lets the server confirm who's calling it.
 */
const requireAuth = asyncHandler(async (req, res, next) => {
  const authAuth = firebaseAdmin.getAuth();
  if (!authAuth) {
    throw ApiError.serviceUnavailable(
      'Server auth is not configured yet (missing Firebase Admin credentials).'
    );
  }

  const header = req.headers.authorization || '';
  const [scheme, token] = header.split(' ');
  if (scheme !== 'Bearer' || !token) {
    throw ApiError.unauthorized('Missing or malformed Authorization header');
  }

  let decoded;
  try {
    decoded = await authAuth.verifyIdToken(token);
  } catch (err) {
    throw ApiError.unauthorized('Invalid or expired session, please sign in again');
  }

  req.user = {
    uid: decoded.uid,
    email: decoded.email || null,
    isAdmin: decoded.email === ADMIN_EMAIL,
  };
  next();
});

/** Must be used after requireAuth */
function requireAdmin(req, res, next) {
  if (!req.user) {
    return next(ApiError.unauthorized());
  }
  if (!req.user.isAdmin) {
    return next(ApiError.forbidden('Admin access required'));
  }
  return next();
}

module.exports = { requireAuth, requireAdmin, ADMIN_EMAIL };
