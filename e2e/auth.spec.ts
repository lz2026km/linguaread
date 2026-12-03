import { test, expect } from '@playwright/test';

test.describe('Auth', () => {
  test('login page loads', async ({ page }) => {
    await page.goto('/login');
    await expect(page.locator('body')).toBeVisible();
    await expect(page.locator('input[type="email"], input[type="text"]').first()).toBeVisible();
    await expect(page.getByText(/登录|sign in|login/i).first()).toBeVisible();
  });

  test('protected route redirects anonymous visitors', async ({ page }) => {
    await page.goto('/profile');
    await expect(page).toHaveURL(/\/login/);
  });
});
