/**
 * Compatibility facade.
 *
 * Historically this file duplicated ~100 exports that now live in
 * `src/utils/storage/*`.  Importing from here still works, but the single
 * source of truth is the modular implementation.  Only the generic safe
 * storage helpers remain here (they are used as-is by social components).
 */

export * from './storage/index';

export function safeGet<T>(key: string, fallback: T): T {
  try {
    const value = localStorage.getItem(key);
    if (value === null || value === undefined) return fallback;
    return JSON.parse(value) as T;
  } catch {
    return fallback;
  }
}

export function safeSet(key: string, value: unknown): boolean {
  try {
    localStorage.setItem(key, JSON.stringify(value));
    return true;
  } catch {
    return false;
  }
}

export function safeRemove(key: string): boolean {
  try {
    localStorage.removeItem(key);
    return true;
  } catch {
    return false;
  }
}
