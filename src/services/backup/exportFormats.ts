import { escapeHtml } from '../security/sanitize';
import { APP_VERSION } from '../../constants/version';

interface VocabularyEntry {
  word: string;
  definition: string;
  example?: string;
  partOfSpeech?: string;
  srsLevel?: number;
  nextReview?: string;
}

interface ExportOptions {
  includeExamples?: boolean;
  includeSRS?: boolean;
  includeTimestamp?: boolean;
  dateRange?: { start: string; end: string };
}

function generateCSV(headers: string[], rows: string[][]): string {
  const escape = (val: string) => {
    if (val.includes(',') || val.includes('"') || val.includes('\n')) {
      return `"${val.replace(/"/g, '""')}"`;
    }
    return val;
  };

  const lines = [headers.map(escape).join(',')];
  for (const row of rows) {
    lines.push(row.map(escape).join(','));
  }
  return lines.join('\r\n');
}

function downloadFile(content: string, filename: string, mimeType: string): void {
  const blob = new Blob([content], { type: mimeType });
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url;
  a.download = filename;
  document.body.appendChild(a);
  a.click();
  document.body.removeChild(a);
  URL.revokeObjectURL(url);
}

export function exportToCSV(
  words: VocabularyEntry[],
  options: ExportOptions = {}
): void {
  const { includeExamples = true, includeSRS = false } = options;

  const headers = ['Word', 'Definition', 'Part of Speech'];
  if (includeExamples) headers.push('Example');
  if (includeSRS) headers.push('SRS Level', 'Next Review');

  const rows = words.map((word) => {
    const row = [word.word, word.definition, word.partOfSpeech || ''];
    if (includeExamples) row.push(word.example || '');
    if (includeSRS) row.push(String(word.srsLevel || 0), word.nextReview || '');
    return row;
  });

  const csv = generateCSV(headers, rows);
  const date = new Date().toISOString().split('T')[0];
  downloadFile(csv, `linguaread_vocabulary_${date}.csv`, 'text/csv;charset=utf-8');
}

export function exportToAnki(
  words: VocabularyEntry[],
  options: ExportOptions = {}
): void {
  const { includeExamples = true } = options;

  const lines = words.map((word) => {
    const front = word.word;
    let back = word.definition;
    if (word.partOfSpeech) back += ` (${word.partOfSpeech})`;
    if (includeExamples && word.example) back += `<br><br><i>${word.example}</i>`;
    return `${front}\t${back}`;
  });

  const content = lines.join('\n');
  const date = new Date().toISOString().split('T')[0];
  downloadFile(
    content,
    `linguaread_anki_${date}.txt`,
    'text/plain;charset=utf-8'
  );
}

export function exportToJSON(
  words: VocabularyEntry[],
  options: ExportOptions = {}
): void {
  const { includeTimestamp = true } = options;

  const data = {
    ...(includeTimestamp ? { exportDate: new Date().toISOString(), appVersion: APP_VERSION } : {}),
    wordCount: words.length,
    words,
  };

  const json = JSON.stringify(data, null, 2);
  const date = new Date().toISOString().split('T')[0];
  downloadFile(
    json,
    `linguaread_vocabulary_${date}.json`,
    'application/json;charset=utf-8'
  );
}

export function exportToPDF(
  words: VocabularyEntry[],
  title: string = 'Vocabulary List'
): void {
  const printWindow = window.open('', '_blank');
  if (!printWindow) return;

  const wordRows = words
    .map(
      (w, i) => `
      <tr>
        <td style="padding:8px;border-bottom:1px solid #eee">${i + 1}</td>
        <td style="padding:8px;border-bottom:1px solid #eee;font-weight:600">${escapeHtml(w.word)}</td>
        <td style="padding:8px;border-bottom:1px solid #eee">${escapeHtml(w.definition)}</td>
        <td style="padding:8px;border-bottom:1px solid #eee">${escapeHtml(w.partOfSpeech || '')}</td>
      </tr>`
    )
    .join('');

  const safeTitle = escapeHtml(title);

  const html = `
    <!DOCTYPE html>
    <html>
    <head>
      <title>${safeTitle}</title>
      <style>
        body { font-family: Arial, sans-serif; padding: 40px; }
        h1 { font-size: 24px; margin-bottom: 20px; }
        table { width: 100%; border-collapse: collapse; }
        th { background: #2B5D3A; color: white; padding: 8px; text-align: left; }
        @media print { body { padding: 20px; } }
      </style>
    </head>
    <body>
      <h1>${safeTitle}</h1>
      <p>Exported from LinguaRead on ${escapeHtml(new Date().toLocaleDateString())}</p>
      <p>Total words: ${words.length}</p>
      <table>
        <thead>
          <tr><th>#</th><th>Word</th><th>Definition</th><th>POS</th></tr>
        </thead>
        <tbody>${wordRows}</tbody>
      </table>
    </body>
    </html>`;

  printWindow.document.write(html);
  printWindow.document.close();
  printWindow.print();
}

export function exportToTSV(
  words: VocabularyEntry[],
  options: ExportOptions = {}
): void {
  const { includeExamples = true, includeSRS = false } = options;

  const headers = ['Word', 'Definition', 'Part of Speech'];
  if (includeExamples) headers.push('Example');
  if (includeSRS) headers.push('SRS Level', 'Next Review');

  const rows = words.map((word) => {
    const row = [word.word, word.definition, word.partOfSpeech || ''];
    if (includeExamples) row.push(word.example || '');
    if (includeSRS) row.push(String(word.srsLevel || 0), word.nextReview || '');
    return row.join('\t');
  });

  const content = [headers.join('\t'), ...rows].join('\n');
  const date = new Date().toISOString().split('T')[0];
  downloadFile(content, `linguaread_vocabulary_${date}.tsv`, 'text/tab-separated-values;charset=utf-8');
}

export function getExportFormats(): { id: string; name: string; extension: string; description: string }[] {
  return [
    { id: 'csv', name: 'CSV', extension: '.csv', description: 'Comma-separated values' },
    { id: 'tsv', name: 'TSV', extension: '.tsv', description: 'Tab-separated values' },
    { id: 'anki', name: 'Anki', extension: '.txt', description: 'Anki flashcard format' },
    { id: 'json', name: 'JSON', extension: '.json', description: 'JSON format' },
    { id: 'pdf', name: 'PDF', extension: '.pdf', description: 'PDF document (prints)' },
  ];
}

export default {
  exportToCSV,
  exportToTSV,
  exportToAnki,
  exportToJSON,
  exportToPDF,
  getExportFormats,
};
