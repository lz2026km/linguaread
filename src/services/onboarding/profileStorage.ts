import { safeGet, safeSet } from '../../utils/storage';
import { levelLabelZh, normalizePlacementLevel } from './placement';

/**
 * Persistent onboarding profile.
 *
 * Lives in `services/onboarding` so non-page modules (daily plan, home page)
 * can read it without importing from `pages/`. `pages/onboardingStorage.ts`
 * re-exports this module for backwards compatibility.
 */

export interface OnboardingData {
  goal: string;
  level: string;
  interests: string[];
  dailyMinutes: number;
  notifications: boolean;
  /** Preferred daily reminder time, HH:mm. */
  reminderTime?: string;
  /** Placement score when the level test reported one. */
  placementScore?: number;
  /** ISO timestamp of the last completed onboarding/retake. */
  completedAt?: string;
}

export const ONBOARDING_STORAGE_KEY = 'linguaread_onboarding';
export const DEFAULT_REMINDER_TIME = '20:00';

export const ONBOARDING_GOAL_LABELS: Record<string, string> = {
  travel: '旅行交流',
  career: '职业发展',
  study: '学业考试',
  hobby: '兴趣爱好',
};

export const ONBOARDING_INTEREST_LABELS: Record<string, string> = {
  technology: '科技',
  science: '科学',
  literature: '文学',
  news: '新闻',
  sports: '体育',
  music: '音乐',
  movies: '电影',
  travel: '旅行',
  food: '美食',
  history: '历史',
  art: '艺术',
  health: '健康',
};

export const DEFAULT_ONBOARDING_DATA: OnboardingData = {
  goal: '',
  level: '',
  interests: [],
  dailyMinutes: 15,
  notifications: false,
  reminderTime: DEFAULT_REMINDER_TIME,
};

const isTime = (value: unknown): value is string =>
  typeof value === 'string' && /^([01]\d|2[0-3]):[0-5]\d$/.test(value);

function normalizeOnboarding(raw: unknown): OnboardingData | null {
  if (!raw || typeof raw !== 'object' || Array.isArray(raw)) return null;
  const value = raw as Partial<OnboardingData>;
  return {
    goal: typeof value.goal === 'string' ? value.goal : '',
    level: typeof value.level === 'string' ? value.level : '',
    interests: Array.isArray(value.interests)
      ? value.interests.filter((item): item is string => typeof item === 'string')
      : [],
    dailyMinutes:
      typeof value.dailyMinutes === 'number' && Number.isFinite(value.dailyMinutes) && value.dailyMinutes > 0
        ? Math.min(180, Math.round(value.dailyMinutes))
        : DEFAULT_ONBOARDING_DATA.dailyMinutes,
    notifications: value.notifications === true,
    reminderTime: isTime(value.reminderTime) ? value.reminderTime : DEFAULT_REMINDER_TIME,
    placementScore: typeof value.placementScore === 'number' ? value.placementScore : undefined,
    completedAt: typeof value.completedAt === 'string' ? value.completedAt : undefined,
  };
}

export function loadOnboarding(): OnboardingData | null {
  return normalizeOnboarding(safeGet<unknown>(ONBOARDING_STORAGE_KEY, null));
}

export function saveOnboarding(data: OnboardingData): OnboardingData {
  const normalized = normalizeOnboarding(data) ?? { ...DEFAULT_ONBOARDING_DATA };
  safeSet(ONBOARDING_STORAGE_KEY, normalized);
  return normalized;
}

export function updateOnboarding(partial: Partial<OnboardingData>): OnboardingData | null {
  const current = loadOnboarding();
  if (!current) return null;
  return saveOnboarding({ ...current, ...partial });
}

export function clearOnboarding(): void {
  try {
    localStorage.removeItem(ONBOARDING_STORAGE_KEY);
  } catch {
    // Storage unavailable; nothing to clear.
  }
}

export function isOnboardingComplete(): boolean {
  return loadOnboarding() !== null;
}

export interface OnboardingSummary {
  goalLabel: string;
  levelLabel: string;
  level: string;
  interests: Array<{ id: string; label: string }>;
  dailyMinutes: number;
  reminderTime: string;
  notifications: boolean;
  completedAt?: string;
}

export function summarizeOnboarding(data: OnboardingData | null = loadOnboarding()): OnboardingSummary | null {
  if (!data) return null;
  return {
    goalLabel: ONBOARDING_GOAL_LABELS[data.goal] ?? data.goal,
    levelLabel: levelLabelZh(data.level),
    level: normalizePlacementLevel(data.level) ?? data.level,
    interests: data.interests.map((id) => ({ id, label: ONBOARDING_INTEREST_LABELS[id] ?? id })),
    dailyMinutes: data.dailyMinutes,
    reminderTime: data.reminderTime ?? DEFAULT_REMINDER_TIME,
    notifications: data.notifications,
    completedAt: data.completedAt,
  };
}
