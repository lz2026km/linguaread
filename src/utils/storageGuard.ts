/**
 * Defensive localStorage helpers.
 *
 * The app persists a lot of user data as JSON.  When a key is stale, was written
 * by an older schema, or was corrupted (truncated JSON, `{}` where an array is
 * expected, …) every page that does `JSON.parse(localStorage.getItem(key))`
 * crashes during render.  These helpers always return a value of the documented
 * shape and repair the offending key in place so the failure only happens once.
 *
 * `migrateLegacyStorage()` runs once at bootstrap (triggered from
 * `src/utils/storage/index.ts`, which every storage consumer imports) and
 * coerces the known `linguaread_*` keys to the expected types.
 */

type JsonRecord = Record<string, unknown>;

const ARRAY_KEYS: string[] = [
  'linguaread_notes',
  'linguaread_favorites',
  'linguaread_favorite_articles',
  'linguaread_reading_history',
  'linguaread_bookmarks',
  'linguaread_quiz_history',
  'linguaread_wrong_words',
  'linguaread_checkin_records',
  'linguaread_messages',
  'linguaread_books',
  'linguaread_course_progress',
  'linguaread_course_bookmarks',
  'linguaread_course_study_record',
  'linguaread_review_records',
  'linguaread_achievements',
  'linguaread_comments',
  'linguaread_reactions',
  'linguaread_read_levels',
  'linguaread_completed_courses',
  'linguaread_visited_paths',
  'linguaread_finished_articles',
  'linguaread_reader_pinned_tools',
];

const OBJECT_KEYS: Array<{ key: string; fallback: JsonRecord }> = [
  {
    key: 'linguaread_streak_data',
    fallback: { currentStreak: 0, lastCheckInDate: '', longestStreak: 0 },
  },
  {
    key: 'linguaread_voice_settings',
    fallback: {
      voiceGender: 'female',
      voiceURI: '',
      speechRate: 0.8,
      autoPlayInQuiz: true,
    },
  },
];

const NUMBER_KEYS: Array<{ key: string; fallback: number }> = [
  { key: 'linguaread_read_articles_count', fallback: 0 },
  { key: 'linguaread_reading_time', fallback: 0 },
  { key: 'linguaread_reader_font_size', fallback: 18 },
  { key: 'linguaread_reader_line_height', fallback: 1.8 },
  { key: 'linguaread_reader_letter_spacing', fallback: 0 },
  { key: 'linguaread_reader_content_width', fallback: 720 },
  { key: 'linguaread_reader_translation_font_size', fallback: 15 },
];

/** `Array.isArray` with a generic element type. */
export function isArray<T = unknown>(value: unknown): value is T[] {
  return Array.isArray(value);
}

/** True for plain non-null objects (arrays are rejected). */
export function isObject(value: unknown): value is JsonRecord {
  return typeof value === 'object' && value !== null && !Array.isArray(value);
}

/** Parse JSON defensively, returning `fallback` for null/empty/invalid input. */
export function safeJsonParse<T>(raw: string | null | undefined, fallback: T): T {
  if (raw === null || raw === undefined || raw === '') return fallback;
  try {
    return JSON.parse(raw) as T;
  } catch {
    return fallback;
  }
}

function readRaw(key: string): string | null {
  try {
    return localStorage.getItem(key);
  } catch {
    return null;
  }
}

/**
 * Write `fallback` back to `key`.  Strings are stored verbatim (matching the
 * reader settings keys), numbers/booleans as their string form and everything
 * else as JSON.
 */
export function repairStorageKey(key: string, fallback: unknown): void {
  try {
    let serialized: string;
    if (typeof fallback === 'string') {
      serialized = fallback;
    } else if (typeof fallback === 'number' || typeof fallback === 'boolean') {
      serialized = String(fallback);
    } else {
      serialized = JSON.stringify(fallback ?? null);
    }
    localStorage.setItem(key, serialized);
  } catch {
    // Storage may be unavailable (private mode/quota); callers still get the fallback.
  }
}

/** Read an array. Corrupt JSON or a non-array value repairs the key to `fallback`. */
export function getStoredArray<T>(key: string, fallback: T[] = []): T[] {
  const raw = readRaw(key);
  if (raw === null) return fallback;
  const parsed = safeJsonParse<unknown>(raw, undefined);
  if (isArray<T>(parsed)) return parsed;
  repairStorageKey(key, fallback);
  return fallback;
}

