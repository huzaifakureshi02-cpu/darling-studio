# Darling Studio — Backend

Node/Express service that sits alongside the existing static frontend
(`../index.html`, `../js/app.js`) and Firestore database. It does **not**
replace Firebase Auth or Firestore — it adds the pieces a static,
client-only app can't safely do itself: verified payments, server-side
file uploads, transactional email, audit logging, and rate limiting.

## Why a separate server, and why Firestore stays

The frontend currently talks to Firestore directly from the browser using
the Firebase client SDK, with a hardcoded admin email check for authorization.
That's fine for reads and low-stakes writes, but it's not safe for money
(processing card payments, verifying webhooks), for secrets (Stripe/Cloudinary
API keys must never reach the browser), or for anything that needs a
trusted "yes this really happened" record (audit logs, payment status).
This server is where those live. Firestore remains the single source of
truth for products, orders, carts, etc. — the server reads/writes it too,
using the Firebase **Admin** SDK (trusted, server-side), rather than
migrating to a new database.

## Quick start

```bash
cd server
npm install
cp .env.example .env
# .env works empty — the server boots with everything except
# Firebase-auth-dependent routes returns 503 until configured.
npm run dev
```

Visit `http://localhost:4000/api/health` — it reports the status of every
subsystem (Firestore, Stripe, Cloudinary, email) so you always know what's
wired up and what isn't.

## Getting Firebase Admin credentials (needed for anything auth-related)

1. Firebase Console → your `darling-studio` project → Project Settings →
   Service Accounts → **Generate new private key**.
2. Paste the downloaded JSON's contents as a single line into
   `FIREBASE_SERVICE_ACCOUNT_JSON` in `.env` (raw JSON or base64, both work).
3. Restart the server — `/api/health` should now show `"firestore": "ok"`.

This does **not** change how customers or the admin log in — they still use
Firebase Auth in the browser exactly as today. The server just verifies the
ID token they already get from that flow (`Authorization: Bearer <idToken>`).

## What's implemented (Phase 1 — foundation)

- Express app with helmet, CORS allowlist, JSON body parsing, structured
  (pino) request logging.
- `requireAuth` / `requireAdmin` middleware — verifies Firebase ID tokens
  server-side; recognizes the same admin email the frontend already checks.
- Tiered rate limiting (`publicLimiter`, `authLimiter`, `paymentLimiter`).
- Centralized error handling with a consistent `{ error: { code, message } }`
  shape.
- `/api/auth/me` — server-verified identity/role check.
- `/api/auth/session*` — device/session tracking (Firestore `sessions`
  collection) and "sign out everywhere" (revokes Firebase refresh tokens).
- `/api/admin/audit-logs` — admin action log, backed by Firestore
  `audit_logs` collection, ready for other routes to write into via
  `src/services/auditLog.js`.
- `/api/health` — reports per-subsystem status; used for uptime monitoring.
- Jest + Supertest test suite (`npm test`) covering the above, with Firebase
  Admin mocked so tests never need real credentials. GitHub Actions CI runs
  it on every push/PR (`.github/workflows/backend-ci.yml`).

## Payments (Phase 2)

Gateway-agnostic architecture — Stripe is implemented; PayFast/JazzCash/Easypaisa
slot in later by adding one file. See `src/services/payments/`:

- `gateway.js` — the interface every gateway implements, and the canonical
  status enum (`created`/`processing`/`succeeded`/`failed`/`refunded`/`partially_refunded`)
  the rest of the app uses, so it never needs to know which gateway processed a payment.
- `stripeGateway.js` — the Stripe implementation.
- `registry.js` — add a gateway here once it's implemented; routes never change.
- `paymentService.js` — orchestration: start payment, handle webhook (idempotent),
  retry, refund, history.
- `paymentStore.js` — Firestore `payments` collection (transaction records) +
  `payment_webhook_events` collection (dedupes webhook retries by event id).
- `../orders.js` — reads/writes the *existing* `orders` collection the frontend
  already uses, adding `paymentStatus`/`paymentGateway`/`paymentIntentId`/`currency`
  fields without touching the fulfillment `status` field the admin panel owns.

### ⚠️ Currency — read this before enabling card payments

