'use strict';

require('dotenv').config();

/**
 * Central place all environment variables are read from.
 * Nothing here throws on missing optional service keys — each
 * service module (Stripe, Cloudinary, Email) independently reports
 * whether it's configured, so the server always boots cleanly and
 * routes degrade to 503 "not configured" instead of crashing.
 */
const env = {
  NODE_ENV: process.env.NODE_ENV || 'development',
  PORT: Number(process.env.PORT) || 4000,
  CORS_ORIGINS: (process.env.CORS_ORIGINS || '')
    .split(',')
    .map((s) => s.trim())
    .filter(Boolean),

  FIREBASE_SERVICE_ACCOUNT_JSON: process.env.FIREBASE_SERVICE_ACCOUNT_JSON || '',
  GOOGLE_APPLICATION_CREDENTIALS: process.env.GOOGLE_APPLICATION_CREDENTIALS || '',
  FIREBASE_PROJECT_ID: process.env.FIREBASE_PROJECT_ID || '',

  STRIPE_SECRET_KEY: process.env.STRIPE_SECRET_KEY || '',
  STRIPE_WEBHOOK_SECRET: process.env.STRIPE_WEBHOOK_SECRET || '',
  STRIPE_PUBLISHABLE_KEY: process.env.STRIPE_PUBLISHABLE_KEY || '',
  // Currency Stripe charges are created in. Stripe does not support
  // merchant accounts registered in Pakistan, so this intentionally
  // defaults to USD rather than the store's PKR display currency —
  // see server/README.md "Payments" section before going live.
  PAYMENT_CURRENCY: process.env.PAYMENT_CURRENCY || 'usd',

  CLOUDINARY_CLOUD_NAME: process.env.CLOUDINARY_CLOUD_NAME || '',
  CLOUDINARY_API_KEY: process.env.CLOUDINARY_API_KEY || '',
  CLOUDINARY_API_SECRET: process.env.CLOUDINARY_API_SECRET || '',

  EMAIL_PROVIDER: process.env.EMAIL_PROVIDER || '',
  RESEND_API_KEY: process.env.RESEND_API_KEY || '',
  SMTP_HOST: process.env.SMTP_HOST || '',
  SMTP_PORT: Number(process.env.SMTP_PORT) || 587,
  SMTP_USER: process.env.SMTP_USER || '',
  SMTP_PASS: process.env.SMTP_PASS || '',
  EMAIL_FROM: process.env.EMAIL_FROM || 'The Darling Studio <no-reply@example.com>',
  // Where low-stock / newsletter-send-confirmation type admin alerts go.
  // Falls back to the store's own admin login email.
  ADMIN_NOTIFICATION_EMAIL: process.env.ADMIN_NOTIFICATION_EMAIL || 'abdulrehman150775@gmail.com',
  STOREFRONT_URL: process.env.STOREFRONT_URL || 'http://localhost:5500',

  SENTRY_DSN: process.env.SENTRY_DSN || '',
  APP_SIGNING_SECRET: process.env.APP_SIGNING_SECRET || 'dev-only-insecure-secret',

  isProduction: (process.env.NODE_ENV || 'development') === 'production',
};

if (env.isProduction && env.APP_SIGNING_SECRET === 'dev-only-insecure-secret') {
  // eslint-disable-next-line no-console
  console.warn(
    '[config] APP_SIGNING_SECRET is using the insecure default in production. Set a real secret.'
  );
}

module.exports = env;
