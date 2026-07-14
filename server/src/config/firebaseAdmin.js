'use strict';

const admin = require('firebase-admin');
const env = require('./env');
const logger = require('../utils/logger');

let app = null;

function parseServiceAccount() {
  if (!env.FIREBASE_SERVICE_ACCOUNT_JSON) return null;
  const raw = env.FIREBASE_SERVICE_ACCOUNT_JSON.trim();
  try {
    // Accept either raw JSON or base64-encoded JSON
    const jsonStr = raw.startsWith('{') ? raw : Buffer.from(raw, 'base64').toString('utf8');
    return JSON.parse(jsonStr);
  } catch (err) {
    logger.error({ err }, '[firebaseAdmin] Failed to parse FIREBASE_SERVICE_ACCOUNT_JSON');
    return null;
  }
}

function init() {
  if (app) return app;

  try {
    const serviceAccount = parseServiceAccount();
    if (serviceAccount) {
      app = admin.initializeApp({
        credential: admin.credential.cert(serviceAccount),
        projectId: serviceAccount.project_id || env.FIREBASE_PROJECT_ID,
      });
      logger.info('[firebaseAdmin] Initialized with service account JSON');
    } else if (env.GOOGLE_APPLICATION_CREDENTIALS) {
      app = admin.initializeApp({
        credential: admin.credential.applicationDefault(),
        projectId: env.FIREBASE_PROJECT_ID,
      });
      logger.info('[firebaseAdmin] Initialized with application default credentials');
    } else {
      logger.warn(
        '[firebaseAdmin] No credentials configured (FIREBASE_SERVICE_ACCOUNT_JSON / GOOGLE_APPLICATION_CREDENTIALS). ' +
          'Auth-dependent routes will respond 503 until this is set up.'
      );
      return null;
    }
  } catch (err) {
    logger.error({ err }, '[firebaseAdmin] Initialization failed');
    app = null;
  }

  return app;
}

function isConfigured() {
  return init() !== null;
}

function getAuth() {
  const a = init();
  if (!a) return null;
  return admin.auth(a);
}

function getFirestore() {
  const a = init();
  if (!a) return null;
  return admin.firestore(a);
}

module.exports = { init, isConfigured, getAuth, getFirestore, admin };
