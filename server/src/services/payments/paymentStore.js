'use strict';

const firebaseAdmin = require('../../config/firebaseAdmin');
const ApiError = require('../../utils/ApiError');

const PAYMENTS_COLLECTION = 'payments';
const WEBHOOK_EVENTS_COLLECTION = 'payment_webhook_events';

function db() {
  const fs = firebaseAdmin.getFirestore();
  if (!fs) throw ApiError.serviceUnavailable('Database is not configured yet');
  return fs;
}

async function createPaymentRecord({ orderId, userId, gateway, gatewayPaymentId, amountMajor, currency, status }) {
  const admin = firebaseAdmin.admin;
  const ref = await db()
    .collection(PAYMENTS_COLLECTION)
    .add({
      orderId,
      userId: userId || null,
      gateway,
      gatewayPaymentId,
      amountMajor,
      currency,
      status,
      failureReason: null,
      createdAt: admin.firestore.FieldValue.serverTimestamp(),
      updatedAt: admin.firestore.FieldValue.serverTimestamp(),
    });
  return ref.id;
}

async function updatePaymentStatusByGatewayId(gateway, gatewayPaymentId, patch) {
  const admin = firebaseAdmin.admin;
  const snap = await db()
    .collection(PAYMENTS_COLLECTION)
    .where('gateway', '==', gateway)
    .where('gatewayPaymentId', '==', gatewayPaymentId)
    .limit(1)
    .get();
  if (snap.empty) return null;
  const docRef = snap.docs[0].ref;
  await docRef.update({ ...patch, updatedAt: admin.firestore.FieldValue.serverTimestamp() });
  return { id: docRef.id, ...snap.docs[0].data(), ...patch };
}

async function listPaymentsForOrder(orderId) {
  const snap = await db().collection(PAYMENTS_COLLECTION).where('orderId', '==', orderId).get();
  return snap.docs
    .map((d) => ({ id: d.id, ...d.data() }))
    .sort((a, b) => (b.createdAt?._seconds || 0) - (a.createdAt?._seconds || 0));
}

async function listPaymentsForUser(userId) {
  const snap = await db().collection(PAYMENTS_COLLECTION).where('userId', '==', userId).get();
  return snap.docs
    .map((d) => ({ id: d.id, ...d.data() }))
    .sort((a, b) => (b.createdAt?._seconds || 0) - (a.createdAt?._seconds || 0));
}

/**
 * Records that a webhook event id has been processed, returning false if
 * it already was (Stripe — and most gateways — can deliver the same event
 * more than once; every handler must be idempotent).
 */
async function markWebhookEventProcessed(eventId) {
  const ref = db().collection(WEBHOOK_EVENTS_COLLECTION).doc(eventId);
  const admin = firebaseAdmin.admin;
  const result = await db().runTransaction(async (tx) => {
    const snap = await tx.get(ref);
    if (snap.exists) return false;
    tx.set(ref, { processedAt: admin.firestore.FieldValue.serverTimestamp() });
    return true;
  });
  return result;
}

module.exports = {
  createPaymentRecord,
  updatePaymentStatusByGatewayId,
  listPaymentsForOrder,
  listPaymentsForUser,
  markWebhookEventProcessed,
};
