'use strict';

const express = require('express');
const cors = require('cors');
const helmet = require('helmet');
const pinoHttp = require('pino-http');

const env = require('./config/env');
const logger = require('./utils/logger');
const { publicLimiter } = require('./middleware/rateLimit');
const { notFoundHandler, errorHandler } = require('./middleware/errorHandler');

const healthRoute = require('./routes/health');
const authRoute = require('./routes/auth');
const adminRoute = require('./routes/admin');
const paymentsRoute = require('./routes/payments');
const paymentsWebhookRoute = require('./routes/paymentsWebhook');
const uploadsRoute = require('./routes/uploads');
const emailRoute = require('./routes/email');
const ordersRoute = require('./routes/orders');
const supportRoute = require('./routes/support');

function createApp() {
  const app = express();

  app.disable('x-powered-by');
  app.set('trust proxy', 1); // needed for correct req.ip / rate limiting behind a reverse proxy

  app.use(helmet());
  app.use(
    cors({
      origin(origin, callback) {
        // Allow non-browser requests (no Origin header, e.g. curl/health checks)
        if (!origin) return callback(null, true);
        if (env.CORS_ORIGINS.length === 0 || env.CORS_ORIGINS.includes(origin)) {
          return callback(null, true);
        }
        return callback(new Error(`Origin ${origin} is not allowed by CORS`));
      },
      credentials: true,
    })
  );
  app.use(pinoHttp({ logger, autoLogging: !env.isProduction ? { ignore: () => true } : true }));
  app.use(publicLimiter);

  // Stripe webhook needs the exact raw request bytes for signature
  // verification, so it's mounted with express.raw() BEFORE the global
  // express.json() below — this must stay ahead of that line.
  app.use(
    '/api/payments/webhook',
    express.raw({ type: 'application/json', limit: '1mb' }),
    paymentsWebhookRoute
  );

  app.use(express.json({ limit: '1mb' }));

  app.get('/', (req, res) => {
    res.json({ name: 'darling-studio-server', status: 'ok' });
  });

  app.use('/api/health', healthRoute);
  app.use('/api/auth', authRoute);
  app.use('/api/admin', adminRoute);
  app.use('/api/payments', paymentsRoute);
  app.use('/api/uploads', uploadsRoute);
  app.use('/api/email', emailRoute);
  app.use('/api/orders', ordersRoute);
  app.use('/api/support', supportRoute);

  app.use(notFoundHandler);
  app.use(errorHandler);

  return app;
}

module.exports = createApp;
