'use strict';

const request = require('supertest');
const { createFakeFirestore } = require('./helpers/fakeFirestore');

const mockDb = createFakeFirestore();

jest.mock('../src/config/firebaseAdmin', () => ({
  getAuth: () => ({ verifyIdToken: jest.fn(), revokeRefreshTokens: jest.fn() }),
  getFirestore: () => mockDb,
  isConfigured: () => true,
  admin: { firestore: { FieldValue: { serverTimestamp: () => 'ts' } } },
}));

jest.mock('../src/services/payments/stripeGateway', () => ({
  name: 'stripe',
  isConfigured: jest.fn(() => true),
  createPayment: jest.fn(),
  retrievePayment: jest.fn(),
  refundPayment: jest.fn(),
  parseWebhookEvent: jest.fn(),
}));

const createApp = require('../src/app');
const stripeGateway = require('../src/services/payments/stripeGateway');

async function seedOrderAndPayment(orderId, gatewayPaymentId) {
  await mockDb.collection('orders').doc(orderId).set({ userId: 'cust-1', total: 1000 });
  await mockDb.collection('payments').add({
    orderId,
    userId: 'cust-1',
    gateway: 'stripe',
    gatewayPaymentId,
    amountMajor: 1000,
    currency: 'usd',
    status: 'created',
  });
}

describe('POST /api/payments/webhook/stripe', () => {
  const app = createApp();

  it('rejects a request with no stripe-signature header', async () => {
    const res = await request(app)
      .post('/api/payments/webhook/stripe')
      .set('Content-Type', 'application/json')
      .send(Buffer.from('{}'));
    expect(res.status).toBe(400);
  });

  it('rejects an event that fails signature verification', async () => {
    stripeGateway.parseWebhookEvent.mockImplementationOnce(() => {
      throw new Error('No signatures found matching the expected signature');
    });
    const res = await request(app)
      .post('/api/payments/webhook/stripe')
      .set('Content-Type', 'application/json')
      .set('stripe-signature', 'bad-sig')
      .send(Buffer.from('{}'));
    expect(res.status).toBe(400);
  });

  it('marks the matching payment + order succeeded on a valid succeeded event', async () => {
    await seedOrderAndPayment('order-7', 'pi_order-7');
    stripeGateway.parseWebhookEvent.mockReturnValueOnce({
      type: 'payment_intent.succeeded',
      gatewayPaymentId: 'pi_order-7',
      status: 'succeeded',
      raw: { id: 'evt_1' },
    });

    const res = await request(app)
      .post('/api/payments/webhook/stripe')
      .set('Content-Type', 'application/json')
      .set('stripe-signature', 'good-sig')
      .send(Buffer.from('{}'));

    expect(res.status).toBe(200);
    expect(res.body.duplicate).toBe(false);

    const orderSnap = await mockDb.collection('orders').doc('order-7').get();
    expect(orderSnap.data().paymentStatus).toBe('succeeded');
  });

  it('ignores a duplicate delivery of the same event id', async () => {
    await seedOrderAndPayment('order-8', 'pi_order-8');
    stripeGateway.parseWebhookEvent.mockReturnValue({
      type: 'payment_intent.succeeded',
      gatewayPaymentId: 'pi_order-8',
      status: 'succeeded',
      raw: { id: 'evt_dupe' },
    });

    const first = await request(app)
      .post('/api/payments/webhook/stripe')
      .set('Content-Type', 'application/json')
      .set('stripe-signature', 'sig')
      .send(Buffer.from('{}'));
    const second = await request(app)
      .post('/api/payments/webhook/stripe')
      .set('Content-Type', 'application/json')
      .set('stripe-signature', 'sig')
      .send(Buffer.from('{}'));

    expect(first.body.duplicate).toBe(false);
    expect(second.body.duplicate).toBe(true);
  });
});
