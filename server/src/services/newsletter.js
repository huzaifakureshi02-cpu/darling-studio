'use strict';

const firebaseAdmin = require('../config/firebaseAdmin');
const ApiError = require('../utils/ApiError');

const COLLECTION = 'newsletter';

function db() {
  const fs = firebaseAdmin.getFirestore();
  if (!fs) throw ApiError.serviceUnavailable('Database is not configured yet');
  return fs;
}

async function listSubscribers() {
  const snap = await db().collection(COLLECTION).get();
  return snap.docs.map((d) => ({ id: d.id, ...d.data() }));
}

async function removeSubscriber(id) {
  await db().collection(COLLECTION).doc(id).delete();
}

module.exports = { listSubscribers, removeSubscriber };
