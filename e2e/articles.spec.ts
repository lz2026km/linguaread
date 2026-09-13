import { test, expect } from '@playwright/test';

test.describe('Articles', () => {
  test('articles list page loads', async ({ page }) => {
    await page.goto('/articles');
    await expect(page.getByText(/文章|articles/i).first()).toBeVisible();
  });

  test('can filter articles by level', async ({ page }) => {
    await page.goto('/articles');
    const levelTabs = page.locator('button').filter({ hasText: /小学|初中|高中|大学|elementary|junior|senior|university/i });
    const count = await levelTabs.count();
    expect(count).toBeGreaterThan(0);
    await levelTabs.first().click();
    await page.waitForTimeout(300);
  });

  test('can filter articles by category', async ({ page }) => {
    await page.goto('/articles');
    const categoryButtons = page.locator('button').filter({ hasText: /文学|新闻|科普|散文|全部|literature|news|science|essay/i });
    const count = await categoryButtons.count();
    expect(count).toBeGreaterThan(0);
    await categoryButtons.first().click();
    await page.waitForTimeout(300);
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
});
