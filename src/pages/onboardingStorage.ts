import { safeGet, safeSet } from '../utils/storage';

export interface OnboardingData {
  goal: string;
  level: string;
  interests: string[];
  dailyMinutes: number;
  notifications: boolean;
}

const STORAGE_KEY = 'linguaread_onboarding';

export function loadOnboarding(): OnboardingData | null {
  return safeGet<OnboardingData | null>(STORAGE_KEY, null);
}

export function saveOnboarding(data: OnboardingData): void {
  safeSet(STORAGE_KEY, data);
}

export function isOnboardingComplete(): boolean {
  const data = loadOnboarding();
  return data !== null;
}
