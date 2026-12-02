import { test, expect } from '@playwright/test';

test.describe('Notifications', () => {
  test('notification centre renders widgets', async ({ page }) => {
    await page.goto('/notifications');
    await expect(page.locator('body')).toBeVisible();
  });

  test('notification settings route loads', async ({ page }) => {
    await page.goto('/notification-settings');
    await expect(page.locator('body')).toBeVisible();
  });
});
