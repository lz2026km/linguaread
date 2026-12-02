import { test, expect } from '@playwright/test';

test.describe('Reading tools', () => {
  test('reading tools page loads', async ({ page }) => {
    await page.goto('/reading-tools');
    await expect(page.locator('body')).toBeVisible();
  });

  test('articles list shows the articles kit', async ({ page }) => {
    await page.goto('/articles');
    await expect(page.locator('[data-testid="articles-kit"]')).toBeVisible();
  });
});
