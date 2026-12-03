import { test, expect } from '@playwright/test';

test.describe('PWA / offline', () => {
  test('offline reader page loads', async ({ page }) => {
    await page.goto('/offline-reader');
    await expect(page.locator('body')).toBeVisible();
    await expect(page.getByText(/离线|offline/i).first()).toBeVisible();
    await expect(page.getByText(/待同步|sync|缓存/i).first()).toBeVisible();
  });

  test('service worker script is served', async ({ request }) => {
    const response = await request.get('/sw.js');
    expect(response.ok()).toBeTruthy();
    const body = await response.text();
    expect(body).toContain('addEventListener');
  });
});
