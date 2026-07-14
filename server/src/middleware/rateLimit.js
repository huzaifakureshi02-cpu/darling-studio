'use strict';

const rateLimit = require('express-rate-limit');
const ApiError = require('../utils/ApiError');

function handler(req, res, next) {
  next(ApiError.tooManyRequests());
}

// General API traffic
const publicLimiter = rateLimit({
  windowMs: 15 * 60 * 1000,
  limit: 300,
  standardHeaders: true,
  legacyHeaders: false,
  handler,
});

// Auth / session endpoints — tighter, since they're brute-force targets
const authLimiter = rateLimit({
  windowMs: 15 * 60 * 1000,
  limit: 20,
  standardHeaders: true,
  legacyHeaders: false,
  handler,
});

// Checkout / payment endpoints — tight enough to blunt card-testing abuse
const paymentLimiter = rateLimit({
  windowMs: 10 * 60 * 1000,
  limit: 15,
  standardHeaders: true,
  legacyHeaders: false,
  handler,
});

module.exports = { publicLimiter, authLimiter, paymentLimiter };
