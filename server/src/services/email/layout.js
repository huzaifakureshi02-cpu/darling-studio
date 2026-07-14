'use strict';

const env = require('../../config/env');

/** Minimal HTML-escaping for values interpolated into templates. */
function esc(v) {
  return String(v ?? '').replace(/[&<>"']/g, (c) => ({
    '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;',
  }[c]));
}

/**
 * Table-based layout (the one approach that renders consistently across
 * Gmail/Outlook/Apple Mail/etc.) with inline styles throughout, since
 * email clients strip <style> blocks unpredictably. Single centered card,
 * mobile-safe via width:100%/max-width, brand pink accent.
 */
function renderLayout({ title, preheader = '', bodyHtml, ctaLabel, ctaUrl }) {
  return `<!DOCTYPE html>
<html lang="en">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>${esc(title)}</title>
</head>
<body style="margin:0;padding:0;background:#f7f1f0;font-family:-apple-system,BlinkMacSystemFont,'Segoe UI',Helvetica,Arial,sans-serif;">
  <span style="display:none;font-size:1px;color:#f7f1f0;line-height:1px;max-height:0;max-width:0;opacity:0;overflow:hidden;">${esc(preheader)}</span>
  <table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="background:#f7f1f0;padding:24px 12px;">
    <tr><td align="center">
      <table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="max-width:520px;background:#ffffff;border-radius:14px;overflow:hidden;">
        <tr><td style="background:#c9718a;padding:22px 28px;text-align:center;">
          <span style="font-family:Georgia,'Times New Roman',serif;font-size:22px;letter-spacing:.04em;color:#ffffff;">The Darling Studio</span>
        </td></tr>
        <tr><td style="padding:30px 28px;color:#3a2e2e;font-size:15px;line-height:1.6;">
          ${bodyHtml}
          ${ctaUrl ? `
          <table role="presentation" cellpadding="0" cellspacing="0" style="margin:26px auto 6px;">
            <tr><td style="border-radius:8px;background:#c9718a;">
              <a href="${esc(ctaUrl)}" style="display:inline-block;padding:12px 28px;color:#ffffff;text-decoration:none;font-size:14px;font-weight:600;border-radius:8px;">${esc(ctaLabel || 'View Details')}</a>
            </td></tr>
          </table>` : ''}
        </td></tr>
        <tr><td style="padding:18px 28px;background:#faf5f4;text-align:center;color:#9c8a89;font-size:12px;">
          The Darling Studio · This is a transactional email about your account or order.
        </td></tr>
      </table>
    </td></tr>
  </table>
</body>
</html>`;
}

/** Plain-text fallback, generated from the same body pieces most templates already have on hand. */
function toPlainText(lines) {
  return lines.filter(Boolean).join('\n\n');
}

module.exports = { renderLayout, toPlainText, esc, STOREFRONT_URL: env.STOREFRONT_URL };
