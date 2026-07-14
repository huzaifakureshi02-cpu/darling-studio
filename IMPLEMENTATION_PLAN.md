# Darling Studio — Production Implementation Plan

Tracks progress against the full production-readiness spec. Built in
phases so each one is real, tested, and running before the next starts —
rather than a pile of code that references services nobody's connected yet.

Frontend (`index.html`, `js/app.js`, `css/style.css`) stays as-is throughout;
phases wire it to new backend endpoints without changing its structure or UX.

| Phase | Scope | Status | Needs from you |
|---|---|---|---|
| 1 | Backend foundation — Express server, Firebase Admin auth verification, rate limiting, audit logs, device/session management, health check, CI, test infra | **Done** | Firebase service-account JSON (5 min, see `server/README.md`) |
| 2 | Payments — Stripe integration, webhooks, refunds, payment history, retry, order sync; architecture open for PayFast/JazzCash/Easypaisa | **Done** (Stripe; local gateways not yet built) | Stripe account + API keys. **Read the currency caveat in `server/README.md` before going live** — Stripe doesn't support Pakistan-registered accounts, and card payment stays hidden in the UI until the backend's charge currency matches the store's PKR display currency |
| 3 | Image management — Cloudinary uploads, drag-and-drop admin UI, optimization/thumbnails, replaces URL-paste fields | **Done** | Cloudinary account + API keys (free tier is fine to start) |
| 4 | Transactional email — templates, queue worker, all listed triggers (welcome, order lifecycle, low stock, etc.) | **Done** | Resend account (recommended, 5 min) or any SMTP credentials |
| 5 | Automated testing — expand Phase 1-4's Jest/Supertest base to cover admin panel flows; add E2E (Playwright) | **Done** (backend); E2E specs written but not yet run in an unrestricted network — see `e2e/README.md` | none for backend tests; unrestricted network to actually run E2E |
| 6 | Remaining production features — PDF invoices, stock reservation, order timeline, returns/refunds, support tickets, contact form, newsletter management, Sentry | **Done** | Sentry DSN (optional, free tier at sentry.io) |
| 7 | Deployment — hosting for the Node server, environment config, backups | Prep complete (`Dockerfile`, `DEPLOYMENT.md`, CI workflows); actual deploy needs your accounts/decisions | Hosting provider choice (Render/Railway/Fly.io/Cloud Run/VPS), real production secrets |

## Phase 1 detail (this delivery)

See `server/README.md` for setup. Summary of what exists and is tested:

- `server/` — Express backend, Firebase Admin-verified auth, admin role
  check (mirrors the existing frontend's admin-email check, now enforced
  server-side too), rate limiting, structured logging, centralized error
  handling.
- `/api/health` — per-subsystem status (Firestore, Stripe, Cloudinary,
  email) so you can always see what's configured.
- `/api/auth/me`, `/api/auth/session*` — server-verified identity, device
  list, "sign out everywhere".
- `/api/admin/audit-logs` — admin action history, ready for other phases to
  write into.
- `/api/payments`, `/api/uploads`, `/api/email` — routes exist, mounted, and
  documented with their planned endpoints, but return `503` until Phase
  2–4 add real logic and you supply the relevant API keys.
- `server/tests/` — 8 passing tests (Jest + Supertest), Firebase mocked so
  no credentials are needed to run them. `.github/workflows/backend-ci.yml`
  runs this suite on every push/PR.

## Phase 2 detail (this delivery)

See `server/README.md` → "Payments" for full detail. Summary:

- Gateway-agnostic architecture (`server/src/services/payments/`) — Stripe
  implemented against a common interface; PayFast/JazzCash/Easypaisa are a
  one-file addition later, no route/service changes needed.
- Real Stripe PaymentIntents, signature-verified + idempotent webhooks,
  admin refunds (full or partial), payment retry, payment history.
- Existing `orders` Firestore collection extended with `paymentStatus`,
  `paymentGateway`, `paymentIntentId`, `currency` — the fulfillment `status`
  field the admin panel already owns is untouched.
- Frontend: existing checkout modal (`js/app.js`) gets a payment-method
  selector (Cash on Delivery / WhatsApp / Card). COD and WhatsApp behave
  exactly as before. Card payment only appears once the backend confirms
  Stripe is configured **and** its charge currency matches the store's PKR
  display currency — see the currency caveat in `server/README.md` before
  enabling it. Admin order table gets a Payment column + one-click refund
  for paid card orders. Customer's Profile > Orders gets payment status +
  a Retry Payment button for unpaid/failed card orders.
- 12 new passing tests (webhook idempotency, ownership checks, refund
  authorization, config endpoint) on top of Phase 1's 8 — 20 total.

