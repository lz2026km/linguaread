export interface Annotation {
  id: string;
  text: string;
  category: string;
  note?: string;
  createdAt: string;
  updatedAt?: string;
  articleId?: string;
  articleTitle?: string;
  paragraphIndex?: number;
  startOffset?: number;
  endOffset?: number;
  tags?: string[];
  type?: 'word' | 'sentence' | 'paragraph' | 'note';
  /** Optional recorded pronunciation, exported as an Anki sound tag. */
  audioUrl?: string;
}

export interface AnnotationBundle {
  version: number;
  exportedAt: string;
  source: 'linguaread';
  annotations: Annotation[];
}

export interface ExportFormat {
  format: 'anki' | 'anki-cloze' | 'markdown' | 'json' | 'csv';
}

/** Stable ids for notes / annotations created in the reader. */
export function createAnnotationId(prefix = 'annotation'): string {
  try {
    if (typeof crypto !== 'undefined' && 'randomUUID' in crypto) {
      return `${prefix}_${crypto.randomUUID()}`;
    }
  } catch (error) {
   console.warn('[annotations.ts] Ignored error:', error);
 }
  return `${prefix}_${Date.now()}_${Math.random().toString(36).slice(2, 11)}`;
}

function sanitizeCell(value: string): string {
  return value.replace(/\t/g, ' ').replace(/\r?\n/g, ' ');
}

function annotationTags(annotation: Annotation): string {
  const tags = new Set<string>(['linguaread', annotation.category].filter(Boolean));
  (annotation.tags ?? []).forEach((tag) => {
    if (tag.trim()) tags.add(tag.trim().replace(/\s+/g, '_'));
  });
  if (annotation.type) tags.add(annotation.type);
  if (annotation.articleTitle) tags.add(annotation.articleTitle.replace(/\s+/g, '_'));
  return Array.from(tags).join(' ');
}

function annotationBack(annotation: Annotation): string {
  const parts = [annotation.category];
  if (annotation.note) parts.push(`Note: ${annotation.note}`);
  if (annotation.articleTitle) parts.push(`Article: ${annotation.articleTitle}`);
  if (annotation.audioUrl) parts.push(`[sound:${annotation.audioUrl}]`);
  return sanitizeCell(parts.filter(Boolean).join(' | '));
}

/**
 * Export annotations to TSV format for Anki import
 */
export function exportToAnki(annotations: Annotation[]): string {
  if (annotations.length === 0) {
    return '';
  }

  const headers = ['Front', 'Back', 'Tags'];
  const rows = annotations.map((annotation) => {
    const front = sanitizeCell(annotation.text);
    return [front, annotationBack(annotation), annotationTags(annotation)].join('\t');
  });

  return [headers.join('\t'), ...rows].join('\n');
}

/**
 * Export annotations as a cloze-deletion deck. The highlighted text is wrapped
 * in `{{c1::…}}` and the note becomes the Extra field, so it can be imported
 * into Anki's Cloze note type directly.
 */
export function exportToAnkiCloze(annotations: Annotation[]): string {
  if (annotations.length === 0) return '';
  const headers = ['Text', 'Extra', 'Tags'];
  const escapeCloze = (value: string) => value.replace(/[{}]/g, '');
  const rows = annotations.map((annotation) => {
    const text = escapeCloze(annotation.text);
    const cloze = annotation.type === 'paragraph' ? text : `{{c1::${text}}}`;
    const extra = sanitizeCell(
      [annotation.note, annotation.audioUrl ? `[sound:${annotation.audioUrl}]` : '']
        .filter(Boolean)
        .join('<br>')
    );
    return [sanitizeCell(cloze), extra, annotationTags(annotation)].join('\t');
  });
  return [headers.join('\t'), ...rows].join('\n');
}

/**
 * Export annotations to formatted Markdown
 */
