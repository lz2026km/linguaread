import { test, expect } from '@playwright/test';

test.describe('Speech lab', () => {
  test('speech lab page loads', async ({ page }) => {
    await page.goto('/speech-lab');
    await expect(page.locator('body')).toBeVisible();
    expect(page.url()).toContain('/speech-lab');
    await expect(page.getByText(/语音|speech|口语|pronunciation/i).first()).toBeVisible();
  });

  test('oral practice page loads', async ({ page }) => {
    await page.goto('/oral-practice');
    await expect(page.locator('body')).toBeVisible();
    await expect(page.getByText(/口语|oral|练习|practice/i).first()).toBeVisible();
  });
});