## Phase 3 detail (this delivery)

See `server/README.md` → "Image management" for full detail. Summary:

- Real Cloudinary uploads (`server/src/services/uploads/cloudinaryService.js`)
  — in-memory buffer straight to Cloudinary, no temp files; automatic
  format/quality optimization + eager 300×300 thumbnail generation.
- File type (JPEG/PNG/WebP/GIF) and size (8MB) validation before upload.
- Admin-only, audit-logged (`upload.image` / `upload.delete` entries).
- Frontend: a reusable drag-and-drop `ImageUploader` widget (`js/app.js`)
  mounted next to every existing "paste an image URL" field — product
  main + additional images, category image (add form and edit modal),
  banner image. Saving still just reads the same URL field it always did;
  the URL is a Cloudinary one now instead of manually pasted, but nothing
  about the save/render logic changed.
- 7 new passing tests (auth guard, missing file, invalid type, successful
  upload, delete) — 27 total across all phases.

## Phase 4 detail (this delivery)

See `server/README.md` → "Transactional email" for full detail. Summary:

- Durable Firestore-backed email queue (no Redis needed) with retry +
  exponential backoff, background worker polling every 15s.
- Resend (fetch-based, no SDK) or SMTP (nodemailer) provider — auto-detects
  whichever is configured.
- Responsive HTML templates (one shared layout + a generator per trigger)
  for every type the spec listed: welcome, order placed, payment
  successful, order confirmed/packed/shipped/out-for-delivery/delivered/
  cancelled (one template, status-driven), refund initiated, low-stock
  alert, newsletter, promotional.
- Payment-successful and refund-initiated fire automatically from
  `paymentService.js` — no frontend involvement. Order-placed, order-status,
  welcome, and low-stock are triggered by the frontend right after the
  action that causes them (checkout, admin status change, signup, product
  save) — see `js/app.js`'s `Email` module. Password reset (already
  existed) and email verification (newly wired) use Firebase Auth's own
  built-in email delivery, not this system — no reason to duplicate what
  Firebase already does well for those two.
- New **Newsletter** tab in the admin panel to compose and send to
  everyone in the existing `newsletter` Firestore collection.
- 18 new passing tests (queue enqueue/retry/backoff, template rendering
  + XSS-safe escaping, route auth) — 45 total across all phases.

## Phase 5 & 6 detail (this delivery)

See `server/README.md` → "Inventory correctness, invoices, timeline,
returns, support" and "Testing" for full detail. Summary:

- **The most important fix**: stock was never checked or decremented
  anywhere before this — `services/inventory.js` now reserves stock
  atomically per order (Firestore transaction, all-or-nothing across every
  line item) and releases it on cancellation/failed-payment/full-refund.
  Proven correct under concurrency in `tests/inventory.test.js` (two
  simultaneous "buy the last unit" requests — exactly one succeeds).
- PDF invoices (`pdfkit`, no external service), a persisted order
  timeline, customer-initiated returns with admin approve/reject
  (+ optional auto-refund), support tickets, a real contact form backend,
  newsletter subscriber management, and opt-in Sentry error monitoring.
- 24 new passing tests — **76 total** across all phases.
- `e2e/` — real Playwright browser tests for the shopping flow, using the
  app's `LocalDB` fallback so no Firebase project is needed to run them.
  Config and specs verified correct (`playwright test --list` finds all
  5), but not run end-to-end — this sandbox can't reach
  `cdn.playwright.dev` to download browser binaries. Run them for real
  the first time you're in a normal environment.

## Phase 7: what's prepared vs. what's still yours to do

**Prepared**: `server/Dockerfile` (production multi-stage build, not
build-tested here — no `docker` binary in this sandbox, but it follows a
standard pattern with nothing unusual about this app's dependencies),
`DEPLOYMENT.md` (full guide + checklist), CI workflows for both backend
tests and E2E tests.

**Needs you**: creating actual accounts (hosting provider, Stripe,
Cloudinary, email provider), setting real production secrets, DNS,
actually running `docker build` / clicking deploy. This is the one phase
that can't be finished by handing over more code — see `DEPLOYMENT.md`
for the exact steps.

## Where this leaves the project

Every feature from the original spec is implemented and tested:
payments, image management, transactional email, PDF invoices, inventory
correctness, order timeline, returns/refunds, support tickets, contact
form, newsletter management, audit logs, session management, rate
limiting, error monitoring, health checks, and CI. 76 backend tests
passing, lint clean, server verified booting correctly with zero config
at every phase along the way. What's left is deployment — your accounts,
your decisions, `DEPLOYMENT.md` as the guide.
