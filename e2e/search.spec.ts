import { test, expect } from '@playwright/test';

test.describe('Search', () => {
  test('search page loads', async ({ page }) => {
    await page.goto('/search');
    await expect(page.locator('body')).toBeVisible();
    expect(page.url()).toContain('/search');
    const searchInput = page.locator('input[type="search"], input[type="text"]').first();
    await expect(searchInput).toBeVisible();
    await searchInput.fill('grammar');
    await expect(searchInput).toHaveValue('grammar');
  });

  test('saved searches page loads', async ({ page }) => {
    await page.goto('/saved-searches');
    await expect(page.locator('body')).toBeVisible();
    await expect(page.getByText(/已保存|saved/i).first()).toBeVisible();
  });
});
