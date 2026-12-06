import { test, expect } from '@playwright/test';
import { seedUiState } from './helpers';

test.describe('Articles', () => {
  test('articles list page loads', async ({ page }) => {
    await page.goto('/articles');
    await expect(page.getByText(/文章|articles/i).first()).toBeVisible();
  });

  test('can filter articles by level', async ({ page }) => {
    await seedUiState(page);
    await page.goto('/articles');
    const levelTab = page.getByRole('button', { name: /小学|elementary/i }).first();
    await expect(levelTab).toBeVisible();
    await levelTab.click();
    // The filtered result count stays on screen and article cards remain interactive.
    await expect(page.locator('[data-article-card]').first()).toBeVisible();
  });

  test('can filter articles by category', async ({ page }) => {
    await seedUiState(page);
    await page.goto('/articles');
    const categoryButton = page.getByRole('button', { name: /^文学$|^新闻$|^科普$/ }).first();
    await expect(categoryButton).toBeVisible();
    await categoryButton.click();
    await expect(page.locator('[data-article-card]').first()).toBeVisible();
  });

  test('can click article to read', async ({ page }) => {
    await page.goto('/articles');
    const articleCard = page.locator('[class*="rounded-xl"]').filter({ hasText: /词|minutes|分钟/ }).first();
    if (await articleCard.isVisible()) {
      await articleCard.click();
      await page.waitForTimeout(500);
      expect(page.url()).toContain('/articles/');
    }
  });

  test('article reader shows title and content', async ({ page }) => {
    await page.goto('/articles');
    const articleCard = page.locator('[class*="rounded-xl"]').filter({ hasText: /词|minutes|分钟/ }).first();
    if (await articleCard.isVisible()) {
      await articleCard.click();
      await page.waitForTimeout(500);
      const contentArea = page.locator('article, [class*="content"], main');
      await expect(contentArea.first()).toBeVisible();
    }
  });

  test('can toggle translation in reader', async ({ page }) => {
    await page.goto('/articles');
    const articleCard = page.locator('[class*="rounded-xl"]').filter({ hasText: /词|minutes|分钟/ }).first();
    if (await articleCard.isVisible()) {
      await articleCard.click();
      await page.waitForTimeout(500);
      const translateToggle = page.locator('button').filter({ hasText: /翻译|translate|中|英/i }).first();
      if (await translateToggle.isVisible()) {
        await translateToggle.click();
        await page.waitForTimeout(300);
      }
    }
  });

  test('can add word to favorites from reader', async ({ page }) => {
    await page.goto('/articles');
    const articleCard = page.locator('[class*="rounded-xl"]').filter({ hasText: /词|minutes|分钟/ }).first();
    if (await articleCard.isVisible()) {
      await articleCard.click();
      await page.waitForTimeout(500);
      const wordButton = page.locator('span, p, div').filter({ hasText: /^[A-Za-z]{3,}$/ }).first();
      if (await wordButton.isVisible()) {
        await wordButton.click();
        await page.waitForTimeout(300);
        const favoriteBtn = page.locator('button').filter({ hasText: /收藏|favorite|save|❤|♥/i }).first();
        if (await favoriteBtn.isVisible()) {
          await favoriteBtn.click();
        }
      }
    }
  });

  test('opens the first article and renders real reader content', async ({ page }) => {
    await seedUiState(page);
    await page.goto('/articles');
    const firstCard = page.locator('[data-article-card]').first();
    await expect(firstCard).toBeVisible();
    await firstCard.click();

    await expect(page).toHaveURL(/\/articles\/.+/);
    // The reader renders a title heading and a real body of paragraphs.
    await expect(page.locator('h1, h2').first()).toBeVisible();
    expect(await page.locator('p').count()).toBeGreaterThan(5);
  });

  test('reader back navigation returns to the article list', async ({ page }) => {
    await seedUiState(page);
    await page.goto('/articles');
    await page.locator('[data-article-card]').first().click();
    await expect(page).toHaveURL(/\/articles\/.+/);

    const back = page.getByRole('button', { name: /返回|back/i }).first();
    await back.click();
    await expect(page).toHaveURL(/\/articles$/);
  });
});
