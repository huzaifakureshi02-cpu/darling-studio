'use strict';

const { createFakeFirestore } = require('./helpers/fakeFirestore');

const mockDb = createFakeFirestore();

jest.mock('../src/config/firebaseAdmin', () => ({
  getAuth: () => ({ verifyIdToken: jest.fn(), revokeRefreshTokens: jest.fn() }),
  getFirestore: () => mockDb,
  isConfigured: () => true,
  admin: { firestore: { FieldValue: { serverTimestamp: () => ({ _seconds: Math.floor(Date.now() / 1000) }) } } },
}));

const inventory = require('../src/services/inventory');

async function seedProduct(id, stock) {
  await mockDb.collection('products').doc(id).set({ name: `Product ${id}`, stock });
}

describe('inventory.reserveStockForOrder', () => {
  it('decrements stock for every line item when all are available', async () => {
    await seedProduct('p1', 10);
    await seedProduct('p2', 5);
    const order = { items: [{ pid: 'p1', qty: 2, name: 'P1' }, { pid: 'p2', qty: 1, name: 'P2' }] };

    const result = await inventory.reserveStockForOrder(order, 'order-A');
    expect(result.reserved).toBe(true);

    expect((await mockDb.collection('products').doc('p1').get()).data().stock).toBe(8);
    expect((await mockDb.collection('products').doc('p2').get()).data().stock).toBe(4);
  });

  it('rejects the whole order (no partial decrement) if any item is short on stock', async () => {
    await seedProduct('p3', 10);
    await seedProduct('p4', 1); // only 1 left
    const order = { items: [{ pid: 'p3', qty: 2, name: 'P3' }, { pid: 'p4', qty: 5, name: 'P4' }] };

    await expect(inventory.reserveStockForOrder(order, 'order-B')).rejects.toThrow(/no longer available/);

    // p3 must NOT have been decremented, even though it had enough stock —
    // this is the "all or nothing" guarantee.
    expect((await mockDb.collection('products').doc('p3').get()).data().stock).toBe(10);
  });

  it('is idempotent — calling twice for the same order does not double-decrement', async () => {
    await seedProduct('p5', 10);
    const order = { items: [{ pid: 'p5', qty: 3, name: 'P5' }] };

    await inventory.reserveStockForOrder(order, 'order-C');
    const second = await inventory.reserveStockForOrder(order, 'order-C');

    expect(second.reserved).toBe(false);
    expect((await mockDb.collection('products').doc('p5').get()).data().stock).toBe(7);
  });

  it('prevents overselling when two orders race for the last item', async () => {
    await seedProduct('p6', 1);
    const orderA = { items: [{ pid: 'p6', qty: 1, name: 'P6' }] };
    const orderB = { items: [{ pid: 'p6', qty: 1, name: 'P6' }] };

    const results = await Promise.allSettled([
      inventory.reserveStockForOrder(orderA, 'order-D'),
      inventory.reserveStockForOrder(orderB, 'order-E'),
    ]);

    const fulfilled = results.filter((r) => r.status === 'fulfilled' && r.value.reserved);
    const rejected = results.filter((r) => r.status === 'rejected');
    expect(fulfilled.length).toBe(1);
    expect(rejected.length).toBe(1);
    expect((await mockDb.collection('products').doc('p6').get()).data().stock).toBe(0);
  });
});

describe('inventory.restockOrder', () => {
  it('restores stock only for orders that were actually reserved', async () => {
    await seedProduct('p7', 10);
    const order = { items: [{ pid: 'p7', qty: 4, name: 'P7' }] };
    await inventory.reserveStockForOrder(order, 'order-F');

    const result = await inventory.restockOrder(order, 'order-F');
    expect(result.restocked).toBe(true);
    expect((await mockDb.collection('products').doc('p7').get()).data().stock).toBe(10);
  });

  it('is idempotent — restocking twice does not double-add stock', async () => {
    await seedProduct('p8', 10);
    const order = { items: [{ pid: 'p8', qty: 2, name: 'P8' }] };
    await inventory.reserveStockForOrder(order, 'order-G');

    await inventory.restockOrder(order, 'order-G');
    const second = await inventory.restockOrder(order, 'order-G');

    expect(second.restocked).toBe(false);
    expect((await mockDb.collection('products').doc('p8').get()).data().stock).toBe(10);
  });

  it('does nothing for an order whose stock was never reserved', async () => {
    const order = { items: [{ pid: 'nonexistent', qty: 1, name: 'X' }] };
    const result = await inventory.restockOrder(order, 'order-never-reserved');
    expect(result.restocked).toBe(false);
    expect(result.reason).toBe('never-reserved');
  });
});
