export interface ExportData {
  version: string;
  exportedAt: string;
  deviceInfo: {
    userAgent: string;
    platform: string;
    language: string;
  };
  categories: ExportCategory[];
}

export interface ExportCategory {
  name: string;
  data: Record<string, unknown>;
}

export interface ExportOptions {
  selective?: string[];
}

export interface ImportResult {
  success: boolean;
  message: string;
  importedCategories: string[];
  skippedCategories: string[];
}

import { configureNotificationSettings } from './notifications';

const EXPORT_VERSION = '1.0.0';
const STORAGE_KEYS = [
  'linguaread_favorites',
  'linguaread_favorite_articles',
  'linguaread_bookmarks',
  'linguaread_quiz_history',
  'linguaread_voice_settings',
  'linguaread_reading_history',
  'linguaread_reading_time',
  'linguaread_course_progress',
  'linguaread_course_bookmarks',
  'linguaread_course_study_record',
  'linguaread_checkin_records',
  'linguaread_notes',
  'linguaread_messages',
  'linguaread_books',
  'linguaread_achievements',
  'linguaread_streak_data',
  'linguaread_read_articles_count',
  'linguaread_read_levels',
  'linguaread_completed_courses',
  'linguaread_visited_paths',
  'linguaread_wrong_words',
  'linguaread_review_records',
  'darkMode',
  // Settings added with the settings overhaul (appearance/language/
  // notifications/connected apps/accessibility/privacy/flags).
  'language',
  'linguaread_appearance',
  'linguaread_theme_preference',
  'linguaread_language_settings',
  'linguaread_notification_settings',
  'linguaread_connected_apps',
  'linguaread_accessibility_settings',
  'linguaread_a11y',
  'linguaread_privacy_settings',
  'linguaread_screen_reader_enabled',
  'linguaread_high_contrast',
  'linguaread_feature_flags',
  'linguaread_flag_overrides',
] as const;

const ALLOWED_CATEGORIES = new Set<string>(STORAGE_KEYS);

const OBJECT_VALUE_KEYS = new Set<string>([
  'linguaread_appearance',
  'linguaread_language_settings',
  'linguaread_notification_settings',
  'linguaread_connected_apps',
  'linguaread_accessibility_settings',
  'linguaread_a11y',
  'linguaread_privacy_settings',
  'linguaread_feature_flags',
]);

function isValidCategoryValue(name: string, value: unknown): boolean {
  if (value === undefined || typeof value === 'function' || typeof value === 'symbol') return false;
  if (name === 'darkMode') return typeof value === 'boolean';
  if (name === 'language' || name === 'linguaread_theme_preference') return typeof value === 'string';
  if (name === 'linguaread_screen_reader_enabled' || name === 'linguaread_high_contrast') {
    return typeof value === 'boolean' || typeof value === 'string';
  }
  if (OBJECT_VALUE_KEYS.has(name)) {
    return value !== null && typeof value === 'object' && !Array.isArray(value);
  }
  if (name === 'linguaread_flag_overrides') {
    return Array.isArray(value);
  }
  // Remaining categories are arbitrary JSON blobs but must still be
  // serializable primitives / plain data.
  try {
    JSON.stringify(value);
    return true;
  } catch {
    return false;
  }
}

function getDeviceInfo() {
  return {
    userAgent: navigator.userAgent,
    platform: navigator.platform,
    language: navigator.language,
  };
}

function gatherData(categories?: string[]): ExportCategory[] {
  // Never gather keys outside the whitelist, even when a caller passes them.
  const keys = (categories ?? [...STORAGE_KEYS]).filter((key) => ALLOWED_CATEGORIES.has(key));
  return keys.map((key) => {
    const raw = localStorage.getItem(key);
    let data: unknown = null;
    if (raw !== null) {
      try {
        data = JSON.parse(raw);
      } catch {
        // Preserve non-JSON legacy values as strings instead of aborting the
        // whole export.
        data = raw;
      }
    }
    return { name: key, data } as ExportCategory;
  });
}

export function exportAllData(options?: ExportOptions): ExportData {
  return {
    version: EXPORT_VERSION,
    exportedAt: new Date().toISOString(),
    deviceInfo: getDeviceInfo(),
    categories: gatherData(options?.selective),
  };
}

export function exportSelectiveData(categories: string[]): ExportData {
  return exportAllData({ selective: categories });
}

export function createExportBlob(data: ExportData): Blob {
  const json = JSON.stringify(data, null, 2);
  return new Blob([json], { type: 'application/json' });
}

export function downloadBlob(blob: Blob, filename: string): void {
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url;
  a.download = filename;
  document.body.appendChild(a);
  a.click();
  document.body.removeChild(a);
  URL.revokeObjectURL(url);
}

function isValidImportData(data: unknown): data is ExportData {
  if (!data || typeof data !== 'object') return false;
  const obj = data as Record<string, unknown>;
  if (typeof obj.version !== 'string') return false;
  if (typeof obj.exportedAt !== 'string') return false;
  if (!Array.isArray(obj.categories)) return false;
  return obj.categories.every(
    (cat: unknown) =>
      typeof cat === 'object' &&
      cat !== null &&
      'name' in cat &&
      'data' in (cat as Record<string, unknown>)
  );
}

function isVersionCompatible(version: string): boolean {
  const [major] = version.split('.').map(Number);
  const [currentMajor] = EXPORT_VERSION.split('.').map(Number);
  return major === currentMajor;
}

export async function importData(file: File): Promise<ImportResult> {
  try {
    const text = await file.text();
    const data = JSON.parse(text);

    if (!isValidImportData(data)) {
      return {
        success: false,
        message: 'Invalid data structure',
        importedCategories: [],
        skippedCategories: [],
      };
    }

    if (!isVersionCompatible(data.version)) {
      return {
        success: false,
        message: `Incompatible version: ${data.version}`,
        importedCategories: [],
        skippedCategories: [],
      };
    }

    const imported: string[] = [];
    const skipped: string[] = [];

    for (const category of data.categories) {
      if (!ALLOWED_CATEGORIES.has(category.name)) {
        skipped.push(category.name);
        continue;
      }
      if (!isValidCategoryValue(category.name, category.data)) {
        skipped.push(category.name);
        continue;
      }
      try {
        localStorage.setItem(category.name, JSON.stringify(category.data));
        imported.push(category.name);
      } catch {
        skipped.push(category.name);
      }
    }

    if (imported.length === 0) {
      return {
        success: false,
        message: 'No valid categories were imported',
        importedCategories: [],
        skippedCategories: skipped,
      };
    }

    // Refresh live consumers (theme, language, notification scheduler).
    window.dispatchEvent(new CustomEvent('linguaread-data-imported'));
    window.dispatchEvent(new CustomEvent('linguaread-appearance-change'));
    configureNotificationSettings();

    return {
      success: true,
      message: `Imported ${imported.length} categories`,
      importedCategories: imported,
      skippedCategories: skipped,
    };
  } catch {
    return {
      success: false,
      message: 'Failed to parse import file',
      importedCategories: [],
      skippedCategories: [],
    };
  }
}

export async function triggerExport(options?: ExportOptions): Promise<void> {
  const data = exportAllData(options);
  const blob = createExportBlob(data);
  const timestamp = new Date().toISOString().slice(0, 10);
  downloadBlob(blob, `lingua-backup-${timestamp}.json`);
}

export async function triggerImport(input: HTMLInputElement): Promise<ImportResult> {
  const file = input.files?.[0];
  if (!file) {
    return {
      success: false,
      message: 'No file selected',
      importedCategories: [],
      skippedCategories: [],
    };
  }
  return importData(file);
}
