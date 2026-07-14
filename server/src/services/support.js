'use strict';

const firebaseAdmin = require('../config/firebaseAdmin');
const ApiError = require('../utils/ApiError');

const COLLECTION = 'support_tickets';

function db() {
  const fs = firebaseAdmin.getFirestore();
  if (!fs) throw ApiError.serviceUnavailable('Database is not configured yet');
  return fs;
}

/** userId is null for the public contact form (no account required). */
async function createTicket({ userId, name, email, subject, message, orderId }) {
  const admin = firebaseAdmin.admin;
  const ref = await db()
    .collection(COLLECTION)
    .add({
      userId: userId || null,
      name,
      email,
      subject,
      message,
      orderId: orderId || null,
      status: 'open',
      replies: [],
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

async function getTicket(id) {
  const snap = await db().collection(COLLECTION).doc(id).get();
  if (!snap.exists) throw ApiError.notFound('Support ticket not found');
  return { id: snap.id, ...snap.data() };
}

async function addReply(id, { fromAdmin, authorEmail, message }) {
  const admin = firebaseAdmin.admin;
  const ticket = await getTicket(id);
  const replies = [...(ticket.replies || []), { fromAdmin: Boolean(fromAdmin), authorEmail, message, at: new Date().toISOString() }];
  await db()
    .collection(COLLECTION)
    .doc(id)
    .update({ replies, status: fromAdmin ? 'awaiting-customer' : 'open', updatedAt: admin.firestore.FieldValue.serverTimestamp() });
  return ticket;
}

async function closeTicket(id) {
  const admin = firebaseAdmin.admin;
  await db().collection(COLLECTION).doc(id).update({ status: 'closed', updatedAt: admin.firestore.FieldValue.serverTimestamp() });
}

module.exports = { createTicket, listForUser, listAll, getTicket, addReply, closeTicket };
