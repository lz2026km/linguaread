import { test, expect } from '@playwright/test';

test.describe('AI features', () => {
  test('AI workbench route loads', async ({ page }) => {
    await page.goto('/ai-workbench');
    await expect(page.locator('body')).toBeVisible();
    expect(page.url()).toContain('/ai-workbench');
    await expect(page.getByText(/工作台|workbench|AI/i).first()).toBeVisible();
  });

  test('AI settings route loads', async ({ page }) => {
    await page.goto('/ai-settings');
    await expect(page.locator('body')).toBeVisible();
    await expect(page.getByText(/AI|设置|settings|模型|model/i).first()).toBeVisible();
  });
});
