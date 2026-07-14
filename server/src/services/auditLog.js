'use strict';

const firebaseAdmin = require('../config/firebaseAdmin');
const logger = require('../utils/logger');

const COLLECTION = 'audit_logs';

/**
 * Records an admin (or system) action for accountability.
 * Never throws — a logging failure should not break the calling request.
 */
async function record({ actorUid, actorEmail, action, target, metadata }) {
  const db = firebaseAdmin.getFirestore();
  if (!db) {
    logger.warn({ action, target }, '[auditLog] Firestore not configured, skipping persist');
    return null;
  }
  try {
    const admin = firebaseAdmin.admin;
    const ref = await db.collection(COLLECTION).add({
      actorUid: actorUid || null,
      actorEmail: actorEmail || null,
      action,
      target: target || null,
      metadata: metadata || {},
      createdAt: admin.firestore.FieldValue.serverTimestamp(),
    });
    return ref.id;
  } catch (err) {
    logger.error({ err, action }, '[auditLog] Failed to write audit log entry');
    return null;
  }
}

async function list({ limit = 50, cursor } = {}) {
  const db = firebaseAdmin.getFirestore();
  if (!db) return { items: [], nextCursor: null };

  let q = db.collection(COLLECTION).orderBy('createdAt', 'desc').limit(limit);
  if (cursor) {
    const cursorDoc = await db.collection(COLLECTION).doc(cursor).get();
    if (cursorDoc.exists) q = q.startAfter(cursorDoc);
  }
  const snap = await q.get();
  const items = snap.docs.map((d) => ({ id: d.id, ...d.data() }));
  const nextCursor = items.length === limit ? items[items.length - 1].id : null;
  return { items, nextCursor };
}

module.exports = { record, list };
