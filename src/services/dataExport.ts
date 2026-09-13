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
] as const;

function getDeviceInfo() {
  return {
    userAgent: navigator.userAgent,
    platform: navigator.platform,
    language: navigator.language,
  };
}

function gatherData(categories?: string[]): ExportCategory[] {
  const keys = categories ?? [...STORAGE_KEYS];
  return keys.map((key) => {
    const raw = localStorage.getItem(key);
    return {
      name: key,
      data: raw ? JSON.parse(raw) : null,
    };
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
      if (category.data !== null && category.data !== undefined) {
        try {
          localStorage.setItem(category.name, JSON.stringify(category.data));
          imported.push(category.name);
        } catch {
          skipped.push(category.name);
        }
      } else {
        skipped.push(category.name);
      }
    }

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
