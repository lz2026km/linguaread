import { test, expect } from '@playwright/test';

test.describe('Data management', () => {
  test('data management page loads', async ({ page }) => {
    await page.goto('/data-management');
    await expect(page.locator('body')).toBeVisible();
  });

  test('stats page exposes service diagnostics', async ({ page }) => {
    await page.goto('/stats');
    await expect(page.locator('[data-testid="service-diagnostics-panel"]')).toBeVisible();
  });
});
