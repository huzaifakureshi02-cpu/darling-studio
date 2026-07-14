'use strict';

const { renderLayout, toPlainText, esc, STOREFRONT_URL } = require('./layout');

function money(amount) {
  return `Rs. ${Number(amount || 0).toLocaleString()}`;
}

function itemsListHtml(items = []) {
  return `<ul style="margin:10px 0;padding-left:18px;">${items
    .map((i) => `<li>${esc(i.name)} (${esc(i.size)}/${esc(i.color)}) × ${i.qty} — ${money((i.price || 0) * (i.qty || 1))}</li>`)
    .join('')}</ul>`;
}

function itemsListText(items = []) {
  return items.map((i) => `- ${i.name} (${i.size}/${i.color}) x${i.qty} — ${money((i.price || 0) * (i.qty || 1))}`).join('\n');
}

// ── Account ──────────────────────────────────────────
function welcome({ name }) {
  const body = `<p>Hi ${esc(name || 'there')},</p>
    <p>Welcome to The Darling Studio! Your account is ready — you can now check out faster, track orders, and save your favorites.</p>`;
  return {
    subject: 'Welcome to The Darling Studio 🌸',
    html: renderLayout({ title: 'Welcome', preheader: 'Your account is ready', bodyHtml: body, ctaLabel: 'Start Shopping', ctaUrl: STOREFRONT_URL }),
    text: toPlainText([`Hi ${name || 'there'},`, 'Welcome to The Darling Studio! Your account is ready.', STOREFRONT_URL]),
  };
}

// ── Orders ───────────────────────────────────────────
function orderPlaced({ order, orderId }) {
  const body = `<p>Hi ${esc(order.customerName)},</p>
    <p>Thanks for your order! We've received <strong>#${esc((orderId || '').slice(-6).toUpperCase())}</strong> and will start processing it shortly.</p>
    ${itemsListHtml(order.items)}
    <p><strong>Total: ${money(order.total)}</strong></p>
    <p>Payment method: ${esc(order.paymentMethod === 'card' ? 'Card' : order.paymentMethod === 'whatsapp' ? 'WhatsApp Order' : 'Cash on Delivery')}</p>`;
  return {
    subject: `Order Confirmed — #${(orderId || '').slice(-6).toUpperCase()}`,
    html: renderLayout({ title: 'Order Placed', preheader: 'We received your order', bodyHtml: body }),
    text: toPlainText([
      `Hi ${order.customerName},`,
      `We received order #${(orderId || '').slice(-6).toUpperCase()}.`,
      itemsListText(order.items),
      `Total: ${money(order.total)}`,
    ]),
  };
}

function paymentSuccessful({ order, orderId }) {
  const body = `<p>Hi ${esc(order.customerName)},</p>
    <p>Your payment of <strong>${money(order.total)}</strong> for order <strong>#${esc((orderId || '').slice(-6).toUpperCase())}</strong> was successful. Thank you!</p>`;
  return {
    subject: `Payment Received — #${(orderId || '').slice(-6).toUpperCase()}`,
    html: renderLayout({ title: 'Payment Successful', preheader: 'Your payment went through', bodyHtml: body }),
    text: toPlainText([`Hi ${order.customerName},`, `Payment of ${money(order.total)} received for order #${(orderId || '').slice(-6).toUpperCase()}.`]),
  };
}

const STATUS_COPY = {
  confirmed: { subject: 'Order Confirmed', line: 'Your order has been confirmed and is being prepared.' },
  processing: { subject: 'Order Being Processed', line: 'Your order is now being processed.' },
  packed: { subject: 'Order Packed', line: 'Good news — your order has been packed and is ready to ship.' },
  shipped: { subject: 'Order Shipped', line: 'Your order is on its way!' },
  'out-for-delivery': { subject: 'Out for Delivery', line: 'Your order is out for delivery today.' },
  delivered: { subject: 'Order Delivered', line: "Your order has been delivered. We hope you love it!" },
  cancelled: { subject: 'Order Cancelled', line: 'Your order has been cancelled.' },
};

function orderStatusUpdate({ order, orderId, status }) {
  const copy = STATUS_COPY[status] || { subject: 'Order Update', line: `Your order status is now: ${status}.` };
  const body = `<p>Hi ${esc(order.customerName)},</p><p>${esc(copy.line)}</p>
    <p>Order <strong>#${esc((orderId || '').slice(-6).toUpperCase())}</strong> — Total: ${money(order.total)}</p>`;
  return {
    subject: `${copy.subject} — #${(orderId || '').slice(-6).toUpperCase()}`,
    html: renderLayout({ title: copy.subject, preheader: copy.line, bodyHtml: body }),
    text: toPlainText([`Hi ${order.customerName},`, copy.line, `Order #${(orderId || '').slice(-6).toUpperCase()}`]),
  };
}

function refundInitiated({ order, orderId, amount }) {
  const body = `<p>Hi ${esc(order.customerName)},</p>
    <p>A refund of <strong>${money(amount || order.total)}</strong> has been initiated for order <strong>#${esc((orderId || '').slice(-6).toUpperCase())}</strong>. It may take a few business days to reflect on your statement.</p>`;
  return {
    subject: `Refund Initiated — #${(orderId || '').slice(-6).toUpperCase()}`,
    html: renderLayout({ title: 'Refund Initiated', preheader: 'Your refund is on the way', bodyHtml: body }),
    text: toPlainText([`Hi ${order.customerName},`, `Refund of ${money(amount || order.total)} initiated for order #${(orderId || '').slice(-6).toUpperCase()}.`]),
  };
}