export function exportToMarkdown(annotations: Annotation[]): string {
  if (annotations.length === 0) {
    return '# Annotations\n\n_No annotations found._\n';
  }

  const groupedByCategory = annotations.reduce<Record<string, Annotation[]>>(
    (acc, annotation) => {
      const category = annotation.category || 'Uncategorized';
      if (!acc[category]) {
        acc[category] = [];
      }
      acc[category].push(annotation);
      return acc;
    },
    {}
  );

  let markdown = '# Annotations\n\n';
  markdown += `_Exported on ${new Date().toLocaleDateString()}_\n\n`;
  markdown += `**Total: ${annotations.length} annotations**\n\n`;

  for (const [category, items] of Object.entries(groupedByCategory)) {
    markdown += `## ${category} (${items.length})\n\n`;

    for (const item of items) {
      markdown += `> "${item.text}"\n`;
      if (item.note) {
        markdown += `> \n> **Note:** ${item.note}\n`;
      }
      markdown += `> \n> _${new Date(item.createdAt).toLocaleString()}_\n\n`;
    }
  }

  return markdown;
}

/**
 * Export annotations to pretty-printed JSON
 */
export function exportToJSON(annotations: Annotation[]): string {
  return JSON.stringify(annotations, null, 2);
}

/**
 * Export annotations to CSV format
 */
export function exportToCSV(annotations: Annotation[]): string {
  if (annotations.length === 0) {
    return '';
  }

  const escapeCSV = (value: string): string => {
    if (value.includes(',') || value.includes('"') || value.includes('\n')) {
      return `"${value.replace(/"/g, '""')}"`;
    }
    return value;
  };

  const headers = ['ID', 'Text', 'Category', 'Note', 'Created At'];
  const rows = annotations.map((annotation) => {
    return [
      escapeCSV(annotation.id),
      escapeCSV(annotation.text),
      escapeCSV(annotation.category),
      escapeCSV(annotation.note || ''),
      escapeCSV(annotation.createdAt),
    ].join(',');
  });

  return [headers.join(','), ...rows].join('\n');
}

/**
 * Import annotations from JSON string, accepting either a bare array or a
 * versioned LinguaRead bundle.
 */
export function importFromJSON(json: string): Annotation[] {
  try {
    const parsed = JSON.parse(json);
    const raw = Array.isArray(parsed)
      ? parsed
      : parsed && Array.isArray(parsed.annotations)
        ? parsed.annotations
        : null;

    if (!raw) {
      throw new Error('Invalid format: expected an array or a bundle with annotations');
    }

    return raw.map((item: Record<string, unknown>, index: number) => {
      if (!item.text || typeof item.text !== 'string') {
        throw new Error(`Invalid item at index ${index}: missing text`);
      }

      return {
        id: (item.id as string) || createAnnotationId('imported'),
        text: item.text,
        category: (item.category as string) || 'Uncategorized',
        note: (item.note as string) || undefined,
        createdAt: (item.createdAt as string) || new Date().toISOString(),
        updatedAt: (item.updatedAt as string) || undefined,
        articleId: (item.articleId as string) || undefined,
        articleTitle: (item.articleTitle as string) || undefined,
        paragraphIndex:
          typeof item.paragraphIndex === 'number' ? item.paragraphIndex : undefined,
        startOffset: typeof item.startOffset === 'number' ? item.startOffset : undefined,
        endOffset: typeof item.endOffset === 'number' ? item.endOffset : undefined,
        tags: Array.isArray(item.tags) ? (item.tags as string[]) : undefined,
        type: (item.type as Annotation['type']) || undefined,
        audioUrl: (item.audioUrl as string) || undefined,
      };
    });
  } catch (error) {
    if (error instanceof SyntaxError) {
      throw new Error('Invalid JSON format');
    }
    throw error;
  }
}

