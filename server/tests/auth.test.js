'use strict';

const request = require('supertest');

// Mock the firebaseAdmin config module before anything requires it,
// so tests never need a real service account.
jest.mock('../src/config/firebaseAdmin', () => {
  const verifyIdToken = jest.fn();
  return {
    __mockVerifyIdToken: verifyIdToken,
    getAuth: () => ({ verifyIdToken, revokeRefreshTokens: jest.fn() }),
    getFirestore: () => null,
    isConfigured: () => true,
    admin: { firestore: { FieldValue: { serverTimestamp: () => 'ts' } } },
  };
});

const firebaseAdmin = require('../src/config/firebaseAdmin');
const createApp = require('../src/app');

describe('GET /api/auth/me', () => {
  it('rejects requests with no Authorization header', async () => {
    const app = createApp();
    const res = await request(app).get('/api/auth/me');
    expect(res.status).toBe(401);
    expect(res.body.error.code).toBe('UNAUTHORIZED');
  });

  it('rejects an invalid token', async () => {
    firebaseAdmin.__mockVerifyIdToken.mockRejectedValueOnce(new Error('bad token'));
    const app = createApp();
    const res = await request(app).get('/api/auth/me').set('Authorization', 'Bearer nope');
    expect(res.status).toBe(401);
  });

  it('returns the caller identity for a valid customer token', async () => {
    firebaseAdmin.__mockVerifyIdToken.mockResolvedValueOnce({
      uid: 'abc123',
      email: 'customer@example.com',
    });
    const app = createApp();
    const res = await request(app).get('/api/auth/me').set('Authorization', 'Bearer good');
    expect(res.status).toBe(200);
    expect(res.body).toEqual({ uid: 'abc123', email: 'customer@example.com', role: 'customer' });
  });

  it('recognizes the hardcoded admin email as role=admin', async () => {
    firebaseAdmin.__mockVerifyIdToken.mockResolvedValueOnce({
      uid: 'admin-uid',
      email: 'abdulrehman150775@gmail.com',
    });
    const app = createApp();
    const res = await request(app).get('/api/auth/me').set('Authorization', 'Bearer good');
    expect(res.body.role).toBe('admin');
  });
});

describe('GET /api/admin/audit-logs', () => {
  it('is forbidden for a non-admin user', async () => {
    firebaseAdmin.__mockVerifyIdToken.mockResolvedValueOnce({
      uid: 'abc123',
      email: 'customer@example.com',
    });
    const app = createApp();
    const res = await request(app)
      .get('/api/admin/audit-logs')
      .set('Authorization', 'Bearer good');
    expect(res.status).toBe(403);
  });
});
