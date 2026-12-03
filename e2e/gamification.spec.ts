import { test, expect } from '@playwright/test';

test.describe('Gamification', () => {
  test('achievements page shows widgets', async ({ page }) => {
    await page.goto('/achievements');
    await expect(page.locator('[data-testid="gamification-widgets-achievements"]')).toBeVisible();
    await expect(page.getByText(/成就|achievement|徽章|badge/i).first()).toBeVisible();
  });

  test('challenges page shows widgets', async ({ page }) => {
    await page.goto('/challenges');
    await expect(page.locator('[data-testid="gamification-widgets-challenges"]')).toBeVisible();
    await expect(page.getByText(/挑战|challenge/i).first()).toBeVisible();
    // The challenge list is demo data and must say so.
    await expect(page.getByText(/演示数据|demo data/i).first()).toBeVisible();
  });
});