The storefront prices everything in **PKR**. Stripe does not currently support
merchant accounts registered in Pakistan, and by default this backend creates
Stripe charges in **USD** (`PAYMENT_CURRENCY` env var). Because of that mismatch,
the frontend's "Pay by Card" option only appears when `GET /api/payments/config`
reports a `currency` that matches the store's own `CONFIG.CURRENCY` (`js/app.js`) —
so there is no path where a PKR-priced order gets silently charged as if the
number were USD. Concretely, this means:

- Out of the box, Stripe card payment stays **hidden** in the UI even once you
  add API keys, because `usd` ≠ `PKR`.
- To actually enable it, either (a) register the Stripe account under an
  entity in a Stripe-supported country and price that flow in a currency
  Stripe supports for that account, or (b) confirm Stripe now supports your
  situation and set `PAYMENT_CURRENCY=pkr` — but verify with Stripe directly
  first, since currency support depends on your account's country.
- For everyday PKR transactions in Pakistan, JazzCash/Easypaisa/PayFast(PK)
  are the realistic path — same `gateway.js` interface, not yet implemented.

### Webhook setup

1. `stripe listen --forward-to localhost:4000/api/payments/webhook/stripe` (Stripe CLI, for local dev), or configure the endpoint in the Stripe Dashboard for production.
2. Copy the signing secret it gives you into `STRIPE_WEBHOOK_SECRET`.
3. The webhook route is mounted with a raw body parser (`app.js`) — signature verification needs the exact bytes Stripe sent, so don't put anything ahead of it that re-serializes the body.

### Endpoints

- `GET /api/payments/config` — public; publishable key + which gateways/currency are live.
- `POST /api/payments/intent` — `{ orderId, gateway? }`, auth required, owner or admin.
- `POST /api/payments/webhook/stripe` — Stripe only, signature-verified, idempotent.
- `GET /api/payments/order/:orderId` / `GET /api/payments/history` — payment records.
- `POST /api/payments/:orderId/retry` — restart a failed/unpaid payment.
- `POST /api/payments/:orderId/refund` — admin-only, full or partial.

## Image management (Phase 3)

`src/services/uploads/cloudinaryService.js` — uploads a buffer straight to
Cloudinary (no temp files on disk; `multer` uses in-memory storage), with
automatic format/quality optimization (`f_auto`/`q_auto`) and an eager
300×300 thumbnail generated at upload time. `src/middleware/upload.js`
validates file type (JPEG/PNG/WebP/GIF only) and size (8MB max) before
anything reaches Cloudinary.

### Endpoints (admin-only)

- `POST /api/uploads/image` — multipart form, field `image` (file) + `folder`
  (`products`/`categories`/`banners`/`brands`, defaults to `misc`). Returns
  `{ url, thumbnailUrl, publicId, width, height, format, bytes }`.
- `DELETE /api/uploads/image` — `{ publicId }`, removes the asset from Cloudinary.

### Frontend

`js/app.js` has a reusable `ImageUploader` module — a drag-and-drop zone
with an upload progress bar that, on success, fills in the *same* URL
field the admin panel already used (`ap-img`, `cat-image`, `ec-image`,
`bn-img`). Nothing about how products/categories/banners are saved
changed — they still just read a URL string out of a field; that string
is a Cloudinary URL now instead of a manually pasted one. If the backend
isn't running or Cloudinary isn't configured, the upload zone just won't
successfully upload — the URL field still works as a manual fallback.

## Transactional email (Phase 4)

`src/services/email/` — a durable, Firestore-backed queue (no Redis
required) with retry/backoff, HTML templates for every trigger the spec
asked for, and a background worker.

- `providers/` — `resendProvider.js` (plain `fetch`, no SDK) and
  `smtpProvider.js` (nodemailer). `providers/index.js` prefers Resend,
  falls back to SMTP, or is forced via `EMAIL_PROVIDER=resend|smtp`.
- `layout.js` + `templates.js` — one shared responsive HTML layout
  (table-based, inline styles — the one approach that survives Gmail/
  Outlook/Apple Mail stripping `<style>` blocks) and a generator per
  trigger: `welcome`, `order-placed`, `payment-successful`,
  `order-status-update` (covers confirmed/packed/shipped/out-for-delivery/
  delivered/cancelled via one template + a status→copy map), `refund-initiated`,
  `low-stock-alert`, `newsletter`, `promotional`.
