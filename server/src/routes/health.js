'use strict';

const express = require('express');
const firebaseAdmin = require('../config/firebaseAdmin');
const asyncHandler = require('../utils/asyncHandler');
const env = require('../config/env');

const router = express.Router();

router.get(
  '/',
  asyncHandler(async (req, res) => {
    const checks = { server: 'ok' };

    const fs = firebaseAdmin.getFirestore();
    if (fs) {
      try {
        // Cheap connectivity probe — doesn't require any collection to exist
        await fs.listCollections();
        checks.firestore = 'ok';
      } catch (err) {
        checks.firestore = 'error';
      }
    } else {
      checks.firestore = 'not_configured';
    }

    checks.stripe = env.STRIPE_SECRET_KEY ? 'configured' : 'not_configured';
    checks.cloudinary = env.CLOUDINARY_API_KEY ? 'configured' : 'not_configured';
    checks.email = env.RESEND_API_KEY || env.SMTP_HOST ? 'configured' : 'not_configured';

    const healthy = checks.server === 'ok' && checks.firestore !== 'error';

    res.status(healthy ? 200 : 503).json({
      status: healthy ? 'healthy' : 'degraded',
      uptimeSeconds: Math.round(process.uptime()),
      timestamp: new Date().toISOString(),
      env: env.NODE_ENV,
      checks,
    });
  })
);

module.exports = router;
