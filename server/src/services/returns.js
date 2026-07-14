'use strict';

const firebaseAdmin = require('../config/firebaseAdmin');
const ApiError = require('../utils/ApiError');

const COLLECTION = 'return_requests';
const STATUSES = ['requested', 'approved', 'rejected', 'completed'];

function db() {
  const fs = firebaseAdmin.getFirestore();
  if (!fs) throw ApiError.serviceUnavailable('Database is not configured yet');
  return fs;
}

async function createRequest({ orderId, userId, reason, items }) {
  const admin = firebaseAdmin.admin;
  const fs = db();

  // One open request per order at a time — stops duplicate submissions.
  const existing = await fs.collection(COLLECTION).where('orderId', '==', orderId).where('status', '==', 'requested').limit(1).get();
  if (!existing.empty) {
    throw ApiError.conflict('A return request for this order is already pending review');
  }

  const ref = await fs.collection(COLLECTION).add({
    orderId,
    userId,
    reason,
    items: items || [],
    status: 'requested',
    createdAt: admin.firestore.FieldValue.serverTimestamp(),
    updatedAt: admin.firestore.FieldValue.serverTimestamp(),
  });
  return ref.id;
}

async function listForUser(userId) {
  const snap = await db().collection(COLLECTION).where('userId', '==', userId).get();
  return snap.docs.map((d) => ({ id: d.id, ...d.data() }));
}

async function listAll({ status } = {}) {
  let q = db().collection(COLLECTION);
  if (status) q = q.where('status', '==', status);
  const snap = await q.get();
  return snap.docs.map((d) => ({ id: d.id, ...d.data() }));
}

async function getRequest(id) {
  const snap = await db().collection(COLLECTION).doc(id).get();
  if (!snap.exists) throw ApiError.notFound('Return request not found');
  return { id: snap.id, ...snap.data() };
}

async function updateStatus(id, status, extra = {}) {
  if (!STATUSES.includes(status)) throw ApiError.badRequest(`Invalid status: ${status}`);
  const admin = firebaseAdmin.admin;
  await db()
    .collection(COLLECTION)
    .doc(id)
    .update({ status, ...extra, updatedAt: admin.firestore.FieldValue.serverTimestamp() });
}

module.exports = { createRequest, listForUser, listAll, getRequest, updateStatus, STATUSES };
