import { safeGet } from '../../utils/storage';
import { getWordLookupHistory } from '../wordLookup';
import { getMasteryReport } from './adaptiveEngine';
import type { CEFRLevel, LocalTutorContext } from './localTutorEngine';

/**
 * Collects *small* learning-state snapshots from services the app already
 * uses. No heavy content module is imported here; the caller decides what to
 * pass to the engine and when.
 */
export function collectLocalVocabulary(limit = 24): string[] {
  const fromLookups = getWordLookupHistory().map(item => item.word);
  const fromFavorites = safeGet<Array<{ word?: string }>>('linguaread_favorites', [])
    .map(item => (typeof item?.word === 'string' ? item.word : ''));
  const words = [...fromLookups, ...fromFavorites]
    .map(word => String(word).trim())
    .filter(Boolean);
  return Array.from(new Set(words)).slice(0, limit);
}

export function collectLocalCEFR(): CEFRLevel {
  try {
    const report = getMasteryReport();
    if (report.totalAttempts === 0) return 'B1';
    const mastery = report.overallMastery;
    if (mastery < 0.25) return 'A1';
    if (mastery < 0.45) return 'A2';
    if (mastery < 0.65) return 'B1';
    if (mastery < 0.82) return 'B2';
    if (mastery < 0.93) return 'C1';
    return 'C2';
  } catch {
    return 'B1';
  }
}

export function buildLocalTutorContext(
  currentPage: string,
  overrides: Partial<LocalTutorContext> = {}
): LocalTutorContext {
  return {
    currentPage,
    cefr: collectLocalCEFR(),
    localVocabulary: collectLocalVocabulary(),
    ...overrides,
  };
}
