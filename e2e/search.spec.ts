import { test, expect } from '@playwright/test';

test.describe('Search', () => {
  test('search page loads', async ({ page }) => {
    await page.goto('/search');
    await expect(page.locator('body')).toBeVisible();
    expect(page.url()).toContain('/search');
  });

  test('saved searches page loads', async ({ page }) => {
    await page.goto('/saved-searches');
    await expect(page.locator('body')).toBeVisible();
  });
});
