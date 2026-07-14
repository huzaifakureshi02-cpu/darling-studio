'use strict';

// Currencies where Stripe (and most gateways) expect a whole-unit integer
// instead of the usual "smallest unit" (cents). Source: Stripe docs.
const ZERO_DECIMAL_CURRENCIES = new Set([
  'bif', 'clp', 'djf', 'gnf', 'jpy', 'kmf', 'krw', 'mga', 'pyg', 'rwf',
  'ugx', 'vnd', 'vuv', 'xaf', 'xof', 'xpf',
]);

/**
 * Converts a "major unit" amount (e.g. 1500.50 dollars, or 1500 PKR) into
 * the integer form payment gateways expect.
 */
function toGatewayAmount(amountMajor, currency) {
  const cur = (currency || 'usd').toLowerCase();
  const n = Number(amountMajor);
  if (!Number.isFinite(n) || n < 0) {
    throw new Error(`Invalid amount: ${amountMajor}`);
  }
  if (ZERO_DECIMAL_CURRENCIES.has(cur)) {
    return Math.round(n);
  }
  return Math.round(n * 100);
}

function fromGatewayAmount(amountMinor, currency) {
  const cur = (currency || 'usd').toLowerCase();
  if (ZERO_DECIMAL_CURRENCIES.has(cur)) {
    return amountMinor;
  }
  return amountMinor / 100;
}

module.exports = { toGatewayAmount, fromGatewayAmount, ZERO_DECIMAL_CURRENCIES };
