import { test, expect } from '@playwright/test';

const settingsRoutes = [
  '/settings/account',
  '/settings/appearance',
  '/settings/language',
  '/settings/notifications',
];

test.describe('Settings sub-pages', () => {
  for (const route of settingsRoutes) {
    test(`${route} loads`, async ({ page }) => {
      await page.goto(route);
      await expect(page.locator('body')).toBeVisible();
    });
  }
});
