'use strict';

const nodemailer = require('nodemailer');
const env = require('../../../config/env');

const name = 'smtp';

let transporter = null;
function client() {
  if (!env.SMTP_HOST) return null;
  if (!transporter) {
    transporter = nodemailer.createTransport({
      host: env.SMTP_HOST,
      port: env.SMTP_PORT,
      secure: env.SMTP_PORT === 465,
      auth: env.SMTP_USER ? { user: env.SMTP_USER, pass: env.SMTP_PASS } : undefined,
    });
  }
  return transporter;
}

function isConfigured() {
  return Boolean(env.SMTP_HOST);
}

async function send({ to, subject, html, text, replyTo }) {
  const t = client();
  if (!t) throw new Error('SMTP is not configured (missing SMTP_HOST)');

  const info = await t.sendMail({
    from: env.EMAIL_FROM,
    to: Array.isArray(to) ? to.join(', ') : to,
    subject,
    html,
    text,
    ...(replyTo ? { replyTo } : {}),
  });
  return { providerMessageId: info.messageId, raw: info };
}

module.exports = { name, isConfigured, send };
