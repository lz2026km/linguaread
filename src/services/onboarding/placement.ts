import type { Level } from '../../types';

/**
 * Placement helpers shared by the onboarding flow, home page and settings.
 *
 * The level test in `components/onboarding/LevelTestStep` answers 10 questions
 * and maps the raw score to one of the four product levels. These helpers keep
 * the same thresholds in one place so a retake always applies the same rule.
 */

export const PLACEMENT_LEVELS: Level[] = ['elementary', 'junior', 'senior', 'university'];

export const LEVEL_LABELS_ZH: Record<Level, string> = {
  elementary: '小学',
  junior: '初中',
  senior: '高中',
  university: '大学',
};

export const LEVEL_LABELS_EN: Record<Level, string> = {
  elementary: 'Elementary',
  junior: 'Junior High',
  senior: 'Senior High',
  university: 'University',
};

/**
 * Map a placement score to a level.
 *
 * Thresholds match the original level test: 0-3 elementary, 4-6 junior,
 * 7-8 senior, 9-10 university. Non-10-question tests are scaled to 10 first.
 */
export function levelFromScore(score: number, total = 10): Level {
  const safeTotal = total > 0 ? total : 10;
  const safeScore = Math.max(0, Math.min(score, safeTotal));
  const scaled = safeTotal === 10 ? safeScore : Math.round((safeScore / safeTotal) * 10);
  if (scaled <= 3) return 'elementary';
  if (scaled <= 6) return 'junior';
  if (scaled <= 8) return 'senior';
  return 'university';
}

/** Accept a stored level string (id or Chinese label) and normalise it. */
export function normalizePlacementLevel(value: unknown): Level | null {
  if (typeof value !== 'string') return null;
  const raw = value.trim().toLowerCase();
  if (!raw) return null;
  if ((PLACEMENT_LEVELS as string[]).includes(raw)) return raw as Level;
  const zhMatch = (Object.entries(LEVEL_LABELS_ZH) as Array<[Level, string]>).find(([, label]) => label === value.trim());
  return zhMatch ? zhMatch[0] : null;
}

export function levelLabelZh(level: string | null | undefined): string {
  const normalized = normalizePlacementLevel(level);
  return normalized ? LEVEL_LABELS_ZH[normalized] : '';
}

export function levelLabelEn(level: string | null | undefined): string {
  const normalized = normalizePlacementLevel(level);
  return normalized ? LEVEL_LABELS_EN[normalized] : '';
}
