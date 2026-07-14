'use strict';

/**
 * Every payment gateway (Stripe today; PayFast/JazzCash/Easypaisa later)
 * implements this shape. paymentService.js and the routes only ever talk
 * to this interface — adding a new gateway means writing one file here
 * and registering it in registry.js, nothing else changes.
 *
 * @typedef {Object} PaymentGateway
 * @property {string} name
 * @property {() => boolean} isConfigured
 * @property {(args: {order: object, amountMajor: number, currency: string}) => Promise<{gatewayPaymentId: string, clientSecret?: string, redirectUrl?: string, raw: object}>} createPayment
 * @property {(args: {rawBody: Buffer, signatureHeader: string}) => {type: string, gatewayPaymentId: string, status: string, raw: object}} parseWebhookEvent
 * @property {(gatewayPaymentId: string) => Promise<{status: string, raw: object}>} retrievePayment
 * @property {(args: {gatewayPaymentId: string, amountMajor?: number, currency: string}) => Promise<{refundId: string, status: string, raw: object}>} refundPayment
 */

// Canonical statuses every gateway's raw status gets mapped into, so the
// rest of the app (order sync, emails, admin UI) never has to know which
// gateway processed a given payment.
const PAYMENT_STATUS = Object.freeze({
  CREATED: 'created',
  PROCESSING: 'processing',
  SUCCEEDED: 'succeeded',
  FAILED: 'failed',
  REFUNDED: 'refunded',
  PARTIALLY_REFUNDED: 'partially_refunded',
});

module.exports = { PAYMENT_STATUS };
