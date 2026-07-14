'use strict';

/**
 * PHASE 3 — IMAGE MANAGEMENT
 * ────────────────────────────
 * Replaces the admin panel's "paste an image URL" fields with real
 * uploads. The frontend still stores a plain URL string in Firestore
 * (imgUrl / image / bg, exactly as before) — it's just a Cloudinary URL
 * now instead of one the admin typed in, so nothing downstream (product
 * cards, category cards, banners) needs to change at all.
 */

const express = require('express');
const { z } = require('zod');
const { requireAuth, requireAdmin } = require('../middleware/auth');
const { singleImage } = require('../middleware/upload');
const asyncHandler = require('../utils/asyncHandler');
const ApiError = require('../utils/ApiError');
const env = require('../config/env');
const cloudinaryService = require('../services/uploads/cloudinaryService');
const auditLog = require('../services/auditLog');

const router = express.Router();
router.use(requireAuth, requireAdmin);

router.use((req, res, next) => {
  if (!env.CLOUDINARY_API_KEY) {
    return next(
      ApiError.serviceUnavailable(
        'Image uploads are not configured yet. Add CLOUDINARY_* env vars to enable this route.'
      )
    );
  }
  return next();
});

/**
 * POST /api/uploads/image
 * multipart/form-data: field "image" (the file), field "folder" (optional:
 * products|categories|banners|brands — falls back to "misc").
 */
router.post(
  '/image',
  singleImage('image'),
  asyncHandler(async (req, res) => {
    if (!req.file) throw ApiError.badRequest('No image file provided (expected field "image")');

    const result = await cloudinaryService.uploadBuffer(req.file.buffer, {
      folder: req.body.folder,
      originalFilename: req.file.originalname,
    });

    await auditLog.record({
      actorUid: req.user.uid,
      actorEmail: req.user.email,
      action: 'upload.image',
      target: result.publicId,
      metadata: { folder: cloudinaryService.resolveFolder(req.body.folder), bytes: result.bytes },
    });

    res.status(201).json(result);
  })
);

const deleteSchema = z.object({ publicId: z.string().min(1) });

/** DELETE /api/uploads/image  body: { publicId } */
router.delete(
  '/image',
  asyncHandler(async (req, res) => {
    const parsed = deleteSchema.safeParse(req.body);
    if (!parsed.success) throw ApiError.badRequest('Invalid request body', parsed.error.flatten());

    await cloudinaryService.deleteAsset(parsed.data.publicId);

    await auditLog.record({
      actorUid: req.user.uid,
      actorEmail: req.user.email,
      action: 'upload.delete',
      target: parsed.data.publicId,
    });

    res.status(204).end();
  })
);

module.exports = router;
