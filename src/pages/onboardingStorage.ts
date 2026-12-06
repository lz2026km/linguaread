/**
 * Compatibility facade.
 *
 * The onboarding profile now lives in `services/onboarding/profileStorage`
 * so services (daily plan, goals) can read it without importing a page.
 * Existing page imports keep working through this re-export.
 */
export type { OnboardingData, OnboardingSummary } from '../services/onboarding/profileStorage';
export {
  ONBOARDING_STORAGE_KEY,
  DEFAULT_REMINDER_TIME,
  ONBOARDING_GOAL_LABELS,
  ONBOARDING_INTEREST_LABELS,
  DEFAULT_ONBOARDING_DATA,
  loadOnboarding,
  saveOnboarding,
  updateOnboarding,
  clearOnboarding,
  isOnboardingComplete,
  summarizeOnboarding,
} from '../services/onboarding/profileStorage';