/** Parse a CSV line respecting quoted fields (doubled quotes escape a quote). */
function parseCsvLine(line: string): string[] {
  const fields: string[] = [];
  let value = '';
  let quoted = false;
  for (let i = 0; i < line.length; i += 1) {
    const char = line[i];
    if (quoted) {
      if (char === '"' && line[i + 1] === '"') {
        value += '"';
        i += 1;
      } else if (char === '"') {
        quoted = false;
      } else {
        value += char;
      }
    } else if (char === '"') {
      quoted = true;
    } else if (char === ',') {
      fields.push(value);
      value = '';
    } else {
      value += char;
    }
  }
  fields.push(value);
  return fields;
}

/** Import annotations from the CSV format produced by {@link exportToCSV}. */
export function importFromCSV(csv: string): Annotation[] {
  const lines = csv.split(/\r?\n/).filter((line) => line.trim().length > 0);
  if (lines.length === 0) return [];
  const header = parseCsvLine(lines[0]).map((cell) => cell.toLowerCase());
  const hasHeader = header.includes('text');
  const start = hasHeader ? 1 : 0;
  const textIndex = hasHeader ? header.indexOf('text') : 1;
  const categoryIndex = hasHeader ? header.indexOf('category') : 2;
  const noteIndex = hasHeader ? header.indexOf('note') : 3;
  const createdIndex = hasHeader ? header.indexOf('created at') : 4;
  const idIndex = hasHeader ? header.indexOf('id') : 0;

  return lines.slice(start).map((line, index) => {
    const cells = parseCsvLine(line);
    const text = cells[textIndex] ?? '';
    if (!text) throw new Error(`Invalid CSV row ${index + 1}: missing text`);
    return {
      id: cells[idIndex] || createAnnotationId('imported'),
      text,
      category: cells[categoryIndex] || 'Uncategorized',
      note: cells[noteIndex] || undefined,
      createdAt: cells[createdIndex] || new Date().toISOString(),
    };
  });
}

/** Import annotations from the TSV format produced by {@link exportToAnki}. */
export function importFromAnki(tsv: string): Annotation[] {
  const lines = tsv.split(/\r?\n/).filter((line) => line.trim().length > 0);
  const rows = lines[0]?.toLowerCase().startsWith('front\t') ? lines.slice(1) : lines;
  return rows.map((line, index) => {
    const [front = '', back = '', tags = ''] = line.split('\t');
    if (!front.trim()) throw new Error(`Invalid Anki row ${index + 1}: missing front`);
    const tagList = tags.split(/\s+/).filter(Boolean);
    return {
      id: createAnnotationId('imported'),
      text: front.trim(),
      category: tagList.find((tag) => tag !== 'linguaread') || 'Imported',
      note: back.replace(/<br\s*\/?>/gi, '\n').replace(/^Note:\s*/i, '').trim() || undefined,
      createdAt: new Date().toISOString(),
      tags: tagList,
    };
  });
}

/** Export a versioned bundle so imports can be validated / migrated. */
export function exportBundle(annotations: Annotation[]): string {
  const bundle: AnnotationBundle = {
    version: 2,
    exportedAt: new Date().toISOString(),
    source: 'linguaread',
    annotations,
  };
  return JSON.stringify(bundle, null, 2);
}

/** Import a bundle, accepting legacy bare-array JSON too. */
export function importBundle(json: string): { version: number; annotations: Annotation[] } {
  let version = 1;
  try {
    const parsed = JSON.parse(json);
    if (parsed && typeof parsed.version === 'number') version = parsed.version;
  } catch (error) {
   console.warn('[annotations.ts] Ignored error:', error);
 }
  return { version, annotations: importFromJSON(json) };
}

/**
 * Download file with specified content
 */
export function downloadFile(
  content: string,
  filename: string,
  mimeType: string
): void {
  const blob = new Blob([content], { type: mimeType });
  const url = URL.createObjectURL(blob);

  const link = document.createElement('a');
  link.href = url;
  link.download = filename;
  link.style.display = 'none';

  document.body.appendChild(link);
  link.click();

  setTimeout(() => {
    document.body.removeChild(link);
    URL.revokeObjectURL(url);
  }, 100);
}

