import { test, expect } from '@playwright/test';

test.describe('Knowledge graph', () => {
  test('graph page loads', async ({ page }) => {
    await page.goto('/knowledge-graph');
    await expect(page.locator('body')).toBeVisible();
  });

  test('skill tree panel is mounted', async ({ page }) => {
    await page.goto('/learning-path');
    await expect(page.locator('[data-testid="skill-tree-panel"]')).toBeVisible();
  });
});
