'use strict';

const firebaseAdmin = require('../../config/firebaseAdmin');
const logger = require('../../utils/logger');

const COLLECTION = 'email_queue';
const MAX_ATTEMPTS = 5;
// Exponential-ish backoff so a transient provider outage doesn't hammer it.
const BACKOFF_MS = [30_000, 2 * 60_000, 10 * 60_000, 30 * 60_000, 60 * 60_000];

function db() {
  return firebaseAdmin.getFirestore();
}

/**
 * Enqueues an email for background delivery. Never throws — a queueing
 * failure shouldn't break the request that triggered it (e.g. checkout);
 * it logs and returns null instead.
 */
async function enqueue({ type, to, data, replyTo }) {
  const fs = db();
  if (!fs) {
    logger.warn({ type }, '[emailQueue] Firestore not configured, dropping email');
    return null;
  }
  const admin = firebaseAdmin.admin;
  try {
    const ref = await fs.collection(COLLECTION).add({
      type,
      to,
      data,
      replyTo: replyTo || null,
      status: 'pending',
      attempts: 0,
      lastError: null,
      createdAt: admin.firestore.FieldValue.serverTimestamp(),
      nextAttemptAt: admin.firestore.FieldValue.serverTimestamp(),
    });
    return ref.id;
  } catch (err) {
    logger.error({ err, type }, '[emailQueue] Failed to enqueue email');
    return null;
  }
}

/**
 * Processes up to `batchSize` due, pending emails. Called on an interval
 * by the worker, and directly by tests. Each send is independent — one
 * failure doesn't stop the rest of the batch.
 */
async function processPending({ batchSize = 10, sendFn } = {}) {
  const fs = db();
  if (!fs) return { processed: 0 };
  const admin = firebaseAdmin.admin;

  const now = new Date();
  const snap = await fs
    .collection(COLLECTION)
    .where('status', '==', 'pending')
    .limit(batchSize)
    .get();

  let processed = 0;
  for (const doc of snap.docs) {
    const item = doc.data();
    const nextAttemptAt = item.nextAttemptAt?.toDate ? item.nextAttemptAt.toDate() : new Date(0);
    if (nextAttemptAt > now) continue; // not due yet (backoff)

    processed += 1;
    try {
      // eslint-disable-next-line no-await-in-loop
      await sendFn(item);
      // eslint-disable-next-line no-await-in-loop
      await doc.ref.update({ status: 'sent', sentAt: admin.firestore.FieldValue.serverTimestamp() });
    } catch (err) {
      const attempts = (item.attempts || 0) + 1;
      const failed = attempts >= MAX_ATTEMPTS;
      const delay = BACKOFF_MS[Math.min(attempts - 1, BACKOFF_MS.length - 1)];
      // eslint-disable-next-line no-await-in-loop
      await doc.ref.update({
        attempts,
        status: failed ? 'failed' : 'pending',
        lastError: String(err.message || err),
        nextAttemptAt: admin.firestore.Timestamp.fromMillis(Date.now() + delay),
      });
      logger.warn({ err, type: item.type, attempts, failed }, '[emailQueue] Send failed');
    }
  }
  return { processed };
}

async function listRecent({ limit = 50 } = {}) {
  const fs = db();
  if (!fs) return [];
  const snap = await fs.collection(COLLECTION).orderBy('createdAt', 'desc').limit(limit).get();
  return snap.docs.map((d) => ({ id: d.id, ...d.data() }));
}

module.exports = { enqueue, processPending, listRecent, COLLECTION, MAX_ATTEMPTS };
