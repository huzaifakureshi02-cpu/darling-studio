'use strict';

const { v2: cloudinary } = require('cloudinary');
const env = require('../../config/env');

let configured = false;
function ensureConfigured() {
  if (configured) return;
  cloudinary.config({
    cloud_name: env.CLOUDINARY_CLOUD_NAME,
    api_key: env.CLOUDINARY_API_KEY,
    api_secret: env.CLOUDINARY_API_SECRET,
    secure: true,
  });
  configured = true;
}

function isConfigured() {
  return Boolean(env.CLOUDINARY_CLOUD_NAME && env.CLOUDINARY_API_KEY && env.CLOUDINARY_API_SECRET);
}

// Only these — matches what the admin panel actually uploads images for.
// Keeps assets organized in the Cloudinary media library and stops an
// arbitrary folder string from being written in from the client.
const ALLOWED_FOLDERS = new Set(['products', 'categories', 'banners', 'brands', 'misc']);

function resolveFolder(folder) {
  const f = (folder || 'misc').toLowerCase();
  return ALLOWED_FOLDERS.has(f) ? f : 'misc';
}

/**
 * Uploads an image buffer to Cloudinary with automatic optimization
 * (format + quality chosen per-viewer by Cloudinary's f_auto/q_auto) and
 * an eager-generated thumbnail, so the admin panel/storefront never has
 * to do image processing itself.
 */
function uploadBuffer(buffer, { folder, originalFilename } = {}) {
  ensureConfigured();
  return new Promise((resolve, reject) => {
    const stream = cloudinary.uploader.upload_stream(
      {
        folder: `darling-studio/${resolveFolder(folder)}`,
        resource_type: 'image',
        filename_override: originalFilename,
        eager: [{ width: 300, height: 300, crop: 'fill', gravity: 'auto', fetch_format: 'auto', quality: 'auto' }],
        transformation: [{ fetch_format: 'auto', quality: 'auto' }],
      },
      (err, result) => {
        if (err) return reject(err);
        resolve({
          publicId: result.public_id,
          url: result.secure_url,
          thumbnailUrl: result.eager?.[0]?.secure_url || result.secure_url,
          width: result.width,
          height: result.height,
          format: result.format,
          bytes: result.bytes,
        });
      }
    );
    stream.end(buffer);
  });
}

async function deleteAsset(publicId) {
  ensureConfigured();
  return cloudinary.uploader.destroy(publicId, { resource_type: 'image' });
}

module.exports = { isConfigured, uploadBuffer, deleteAsset, ALLOWED_FOLDERS, resolveFolder };
