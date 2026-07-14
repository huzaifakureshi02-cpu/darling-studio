'use strict';

const request = require('supertest');
const { createFakeFirestore } = require('./helpers/fakeFirestore');

const mockDb = createFakeFirestore();
const mockVerifyIdToken = jest.fn();

jest.mock('../src/config/firebaseAdmin', () => ({
  getAuth: () => ({ verifyIdToken: mockVerifyIdToken, revokeRefreshTokens: jest.fn() }),
  getFirestore: () => mockDb,
  isConfigured: () => true,
  admin: {
    firestore: {
      FieldValue: { serverTimestamp: () => ({ _seconds: Math.floor(Date.now() / 1000) }) },
      Timestamp: { fromMillis: (ms) => ({ toDate: () => new Date(ms) }) },
    },
  },
}));

jest.mock('../src/services/email/providers', () => ({
  isConfigured: jest.fn(() => true),
  getProvider: jest.fn(() => ({ name: 'mock', isConfigured: () => true, send: jest.fn() })),
}));

const createApp = require('../src/app');

const ADMIN = { uid: 'admin-uid', email: 'abdulrehman150775@gmail.com' };
const CUSTOMER = { uid: 'cust-1', email: 'jane@example.com' };

function authAs(user) {
  mockVerifyIdToken.mockResolvedValueOnce(user);
  return { Authorization: 'Bearer test-token' };
}

async function seedOrder(id, overrides = {}) {
  await mockDb.collection('orders').doc(id).set({ userId: CUSTOMER.uid, customerName: 'Jane', total: 2000, email: CUSTOMER.email, ...overrides });
}

describe('POST /api/email/welcome', () => {
  it('requires auth', async () => {
    const app = createApp();
    const res = await request(app).post('/api/email/welcome').send({});
    expect(res.status).toBe(401);
  });

  it('queues a welcome email for the calling user', async () => {
    const app = createApp();
    const res = await request(app).post('/api/email/welcome').set(authAs(CUSTOMER)).send({ name: 'Jane' });
    expect(res.status).toBe(202);
    expect(res.body.queued).toBe(true);
  });
});

describe('POST /api/email/order-placed', () => {
  const app = createApp();

  it('rejects a customer emailing for someone else\'s order', async () => {
    await seedOrder('order-9', { userId: 'someone-else' });
    const res = await request(app).post('/api/email/order-placed').set(authAs(CUSTOMER)).send({ orderId: 'order-9' });
    expect(res.status).toBe(403);
  });

  it('queues for the order owner', async () => {
    await seedOrder('order-10');
    const res = await request(app).post('/api/email/order-placed').set(authAs(CUSTOMER)).send({ orderId: 'order-10' });
    expect(res.status).toBe(202);
  });
});

describe('POST /api/email/order-status', () => {
  it('is admin-only', async () => {
    await seedOrder('order-11');
    const app = createApp();
    const res = await request(app)
      .post('/api/email/order-status')
      .set(authAs(CUSTOMER))
      .send({ orderId: 'order-11', status: 'shipped' });
    expect(res.status).toBe(403);
  });

  it('lets an admin trigger a status-change email', async () => {
    await seedOrder('order-12');
    const app = createApp();
    const res = await request(app)
      .post('/api/email/order-status')
      .set(authAs(ADMIN))
      .send({ orderId: 'order-12', status: 'shipped' });
    expect(res.status).toBe(202);
  });
});

describe('POST /api/email/newsletter', () => {
  it('is admin-only', async () => {
    const app = createApp();
    const res = await request(app)
      .post('/api/email/newsletter')
      .set(authAs(CUSTOMER))
      .send({ subject: 'Hi', contentHtml: '<p>hi</p>' });
    expect(res.status).toBe(403);
  });

  it('reports zero queued when there are no subscribers', async () => {
    const app = createApp();
    const res = await request(app)
      .post('/api/email/newsletter')
      .set(authAs(ADMIN))
      .send({ subject: 'Hi', contentHtml: '<p>hi</p>' });
    expect(res.status).toBe(200);
    expect(res.body.queued).toBe(0);
  });

  it('queues one email per subscriber', async () => {
    await mockDb.collection('newsletter').add({ email: 'sub1@example.com' });
    await mockDb.collection('newsletter').add({ email: 'sub2@example.com' });
    const app = createApp();
    const res = await request(app)
      .post('/api/email/newsletter')
      .set(authAs(ADMIN))
      .send({ subject: 'Hi', contentHtml: '<p>hi</p>' });
    expect(res.status).toBe(202);
    expect(res.body.queued).toBe(2);
  });
});

describe('GET /api/email/queue', () => {
  it('is admin-only', async () => {
    const app = createApp();
    const res = await request(app).get('/api/email/queue').set(authAs(CUSTOMER));
    expect(res.status).toBe(403);
  });
});
