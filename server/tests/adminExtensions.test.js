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

jest.mock('../src/services/payments/stripeGateway', () => ({
  name: 'stripe',
  isConfigured: jest.fn(() => true),
  createPayment: jest.fn(),
  parseWebhookEvent: jest.fn(),
  retrievePayment: jest.fn(),
  refundPayment: jest.fn(async () => ({ refundId: 're_1', status: 'refunded', raw: {} })),
}));

const createApp = require('../src/app');

const CUSTOMER = { uid: 'cust-1', email: 'jane@example.com' };
const ADMIN = { uid: 'admin-uid', email: 'abdulrehman150775@gmail.com' };

function authAs(user) {
  mockVerifyIdToken.mockResolvedValueOnce(user);
  return { Authorization: 'Bearer test-token' };
}

describe('Admin return-request review', () => {
  const app = createApp();

  async function seedReturnRequest(orderId) {
    await mockDb.collection('orders').doc(orderId).set({
      userId: CUSTOMER.uid, customerName: 'Jane', email: CUSTOMER.email, total: 1000, status: 'delivered',
      paymentIntentId: 'pi_1', paymentGateway: 'stripe',
    });
    const res = await request(app)
      .post(`/api/orders/${orderId}/return-request`)
      .set(authAs(CUSTOMER))
      .send({ reason: 'Wrong size' });
    return res.body.id;
  }

  it('is admin-only', async () => {
    const res = await request(app).get('/api/admin/return-requests').set(authAs(CUSTOMER));
    expect(res.status).toBe(403);
  });

  it('lists pending requests for admin', async () => {
    await seedReturnRequest('order-r1');
    const res = await request(app).get('/api/admin/return-requests').set(authAs(ADMIN));
    expect(res.status).toBe(200);
    expect(res.body.items.some((r) => r.orderId === 'order-r1')).toBe(true);
  });

  it('approves a request and can auto-refund', async () => {
    const id = await seedReturnRequest('order-r2');
    const res = await request(app)
      .post(`/api/admin/return-requests/${id}/decision`)
      .set(authAs(ADMIN))
      .send({ decision: 'approved', refund: true });
    expect(res.status).toBe(200);
    expect(res.body.refund.refundId).toBe('re_1');
  });

  it('rejects deciding on an already-decided request', async () => {
    const id = await seedReturnRequest('order-r3');
    await request(app).post(`/api/admin/return-requests/${id}/decision`).set(authAs(ADMIN)).send({ decision: 'rejected' });
    const res = await request(app)
      .post(`/api/admin/return-requests/${id}/decision`)
      .set(authAs(ADMIN))
      .send({ decision: 'approved' });
    expect(res.status).toBe(409);
  });
});

describe('Support tickets', () => {
  const app = createApp();

  it('accepts a public contact-form submission with no auth', async () => {
    const res = await request(app)
      .post('/api/support/contact')
      .send({ name: 'Guest', email: 'guest@example.com', subject: 'Question', message: 'Hi there' });
    expect(res.status).toBe(201);
  });

  it('rejects an invalid contact-form submission', async () => {
    const res = await request(app).post('/api/support/contact').send({ name: 'Guest' });
    expect(res.status).toBe(400);
  });

  it('lets a signed-in customer open and list their own tickets', async () => {
    await request(app).post('/api/support/tickets').set(authAs(CUSTOMER)).send({ subject: 'Help', message: 'Need help' });
    const res = await request(app).get('/api/support/tickets').set(authAs(CUSTOMER));
    expect(res.status).toBe(200);
    expect(res.body.items.length).toBeGreaterThan(0);
  });

  it('admin can list all tickets and reply', async () => {
    const listRes = await request(app).get('/api/admin/support/tickets').set(authAs(ADMIN));
    expect(listRes.status).toBe(200);
    const ticketId = listRes.body.items[0].id;
    const replyRes = await request(app)
      .post(`/api/admin/support/tickets/${ticketId}/reply`)
      .set(authAs(ADMIN))
      .send({ message: 'We can help with that' });
    expect(replyRes.status).toBe(201);
  });

  it('non-admin cannot list all tickets', async () => {
    const res = await request(app).get('/api/admin/support/tickets').set(authAs(CUSTOMER));
    expect(res.status).toBe(403);
  });
});

describe('Newsletter subscriber management', () => {
  const app = createApp();

  it('is admin-only', async () => {
    const res = await request(app).get('/api/admin/newsletter/subscribers').set(authAs(CUSTOMER));
    expect(res.status).toBe(403);
  });

  it('lists and removes subscribers', async () => {
    const doc = await mockDb.collection('newsletter').add({ email: 'sub@example.com' });
    const listRes = await request(app).get('/api/admin/newsletter/subscribers').set(authAs(ADMIN));
    expect(listRes.status).toBe(200);
    expect(listRes.body.items.some((s) => s.email === 'sub@example.com')).toBe(true);

    const delRes = await request(app).delete(`/api/admin/newsletter/subscribers/${doc.id}`).set(authAs(ADMIN));
    expect(delRes.status).toBe(204);
  });
});
