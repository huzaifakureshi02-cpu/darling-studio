'use strict';

const env = require('./env');
const logger = require('../utils/logger');

let Sentry = null;
let initialized = false;

function init() {
  if (initialized) return;
  initialized = true;
  if (!env.SENTRY_DSN) return; // opt-in only — most local/dev setups won't have this set

  try {
    // Lazy require so @sentry/node's startup cost is only paid when actually used.
    // eslint-disable-next-line global-require
    Sentry = require('@sentry/node');
    Sentry.init({ dsn: env.SENTRY_DSN, environment: env.NODE_ENV, tracesSampleRate: 0.1 });
    logger.info('[sentry] Initialized');
  } catch (err) {
    logger.warn({ err }, '[sentry] Failed to initialize — continuing without error monitoring');
    Sentry = null;
  }
}

function isEnabled() {
  return Sentry !== null;
}

function captureException(err, context) {
  if (Sentry) Sentry.captureException(err, context ? { extra: context } : undefined);
}

module.exports = { init, isEnabled, captureException };
