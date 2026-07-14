'use strict';

const queue = require('./queue');
const providers = require('./providers');

function isConfigured() {
  return providers.isConfigured();
}

const sendWelcome = (user) => queue.enqueue({ type: 'welcome', to: user.email, data: { name: user.fullName } });

const sendOrderPlaced = (order, orderId) =>
  order.email ? queue.enqueue({ type: 'order-placed', to: order.email, data: { order, orderId } }) : null;

const sendPaymentSuccessful = (order, orderId) =>
  order.email ? queue.enqueue({ type: 'payment-successful', to: order.email, data: { order, orderId } }) : null;

const sendOrderStatusUpdate = (order, orderId, status) =>
  order.email ? queue.enqueue({ type: 'order-status-update', to: order.email, data: { order, orderId, status } }) : null;

const sendRefundInitiated = (order, orderId, amount) =>
  order.email ? queue.enqueue({ type: 'refund-initiated', to: order.email, data: { order, orderId, amount } }) : null;

const sendLowStockAlert = (product, adminEmail) =>
  queue.enqueue({ type: 'low-stock-alert', to: adminEmail, data: { product } });

const sendNewsletter = (subscriberEmails, subject, contentHtml, contentText) =>
  Promise.all(
    subscriberEmails.map((to) => queue.enqueue({ type: 'newsletter', to, data: { subject, contentHtml, contentText } }))
  );

const sendPromotional = (subscriberEmails, subject, headline, contentHtml, ctaLabel, ctaUrl) =>
  Promise.all(
    subscriberEmails.map((to) =>
      queue.enqueue({ type: 'promotional', to, data: { subject, headline, contentHtml, ctaLabel, ctaUrl } })
    )
  );

const sendReturnRequestReceived = (order, orderId, reason) =>
  order.email ? queue.enqueue({ type: 'return-request-received', to: order.email, data: { order, orderId, reason } }) : null;

const sendReturnRequestDecision = (order, orderId, status) =>
  order.email ? queue.enqueue({ type: 'return-request-decision', to: order.email, data: { order, orderId, status } }) : null;

const sendSupportTicketReceived = (email, name, subject) =>
  email ? queue.enqueue({ type: 'support-ticket-received', to: email, data: { name, subject } }) : null;

const sendSupportTicketReply = (email, name, subject, message) =>
  email ? queue.enqueue({ type: 'support-ticket-reply', to: email, data: { name, subject, message } }) : null;

module.exports = {
  isConfigured,
  sendWelcome,
  sendOrderPlaced,
  sendPaymentSuccessful,
  sendOrderStatusUpdate,
  sendRefundInitiated,
  sendLowStockAlert,
  sendNewsletter,
  sendPromotional,
  sendReturnRequestReceived,
  sendReturnRequestDecision,
  sendSupportTicketReceived,
  sendSupportTicketReply,
};
