import { STORAGE_VERSION } from '../constants/defaults';

const APP_PREFIX = 'linguaread_';

/**
 * Get the estimated size of all app-related localStorage data in bytes.
 */
export function getStorageSize(): number {
  let total = 0;
  for (let i = 0; i < localStorage.length; i++) {
    const key = localStorage.key(i);
    if (key && key.startsWith(APP_PREFIX)) {
      const value = localStorage.getItem(key);
      if (value) {
        total += key.length * 2 + value.length * 2;
      }
    }
  }
  return total;
}

/**
 * Get a typed value from localStorage.
 */
export function getStorageItem<T>(key: string, defaultValue: T): T {
  try {
    const fullKey = `${APP_PREFIX}${key}`;
    const raw = localStorage.getItem(fullKey);
    if (raw === null) return defaultValue;
    return JSON.parse(raw) as T;
  } catch {
    return defaultValue;
  }
}

/**
 * 读取数值型可调参数。键缺失、JSON 损坏、类型不符或 NaN 时回退到默认值；
 * 用户已保存的合法数值（含 0 与负数）一律原样保留。
 * 注意：此处只读取，不写回存储，避免覆盖其他模块的数据格式。
 */
export function getNumberSetting(key: string, fallback: number): number {
  try {
    const raw = localStorage.getItem(`${APP_PREFIX}${key}`);
    if (raw === null || raw === '') return fallback;
    const parsed = JSON.parse(raw) as unknown;
    const value = typeof parsed === 'number' ? parsed : Number(parsed);
    return Number.isFinite(value) ? value : fallback;
  } catch {
    return fallback;
  }
}

/**
 * 读取对象型可调参数。键缺失、JSON 损坏、数组或基本类型时回退到默认值；
 * 合法对象原样返回（字段级校验由调用方完成）。
 */
export function getObjectSetting<T extends object>(key: string, fallback: T): T {
  try {
    const raw = localStorage.getItem(`${APP_PREFIX}${key}`);
    if (!raw) return fallback;
    const parsed = JSON.parse(raw) as unknown;
    if (parsed && typeof parsed === 'object' && !Array.isArray(parsed)) return parsed as T;
    return fallback;
  } catch {
    return fallback;
  }
}

/**
 * Set a typed value in localStorage.
 */
export function setStorageItem<T>(key: string, value: T): void {
  try {
    const fullKey = `${APP_PREFIX}${key}`;
    localStorage.setItem(fullKey, JSON.stringify(value));
  } catch (error) {
    console.error(`Error setting storage item "${key}":`, error);
  }
}

/**
 * Remove an item from localStorage.
 */
export function removeStorageItem(key: string): void {
  try {
    const fullKey = `${APP_PREFIX}${key}`;
    localStorage.removeItem(fullKey);
  } catch (error) {
    console.error(`Error removing storage item "${key}":`, error);
  }
}

/**
 * Clear all app-related localStorage data.
 */
export function clearAllStorage(): void {
  try {
    const keysToRemove: string[] = [];
    for (let i = 0; i < localStorage.length; i++) {
      const key = localStorage.key(i);
      if (key && key.startsWith(APP_PREFIX)) {
        keysToRemove.push(key);
      }
    }
    keysToRemove.forEach((key) => localStorage.removeItem(key));
  } catch (error) {
    console.error('Error clearing storage:', error);
  }
}

/**
 * Export all app-related localStorage data as a JSON string.
 */
export function exportStorageData(): string {
  const data: Record<string, unknown> = {};
  try {
    for (let i = 0; i < localStorage.length; i++) {
      const key = localStorage.key(i);
      if (key && key.startsWith(APP_PREFIX)) {
        const value = localStorage.getItem(key);
        if (value) {
          data[key] = JSON.parse(value);
        }
      }
    }
  } catch (error) {
    console.error('Error exporting storage:', error);
  }
  return JSON.stringify(data, null, 2);
}

/**
 * Import app data from a JSON string with basic validation.
 */
