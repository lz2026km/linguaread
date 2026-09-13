export interface SnippetResult {
  text: string;
  highlights: Array<{ start: number; end: number; term: string }>;
  relevanceScore: number;
  sentenceIndex: number;
}

export interface SnippetConfig {
  maxLength: number;
  contextWindow: number;
  maxSnippets: number;
  highlightTag: string;
}

const DEFAULT_CONFIG: SnippetConfig = {
  maxLength: 200,
  contextWindow: 3,
  maxSnippets: 5,
  highlightTag: 'mark',
};

function splitIntoSentences(text: string): string[] {
  const sentences = text
    .replace(/([.!?])\s+/g, '$1|')
    .split('|')
    .map(s => s.trim())
    .filter(s => s.length > 0);
  return sentences;
}

function computeSentenceRelevance(sentence: string, terms: string[]): number {
  const lower = sentence.toLowerCase();
  let score = 0;
  for (const term of terms) {
    if (lower.includes(term.toLowerCase())) {
      score += 1;
      if (lower.indexOf(term.toLowerCase()) < sentence.length * 0.3) {
        score += 0.5;
      }
    }
  }
  return score / Math.max(terms.length, 1);
}

function findHighlights(text: string, terms: string[]): Array<{ start: number; end: number; term: string }> {
  const highlights: Array<{ start: number; end: number; term: string }> = [];
  const lower = text.toLowerCase();

  for (const term of terms) {
    const termLower = term.toLowerCase();
    let pos = 0;
    while (true) {
      const idx = lower.indexOf(termLower, pos);
      if (idx === -1) break;
      highlights.push({ start: idx, end: idx + term.length, term });
      pos = idx + 1;
    }
  }

  highlights.sort((a, b) => a.start - b.start);
  return highlights;
}

function extractContextWindow(
  sentences: string[],
  matchIndex: number,
  windowSize: number
): string {
  const start = Math.max(0, matchIndex - windowSize);
  const end = Math.min(sentences.length, matchIndex + windowSize + 1);
  const context = sentences.slice(start, end).join(' ');
  if (start > 0) return '...' + context;
  if (end < sentences.length) return context + '...';
  return context;
}

export function generateSnippets(
  content: string,
  terms: string[],
  config: Partial<SnippetConfig> = {}
): SnippetResult[] {
  const fullConfig = { ...DEFAULT_CONFIG, ...config };
  const sentences = splitIntoSentences(content);

  const scoredSentences = sentences.map((sentence, index) => ({
    sentence,
    index,
    score: computeSentenceRelevance(sentence, terms),
  }));

  scoredSentences.sort((a, b) => b.score - a.score);

  const snippets: SnippetResult[] = [];
  const usedIndices = new Set<number>();

  for (const { sentence, index, score } of scoredSentences) {
    if (score <= 0) break;
    if (snippets.length >= fullConfig.maxSnippets) break;
    if (usedIndices.has(index)) continue;

    const context = extractContextWindow(sentences, index, fullConfig.contextWindow);
    const truncated = context.length > fullConfig.maxLength
      ? context.slice(0, fullConfig.maxLength) + '...'
      : context;

    const highlights = findHighlights(truncated, terms);

    snippets.push({
      text: truncated,
      highlights,
      relevanceScore: score,
      sentenceIndex: index,
    });

    for (let i = Math.max(0, index - fullConfig.contextWindow); i <= Math.min(sentences.length - 1, index + fullConfig.contextWindow); i++) {
      usedIndices.add(i);
    }
  }

  snippets.sort((a, b) => b.relevanceScore - a.relevanceScore);
  return snippets;
}

export function highlightSnippet(
  snippet: SnippetResult,
  config: Partial<SnippetConfig> = {}
): string {
  const fullConfig = { ...DEFAULT_CONFIG, ...config };
  let text = snippet.text;

  const sortedHighlights = [...snippet.highlights].sort((a, b) => b.start - a.start);

  for (const highlight of sortedHighlights) {
    const before = text.slice(0, highlight.start);
    const match = text.slice(highlight.start, highlight.end);
    const after = text.slice(highlight.end);
    text = `${before}<${fullConfig.highlightTag}>${match}</${fullConfig.highlightTag}>${after}`;
  }

  return text;
}

export function generateBestSnippet(
  content: string,
  terms: string[],
  config: Partial<SnippetConfig> = {}
): string {
  const snippets = generateSnippets(content, terms, config);
  if (snippets.length === 0) {
    return content.slice(0, DEFAULT_CONFIG.maxLength) + '...';
  }
  return snippets[0].text;
}

export function multiMatchHighlight(
  text: string,
  terms: string[],
  config: Partial<SnippetConfig> = {}
): string {
  const fullConfig = { ...DEFAULT_CONFIG, ...config };
  const highlights = findHighlights(text, terms);
  if (highlights.length === 0) return text;

  let result = text;
  let offset = 0;

  for (const highlight of highlights) {
    const adjustedStart = highlight.start + offset;
    const adjustedEnd = highlight.end + offset;
    const before = result.slice(0, adjustedStart);
    const match = result.slice(adjustedStart, adjustedEnd);
    const after = result.slice(adjustedEnd);
    result = `${before}<${fullConfig.highlightTag}>${match}</${fullConfig.highlightTag}>${after}`;
    offset += fullConfig.highlightTag.length * 2 + 2;
  }

  return result;
}

export function getSnippetStats(
  snippets: SnippetResult[]
): {
  avgRelevance: number;
  totalHighlights: number;
  avgLength: number;
} {
  if (snippets.length === 0) return { avgRelevance: 0, totalHighlights: 0, avgLength: 0 };

  const avgRelevance = snippets.reduce((sum, s) => sum + s.relevanceScore, 0) / snippets.length;
  const totalHighlights = snippets.reduce((sum, s) => sum + s.highlights.length, 0);
  const avgLength = snippets.reduce((sum, s) => sum + s.text.length, 0) / snippets.length;

  return { avgRelevance, totalHighlights, avgLength };
}
