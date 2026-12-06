import { test, expect } from '@playwright/test';
import { APP_VERSION } from '../src/constants/version';
import { seedUiState } from './helpers';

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
    await seedUiState(page);
    await page.goto('/settings');
    // The voice section is part of the settings page and always rendered.
    await expect(page.getByText(/语音设置/).first()).toBeVisible();

    const voiceOption = page.getByRole('button', { name: /男声|女声|male|female/i }).first();
    if (await voiceOption.isVisible()) {
      await voiceOption.click();
      await page.waitForTimeout(200);
      // Selecting a voice must not crash or unmount the section.
      await expect(page.getByText(/语音设置/).first()).toBeVisible();
    }

    const testVoice = page.getByRole('button', { name: /测试语音/ }).first();
    if (await testVoice.isVisible()) {
      await testVoice.click();
      await page.waitForTimeout(200);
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

  test('version row opens the version history dialog and closes it', async ({ page }) => {
    await seedUiState(page);
    await page.goto('/settings');
    await page.getByText('版本', { exact: true }).first().click();

    await expect(page.getByRole('heading', { name: '版本历史' })).toBeVisible();
    await expect(page.getByText(APP_VERSION).first()).toBeVisible();

    // Escape closes the dialog and returns to the settings page.
    await page.keyboard.press('Escape');
    await expect(page.getByRole('heading', { name: '版本历史' })).toBeHidden();
  });

  test('dark mode choice from settings persists across reloads', async ({ page }) => {
    await seedUiState(page);
    await page.goto('/settings');
    const html = page.locator('html');
    const toggle = page.locator('button[aria-label="切换到暗色模式"]').first();
    await expect(toggle).toBeVisible();

    await toggle.click();
    await expect(html).toHaveClass(/dark/);
    await page.reload();
    await expect(html).toHaveClass(/dark/);
  });
});
