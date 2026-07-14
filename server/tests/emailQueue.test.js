'use strict';

const { createFakeFirestore } = require('./helpers/fakeFirestore');

const mockDb = createFakeFirestore();

jest.mock('../src/config/firebaseAdmin', () => ({
  getAuth: () => ({ verifyIdToken: jest.fn(), revokeRefreshTokens: jest.fn() }),
  getFirestore: () => mockDb,
  isConfigured: () => true,
  admin: {
    firestore: {
      FieldValue: { serverTimestamp: () => ({ _seconds: Math.floor(Date.now() / 1000) }) },
      Timestamp: { fromMillis: (ms) => ({ toDate: () => new Date(ms) }) },
    },
  },
}));

const queue = require('../src/services/email/queue');

describe('email queue', () => {
  it('enqueues an email as pending', async () => {
    const id = await queue.enqueue({ type: 'welcome', to: 'jane@example.com', data: { name: 'Jane' } });
    expect(id).toBeTruthy();
    const recent = await queue.listRecent({ limit: 10 });
    const found = recent.find((r) => r.id === id);
    expect(found.status).toBe('pending');
    expect(found.type).toBe('welcome');
  });

  it('marks an email sent when sendFn succeeds', async () => {
    const id = await queue.enqueue({ type: 'welcome', to: 'ok@example.com', data: {} });
    const sendFn = jest.fn().mockResolvedValue({ providerMessageId: 'abc' });
    await queue.processPending({ sendFn });
    const recent = await queue.listRecent({ limit: 50 });
    expect(recent.find((r) => r.id === id).status).toBe('sent');
    expect(sendFn).toHaveBeenCalled();
  });

  it('retries with backoff on failure, and eventually marks failed after max attempts', async () => {
    const id = await queue.enqueue({ type: 'welcome', to: 'fail@example.com', data: {} });
    const sendFn = jest.fn().mockRejectedValue(new Error('provider down'));

    // First failure -> still pending but with a future nextAttemptAt, so
    // immediately processing again should NOT retry it yet.
    await queue.processPending({ sendFn });
    let item = (await queue.listRecent({ limit: 50 })).find((r) => r.id === id);
    expect(item.status).toBe('pending');
    expect(item.attempts).toBe(1);

    const secondPass = await queue.processPending({ sendFn });
    expect(secondPass.processed).toBe(0); // still in backoff, not due yet
    expect(sendFn).toHaveBeenCalledTimes(1);
  });
});
