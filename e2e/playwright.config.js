'use strict';

const { defineConfig, devices } = require('@playwright/test');

/**
 * Runs against the real frontend files (../index.html etc.) served
 * statically — no build step, matching how the site actually runs.
 * Firebase isn't configured in this environment, so the app falls back
 * to its built-in LocalDB mode automatically (see js/app.js) — that
 * means these tests exercise real UI flows (browse, cart, checkout)
 * without needing live Firebase credentials.
 */
module.exports = defineConfig({
  testDir: './tests',
  timeout: 30_000,
  fullyParallel: true,
  retries: process.env.CI ? 1 : 0,
  reporter: [['list']],
  use: {
    baseURL: 'http://127.0.0.1:8080',
    trace: 'on-first-retry',
    screenshot: 'only-on-failure',
  },
  webServer: {
    command: 'npx http-server ../ -p 8080 -c-1 --silent',
    url: 'http://127.0.0.1:8080',
    reuseExistingServer: !process.env.CI,
    timeout: 15_000,
  },
  projects: [
    { name: 'chromium', use: { ...devices['Desktop Chrome'] } },
  ],
});