// ── Admin ────────────────────────────────────────────
function lowStockAlert({ product }) {
  const body = `<p>Heads up — <strong>${esc(product.name)}</strong> is running low on stock (${product.stock} left).</p>
    <p>SKU: ${esc(product.sku || '—')}</p>`;
  return {
    subject: `⚠️ Low Stock: ${product.name}`,
    html: renderLayout({ title: 'Low Stock Alert', preheader: `${product.name} is running low`, bodyHtml: body, ctaLabel: 'Manage Inventory', ctaUrl: `${STOREFRONT_URL}#admin` }),
    text: toPlainText([`Low stock: ${product.name} (${product.stock} left)`]),
  };
}

// ── Marketing ────────────────────────────────────────
function newsletter({ subject, contentHtml, contentText }) {
  const body = `<div>${contentHtml}</div>
    <p style="margin-top:24px;font-size:12px;color:#9c8a89;">You're receiving this because you subscribed to The Darling Studio newsletter.</p>`;
  return {
    subject,
    html: renderLayout({ title: subject, preheader: subject, bodyHtml: body }),
    text: toPlainText([contentText || contentHtml.replace(/<[^>]+>/g, ' ')]),
  };
}

function promotional({ subject, headline, contentHtml, ctaLabel, ctaUrl }) {
  const body = `<p style="font-size:18px;font-weight:600;">${esc(headline)}</p><div>${contentHtml}</div>`;
  return {
    subject,
    html: renderLayout({ title: subject, preheader: headline, bodyHtml: body, ctaLabel, ctaUrl: ctaUrl || STOREFRONT_URL }),
    text: toPlainText([headline, contentHtml.replace(/<[^>]+>/g, ' ')]),
  };
}

// ── Returns & Support ────────────────────────────────
function returnRequestReceived({ order, orderId, reason }) {
  const body = `<p>Hi ${esc(order.customerName)},</p>
    <p>We've received your return request for order <strong>#${esc((orderId || '').slice(-6).toUpperCase())}</strong>. Our team will review it and get back to you shortly.</p>
    ${reason ? `<p><em>Reason noted: ${esc(reason)}</em></p>` : ''}`;
  return {
    subject: `Return Request Received — #${(orderId || '').slice(-6).toUpperCase()}`,
    html: renderLayout({ title: 'Return Request Received', preheader: 'We got your return request', bodyHtml: body }),
    text: toPlainText([`Hi ${order.customerName},`, `Return request received for order #${(orderId || '').slice(-6).toUpperCase()}.`]),
  };
}

function returnRequestDecision({ order, orderId, status }) {
  const copy = status === 'approved'
    ? "Good news — your return request has been approved. We'll follow up with next steps."
    : "We've reviewed your return request and unfortunately can't approve it this time. Reply to this email if you'd like to discuss.";
  const body = `<p>Hi ${esc(order.customerName)},</p><p>${esc(copy)}</p>
    <p>Order <strong>#${esc((orderId || '').slice(-6).toUpperCase())}</strong></p>`;
  return {
    subject: `Return Request ${status === 'approved' ? 'Approved' : 'Update'} — #${(orderId || '').slice(-6).toUpperCase()}`,
    html: renderLayout({ title: 'Return Request Update', preheader: copy, bodyHtml: body }),
    text: toPlainText([`Hi ${order.customerName},`, copy]),
  };
}

function supportTicketReceived({ name, subject: ticketSubject }) {
  const body = `<p>Hi ${esc(name || 'there')},</p>
    <p>Thanks for reaching out — we've received your message ("${esc(ticketSubject)}") and will reply as soon as we can, usually within one business day.</p>`;
  return {
    subject: `We received your message: ${ticketSubject}`,
    html: renderLayout({ title: 'Message Received', preheader: 'We got your message', bodyHtml: body }),
    text: toPlainText([`Hi ${name || 'there'},`, `We received your message: ${ticketSubject}`]),
  };
}

function supportTicketReply({ name, subject: ticketSubject, message }) {
  const body = `<p>Hi ${esc(name || 'there')},</p>
    <p>You have a new reply regarding "${esc(ticketSubject)}":</p>
    <blockquote style="margin:14px 0;padding:10px 14px;border-left:3px solid #c9718a;background:#faf5f4;color:#3a2e2e;">${esc(message)}</blockquote>`;
  return {
    subject: `Re: ${ticketSubject}`,
    html: renderLayout({ title: 'New Reply', preheader: 'You have a new reply', bodyHtml: body }),
    text: toPlainText([`Hi ${name || 'there'},`, `Re: ${ticketSubject}`, message]),
  };
}

const RENDERERS = {
  welcome,
  'order-placed': orderPlaced,
  'payment-successful': paymentSuccessful,
  'order-status-update': orderStatusUpdate,
  'refund-initiated': refundInitiated,
  'low-stock-alert': lowStockAlert,
  newsletter,
  promotional,
  'return-request-received': returnRequestReceived,
  'return-request-decision': returnRequestDecision,
  'support-ticket-received': supportTicketReceived,
  'support-ticket-reply': supportTicketReply,
};

function render(type, data) {
  const fn = RENDERERS[type];
  if (!fn) throw new Error(`Unknown email template type: ${type}`);
  return fn(data);
}

module.exports = { render, RENDERERS: Object.keys(RENDERERS) };
