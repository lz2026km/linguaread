interface ImportResult {
  success: boolean;
  imported: number;
  skipped: number;
  errors: string[];
  duplicates: number;
}

interface ParsedWord {
  word: string;
  definition: string;
  example?: string;
  partOfSpeech?: string;
}

function parseCSVLine(line: string): string[] {
  const result: string[] = [];
  let current = '';
  let inQuotes = false;

  for (let i = 0; i < line.length; i++) {
    const char = line[i];

    if (inQuotes) {
      if (char === '"') {
        if (i + 1 < line.length && line[i + 1] === '"') {
          current += '"';
          i++;
        } else {
          inQuotes = false;
        }
      } else {
        current += char;
      }
    } else {
      if (char === '"') {
        inQuotes = true;
      } else if (char === ',') {
        result.push(current.trim());
        current = '';
      } else {
        current += char;
      }
    }
  }

  result.push(current.trim());
  return result;
}

function parseCSV(content: string): ParsedWord[] {
  const lines = content.split(/\r?\n/).filter((l) => l.trim());
  if (lines.length < 2) return [];

  const header = lines[0].toLowerCase();
  const hasHeader =
    header.includes('word') || header.includes('definition') || header.includes('term');

  const startIdx = hasHeader ? 1 : 0;
  const words: ParsedWord[] = [];

  for (let i = startIdx; i < lines.length; i++) {
    const cols = parseCSVLine(lines[i]);
    if (cols.length < 2) continue;

    words.push({
      word: cols[0],
      definition: cols[1],
      partOfSpeech: cols[2] || undefined,
      example: cols[3] || undefined,
    });
  }

  return words;
}

function parseAnki(content: string): ParsedWord[] {
  return content
    .split(/\r?\n/)
    .filter((l) => l.trim())
    .map((line) => {
      const parts = line.split('\t');
      return {
        word: parts[0] || '',
        definition: parts[1]?.replace(/<[^>]+>/g, '') || '',
        example: parts[1]?.match(/<i>(.*?)<\/i>/)?.[1] || undefined,
      };
    })
    .filter((w) => w.word && w.definition);
}

function parseJSON(content: string): ParsedWord[] {
  const data = JSON.parse(content);
  const words = data.words || data.vocabulary || data;

  if (!Array.isArray(words)) return [];

  // Imported JSON is untrusted and uses several alternate field names per source.
  interface RawWord {
    word?: string; term?: string;
    definition?: string; meaning?: string; gloss?: string;
    example?: string; sentence?: string;
    partOfSpeech?: string; pos?: string;
  }

  return words
    .map((w: RawWord) => ({
      word: w.word || w.term || '',
      definition: w.definition || w.meaning || w.gloss || '',
      example: w.example || w.sentence || undefined,
      partOfSpeech: w.partOfSpeech || w.pos || undefined,
    }))
    .filter((w: ParsedWord) => w.word && w.definition);
}

function parseTSV(content: string): ParsedWord[] {
  const lines = content.split(/\r?\n/).filter((l) => l.trim());
  if (lines.length < 2) return [];

  const header = lines[0].toLowerCase();
  const hasHeader = header.includes('word') || header.includes('term');
  const startIdx = hasHeader ? 1 : 0;

  return lines.slice(startIdx).map((line) => {
    const cols = line.split('\t');
    return {
      word: cols[0] || '',
      definition: cols[1] || '',
      partOfSpeech: cols[2] || undefined,
      example: cols[3] || undefined,
    };
  });
}

export function parseImportFile(
  content: string,
  format: string
): ParsedWord[] {
  switch (format) {
    case 'csv':
      return parseCSV(content);
    case 'anki':
      return parseAnki(content);
    case 'json':
      return parseJSON(content);
    case 'tsv':
      return parseTSV(content);
    default:
      throw new Error(`Unsupported format: ${format}`);
  }
}

export function detectFormat(filename: string): string {
  const ext = filename.split('.').pop()?.toLowerCase();
  if (ext === 'csv') return 'csv';
  if (ext === 'tsv') return 'tsv';
  if (ext === 'txt') return 'anki';
  if (ext === 'json') return 'json';
  throw new Error('Unable to detect file format');
}

export function readFileAsText(file: File): Promise<string> {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onload = () => resolve(reader.result as string);
    reader.onerror = () => reject(new Error('Failed to read file'));
    reader.readAsText(file);
  });
}

export function validateImportWords(words: ParsedWord[]): {
  valid: ParsedWord[];
  invalid: string[];
} {
  const valid: ParsedWord[] = [];
  const invalid: string[] = [];

  for (const word of words) {
    if (!word.word.trim()) {
      invalid.push('Empty word found');
      continue;
    }
    if (!word.definition.trim()) {
      invalid.push(`Missing definition for "${word.word}"`);
      continue;
    }
    if (word.word.length > 100) {
      invalid.push(`Word too long: "${word.word.slice(0, 30)}..."`);
      continue;
    }
    valid.push(word);
  }

  return { valid, invalid };
}

export function deduplicateWords(words: ParsedWord[]): {
  unique: ParsedWord[];
  duplicates: number;
} {
  const seen = new Map<string, ParsedWord>();
  let duplicates = 0;

  for (const word of words) {
    const key = word.word.toLowerCase();
    if (seen.has(key)) {
      duplicates++;
    } else {
      seen.set(key, word);
    }
  }

  return {
    unique: Array.from(seen.values()),
    duplicates,
  };
}

export async function importFromFile(
  file: File,
  existingWords: { word: string }[] = []
): Promise<ImportResult> {
  const result: ImportResult = {
    success: true,
    imported: 0,
    skipped: 0,
    errors: [],
    duplicates: 0,
  };

  try {
    const content = await readFileAsText(file);
    const format = detectFormat(file.name);
    const words = parseImportFile(content, format);

    const { valid, invalid } = validateImportWords(words);
    result.errors.push(...invalid);

    const existingSet = new Set(existingWords.map((w) => w.word.toLowerCase()));
    const newWords: ParsedWord[] = [];

    for (const word of valid) {
      if (existingSet.has(word.word.toLowerCase())) {
        result.duplicates++;
      } else {
        newWords.push(word);
        existingSet.add(word.word.toLowerCase());
      }
    }

    result.imported = newWords.length;
    result.success = result.errors.length === 0 || result.imported > 0;

    return result;
  } catch (error) {
    result.success = false;
    result.errors.push((error as Error).message);
    return result;
  }
}

export function getSupportedFormats(): string[] {
  return ['csv', 'tsv', 'anki', 'json'];
}
