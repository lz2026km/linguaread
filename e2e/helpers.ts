import type { Page } from '@playwright/test';

/**
 * Seeds the persisted UI state that would otherwise pop modal tours over the
 * page on first visit. Tests call this before `page.goto`.
 */
export async function seedUiState(page: Page): Promise<void> {
  await page.addInitScript(() => {
    localStorage.setItem('linguaread_onboarding_complete', '1');
    localStorage.setItem('linguaread_tour_completed', 'true');
    localStorage.setItem(
      'linguaread_cookie_consent',
      JSON.stringify({ necessary: true, analytics: false, marketing: false, personalization: false })
    );
  });
}
