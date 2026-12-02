// Runtime CEFR repair helper.
// Some legacy entries carry no level at all, and one carries the invalid level
// "senior" (a school stage, not a CEFR band). Rather than mass-editing the
// source files, levels are repaired deterministically at aggregation time.

const VALID_LEVELS = ['A1', 'A2', 'B1', 'B2', 'C1', 'C2'] as const;

/** Map a frequency score (0-100) onto a CEFR band using a descending heuristic. */
export function levelFromFrequency(frequency: unknown): string {
  const f = Number(frequency);
  if (!Number.isFinite(f)) return 'B1';
  if (f >= 90) return 'A1';
  if (f >= 80) return 'A2';
  if (f >= 68) return 'B1';
  if (f >= 54) return 'B2';
  if (f >= 38) return 'C1';
  return 'C2';
}

/**
 * Return a valid CEFR level for an entry.
 * - A valid existing CEFR level is preserved.
 * - "senior" is a school stage in this dataset and is mapped to B2.
 * - Missing / unknown levels are derived from the entry frequency.
 */
export function assignCefr(entry: { level?: string; frequency?: number }): string {
  const raw = typeof entry?.level === 'string' ? entry.level.trim() : '';
  if ((VALID_LEVELS as readonly string[]).includes(raw)) return raw;
  if (raw === 'senior' || raw === 'senior high') return 'B2';
  if (raw === 'junior' || raw === 'junior high') return 'B1';
  if (raw === 'elementary' || raw === 'primary') return 'A2';
  if (raw === 'university') return 'C1';
  return levelFromFrequency(entry?.frequency);
}

/** Apply the CEFR repair to a list of vocabulary entries immutably. */
export function withAssignedCefr<T extends { level?: string; frequency?: number }>(entries: T[]): T[] {
  return entries.map((entry) => ({ ...entry, level: assignCefr(entry) }));
}
