'use strict';

const resendProvider = require('./resendProvider');
const smtpProvider = require('./smtpProvider');
const env = require('../../../config/env');

/**
 * Picks whichever provider is actually configured. If EMAIL_PROVIDER is
 * explicitly set, that one wins (and must be configured); otherwise
 * Resend is preferred (simplest to set up), falling back to SMTP.
 */
function getProvider() {
  const forced = (env.EMAIL_PROVIDER || '').toLowerCase();
  if (forced === 'resend') return resendProvider;
  if (forced === 'smtp') return smtpProvider;
  if (resendProvider.isConfigured()) return resendProvider;
  if (smtpProvider.isConfigured()) return smtpProvider;
  return null;
}

function isConfigured() {
  return getProvider() !== null;
}

module.exports = { getProvider, isConfigured };
