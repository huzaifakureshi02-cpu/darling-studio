'use strict';

const firebaseAdmin = require('../config/firebaseAdmin');
const ApiError = require('../utils/ApiError');

const COLLECTION = 'order_timeline';

function db() {
  const fs = firebaseAdmin.getFirestore();
  if (!fs) throw ApiError.serviceUnavailable('Database is not configured yet');
  return fs;
}

/** Appends one entry to an order's timeline (flat collection, filtered by orderId — consistent with payments/audit-log). */
async function appendEntry(orderId, { type, note, actorEmail, metadata }) {
  const admin = firebaseAdmin.admin;
  await db()
    .collection(COLLECTION)
    .add({
      orderId,
      type,
      note: note || null,
      actorEmail: actorEmail || null,
      metadata: metadata || {},
      at: admin.firestore.FieldValue.serverTimestamp(),
    });
}

async function listEntries(orderId) {
  const snap = await db().collection(COLLECTION).where('orderId', '==', orderId).orderBy('at', 'asc').get();
  return snap.docs.map((d) => ({ id: d.id, ...d.data() }));
}

module.exports = { appendEntry, listEntries };
