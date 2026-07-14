'use strict';

const request = require('supertest');
const createApp = require('../src/app');

describe('GET /api/health', () => {
  const app = createApp();

  it('responds with a body describing each subsystem, even with nothing configured', async () => {
    const res = await request(app).get('/api/health');
    expect([200, 503]).toContain(res.status);
    expect(res.body.status).toMatch(/healthy|degraded/);
    expect(res.body.checks).toEqual(
      expect.objectContaining({
        server: 'ok',
        firestore: expect.any(String),
        stripe: expect.any(String),
        cloudinary: expect.any(String),
        email: expect.any(String),
      })
    );
  });
});

describe('GET /', () => {
  it('returns basic server identity', async () => {
    const app = createApp();
    const res = await request(app).get('/');
    expect(res.status).toBe(200);
    expect(res.body.name).toBe('darling-studio-server');
  });
});

describe('unknown route', () => {
  it('returns a structured 404', async () => {
    const app = createApp();
    const res = await request(app).get('/api/does-not-exist');
    expect(res.status).toBe(404);
    expect(res.body.error.code).toBe('NOT_FOUND');
  });
});