/** Read a plain object. Corrupt JSON or a non-object value repairs the key. */
export function getStoredObject<T extends object>(key: string, fallback: T): T {
  const raw = readRaw(key);
  if (raw === null) return fallback;
  const parsed = safeJsonParse<unknown>(raw, undefined);
  if (isObject(parsed)) return parsed as T;
  repairStorageKey(key, fallback);
  return fallback;
}

/** Read a plain string value (stored verbatim, or as a JSON string literal). */
export function getStoredString(key: string, fallback = ''): string {
  const raw = readRaw(key);
  if (raw === null) return fallback;
  if (raw === '') return fallback;
  if (raw.startsWith('"')) {
    const parsed = safeJsonParse<unknown>(raw, undefined);
    if (typeof parsed === 'string') return parsed;
  }
  return raw;
}

/** Read a finite number. Invalid values repair the key to `fallback`. */
export function getStoredNumber(key: string, fallback = 0): number {
  const raw = readRaw(key);
  if (raw === null || raw.trim() === '') return fallback;
  const value = Number(raw);
  if (Number.isFinite(value)) return value;
  repairStorageKey(key, fallback);
  return fallback;
}

/** Read a boolean. Invalid values repair the key to `fallback`. */
export function getStoredBoolean(key: string, fallback = false): boolean {
  const raw = readRaw(key);
  if (raw === null || raw.trim() === '') return fallback;
  const normalized = raw.trim().toLowerCase();
  if (normalized === 'true' || normalized === '1') return true;
  if (normalized === 'false' || normalized === '0') return false;
  const parsed = safeJsonParse<unknown>(raw, undefined);
  if (typeof parsed === 'boolean') return parsed;
  repairStorageKey(key, fallback);
  return fallback;
}

/**
 * Coerce every known `linguaread_*` key to its documented shape.  Missing keys
 * are left untouched; corrupt/mismatched keys are repaired in place.
 */
export function migrateLegacyStorage(): void {
  if (typeof localStorage === 'undefined') return;

  for (const key of ARRAY_KEYS) {
    getStoredArray<unknown>(key, []);
  }
  for (const { key, fallback } of OBJECT_KEYS) {
    getStoredObject<JsonRecord>(key, fallback);
  }
  for (const { key, fallback } of NUMBER_KEYS) {
    getStoredNumber(key, fallback);
  }
  // Legacy brain-dump blob from the reader typography migration.
  getStoredString('linguaread_reader_preset', 'custom');
}

let migrationsRan = false;

/**
 * Bootstrap entry point.  Safe to call multiple times: the actual migration
 * runs exactly once per page load.  `src/utils/storage/index.ts` invokes this at
 * module evaluation so `AppContext` (and any page) always reads clean shapes.
 */
export function runStorageMigrations(): void {
  if (migrationsRan) return;
  migrationsRan = true;
  try {
    migrateLegacyStorage();
  } catch {
    // Never let a storage repair failure block app start-up.
  }
}

/**
 * Remove only `linguaread_*` keys that contain truncated/invalid JSON and repair
 * known type mismatches, then return the keys that were removed.  Used by the
 * ErrorBoundary "重置应用数据" action before reloading.
 */
export function clearCorruptStorageKeys(): string[] {
  const removed: string[] = [];
  if (typeof localStorage === 'undefined') return removed;

  try {
    const keys: string[] = [];
    for (let i = 0; i < localStorage.length; i += 1) {
      const key = localStorage.key(i);
      if (key && key.startsWith('linguaread_')) keys.push(key);
    }

    for (const key of keys) {
      const raw = localStorage.getItem(key);
      if (raw === null) continue;
      const trimmed = raw.trim();
      if (!trimmed.startsWith('{') && !trimmed.startsWith('[') && !trimmed.startsWith('"')) {
        continue;
      }
      try {
        JSON.parse(raw);
      } catch {
        localStorage.removeItem(key);
        removed.push(key);
      }
    }
  } catch {
    // Storage unavailable — nothing to clean.
  }

  migrateLegacyStorage();
  return removed;
}
