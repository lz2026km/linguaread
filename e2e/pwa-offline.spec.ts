import { test, expect } from '@playwright/test';

test.describe('PWA / offline', () => {
  test('offline reader page loads', async ({ page }) => {
    await page.goto('/offline-reader');
    await expect(page.locator('body')).toBeVisible();
  });

  test('service worker script is served', async ({ request }) => {
    const response = await request.get('/sw.js');
    expect(response.ok()).toBeTruthy();
  });
});
