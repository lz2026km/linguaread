import { test, expect, type Page } from '@playwright/test';
import { seedUiState } from './helpers';

/**
 * Headless Chromium usually has no speech voices. Stub the Web Speech API and
 * assert that the controls actually call speechSynthesis.speak(), rather than
 * relying on audible output.
 */
async function stubSpeechSynthesis(page: Page): Promise<void> {
  // Cold Vite transform of the corpus can exceed the default 30s navigation
  // timeout on the first test.
  page.setDefaultNavigationTimeout(90_000);
  test.setTimeout(120_000);
  await page.addInitScript(() => {
    const spoken: string[] = [];
    (window as unknown as { __ttsSpoken: string[] }).__ttsSpoken = spoken;
    Object.defineProperty(window, 'speechSynthesis', {
      configurable: true,
      value: {
        speak(utterance: { text?: string }) {
          spoken.push(utterance?.text ?? '');
        },
        cancel() {},
        resume() {},
        pause() {},
        getVoices() {
          return [];
        },
        addEventListener() {},
        removeEventListener() {},
        paused: false,
      },
    });
    Object.defineProperty(window, 'SpeechSynthesisUtterance', {
      configurable: true,
      value: class {
        text: string;
        lang = '';
        rate = 1;
        pitch = 1;
        voice = null;
        constructor(text: string) {
          this.text = text;
        }
      },
    });
  });
}

async function openFirstArticle(page: Page): Promise<void> {
  await seedUiState(page);
  await page.goto('/articles', { waitUntil: 'domcontentloaded' });
  await page.locator('[data-article-card]').first().click();
  await expect(page).toHaveURL(/\/articles\/.+/);
  await expect(page.locator('[data-paragraph-index="0"]').first()).toBeVisible();
}

test.describe('朗读 controls call speechSynthesis.speak', () => {
  test('clicking a word in the article triggers a speech call', async ({ page }) => {
    await stubSpeechSynthesis(page);
    await openFirstArticle(page);

    const word = page.locator('[data-paragraph-index="0"] span').filter({ hasText: /^[A-Za-z][A-Za-z'-]*$/ }).first();
    await expect(word).toBeVisible();
    await word.click();

    await expect.poll(() => page.evaluate(() => (window as unknown as { __ttsSpoken: string[] }).__ttsSpoken.length)).toBeGreaterThan(0);
  });

  test('the 朗读全文 button triggers a speech call', async ({ page }) => {
    await stubSpeechSynthesis(page);
    await openFirstArticle(page);

    await page.getByRole('button', { name: '朗读全文' }).first().click();
    await expect.poll(() => page.evaluate(() => (window as unknown as { __ttsSpoken: string[] }).__ttsSpoken.length)).toBeGreaterThan(0);
  });

  test('the 朗读单词 action in the word card triggers a speech call', async ({ page }) => {
    await stubSpeechSynthesis(page);
    await openFirstArticle(page);

    const word = page.locator('[data-paragraph-index="0"] span').filter({ hasText: /^[A-Za-z][A-Za-z'-]*$/ }).first();
    await word.click();
    const speakButton = page.getByRole('button', { name: /朗读单词/ });
    await expect(speakButton).toBeVisible();
    await speakButton.click();

    await expect.poll(() => page.evaluate(() => (window as unknown as { __ttsSpoken: string[] }).__ttsSpoken.length)).toBeGreaterThan(1);
  });
});
