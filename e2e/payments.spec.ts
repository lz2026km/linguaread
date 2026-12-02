import { test, expect } from '@playwright/test';

test.describe('Payments', () => {
  test('plans page renders pricing cards', async ({ page }) => {
    await page.goto('/plans');
    await expect(page.locator('[data-testid="payment-bridge"]')).toBeVisible();
  });

  test('pricing page loads', async ({ page }) => {
    await page.goto('/pricing');
    await expect(page.locator('body')).toBeVisible();
  });
});
