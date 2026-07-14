'use strict';

const logger = require('../../utils/logger');
const queue = require('./queue');
const templates = require('./templates');
const providers = require('./providers');

const POLL_INTERVAL_MS = 15_000;
let timer = null;

async function deliver(item) {
  const provider = providers.getProvider();
  if (!provider) throw new Error('No email provider configured');
  const { subject, html, text } = templates.render(item.type, item.data || {});
  return provider.send({ to: item.to, subject, html, text, replyTo: item.replyTo });
}

async function tick() {
  try {
    const { processed } = await queue.processPending({ sendFn: deliver });
    if (processed > 0) logger.info({ processed }, '[emailWorker] Processed queue batch');
  } catch (err) {
    logger.error({ err }, '[emailWorker] Tick failed');
  }
}

/** Starts the background polling worker. No-op if already running. */
function start() {
  if (timer) return;
  timer = setInterval(tick, POLL_INTERVAL_MS);
  timer.unref?.(); // don't keep the process alive just for this
  logger.info('[emailWorker] Started (polling every %dms)', POLL_INTERVAL_MS);
}

function stop() {
  if (timer) clearInterval(timer);
  timer = null;
}

module.exports = { start, stop, tick, deliver };
