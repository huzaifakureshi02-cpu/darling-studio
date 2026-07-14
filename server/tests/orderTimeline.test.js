'use strict';

const { createFakeFirestore } = require('./helpers/fakeFirestore');

const mockDb = createFakeFirestore();

jest.mock('../src/config/firebaseAdmin', () => ({
  getAuth: () => ({ verifyIdToken: jest.fn(), revokeRefreshTokens: jest.fn() }),
  getFirestore: () => mockDb,
  isConfigured: () => true,
  admin: { firestore: { FieldValue: { serverTimestamp: () => ({ _seconds: Math.floor(Date.now() / 1000) }) } } },
}));

const timeline = require('../src/services/orderTimeline');

describe('orderTimeline', () => {
  it('appends and lists entries in chronological order', async () => {
    await timeline.appendEntry('order-1', { type: 'placed', note: 'Order placed' });
    await timeline.appendEntry('order-1', { type: 'status-change', note: 'Status changed to confirmed' });
    await timeline.appendEntry('order-2', { type: 'placed', note: 'Different order' });

    const entries = await timeline.listEntries('order-1');
    expect(entries).toHaveLength(2);
    expect(entries[0].type).toBe('placed');
    expect(entries[1].type).toBe('status-change');
    expect(entries.every((e) => e.orderId === 'order-1')).toBe(true);
  });

  it('returns an empty list for an order with no entries', async () => {
    const entries = await timeline.listEntries('order-nonexistent');
    expect(entries).toEqual([]);
  });
});
