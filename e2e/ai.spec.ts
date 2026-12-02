import { test, expect } from '@playwright/test';

test.describe('AI features', () => {
  test('AI workbench route loads', async ({ page }) => {
    await page.goto('/ai-workbench');
    await expect(page.locator('body')).toBeVisible();
  });

  test('AI settings route loads', async ({ page }) => {
    await page.goto('/ai-settings');
    await expect(page.locator('body')).toBeVisible();
  });
});
