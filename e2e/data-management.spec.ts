import { test, expect } from '@playwright/test';

test.describe('Data management', () => {
  test('data management page loads', async ({ page }) => {
    await page.goto('/data-management');
    await expect(page.locator('body')).toBeVisible();
    expect(page.url()).toContain('/data-management');
    await expect(page.getByText(/数据|data|导出|export/i).first()).toBeVisible();
  });

  test('stats page exposes service diagnostics', async ({ page }) => {
    await page.goto('/stats');
    await expect(page.locator('[data-testid="service-diagnostics-panel"]')).toBeVisible();
    await expect(page.getByText(/学习统计|统计|statistics/i).first()).toBeVisible();
  });
});
