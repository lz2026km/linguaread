import { test, expect } from '@playwright/test';

test.describe('Navigation', () => {
  test('homepage loads and shows welcome message', async ({ page }) => {
    await page.goto('/');
    await expect(page.getByText('欢迎来到老刘爱英语')).toBeVisible();
    await expect(page.getByText('选择您的学习级别')).toBeVisible();
  });

  test('can navigate to articles page', async ({ page }) => {
    await page.goto('/');
    await page.getByRole('link', { name: /articles|文章/i }).first().click();
    await expect(page).toHaveURL(/articles/);
  });

  test('can navigate to grammar page', async ({ page }) => {
    await page.goto('/');
    await page.getByRole('link', { name: /grammar|语法/i }).first().click();
    await expect(page).toHaveURL(/grammar/);
  });

  test('can navigate to quiz page', async ({ page }) => {
    await page.goto('/');
    await page.getByRole('link', { name: /quiz|测试|练习/i }).first().click();
    await expect(page).toHaveURL(/quiz/);
  });

  test('dark mode toggle works', async ({ page }) => {
    await page.goto('/');
    const html = page.locator('html');
    const initialClass = await html.getAttribute('class');
    const toggle = page.locator('button').filter({ has: page.locator('svg') }).first();
    if (await toggle.isVisible()) {
      await toggle.click();
      await page.waitForTimeout(300);
      const newClass = await html.getAttribute('class');
      expect(newClass).not.toBe(initialClass);
    }
  });

  test('bottom nav navigation works on mobile', async ({ page }) => {
    await page.setViewportSize({ width: 375, height: 667 });
    await page.goto('/');
    const bottomNav = page.locator('nav').last();
    await expect(bottomNav).toBeVisible();
    const links = bottomNav.getByRole('link');
    const count = await links.count();
    expect(count).toBeGreaterThan(0);
  });
});
