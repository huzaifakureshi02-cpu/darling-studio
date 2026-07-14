# Deployment Guide (Phase 7)

Everything up through Phase 6 is application-ready — real payments,
uploads, email, invoices, inventory correctness, returns, support,
error monitoring, all tested. This phase is what's left to make it
*live*, and it's the one phase that genuinely can't be finished without
your own accounts and decisions — I can't create a Stripe account, a
Cloudinary account, or a production server on your behalf. What follows
is everything prepared so that, once you make those decisions, going
live is a matter of following steps rather than figuring out an
architecture.

**Honesty check on what's actually verified here:** Docker isn't
installed in the sandbox this was built in, so `server/Dockerfile`
hasn't been build-tested — it follows a standard, well-worn multi-stage
Node pattern and there's nothing unusual about this app's dependencies
(confirmed no dev-only packages are `require()`d from `src/`), but treat
the first real `docker build` as the actual verification, not this
document.

## 1. Choose a host for the Node server

Any of these work well for an Express app this size:

| Option | Why you might pick it |
|---|---|
| **Render** | Simplest — connect the repo, set env vars, done. Free tier available. |
| **Railway** | Similarly simple, generous free tier, good logs/metrics UI. |
| **Fly.io** | More control (regions, scaling), still simple deploys via `fly.toml`. |
| **A VPS + Docker** (DigitalOcean, Linode, etc.) | Full control; use `server/Dockerfile` directly. |
| **Google Cloud Run** | Pay-per-request, scales to zero; natural fit since you're already on Firebase/GCP. |

Whichever you pick, the deploy is: point it at the `server/` folder,
build command `npm ci --omit=dev`, start command `node src/index.js`,
and set the environment variables below.

## 2. Environment variables to set in production

Copy every key from `server/.env.example`. At minimum for a working
store:

- `NODE_ENV=production`
- `PORT` (most hosts set this for you — check their docs)
- `CORS_ORIGINS` — your real storefront domain(s), comma-separated
- `FIREBASE_SERVICE_ACCOUNT_JSON` — from Firebase Console (see `server/README.md`)
- `APP_SIGNING_SECRET` — a long random string (`openssl rand -hex 32`)

Add these when you're ready for each feature:
- `STRIPE_SECRET_KEY`, `STRIPE_WEBHOOK_SECRET`, `STRIPE_PUBLISHABLE_KEY` — **read the currency caveat in `server/README.md` first**
- `CLOUDINARY_CLOUD_NAME`, `CLOUDINARY_API_KEY`, `CLOUDINARY_API_SECRET`
- `RESEND_API_KEY` (or `SMTP_*`), `EMAIL_FROM`
- `SENTRY_DSN` — get one free at sentry.io if you want error alerts
- `PAYMENT_CURRENCY`, `ADMIN_NOTIFICATION_EMAIL`, `STOREFRONT_URL`

**Never commit `.env` with real values** — `.gitignore` already excludes it.

## 3. Point the frontend at the deployed backend

In `js/app.js`, `CONFIG.API_BASE_URL` currently defaults to
`http://localhost:4000/api`. Once deployed, set it to your real backend
URL — either edit that default directly, or (cleaner) set
`window._API_BASE_URL` before `app.js` loads, e.g. in `index.html`:

```html
<script>window._API_BASE_URL = 'https://your-backend.onrender.com/api';</script>
<script src="js/app.js"></script>
```

## 4. Frontend hosting

The frontend is static files (`index.html`, `css/`, `js/`) — no build
step. Firebase Hosting, Netlify, Vercel, Cloudflare Pages, or even
serving it from the same Node host as static files all work. Firebase
Hosting is a natural fit since the app already uses Firebase Auth/Firestore.

## 5. Stripe webhook

Once the backend has a real URL, add the webhook endpoint in the Stripe
Dashboard: `https://your-backend-url/api/payments/webhook/stripe`,
subscribed to at least `payment_intent.succeeded`,
`payment_intent.payment_failed`, and `charge.refunded`. Copy the signing
secret it gives you into `STRIPE_WEBHOOK_SECRET`.

## 6. Backups

Firestore has built-in automated backup/export via Google Cloud —
enable scheduled exports in the Firebase/GCP console
(Firestore → Backups) pointed at a Cloud Storage bucket. This wasn't
built as part of this project since it's a console toggle, not code.

## 7. Post-deploy checklist

- [ ] `GET /api/health` returns `"status": "healthy"` with every
      subsystem you've configured showing `"ok"` or `"configured"`
- [ ] Place a real test order (COD) end-to-end
- [ ] Test a Stripe payment in test mode, confirm the webhook fires
      (check Stripe Dashboard → Webhooks → your endpoint → recent deliveries)
- [ ] Upload a product image from the admin panel, confirm it appears on Cloudinary
- [ ] Trigger a test email (`POST /api/email/welcome` while signed in) and confirm delivery
- [ ] Confirm `CORS_ORIGINS` is set to your real domain, not `*` or localhost
- [ ] Confirm `.env` is not committed to git anywhere in your deploy pipeline
- [ ] Set up uptime monitoring against `/api/health` (most hosts have this built in, or use a free tier of UptimeRobot/Better Uptime)
