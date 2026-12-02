import { test, expect } from '@playwright/test';

test.describe('Speech lab', () => {
  test('speech lab page loads', async ({ page }) => {
    await page.goto('/speech-lab');
    await expect(page.locator('body')).toBeVisible();
  });

  test('oral practice page loads', async ({ page }) => {
    await page.goto('/oral-practice');
    await expect(page.locator('body')).toBeVisible();
  });
});
