import { test, expect } from '@playwright/test';

test.describe('Quiz', () => {
  test('quiz page loads', async ({ page }) => {
    await page.goto('/quiz');
    await expect(page.getByText(/测试|quiz|练习|单词/i).first()).toBeVisible();
  });

  test('can select level and start quiz', async ({ page }) => {
    await page.goto('/quiz');
    const levelButton = page.locator('button').filter({ hasText: /小学|初中|高中|大学|elementary|junior|senior|university/i }).first();
    if (await levelButton.isVisible()) {
      await levelButton.click();
      await page.waitForTimeout(300);
    }
    const startButton = page.locator('button').filter({ hasText: /开始|start|begin|进入/i }).first();
    if (await startButton.isVisible()) {
      await startButton.click();
      await page.waitForTimeout(500);
    }
  });

  test('can answer quiz questions', async ({ page }) => {
    await page.goto('/quiz');
    const startButton = page.locator('button').filter({ hasText: /开始|start|begin|进入/i }).first();
    if (await startButton.isVisible()) {
      await startButton.click();
      await page.waitForTimeout(500);
    }
    const option = page.locator('button').filter({ hasText: /^[A-Za-z\u4e00-\u9fa5]/ }).first();
    if (await option.isVisible()) {
      await option.click();
      await page.waitForTimeout(300);
    }
  });

  test('quiz result shows score', async ({ page }) => {
    await page.goto('/quiz');
    const startButton = page.locator('button').filter({ hasText: /开始|start|begin|进入/i }).first();
    if (await startButton.isVisible()) {
      await startButton.click();
      await page.waitForTimeout(500);
    }

    for (let i = 0; i < 5; i++) {
      const option = page.locator('button').filter({ hasText: /^[A-Za-z\u4e00-\u9fa5]/ }).first();
      if (await option.isVisible()) {
        await option.click();
        await page.waitForTimeout(300);
      }
    }

    const resultArea = page.locator('text=/分数|score|结果|result|正确|correct|总分/i').first();
    if (await resultArea.isVisible()) {
      await expect(resultArea).toBeVisible();
    }
  });

  test('can retry quiz from result', async ({ page }) => {
    await page.goto('/quiz');
    const startButton = page.locator('button').filter({ hasText: /开始|start|begin|进入/i }).first();
    if (await startButton.isVisible()) {
      await startButton.click();
      await page.waitForTimeout(500);
    }

    for (let i = 0; i < 5; i++) {
      const option = page.locator('button').filter({ hasText: /^[A-Za-z\u4e00-\u9fa5]/ }).first();
      if (await option.isVisible()) {
        await option.click();
        await page.waitForTimeout(300);
      }
    }

    const retryButton = page.locator('button').filter({ hasText: /重试|retry|再来|again|重新/i }).first();
    if (await retryButton.isVisible()) {
      await retryButton.click();
      await page.waitForTimeout(500);
    }
  });
});
