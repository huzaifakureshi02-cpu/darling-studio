'use strict';

const stripeGateway = require('./stripeGateway');

// Add new gateways here as they're implemented — e.g.:
//   const payfastGateway = require('./payfastGateway');
//   const REGISTRY = { stripe: stripeGateway, payfast: payfastGateway, ... };
const REGISTRY = {
  stripe: stripeGateway,
};

const DEFAULT_GATEWAY = 'stripe';

function getGateway(nameArg) {
  const key = (nameArg || DEFAULT_GATEWAY).toLowerCase();
  return REGISTRY[key] || null;
}

function listGateways() {
  return Object.values(REGISTRY).map((g) => ({ name: g.name, configured: g.isConfigured() }));
}

module.exports = { getGateway, listGateways, DEFAULT_GATEWAY };
