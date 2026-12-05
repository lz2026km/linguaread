import {
  clearCorruptStorageKeys,
  getStoredArray,
  getStoredBoolean,
  getStoredNumber,
  getStoredObject,
  getStoredString,
  isArray,
  isObject,
  migrateLegacyStorage,
  safeJsonParse,
} from '../storageGuard';

describe('storageGuard', () => {
  beforeEach(() => {
    localStorage.clear();
  });

  it('safeJsonParse returns the fallback for corrupt JSON', () => {
    expect(safeJsonParse('{bad', [])).toEqual([]);
    expect(safeJsonParse('', { ok: true })).toEqual({ ok: true });
    expect(safeJsonParse(null, 0)).toBe(0);
  });

  it('isArray / isObject reject the wrong shapes', () => {
    expect(isArray([])).toBe(true);
    expect(isArray({})).toBe(false);
    expect(isObject({})).toBe(true);
    expect(isObject([])).toBe(false);
    expect(isObject(null)).toBe(false);
  });

  it('repairs truncated JSON to the array fallback and writes it back', () => {
    localStorage.setItem('linguaread_notes', '{bad');
    expect(getStoredArray('linguaread_notes')).toEqual([]);
    expect(localStorage.getItem('linguaread_notes')).toBe('[]');
  });

  it('repairs a wrong type (object where array expected)', () => {
    localStorage.setItem('linguaread_favorites', '{}');
    expect(getStoredArray('linguaread_favorites')).toEqual([]);
    expect(JSON.parse(localStorage.getItem('linguaread_favorites')!)).toEqual([]);
  });

  it('returns valid arrays untouched', () => {
    const notes = [{ id: 'n1', content: 'hello' }];
    localStorage.setItem('linguaread_notes', JSON.stringify(notes));
    expect(getStoredArray('linguaread_notes')).toEqual(notes);
  });

  it('does not write when the key is absent', () => {
    expect(getStoredArray('linguaread_notes')).toEqual([]);
    expect(localStorage.getItem('linguaread_notes')).toBeNull();
  });

  it('repairs corrupt objects and keeps valid ones', () => {
    localStorage.setItem('linguaread_streak_data', '{bad');
    expect(getStoredObject('linguaread_streak_data', { currentStreak: 0 })).toEqual({
      currentStreak: 0,
    });
    expect(localStorage.getItem('linguaread_streak_data')).toBe('{"currentStreak":0}');

    localStorage.setItem('linguaread_streak_data', '{"currentStreak":4}');
    expect(getStoredObject('linguaread_streak_data', { currentStreak: 0 })).toEqual({
      currentStreak: 4,
    });
  });

  it('repairs invalid numbers and booleans', () => {
    localStorage.setItem('linguaread_reading_time', 'not-a-number');
    expect(getStoredNumber('linguaread_reading_time', 0)).toBe(0);
    expect(localStorage.getItem('linguaread_reading_time')).toBe('0');

    localStorage.setItem('linguaread_reader_preset', 'custom');
    expect(getStoredString('linguaread_reader_preset', 'custom')).toBe('custom');

    localStorage.setItem('some_bool', 'maybe');
    expect(getStoredBoolean('some_bool', true)).toBe(true);
    expect(localStorage.getItem('some_bool')).toBe('true');
    localStorage.setItem('some_bool', 'false');
    expect(getStoredBoolean('some_bool', true)).toBe(false);
  });

  it('migrates all known keys to their documented shapes', () => {
    localStorage.setItem('linguaread_notes', '{}');
    localStorage.setItem('linguaread_quiz_history', '{bad');
    localStorage.setItem('linguaread_reading_history', '{"bad":1}');
    localStorage.setItem('linguaread_bookmarks', '"nope"');
    localStorage.setItem('linguaread_streak_data', '[]');
    localStorage.setItem('linguaread_read_articles_count', 'oops');

    migrateLegacyStorage();

    expect(JSON.parse(localStorage.getItem('linguaread_notes')!)).toEqual([]);
    expect(JSON.parse(localStorage.getItem('linguaread_quiz_history')!)).toEqual([]);
    expect(JSON.parse(localStorage.getItem('linguaread_reading_history')!)).toEqual([]);
    expect(JSON.parse(localStorage.getItem('linguaread_bookmarks')!)).toEqual([]);
    expect(JSON.parse(localStorage.getItem('linguaread_streak_data')!)).toEqual({
      currentStreak: 0,
      lastCheckInDate: '',
      longestStreak: 0,
    });
    expect(localStorage.getItem('linguaread_read_articles_count')).toBe('0');
  });

  it('clears only truncated linguaread_* keys', () => {
    localStorage.setItem('linguaread_notes', '{bad');
    localStorage.setItem('linguaread_favorites', '{}');
    localStorage.setItem('other_key', '{bad');

    const removed = clearCorruptStorageKeys();

    expect(removed).toContain('linguaread_notes');
    expect(localStorage.getItem('linguaread_notes')).toBeNull();
    // Wrong type is repaired, not removed.
    expect(JSON.parse(localStorage.getItem('linguaread_favorites')!)).toEqual([]);
    // Unrelated keys are untouched.
    expect(localStorage.getItem('other_key')).toBe('{bad');
  });
});
