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

jest.mock('../src/services/payments/stripeGateway', () => ({
  name: 'stripe',
  isConfigured: jest.fn(() => true),
  createPayment: jest.fn(async ({ order, amountMajor, currency }) => ({
    gatewayPaymentId: `pi_${order.id}`,
    clientSecret: `pi_${order.id}_secret`,
    raw: { amountMajor, currency },
  })),
  parseWebhookEvent: jest.fn(),
  retrievePayment: jest.fn(),
  refundPayment: jest.fn(async ({ gatewayPaymentId }) => ({
    refundId: `re_${gatewayPaymentId}`,
    status: 'refunded',
    raw: {},
  })),
}));

const createApp = require('../src/app');
const stripeGateway = require('../src/services/payments/stripeGateway');

const CUSTOMER = { uid: 'cust-1', email: 'jane@example.com' };
const OTHER_CUSTOMER = { uid: 'cust-2', email: 'other@example.com' };
const ADMIN = { uid: 'admin-uid', email: 'abdulrehman150775@gmail.com' };

function authAs(user) {
  mockVerifyIdToken.mockResolvedValueOnce(user);
  return { Authorization: 'Bearer test-token' };
}

async function seedOrder(id, overrides = {}) {
  await mockDb
    .collection('orders')
    .doc(id)
    .set({ userId: CUSTOMER.uid, total: 2500, customerName: 'Jane', ...overrides });
}

describe('POST /api/payments/intent', () => {
  const app = createApp();

  it('creates a payment intent for the order owner and updates order + payment records', async () => {
    await seedOrder('order-1');
    const res = await request(app)
      .post('/api/payments/intent')
      .set(authAs(CUSTOMER))
      .send({ orderId: 'order-1' });

    expect(res.status).toBe(201);
    expect(res.body.clientSecret).toBe('pi_order-1_secret');

    const orderSnap = await mockDb.collection('orders').doc('order-1').get();
    expect(orderSnap.data().paymentStatus).toBe('created');
    expect(orderSnap.data().paymentIntentId).toBe('pi_order-1');
  });

  it('rejects a customer starting payment on someone else\'s order', async () => {
    await seedOrder('order-2');
    const res = await request(app)
      .post('/api/payments/intent')
      .set(authAs(OTHER_CUSTOMER))
      .send({ orderId: 'order-2' });
    expect(res.status).toBe(403);
  });

  it('returns 503 when the gateway is not configured', async () => {
    stripeGateway.isConfigured.mockReturnValueOnce(false);
    await seedOrder('order-3');
    const res = await request(app)
      .post('/api/payments/intent')
      .set(authAs(CUSTOMER))
      .send({ orderId: 'order-3' });
    expect(res.status).toBe(503);
  });

  it('rejects a missing orderId with 400', async () => {
    const res = await request(app).post('/api/payments/intent').set(authAs(CUSTOMER)).send({});
    expect(res.status).toBe(400);
  });
});

describe('POST /api/payments/:orderId/refund', () => {
  const app = createApp();

  it('is forbidden for a non-admin', async () => {
    await seedOrder('order-4', { paymentIntentId: 'pi_order-4', paymentGateway: 'stripe' });
    const res = await request(app).post('/api/payments/order-4/refund').set(authAs(CUSTOMER)).send({});
    expect(res.status).toBe(403);
  });

  it('lets an admin refund a paid order', async () => {
    await seedOrder('order-5', { paymentIntentId: 'pi_order-5', paymentGateway: 'stripe' });
    const res = await request(app).post('/api/payments/order-5/refund').set(authAs(ADMIN)).send({});
    expect(res.status).toBe(200);
    expect(res.body.refundId).toBe('re_pi_order-5');

    const orderSnap = await mockDb.collection('orders').doc('order-5').get();
    expect(orderSnap.data().paymentStatus).toBe('refunded');
  });

  it('rejects refunding an order with no payment on it', async () => {
    await seedOrder('order-6');
    const res = await request(app).post('/api/payments/order-6/refund').set(authAs(ADMIN)).send({});
    expect(res.status).toBe(400);
  });
});

describe('GET /api/payments/config', () => {
  it('is public and reports gateway availability', async () => {
    const app = createApp();
    const res = await request(app).get('/api/payments/config');
    expect(res.status).toBe(200);
    expect(res.body.gateways).toEqual(expect.arrayContaining([expect.objectContaining({ name: 'stripe' })]));
  });
});