/**
 * Get MIME type for export format
 */
export function getMimeType(format: ExportFormat['format']): string {
  switch (format) {
    case 'anki':
    case 'anki-cloze':
      return 'text/tab-separated-values';
    case 'markdown':
      return 'text/markdown';
    case 'json':
      return 'application/json';
    case 'csv':
      return 'text/csv';
    default:
      return 'text/plain';
  }
}

/**
 * Get file extension for export format
 */
export function getFileExtension(format: ExportFormat['format']): string {
  switch (format) {
    case 'anki':
    case 'anki-cloze':
      return 'tsv';
    case 'markdown':
      return 'md';
    case 'json':
      return 'json';
    case 'csv':
      return 'csv';
    default:
      return 'txt';
  }
}

/**
 * Export annotations using specified format
 */
export function exportAnnotations(
  annotations: Annotation[],
  format: ExportFormat['format'],
  filename?: string
): void {
  let content: string;

  switch (format) {
    case 'anki':
      content = exportToAnki(annotations);
      break;
    case 'anki-cloze':
      content = exportToAnkiCloze(annotations);
      break;
    case 'markdown':
      content = exportToMarkdown(annotations);
      break;
    case 'json':
      content = exportBundle(annotations);
      break;
    case 'csv':
      content = exportToCSV(annotations);
      break;
    default:
      throw new Error(`Unsupported format: ${format}`);
  }

  const defaultFilename = `linguaread-annotations-${new Date().toISOString().split('T')[0]}`;
  const finalFilename = filename || `${defaultFilename}.${getFileExtension(format)}`;

  downloadFile(content, finalFilename, getMimeType(format));
}

/**
 * Generate summary statistics for annotations
 */
export function getAnnotationStats(annotations: Annotation[]): {
  total: number;
  byCategory: Record<string, number>;
  withNotes: number;
  recentCount: number;
} {
  const byCategory: Record<string, number> = {};
  let withNotes = 0;
  const oneWeekAgo = new Date();
  oneWeekAgo.setDate(oneWeekAgo.getDate() - 7);
  let recentCount = 0;

  for (const annotation of annotations) {
    byCategory[annotation.category] = (byCategory[annotation.category] || 0) + 1;
    if (annotation.note) {
      withNotes++;
    }
    if (new Date(annotation.createdAt) > oneWeekAgo) {
      recentCount++;
    }
  }

  return {
    total: annotations.length,
    byCategory,
    withNotes,
    recentCount,
  };
}

/**
 * Search annotations by text content
 */
export function searchAnnotations(
  annotations: Annotation[],
  query: string
): Annotation[] {
  const lowerQuery = query.toLowerCase();
  return annotations.filter(
    (annotation) =>
      annotation.text.toLowerCase().includes(lowerQuery) ||
      annotation.category.toLowerCase().includes(lowerQuery) ||
      annotation.note?.toLowerCase().includes(lowerQuery)
  );
}

/**
 * Sort annotations by specified criteria
 */
export function sortAnnotations(
  annotations: Annotation[],
  sortBy: 'date' | 'category' | 'text',
  order: 'asc' | 'desc' = 'desc'
): Annotation[] {
  const sorted = [...annotations];

  sorted.sort((a, b) => {
    let comparison = 0;

    switch (sortBy) {
      case 'date':
        comparison =
          new Date(a.createdAt).getTime() - new Date(b.createdAt).getTime();
        break;
      case 'category':
        comparison = a.category.localeCompare(b.category);
        break;
      case 'text':
        comparison = a.text.localeCompare(b.text);
        break;
    }

    return order === 'asc' ? comparison : -comparison;
  });

  return sorted;
}