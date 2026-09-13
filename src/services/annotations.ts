export interface Annotation {
  id: string;
  text: string;
  category: string;
  note?: string;
  createdAt: string;
}

export interface ExportFormat {
  format: 'anki' | 'markdown' | 'json' | 'csv';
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
    const front = annotation.text.replace(/\t/g, ' ').replace(/\n/g, ' ');
    const back = [
      annotation.category,
      annotation.note ? `Note: ${annotation.note}` : '',
    ]
      .filter(Boolean)
      .join(' | ')
      .replace(/\t/g, ' ')
      .replace(/\n/g, ' ');
    const tags = [annotation.category, 'linguaread'].join(' ');
    return [front, back, tags].join('\t');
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
 * Import annotations from JSON string
 */
export function importFromJSON(json: string): Annotation[] {
  try {
    const parsed = JSON.parse(json);

    if (!Array.isArray(parsed)) {
      throw new Error('Invalid format: expected an array');
    }

    return parsed.map((item: Record<string, unknown>, index: number) => {
      if (!item.text || typeof item.text !== 'string') {
        throw new Error(`Invalid item at index ${index}: missing text`);
      }

      return {
        id: (item.id as string) || `imported-${Date.now()}-${index}`,
        text: item.text,
        category: (item.category as string) || 'Uncategorized',
        note: (item.note as string) || undefined,
        createdAt: (item.createdAt as string) || new Date().toISOString(),
      };
    });
  } catch (error) {
    if (error instanceof SyntaxError) {
      throw new Error('Invalid JSON format');
    }
    throw error;
  }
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
  let mimeType: string;
  let extension: string;

  switch (format) {
    case 'anki':
      content = exportToAnki(annotations);
      mimeType = getMimeType('anki');
      extension = getFileExtension('anki');
      break;
    case 'markdown':
      content = exportToMarkdown(annotations);
      mimeType = getMimeType('markdown');
      extension = getFileExtension('markdown');
      break;
    case 'json':
      content = exportToJSON(annotations);
      mimeType = getMimeType('json');
      extension = getFileExtension('json');
      break;
    case 'csv':
      content = exportToCSV(annotations);
      mimeType = getMimeType('csv');
      extension = getFileExtension('csv');
      break;
    default:
      throw new Error(`Unsupported format: ${format}`);
  }

  const defaultFilename = `linguaread-annotations-${new Date().toISOString().split('T')[0]}`;
  const finalFilename = filename || `${defaultFilename}.${extension}`;

  downloadFile(content, finalFilename, mimeType);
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