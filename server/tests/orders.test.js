'use strict';

const request = require('supertest');
const { createFakeFirestore } = require('./helpers/fakeFirestore');

const mockDb = createFakeFirestore();
const mockVerifyIdToken = jest.fn();

jest.mock('../src/config/firebaseAdmin', () => ({
  getAuth: () => ({ verifyIdToken: mockVerifyIdToken, revokeRefreshTokens: jest.fn() }),
  getFirestore: () => mockDb,
  isConfigured: () => true,
  admin: { firestore: { FieldValue: { serverTimestamp: () => ({ _seconds: Math.floor(Date.now() / 1000) }) } } },
}));

const createApp = require('../src/app');

const CUSTOMER = { uid: 'cust-1', email: 'jane@example.com' };
const OTHER = { uid: 'cust-2', email: 'other@example.com' };

function authAs(user) {
  mockVerifyIdToken.mockResolvedValueOnce(user);
  return { Authorization: 'Bearer test-token' };
}

async function seedProduct(id, stock) {
  await mockDb.collection('products').doc(id).set({ name: `Product ${id}`, stock });
}

async function seedOrder(id, overrides = {}) {
  await mockDb.collection('orders').doc(id).set({
    userId: CUSTOMER.uid,
    customerName: 'Jane',
    email: CUSTOMER.email,
    total: 3000,
    status: 'pending',
    items: [{ pid: 'p1', name: 'Item', size: 'M', color: 'Pink', qty: 1, price: 3000 }],
    ...overrides,
  });
}

describe('POST /api/orders/:orderId/place', () => {
  const app = createApp();

  it('rejects a stranger placing someone else\'s order', async () => {
    await seedProduct('p1', 10);
    await seedOrder('order-1');
    const res = await request(app).post('/api/orders/order-1/place').set(authAs(OTHER));
    expect(res.status).toBe(403);
  });

  it('reserves stock and returns 200 for the owner', async () => {
    await seedProduct('p1', 10);
    await seedOrder('order-2');
    const res = await request(app).post('/api/orders/order-2/place').set(authAs(CUSTOMER));
    expect(res.status).toBe(200);
    expect(res.body.reserved).toBe(true);
    expect((await mockDb.collection('products').doc('p1').get()).data().stock).toBe(9);
  });

  it('returns 409 with details when stock is insufficient', async () => {
    await seedProduct('p1', 0);
    await seedOrder('order-3');
    const res = await request(app).post('/api/orders/order-3/place').set(authAs(CUSTOMER));
    expect(res.status).toBe(409);
  });
});

describe('GET /api/orders/:orderId/timeline', () => {
  it('lists timeline entries after placing an order', async () => {
    await seedProduct('p1', 10);
    await seedOrder('order-4');
    const app = createApp();
    await request(app).post('/api/orders/order-4/place').set(authAs(CUSTOMER));
    const res = await request(app).get('/api/orders/order-4/timeline').set(authAs(CUSTOMER));
    expect(res.status).toBe(200);
    expect(res.body.entries.length).toBeGreaterThan(0);
  });
});

describe('POST /api/orders/:orderId/cancel', () => {
  const app = createApp();

  it('cancels and restocks a reserved order', async () => {
    await seedProduct('p1', 10);
    await seedOrder('order-5');
    await request(app).post('/api/orders/order-5/place').set(authAs(CUSTOMER));
    expect((await mockDb.collection('products').doc('p1').get()).data().stock).toBe(9);

    const res = await request(app).post('/api/orders/order-5/cancel').set(authAs(CUSTOMER));
    expect(res.status).toBe(200);
    expect(res.body.restocked).toBe(true);
    expect((await mockDb.collection('products').doc('p1').get()).data().stock).toBe(10);
  });

  it('rejects cancelling an already-delivered order', async () => {
    await seedOrder('order-6', { status: 'delivered' });
    const res = await request(app).post('/api/orders/order-6/cancel').set(authAs(CUSTOMER));
    expect(res.status).toBe(409);
  });
});

describe('GET /api/orders/:orderId/invoice', () => {
  it('returns a PDF for the order owner', async () => {
    await seedOrder('order-7');
    const app = createApp();
    const res = await request(app).get('/api/orders/order-7/invoice').set(authAs(CUSTOMER));
    expect(res.status).toBe(200);
    expect(res.headers['content-type']).toBe('application/pdf');
    expect(res.body.length).toBeGreaterThan(100); // real PDF bytes, not empty
    expect(res.body.slice(0, 4).toString()).toBe('%PDF'); // valid PDF header
  });

  it('rejects a non-owner, non-admin', async () => {
    await seedOrder('order-8');
    const app = createApp();
    const res = await request(app).get('/api/orders/order-8/invoice').set(authAs(OTHER));
    expect(res.status).toBe(403);
  });
});

describe('POST /api/orders/:orderId/return-request', () => {
  const app = createApp();

  it('rejects a return request for a non-delivered order', async () => {
    await seedOrder('order-9', { status: 'shipped' });
    const res = await request(app)
      .post('/api/orders/order-9/return-request')
      .set(authAs(CUSTOMER))
      .send({ reason: 'Wrong size' });
    expect(res.status).toBe(400);
  });

  it('accepts a return request for a delivered order', async () => {
    await seedOrder('order-10', { status: 'delivered' });
    const res = await request(app)
      .post('/api/orders/order-10/return-request')
      .set(authAs(CUSTOMER))
      .send({ reason: 'Wrong size' });
    expect(res.status).toBe(201);
  });

  it('rejects a second pending return request for the same order', async () => {
    await seedOrder('order-11', { status: 'delivered' });
    await request(app).post('/api/orders/order-11/return-request').set(authAs(CUSTOMER)).send({ reason: 'Wrong item' });
    const res = await request(app)
      .post('/api/orders/order-11/return-request')
      .set(authAs(CUSTOMER))
      .send({ reason: 'Changed mind' });
    expect(res.status).toBe(409);
  });
});
