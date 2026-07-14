'use strict';

const multer = require('multer');
const ApiError = require('../utils/ApiError');

const MAX_FILE_BYTES = 8 * 1024 * 1024; // 8MB — generous for a product photo, small enough to block abuse
const ALLOWED_MIME_TYPES = new Set(['image/jpeg', 'image/png', 'image/webp', 'image/gif']);

const upload = multer({
  storage: multer.memoryStorage(), // never touches disk — goes straight to Cloudinary
  limits: { fileSize: MAX_FILE_BYTES, files: 1 },
  fileFilter(req, file, cb) {
    if (!ALLOWED_MIME_TYPES.has(file.mimetype)) {
      return cb(ApiError.badRequest(`Unsupported image type: ${file.mimetype}. Use JPEG, PNG, WebP, or GIF.`));
    }
    cb(null, true);
  },
});

/** Wraps multer's single-file middleware so its errors go through our standard error shape. */
function singleImage(fieldName) {
  const mw = upload.single(fieldName);
  return (req, res, next) => {
    mw(req, res, (err) => {
      if (!err) return next();
      if (err instanceof ApiError) return next(err);
      if (err.code === 'LIMIT_FILE_SIZE') {
        return next(ApiError.badRequest(`Image too large — max ${MAX_FILE_BYTES / 1024 / 1024}MB.`));
      }
      return next(ApiError.badRequest(err.message || 'Upload failed'));
    });
  };
}

module.exports = { singleImage, MAX_FILE_BYTES, ALLOWED_MIME_TYPES };