- `queue.js` — `email_queue` Firestore collection. Enqueueing never
  throws (a queueing failure shouldn't break checkout). Failed sends
  retry up to 5 times with exponential backoff (30s → 1hr) before being
  marked `failed`.
- `worker.js` — polls the queue every 15s and delivers due, pending
  emails. Started in `index.js`, stopped on graceful shutdown.
- `index.js` (service) — the high-level functions everything else calls:
  `sendWelcome`, `sendOrderPlaced`, `sendPaymentSuccessful`,
  `sendOrderStatusUpdate`, `sendRefundInitiated`, `sendLowStockAlert`,
  `sendNewsletter`, `sendPromotional`.

### What triggers automatically vs. what the frontend calls

Payment-successful and refund-initiated emails are queued directly inside
`paymentService.js` — no frontend involvement needed, since those events
are already backend-owned (webhook, refund endpoint).

Order-placed, order-status-change, welcome, and low-stock are triggered
by the **frontend** calling a small endpoint right after the action it's
already doing (checkout, admin status dropdown, signup, product save) —
see `js/app.js`'s `Email` module. This project intentionally doesn't use
Firebase Cloud Functions (a Firestore `onWrite` trigger would be the
"purer" way to catch every order/status change server-side, including
ones made directly against Firestore), since the chosen architecture is
"Firestore stays as-is, Node server sits alongside it." If you later find
order-status emails aren't firing (e.g. because something writes to
Firestore directly, bypassing the admin panel), that's the sign to add a
Cloud Function for this specific trigger.

### Endpoints

- `POST /api/email/welcome` — auth required; emails the calling user.
- `POST /api/email/order-placed` — `{ orderId }`, owner or admin.
- `POST /api/email/order-status` — `{ orderId, status }`, admin only.
- `POST /api/email/low-stock` — `{ productId, name, stock, sku? }`, admin only.
- `POST /api/email/newsletter` — `{ subject, contentHtml, kind?, headline?, ctaLabel?, ctaUrl? }`,
  admin only. Sends to every address in the existing `newsletter` Firestore
  collection (the one the storefront's footer signup form already writes to).
- `GET /api/email/queue` — admin only; recent queue items for debugging delivery.

### Frontend

`js/app.js`'s `Email` module wraps these endpoints and is called
fire-and-forget (`.catch(() => {})`) from: signup (welcome), checkout
(order-placed), the admin order-status dropdown (status-change), and
product save when stock drops to ≤5 (low-stock). A new **Newsletter**
tab in the admin panel composes and sends newsletter/promotional emails
to subscribers. None of these block the underlying action if email isn't
configured — checkout, signup, and admin edits all work identically
either way.

## Inventory correctness, invoices, timeline, returns, support (Phase 6)

This phase closes real gaps the original static app had — most
importantly, **there was previously no stock check at all**: two
customers could both "successfully" buy the last unit of something.

### Stock reservation

`src/services/inventory.js` — `reserveStockForOrder` decrements stock for
every line item in a single Firestore transaction: either every item has
enough stock and all of them get decremented, or none do (a clear `409`
with which items are short, instead of an oversold order). `restockOrder`
reverses it (cancellation, failed payment, full refund) and is idempotent.
Both are called from `POST /api/orders/:orderId/place` — see below.

### Order lifecycle endpoints (`src/routes/orders.js`)

The order document is still created by the frontend writing straight to
Firestore, exactly as before — these are what the frontend calls
immediately after that succeeds:

- `POST /:orderId/place` — reserves stock, records the first timeline
  entry, queues the order-placed email. Idempotent.
- `POST /:orderId/cancel` — customer self-service cancellation; restocks.
- `GET /:orderId/timeline` — persisted history (`order_timeline` Firestore
  collection) of every placement/status-change/payment/refund/return event.
- `GET /:orderId/invoice` — generates and streams a PDF invoice
  (`src/services/invoice/pdfInvoice.js`, built with `pdfkit` — no external
  service, no temp files).
- `POST /:orderId/return-request` — customer requests a return for a
  delivered order (one pending request per order at a time).

Restocking also happens automatically on a failed payment webhook and on
a full refund — see `paymentService.js`.

### Returns & support (`src/services/returns.js`, `src/services/support.js`)

Admin-side review lives in `src/routes/admin.js`:
`GET/POST /admin/return-requests*` (approve — optionally auto-refunding
via the existing Stripe flow — or reject) and
`GET/POST /admin/support/tickets*` (list, reply, close). The public
contact form (`POST /api/support/contact`, no auth) and a signed-in
customer's own tickets (`src/routes/support.js`) both feed into the same
`support_tickets` collection.

### Newsletter subscriber management

`GET/DELETE /admin/newsletter/subscribers` — list and remove entries from
the existing `newsletter` Firestore collection (the one the storefront's
footer signup form already writes to).

### Error monitoring

`src/config/sentry.js` — opt-in via `SENTRY_DSN`. Every 5xx error also
gets reported to Sentry if configured; nothing changes if it's not (the
app never requires this to run).

