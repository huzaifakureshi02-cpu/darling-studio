'use strict';

const { v4: uuidv4 } = require('uuid');
const firebaseAdmin = require('../config/firebaseAdmin');
const ApiError = require('../utils/ApiError');

const COLLECTION = 'sessions';

/**
 * Firebase Auth already issues and rotates the actual refresh tokens used
 * to keep a user signed in ("Remember Me" in the existing frontend maps to
 * browserLocalPersistence vs browserSessionPersistence on the client).
 * This store adds the piece Firebase doesn't give you out of the box:
 * a visible, revocable list of *which devices* are currently signed in,
 * so a user (or admin) can see "iPhone — Karachi — last active 2h ago"
 * and kick one out.
 */

function db() {
  return firebaseAdmin.getFirestore();
}

async function recordSession({ uid, userAgent, ip }) {
  const fs = db();
  if (!fs) throw ApiError.serviceUnavailable('Session storage is not configured yet');
  const admin = firebaseAdmin.admin;
  const sessionId = uuidv4();
  await fs
    .collection(COLLECTION)
    .doc(sessionId)
    .set({
      uid,
      userAgent: userAgent || 'unknown',
      ip: ip || null,
      createdAt: admin.firestore.FieldValue.serverTimestamp(),
      lastSeenAt: admin.firestore.FieldValue.serverTimestamp(),
    });
  return sessionId;
}

async function touchSession(sessionId) {
  const fs = db();
  if (!fs || !sessionId) return;
  const admin = firebaseAdmin.admin;
  await fs
    .collection(COLLECTION)
    .doc(sessionId)
    .set({ lastSeenAt: admin.firestore.FieldValue.serverTimestamp() }, { merge: true })
    .catch(() => {});
}

async function listSessions(uid) {
  const fs = db();
  if (!fs) throw ApiError.serviceUnavailable('Session storage is not configured yet');
  const snap = await fs.collection(COLLECTION).where('uid', '==', uid).get();
  return snap.docs.map((d) => ({ id: d.id, ...d.data() }));
}

async function revokeSession(uid, sessionId) {
  const fs = db();
  if (!fs) throw ApiError.serviceUnavailable('Session storage is not configured yet');
  const ref = fs.collection(COLLECTION).doc(sessionId);
  const snap = await ref.get();
  if (!snap.exists || snap.data().uid !== uid) {
    throw ApiError.notFound('Session not found');
  }
  await ref.delete();
}

/** Revokes every refresh token for the user (forces re-login on every device) */
async function revokeAllSessions(uid) {
  const auth = firebaseAdmin.getAuth();
  const fs = db();
  if (!auth) throw ApiError.serviceUnavailable('Auth is not configured yet');
  await auth.revokeRefreshTokens(uid);
  if (fs) {
    const snap = await fs.collection(COLLECTION).where('uid', '==', uid).get();
    const batch = fs.batch();
    snap.docs.forEach((d) => batch.delete(d.ref));
    await batch.commit();
  }
}

module.exports = { recordSession, touchSession, listSessions, revokeSession, revokeAllSessions };
