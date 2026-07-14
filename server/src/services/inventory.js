'use strict';

const firebaseAdmin = require('../config/firebaseAdmin');
const ApiError = require('../utils/ApiError');

const PRODUCTS_COLLECTION = 'products';

function db() {
  const fs = firebaseAdmin.getFirestore();
  if (!fs) throw ApiError.serviceUnavailable('Database is not configured yet');
  return fs;
}

/**
 * Decrements stock for every line item in an order, inside a single
 * Firestore transaction — either every item has enough stock and all of
 * them get decremented, or none do. This is the check that never
 * existed before: two customers buying the last item at the same moment
 * previously could both succeed. Now the second one gets a clear 409
 * instead of an oversold order.
 *
 * Idempotent: if this order's stock was already reserved, does nothing
 * (safe to call more than once, e.g. a retried request).
 */
async function reserveStockForOrder(order, orderId) {
  const fs = db();
  const admin = firebaseAdmin.admin;
  const items = order.items || [];
  if (!items.length) return { reserved: false, reason: 'no-items' };

  return fs.runTransaction(async (tx) => {
    const orderRef = fs.collection('orders').doc(orderId);
    const orderSnap = await tx.get(orderRef);
    if (orderSnap.exists && orderSnap.data().stockReserved) {
      return { reserved: false, reason: 'already-reserved' };
    }

    // Read every referenced product first (Firestore transactions require
    // all reads before any writes).
    const productRefs = items.map((i) => fs.collection(PRODUCTS_COLLECTION).doc(i.pid));
    const productSnaps = await Promise.all(productRefs.map((ref) => tx.get(ref)));

    const insufficient = [];
    productSnaps.forEach((snap, i) => {
      const item = items[i];
      const stock = snap.exists ? snap.data().stock || 0 : 0;
      if (!snap.exists || stock < item.qty) {
        insufficient.push({ pid: item.pid, name: item.name, requested: item.qty, available: stock });
      }
    });

    if (insufficient.length) {
      const err = ApiError.conflict('Some items in this order are no longer available in the requested quantity');
      err.details = { insufficient };
      throw err;
    }

    productSnaps.forEach((snap, i) => {
      const item = items[i];
      tx.update(productRefs[i], { stock: (snap.data().stock || 0) - item.qty });
    });
    tx.set(orderRef, { stockReserved: true, stockReservedAt: admin.firestore.FieldValue.serverTimestamp() }, { merge: true });

    return { reserved: true };
  });
}

/**
 * Restores stock for an order (cancellation, failed payment after
 * reservation, or a full refund). Idempotent via `stockRestored`.
 */
async function restockOrder(order, orderId) {
  const fs = db();
  const admin = firebaseAdmin.admin;
  const items = order.items || [];
  if (!items.length) return { restocked: false, reason: 'no-items' };

  return fs.runTransaction(async (tx) => {
    const orderRef = fs.collection('orders').doc(orderId);
    const orderSnap = await tx.get(orderRef);
    const data = orderSnap.exists ? orderSnap.data() : {};
    if (!data.stockReserved || data.stockRestored) {
      return { restocked: false, reason: !data.stockReserved ? 'never-reserved' : 'already-restored' };
    }

    const productRefs = items.map((i) => fs.collection(PRODUCTS_COLLECTION).doc(i.pid));
    const productSnaps = await Promise.all(productRefs.map((ref) => tx.get(ref)));

    productSnaps.forEach((snap, i) => {
      const item = items[i];
      if (!snap.exists) return; // product was deleted since — nothing to restock
      tx.update(productRefs[i], { stock: (snap.data().stock || 0) + item.qty });
    });
    tx.set(orderRef, { stockRestored: true, stockRestoredAt: admin.firestore.FieldValue.serverTimestamp() }, { merge: true });

    return { restocked: true };
  });
}

module.exports = { reserveStockForOrder, restockOrder };
