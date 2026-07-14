'use strict';

/**
 * Minimal in-memory Firestore stand-in covering exactly the operations
 * this codebase uses (collection/doc get/set/update/delete, add, simple
 * equality where() chains, orderBy+limit+startAfter, runTransaction,
 * batch). Good enough to test real query/update logic without a live
 * Firebase project; not a full Firestore emulator.
 */
function createFakeFirestore() {
  const store = new Map(); // collectionName -> Map<id, data>
  let autoId = 1;
  let transactionQueue = Promise.resolve();

  function coll(name) {
    if (!store.has(name)) store.set(name, new Map());
    return store.get(name);
  }

  function docRef(collName, id) {
    return {
      id,
      async get() {
        const data = coll(collName).get(id);
        return {
          exists: data !== undefined,
          id,
          data: () => (data ? { ...data } : undefined),
        };
      },
      async set(data, opts) {
        const existing = coll(collName).get(id) || {};
        coll(collName).set(id, opts && opts.merge ? { ...existing, ...data } : { ...data });
      },
      async update(data) {
        if (!coll(collName).has(id)) throw new Error(`No document to update: ${collName}/${id}`);
        coll(collName).set(id, { ...coll(collName).get(id), ...data });
      },
      async delete() {
        coll(collName).delete(id);
      },
    };
  }

  function applyWhere(items, [field, op, value]) {
    return items.filter(([, data]) => {
      if (op === '==') return data[field] === value;
      throw new Error(`Fake Firestore: unsupported operator ${op}`);
    });
  }

  function makeQuery(collName, filters = [], order = null, limitN = null, startAfterId = null) {
    return {
      where(field, op, value) {
        return makeQuery(collName, [...filters, [field, op, value]], order, limitN, startAfterId);
      },
      orderBy(field, dir = 'asc') {
        return makeQuery(collName, filters, { field, dir }, limitN, startAfterId);
      },
      limit(n) {
        return makeQuery(collName, filters, order, n, startAfterId);
      },
      startAfter(docSnap) {
        return makeQuery(collName, filters, order, limitN, docSnap.id);
      },
      async get() {
        let items = [...coll(collName).entries()];
        for (const f of filters) items = applyWhere(items, f);
        if (order) {
          items.sort((a, b) => {
            const av = a[1][order.field];
            const bv = b[1][order.field];
            return order.dir === 'desc' ? (av < bv ? 1 : -1) : av < bv ? -1 : 1;
          });
        }
        if (startAfterId) {
          const idx = items.findIndex(([id]) => id === startAfterId);
          if (idx >= 0) items = items.slice(idx + 1);
        }
        if (limitN) items = items.slice(0, limitN);
        const docs = items.map(([id, data]) => ({ id, data: () => ({ ...data }), ref: docRef(collName, id) }));
        return { docs, empty: docs.length === 0 };
      },
    };
  }

  function collectionRef(name) {
    return {
      doc(id) {
        return docRef(name, id || String(autoId++));
      },
      async add(data) {
        const id = `auto_${autoId++}`;
        coll(name).set(id, data);
        return docRef(name, id);
      },
      where(field, op, value) {
        return makeQuery(name).where(field, op, value);
      },
      orderBy(field, dir) {
        return makeQuery(name).orderBy(field, dir);
      },
      async get() {
        return makeQuery(name).get();
      },
    };
  }

  return {
    collection: collectionRef,
    async listCollections() {
      return [...store.keys()];
    },
    async runTransaction(fn) {
      // Real Firestore uses optimistic concurrency (retry-on-conflict) to
      // give transactions atomicity. This fake instead serializes calls to
      // runTransaction — a conservative approximation that's sufficient to
      // test "no double-decrement / no oversell" behavior, though it's
      // stricter than production (which allows concurrent transactions on
      // unrelated documents).
      const tx = {
        async get(ref) {
          return ref.get();
        },
        set(ref, data, opts) {
          ref.set(data, opts);
        },
        update(ref, data) {
          ref.update(data);
        },
      };
      const run = () => fn(tx);
      const result = transactionQueue.then(run, run);
      transactionQueue = result.then(
        () => undefined,
        () => undefined
      );
      return result;
    },
    batch() {
      const ops = [];
      return {
        delete(ref) {
          ops.push(ref);
        },
        async commit() {
          for (const ref of ops) await ref.delete();
        },
      };
    },
    _dump: () => Object.fromEntries([...store.entries()].map(([k, v]) => [k, Object.fromEntries(v)])),
  };
}

module.exports = { createFakeFirestore };
