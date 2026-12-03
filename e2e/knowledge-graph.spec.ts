import { test, expect } from '@playwright/test';

test.describe('Knowledge graph', () => {
  test('graph page loads', async ({ page }) => {
    await page.goto('/knowledge-graph');
    await expect(page.locator('body')).toBeVisible();
    expect(page.url()).toContain('/knowledge-graph');
    await expect(page.getByText(/知识图谱|knowledge graph/i).first()).toBeVisible();
    await expect(page.getByText(/个节点|nodes?/i).first()).toBeVisible();
  });

  test('skill tree panel is mounted', async ({ page }) => {
    await page.goto('/learning-path');
    await expect(page.locator('[data-testid="skill-tree-panel"]')).toBeVisible();
  });
});
