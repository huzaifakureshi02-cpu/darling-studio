'use strict';

const env = require('./config/env');
const logger = require('./utils/logger');
const sentry = require('./config/sentry');
const createApp = require('./app');
const emailWorker = require('./services/email/worker');

sentry.init();
const app = createApp();
emailWorker.start();

const server = app.listen(env.PORT, () => {
  logger.info(`[server] Darling Studio backend listening on port ${env.PORT} (${env.NODE_ENV})`);
});

function shutdown(signal) {
  logger.info(`[server] Received ${signal}, shutting down gracefully`);
  emailWorker.stop();
  server.close(() => {
    logger.info('[server] Closed all connections, exiting.');
    process.exit(0);
  });
  // Force-exit if graceful shutdown hangs
  setTimeout(() => process.exit(1), 10000).unref();
}

process.on('SIGTERM', () => shutdown('SIGTERM'));
process.on('SIGINT', () => shutdown('SIGINT'));
process.on('unhandledRejection', (reason) => {
  logger.error({ reason }, '[server] Unhandled promise rejection');
});
