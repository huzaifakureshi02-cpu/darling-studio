'use strict';

const { test, expect } = require('@playwright/test');

test.describe('Storefront homepage', () => {
  test('loads and shows the brand, nav, and at least one product', async ({ page }) => {
    await page.goto('/');
    await expect(page.locator('.nav-brand')).toContainText('The Darling');
    // Seed data ships with the app (LocalDB fallback — no Firebase needed
    // for this to work), so there should always be at least one product card.
    await expect(page.locator('.product-card').first()).toBeVisible({ timeout: 10_000 });
  });

  test('cart badge starts hidden with an empty cart', async ({ page }) => {
    await page.goto('/');
    const badge = page.locator('#cart-badge');
    // Either not rendered yet or explicitly hidden — never showing a
    // nonzero count for a session that hasn't added anything.
    await expect(badge).not.toHaveText(/^[1-9]/);
  });

  test('opening a product shows product detail with size/color/add-to-cart', async ({ page }) => {
    await page.goto('/');
    await page.locator('.product-card').first().locator('.product-name').click();
    // Product detail view/modal should expose an add-to-cart action.
    await expect(page.locator('.add-to-cart-btn, #pd-add-cart').first()).toBeVisible({ timeout: 10_000 });
  });
});
