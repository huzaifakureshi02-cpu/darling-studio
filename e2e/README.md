# Darling Studio — End-to-End Tests

Playwright tests that drive the actual storefront UI in a real browser —
not the API, the pages themselves: click "Add to Cart", fill in the
checkout form, submit it, see it work.

## What was verified, and what wasn't

Honest status: in the sandbox this was built in, `npx playwright install`
fails — `cdn.playwright.dev` (where Playwright downloads its browser
binaries from) isn't reachable from that environment. So:

- ✅ The test files and `playwright.config.js` are syntactically valid —
  `npx playwright test --list` successfully discovers and lists all 5
  tests, which confirms the config, selectors' syntax, and test structure
  are correct.
- ✅ The selectors used (`#co-name`, `.add-to-cart-btn`, `#pd-add-cart`,
  `#cart-items-list`, etc.) were taken directly from the real markup in
  `js/app.js` / `index.html`, not guessed.
- ❌ The tests have **not** actually been run against a live browser —
  that needs to happen in an environment that can reach
  `cdn.playwright.dev` (i.e., most normal dev machines and CI runners —
  this was a sandbox-specific restriction, not a Playwright limitation).

Run `npm install && npm run install-browsers && npm test` from this
folder the first time you're in an unrestricted environment, and treat
that first run as the real verification — don't assume these pass just
because they're checked in.

## Why these tests don't need Firebase credentials

The app has a built-in `LocalDB` fallback (see `js/app.js`) that activates
automatically whenever Firebase isn't configured — the exact case here,
since no Firebase project is wired up in this environment. That fallback
ships with seed product data, so "browse products → add to cart → check
out" is a real, meaningful flow to test without needing live credentials.
It won't cover anything that's genuinely Firebase-only (auth, admin
panel data), but it covers the core shopping flow.

## Quick start

```bash
cd e2e
npm install
npm run install-browsers   # downloads Chromium — needs unrestricted network
npm test
```

## What's covered

- `tests/homepage.spec.js` — page loads, shows products, product detail opens.
- `tests/cart-checkout.spec.js` — add to cart, cart badge updates, full
  checkout flow completes with Cash on Delivery.

## What to add next

- Admin panel flows (login, add product, change order status) — needs
  either a seeded Firebase test project or extending `LocalDB` to support
  the admin panel fully (today it's storefront-focused).
- Card payment flow — needs Stripe test-mode keys and the backend running.
- Visual regression (Playwright's screenshot comparison) once the design
  is finalized.
