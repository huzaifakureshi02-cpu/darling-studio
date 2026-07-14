'use strict';

const firebaseAdmin = require('../config/firebaseAdmin');
const ApiError = require('../utils/ApiError');

const COLLECTION = 'orders';

function db() {
  const fs = firebaseAdmin.getFirestore();
  if (!fs) throw ApiError.serviceUnavailable('Database is not configured yet');
  return fs;
}

async function getOrder(orderId) {
  const snap = await db().collection(COLLECTION).doc(orderId).get();
  if (!snap.exists) throw ApiError.notFound('Order not found');
  return { id: snap.id, ...snap.data() };
}

/**
 * Updates payment-related fields only. Deliberately never touches
 * `status` (fulfillment status: pending/confirmed/packed/shipped/...),
 * which the existing admin panel owns — this is a separate `paymentStatus`
 * field so the two can't collide.
 */
async function updateOrderPayment(orderId, patch) {
  const admin = firebaseAdmin.admin;
  await db()
    .collection(COLLECTION)
    .doc(orderId)
    .update({ ...patch, paymentUpdatedAt: admin.firestore.FieldValue.serverTimestamp() });
}

function assertOwnerOrAdmin(order, user) {
  if (user.isAdmin) return;
  if (order.userId && order.userId === user.uid) return;
  throw ApiError.forbidden('You do not have access to this order');
}

module.exports = { getOrder, updateOrderPayment, assertOwnerOrAdmin, COLLECTION };
