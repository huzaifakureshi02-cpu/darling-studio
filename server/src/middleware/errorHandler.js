'use strict';

const ApiError = require('../utils/ApiError');
const logger = require('../utils/logger');
const sentry = require('../config/sentry');

// eslint-disable-next-line no-unused-vars
function notFoundHandler(req, res, next) {
  res.status(404).json({
    error: { code: 'NOT_FOUND', message: `No route: ${req.method} ${req.originalUrl}` },
  });
}

// eslint-disable-next-line no-unused-vars
function errorHandler(err, req, res, next) {
  const isApiError = err instanceof ApiError;
  const statusCode = isApiError ? err.statusCode : 500;
  const code = isApiError ? err.code : 'INTERNAL';
  const message = isApiError ? err.message : 'Something went wrong on our end';

  const logPayload = { err, statusCode, code, path: req.originalUrl, method: req.method };
  if (statusCode >= 500) {
    logger.error(logPayload, 'Unhandled error');
    sentry.captureException(err, { path: req.originalUrl, method: req.method });
  } else {
    logger.warn(logPayload, 'Request error');
  }

  res.status(statusCode).json({
    error: {
      code,
      message,
      ...(isApiError && err.details ? { details: err.details } : {}),
    },
  });
}

module.exports = { notFoundHandler, errorHandler };
