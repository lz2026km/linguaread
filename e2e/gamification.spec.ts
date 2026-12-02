import { test, expect } from '@playwright/test';

test.describe('Gamification', () => {
  test('achievements page shows widgets', async ({ page }) => {
    await page.goto('/achievements');
    await expect(page.locator('[data-testid="gamification-widgets-achievements"]')).toBeVisible();
  });

  test('challenges page shows widgets', async ({ page }) => {
    await page.goto('/challenges');
    await expect(page.locator('[data-testid="gamification-widgets-challenges"]')).toBeVisible();
  });
});
