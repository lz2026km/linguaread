import { test, expect } from '@playwright/test';
import { seedUiState } from './helpers';

test.describe('Navigation', () => {
  test('homepage loads and shows welcome message', async ({ page }) => {
    await seedUiState(page);
    await page.goto('/');
    // Greeting is time-of-day dependent; the level selector is always present.
    await expect(page.getByText(/早上好|下午好|晚上好|欢迎/).first()).toBeVisible();
    await expect(page.getByText(/选择您的学习级别/).first()).toBeVisible();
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
    await seedUiState(page);
    await page.goto('/');
    const html = page.locator('html');
    const toggle = page.locator('button[aria-label="切换到暗色模式"]').first();
    await expect(toggle).toBeVisible();
    const hadDark = ((await html.getAttribute('class')) ?? '').includes('dark');
    await toggle.click();
    await expect(html).toHaveClass(hadDark ? /^(?!.*dark).*$/ : /dark/);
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

  test('unknown routes render the 404 page instead of a blank screen', async ({ page }) => {
    await seedUiState(page);
    await page.goto('/this-route-definitely-does-not-exist');
    await expect(page.getByRole('heading', { name: '404' }).first()).toBeVisible();
    await expect(page.getByText(/页面未找到/).first()).toBeVisible();
    await page.getByRole('button', { name: /返回首页/ }).first().click();
    await expect(page).toHaveURL(/\/$/);
  });

  test('dark mode toggle really switches and persists the theme', async ({ page }) => {
    await seedUiState(page);
    await page.goto('/');
    const html = page.locator('html');
    const toggle = page.locator('button[aria-label="切换到暗色模式"]').first();
    await expect(toggle).toBeVisible();

    await toggle.click();
    await expect(html).toHaveClass(/dark/);

    // Persisted in localStorage and restored after a reload.
    expect(await page.evaluate(() => localStorage.getItem('darkMode'))).toBe('true');
    await page.reload();
    await expect(html).toHaveClass(/dark/);
  });

  test('every primary nav destination resolves without a 404', async ({ page }) => {
    await seedUiState(page);
    for (const path of ['/articles', '/grammar', '/quiz', '/vocabulary', '/settings']) {
      await page.goto(path);
      await expect(page).toHaveURL(new RegExp(path.replace('/', '\\/')));
      await expect(page.getByText(/页面未找到/)).toHaveCount(0);
    }
  });
});
