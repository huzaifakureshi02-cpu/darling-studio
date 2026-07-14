'use strict';

const { test, expect } = require('@playwright/test');

test.describe('Add to cart → checkout (Cash on Delivery)', () => {
  test('can add a product to the cart and see it reflected in the badge', async ({ page }) => {
    await page.goto('/');
    const firstCard = page.locator('.product-card').first();
    await firstCard.scrollIntoViewIfNeeded();

    // Pick a size if the product has size options (required before add-to-cart works).
    const sizeBtn = firstCard.locator('.size-btn').first();
    if (await sizeBtn.count()) await sizeBtn.click();

    await firstCard.locator('.add-to-cart-btn').click();
    await expect(page.locator('#cart-badge')).toHaveText(/^[1-9]/, { timeout: 5000 });
  });

  test('full checkout flow completes with Cash on Delivery', async ({ page }) => {
    await page.goto('/');
    const firstCard = page.locator('.product-card').first();
    await firstCard.scrollIntoViewIfNeeded();
    const sizeBtn = firstCard.locator('.size-btn').first();
    if (await sizeBtn.count()) await sizeBtn.click();
    await firstCard.locator('.add-to-cart-btn').click();
    await expect(page.locator('#cart-badge')).toHaveText(/^[1-9]/, { timeout: 5000 });

    await page.locator('a[href="#"][onclick*="showCart"]').first().click();
    await expect(page.locator('#cart-items-list')).toBeVisible({ timeout: 5000 });

    await page.getByRole('button', { name: 'Proceed to Checkout' }).click();

    // Fill the checkout form with the fields the app actually validates.
    await page.fill('#co-name', 'Playwright Test Customer');
    await page.fill('#co-phone', '03001234567');
    await page.fill('#co-email', 'playwright-test@example.com');
    await page.fill('#co-city', 'Lahore');
    await page.fill('#co-address', '123 Test Street, Gulberg');
    const provinceField = page.locator('#co-province');
    if ((await provinceField.evaluate((el) => el.tagName)) === 'SELECT') {
      await provinceField.selectOption({ index: 1 });
    } else {
      await provinceField.fill('Punjab');
    }

    // Cash on Delivery is the default-checked payment method — leave it as-is.
    await page.getByRole('button', { name: 'Place Order' }).click();

    // A successful order shows some kind of confirmation — the exact
    // wording may vary, so assert on the checkout form disappearing
    // (modal closed) rather than exact copy.
    await expect(page.locator('#co-name')).not.toBeVisible({ timeout: 10_000 });
  });
});
