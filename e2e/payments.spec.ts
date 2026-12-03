import { test, expect } from '@playwright/test';

test.describe('Payments', () => {
  test('plans page renders pricing cards', async ({ page }) => {
    await page.goto('/plans');
    await expect(page.locator('[data-testid="payment-bridge"]')).toBeVisible();
    await expect(page.getByText(/套餐|plan|订阅|subscription/i).first()).toBeVisible();
  });

  test('pricing page loads', async ({ page }) => {
    await page.goto('/pricing');
    await expect(page.locator('body')).toBeVisible();
    expect(page.url()).toContain('/pricing');
    await expect(page.getByText(/价格|pricing|免费|free/i).first()).toBeVisible();
  });
});
