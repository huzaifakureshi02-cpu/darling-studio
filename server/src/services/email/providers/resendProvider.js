'use strict';

const env = require('../../../config/env');

const name = 'resend';

function isConfigured() {
  return Boolean(env.RESEND_API_KEY);
}

async function send({ to, subject, html, text, replyTo }) {
  if (!isConfigured()) throw new Error('Resend is not configured (missing RESEND_API_KEY)');

  const res = await fetch('https://api.resend.com/emails', {
    method: 'POST',
    headers: {
      Authorization: `Bearer ${env.RESEND_API_KEY}`,
      'Content-Type': 'application/json',
    },
    body: JSON.stringify({
      from: env.EMAIL_FROM,
      to: Array.isArray(to) ? to : [to],
      subject,
      html,
      text,
      ...(replyTo ? { reply_to: replyTo } : {}),
    }),
  });

  const body = await res.json().catch(() => ({}));
  if (!res.ok) {
    throw new Error(`Resend send failed (${res.status}): ${body?.message || JSON.stringify(body)}`);
  }
  return { providerMessageId: body.id, raw: body };
}

module.exports = { name, isConfigured, send };
