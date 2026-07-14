'use strict';

const request = require('supertest');
const { createFakeFirestore } = require('./helpers/fakeFirestore');

const mockDb = createFakeFirestore();
const mockVerifyIdToken = jest.fn();

jest.mock('../src/config/firebaseAdmin', () => ({
  getAuth: () => ({ verifyIdToken: mockVerifyIdToken, revokeRefreshTokens: jest.fn() }),
  getFirestore: () => mockDb,
  isConfigured: () => true,
  admin: { firestore: { FieldValue: { serverTimestamp: () => 'ts' } } },
}));

jest.mock('../src/services/uploads/cloudinaryService', () => ({
  isConfigured: jest.fn(() => true),
  uploadBuffer: jest.fn(async () => ({
    publicId: 'darling-studio/products/abc123',
    url: 'https://res.cloudinary.com/demo/image/upload/v1/darling-studio/products/abc123.jpg',
    thumbnailUrl: 'https://res.cloudinary.com/demo/image/upload/c_fill,h_300,w_300/v1/darling-studio/products/abc123.jpg',
    width: 1200,
    height: 1200,
    format: 'jpg',
    bytes: 245000,
  })),
  deleteAsset: jest.fn(async () => ({ result: 'ok' })),
  resolveFolder: jest.fn((f) => f || 'misc'),
  ALLOWED_FOLDERS: new Set(['products', 'categories', 'banners', 'brands', 'misc']),
}));

// Force env.CLOUDINARY_API_KEY to look configured for these tests
jest.mock('../src/config/env', () => ({
  ...jest.requireActual('../src/config/env'),
  CLOUDINARY_API_KEY: 'test-key',
}));

const createApp = require('../src/app');
const cloudinaryService = require('../src/services/uploads/cloudinaryService');

const ADMIN = { uid: 'admin-uid', email: 'abdulrehman150775@gmail.com' };
const CUSTOMER = { uid: 'cust-1', email: 'jane@example.com' };

function authAs(user) {
  mockVerifyIdToken.mockResolvedValueOnce(user);
  return { Authorization: 'Bearer test-token' };
}

describe('POST /api/uploads/image', () => {
  const app = createApp();

  it('rejects a non-admin', async () => {
    const res = await request(app)
      .post('/api/uploads/image')
      .set(authAs(CUSTOMER))
      .attach('image', Buffer.from('fake-image-bytes'), { filename: 'photo.jpg', contentType: 'image/jpeg' });
    expect(res.status).toBe(403);
  });

  it('rejects a request with no file', async () => {
    const res = await request(app).post('/api/uploads/image').set(authAs(ADMIN)).send();
    expect(res.status).toBe(400);
  });

  it('rejects an unsupported file type', async () => {
    const res = await request(app)
      .post('/api/uploads/image')
      .set(authAs(ADMIN))
      .attach('image', Buffer.from('not an image'), { filename: 'file.txt', contentType: 'text/plain' });
    expect(res.status).toBe(400);
  });

  it('uploads a valid image and returns the Cloudinary result', async () => {
    const res = await request(app)
      .post('/api/uploads/image')
      .set(authAs(ADMIN))
      .field('folder', 'products')
      .attach('image', Buffer.from('fake-image-bytes'), { filename: 'photo.jpg', contentType: 'image/jpeg' });

    expect(res.status).toBe(201);
    expect(res.body.url).toContain('cloudinary.com');
    expect(res.body.thumbnailUrl).toBeDefined();
    expect(cloudinaryService.uploadBuffer).toHaveBeenCalled();
  });
});

describe('DELETE /api/uploads/image', () => {
  const app = createApp();

  it('rejects a non-admin', async () => {
    const res = await request(app)
      .delete('/api/uploads/image')
      .set(authAs(CUSTOMER))
      .send({ publicId: 'darling-studio/products/abc123' });
    expect(res.status).toBe(403);
  });

  it('deletes a valid asset', async () => {
    const res = await request(app)
      .delete('/api/uploads/image')
      .set(authAs(ADMIN))
      .send({ publicId: 'darling-studio/products/abc123' });
    expect(res.status).toBe(204);
    expect(cloudinaryService.deleteAsset).toHaveBeenCalledWith('darling-studio/products/abc123');
  });

  it('rejects a missing publicId', async () => {
    const res = await request(app).delete('/api/uploads/image').set(authAs(ADMIN)).send({});
    expect(res.status).toBe(400);
  });
});