export function importStorageData(json: string): { success: boolean; message: string } {
  try {
    const data = JSON.parse(json);
    if (typeof data !== 'object' || data === null) {
      return { success: false, message: 'Invalid data format' };
    }

    let importedCount = 0;
    for (const [key, value] of Object.entries(data)) {
      if (key.startsWith(APP_PREFIX)) {
        try {
          localStorage.setItem(key, JSON.stringify(value));
          importedCount++;
        } catch {
          console.warn(`Failed to import key: ${key}`);
        }
      }
    }

    return {
      success: true,
      message: `Successfully imported ${importedCount} items`,
    };
  } catch {
    return { success: false, message: 'Invalid JSON format' };
  }
}

export interface StorageMigration {
  fromVersion: number;
  toVersion: number;
  migrate: () => void;
}

// Prefix is added by getStorageItem/setStorageItem, so full key is
// `linguaread_storage_version`.
const MIGRATION_KEY = 'storage_version';
const CURRENT_VERSION = STORAGE_VERSION;

/**
 * Get the current storage version.
 */
export function getStorageVersion(): number {
  return getStorageItem<number>(MIGRATION_KEY, CURRENT_VERSION);
}

/**
 * Run storage migrations between versions.
 */
export function migrateStorage(migrations: StorageMigration[]): void {
  let currentVersion = getStorageVersion();

  for (const migration of migrations) {
    if (currentVersion === migration.fromVersion) {
      try {
        migration.migrate();
        currentVersion = migration.toVersion;
        setStorageItem('storage_version', currentVersion);
      } catch (error) {
        console.error(
          `Migration from v${migration.fromVersion} to v${migration.toVersion} failed:`,
          error
        );
        break;
      }
    }
  }
}

/**
 * Get a human-readable size string from bytes.
 */
export function formatStorageSize(bytes: number): string {
  if (bytes < 1024) return `${bytes} B`;
  if (bytes < 1024 * 1024) return `${(bytes / 1024).toFixed(1)} KB`;
  return `${(bytes / (1024 * 1024)).toFixed(1)} MB`;
}

/**
 * Check if a key exists in app localStorage.
 */
export function hasStorageItem(key: string): boolean {
  try {
    const fullKey = `${APP_PREFIX}${key}`;
    return localStorage.getItem(fullKey) !== null;
  } catch {
    return false;
  }
}

/**
 * Get all keys matching a prefix.
 */
export function getStorageKeys(prefix: string): string[] {
  const keys: string[] = [];
  const fullPrefix = `${APP_PREFIX}${prefix}`;
  try {
    for (let i = 0; i < localStorage.length; i++) {
      const key = localStorage.key(i);
      if (key && key.startsWith(fullPrefix)) {
        keys.push(key.slice(APP_PREFIX.length));
      }
    }
  } catch {
    // ignore
  }
  return keys;
}

/**
 * Merge imported data with existing data (arrays are concatenated, objects are merged).
 */
export function mergeStorageData(
  existing: Record<string, unknown>,
  imported: Record<string, unknown>
): Record<string, unknown> {
  const merged = { ...existing };

  for (const [key, value] of Object.entries(imported)) {
    if (!key.startsWith(APP_PREFIX)) continue;

    const existingValue = merged[key];

    if (Array.isArray(existingValue) && Array.isArray(value)) {
      const combined = [...existingValue, ...value];
      const seen = new Set<string>();
      merged[key] = combined.filter((item: unknown) => {
        const record = item as { id?: unknown } | null;
        const id = String(record?.id ?? JSON.stringify(item));
        if (seen.has(id)) return false;
        seen.add(id);
        return true;
      });
    } else if (
      typeof existingValue === 'object' &&
      existingValue !== null &&
      typeof value === 'object' &&
      value !== null &&
      !Array.isArray(value)
    ) {
      merged[key] = { ...(existingValue as Record<string, unknown>), ...(value as Record<string, unknown>) };
    } else {
      merged[key] = value;
    }
  }

  return merged;
}
