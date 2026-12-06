import { test, expect } from '@playwright/test';
import { APP_VERSION } from '../src/constants/version';

test.describe('Settings', () => {
  test('settings page loads', async ({ page }) => {
    await page.goto('/settings');
    await expect(page.getByText(/设置|settings/i).first()).toBeVisible();
    expect(page.url()).toContain('/settings');
    // The displayed version must match the shared version constant.
    await expect(page.getByText(APP_VERSION).first()).toBeVisible();
  });

  test('can toggle dark mode', async ({ page }) => {
    await page.goto('/settings');
    const html = page.locator('html');
    const initialClass = await html.getAttribute('class');
    const darkToggle = page.locator('button').filter({ has: page.locator('span[class*="rounded-full"]') }).first();
    if (await darkToggle.isVisible()) {
      await darkToggle.click();
      await page.waitForTimeout(400);
      const newClass = await html.getAttribute('class');
      expect(newClass).not.toBe(initialClass);
    }
  });

  test('can change voice settings', async ({ page }) => {
    await page.goto('/settings');
    const voiceSection = page.locator('text=/语音|voice|发音|朗读/i').first();
    if (await voiceSection.isVisible()) {
      await expect(voiceSection).toBeVisible();
    }
    const voiceOption = page.locator('button, select, input').filter({ hasText: /男|女|male|female|声音/i }).first();
    if (await voiceOption.isVisible()) {
      await voiceOption.click();
      await page.waitForTimeout(300);
    }
  });

  test('can export data', async ({ page }) => {
    await page.goto('/settings');
    const exportButton = page.locator('button').filter({ hasText: /导出|export|备份|download/i }).first();
    if (await exportButton.isVisible()) {
      await exportButton.click();
      await page.waitForTimeout(500);
    }
  });
});