### Frontend

`js/app.js`'s `Orders` module wraps the endpoints above. Checkout now
calls `Orders.place()` right after creating the order (blocks only on a
genuine out-of-stock 409; any other backend hiccup doesn't block COD/
WhatsApp checkout, matching how every other Phase 2-4 integration
degrades). Customer self-cancel now goes through `Orders.cancel()` first
(restocks correctly) with a fallback to the old direct Firestore write if
the backend isn't reachable. Profile → Orders gets an Invoice download
button and a Return Request button on delivered orders. The Contact Us
page gets a real working form. Three new admin tabs: **Returns**,
**Support**, and subscriber management inside the existing **Newsletter**
tab.

## Testing (Phase 5)

76 Jest/Supertest tests across every service and route, including real
correctness tests for the trickiest part — concurrent stock reservation
(`tests/inventory.test.js` proves two simultaneous "buy the last one"
requests can't both succeed). Firebase Admin is mocked with an in-memory
Firestore stand-in (`tests/helpers/fakeFirestore.js`) that serializes
transactions to approximate Firestore's atomicity guarantee, so tests
never need real credentials.

`e2e/` has real Playwright browser tests (not API tests — actual clicking
through the UI) for the core shopping flow, using the app's built-in
`LocalDB` fallback so no Firebase project is needed to run them. Browser
binaries couldn't be downloaded in the sandbox this was built in
(network-restricted), so these are verified to be syntactically correct
and discoverable (`npx playwright test --list` finds all 5), but not
actually run end-to-end yet — see `e2e/README.md` for the honest status
and how to run them for real.

## What's next: deployment (Phase 7)

Every application feature from the original spec is implemented. What's
left is genuinely yours to do — creating real accounts (Stripe,
Cloudinary, a hosting provider) and deploying. See `DEPLOYMENT.md` at the
repo root for a full guide and checklist, and `Dockerfile` in this folder
for a production-ready container build.

## Project layout

```
server/
  src/
    config/         env loading, Firebase Admin init, Sentry
    middleware/      auth, rate limiting, upload validation, error handling
    routes/           health, auth, admin, payments (+webhook), uploads,
                       email, orders, support — one file per resource
    services/
      payments/         gateway interface, Stripe, registry, orchestration
      uploads/           Cloudinary
      email/             providers (Resend/SMTP), templates, queue, worker
      invoice/            PDF generation
      inventory.js        stock reservation/restock (transactional)
      orderTimeline.js    persisted per-order event history
      orders.js           reads/writes the existing orders collection
      returns.js          return/refund requests
      support.js          support tickets
      newsletter.js       subscriber management
      auditLog.js, sessionStore.js
    utils/            logger, ApiError, asyncHandler
    app.js            Express app assembly (exported for tests)
    index.js          process entrypoint (listen, graceful shutdown)
  tests/              Jest + Supertest (76 tests)
  Dockerfile          production container build
e2e/                  Playwright browser tests (see e2e/README.md)
```

## Deploying

See `DEPLOYMENT.md` at the repo root for the full guide, checklist, and
`Dockerfile` usage. Short version: any Node 18+ host works (Render,
Railway, Fly.io, Cloud Run, or a VPS with the included `Dockerfile`) —
set the env vars from `.env.example`, point `CORS_ORIGINS` at your real
frontend domain, set `NODE_ENV=production`.
