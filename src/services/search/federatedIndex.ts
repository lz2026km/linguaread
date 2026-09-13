import type { CorpusEntry } from './corpus';
import { buildCorpus } from './corpus';

export interface SearchSource {
  id: string;
  name: string;
  nameZh: string;
  type: SourceType;
  enabled: boolean;
  weight: number;
}

export type SourceType =
  | 'articles'
  | 'grammar'
  | 'quiz'
  | 'exams'
  | 'vocabulary'
  | 'idioms'
  | 'quotes'
  | 'courses'
  | 'listening'
  | 'reading'
  | 'blog'
  | 'tutor';

export interface FederatedResult {
  entry: CorpusEntry;
  score: number;
  source: string;
  sourceType: SourceType;
  snippet: string;
  highlights: string[];
}

interface SourceScoringConfig {
  baseWeight: number;
  typeBoost: number;
  recencyBoost: number;
}

const DEFAULT_SOURCE_CONFIGS: Record<SourceType, SourceScoringConfig> = {
  articles: { baseWeight: 1.0, typeBoost: 0.1, recencyBoost: 0.05 },
  grammar: { baseWeight: 0.9, typeBoost: 0.15, recencyBoost: 0.02 },
  quiz: { baseWeight: 0.8, typeBoost: 0.1, recencyBoost: 0.01 },
  exams: { baseWeight: 0.85, typeBoost: 0.12, recencyBoost: 0.01 },
  vocabulary: { baseWeight: 0.95, typeBoost: 0.2, recencyBoost: 0.02 },
  idioms: { baseWeight: 0.7, typeBoost: 0.08, recencyBoost: 0.01 },
  quotes: { baseWeight: 0.5, typeBoost: 0.05, recencyBoost: 0.01 },
  courses: { baseWeight: 0.9, typeBoost: 0.15, recencyBoost: 0.03 },
  listening: { baseWeight: 0.8, typeBoost: 0.1, recencyBoost: 0.02 },
  reading: { baseWeight: 0.85, typeBoost: 0.12, recencyBoost: 0.03 },
  blog: { baseWeight: 0.6, typeBoost: 0.06, recencyBoost: 0.08 },
  tutor: { baseWeight: 0.7, typeBoost: 0.08, recencyBoost: 0.04 },
};

const SOURCE_TYPE_MAP: Record<string, SourceType> = {
  article: 'articles',
  grammar: 'grammar',
  quiz: 'quiz',
  exam: 'exams',
  vocabulary: 'vocabulary',
  idiom: 'idioms',
  quote: 'quotes',
  course: 'courses',
  listening: 'listening',
  reading: 'reading',
  blog: 'blog',
  tutor: 'tutor',
};

function tokenize(text: string): string[] {
  return text
    .toLowerCase()
    .replace(/[^\w\s\u4e00-\u9fff]/g, ' ')
    .split(/\s+/)
    .filter(t => t.length > 1);
}

function computeBM25Score(queryTokens: string[], entry: CorpusEntry): number {
  const docText = `${entry.title} ${entry.titleZh} ${entry.content}`.toLowerCase();
  const docTokens = tokenize(docText);
  const docLen = docTokens.length;
  if (docLen === 0) return 0;

  const termFreqs = new Map<string, number>();
  for (const t of docTokens) {
    termFreqs.set(t, (termFreqs.get(t) || 0) + 1);
  }

  let score = 0;
  const k1 = 1.5;
  const b = 0.75;

  for (const term of queryTokens) {
    const tf = termFreqs.get(term) || 0;
    const numerator = tf * (k1 + 1);
    const denominator = tf + k1 * (1 - b + b * (docLen / 100));
    score += numerator / denominator;
  }

  return score;
}

function computeSourceScore(
  baseScore: number,
  entry: CorpusEntry,
  sourceType: SourceType,
  config: SourceScoringConfig
): number {
  let score = baseScore * config.baseWeight;

  const entryType = SOURCE_TYPE_MAP[entry.type] || entry.type;
  if (entryType === sourceType) {
    score *= (1 + config.typeBoost);
  }

  const metadata = entry.metadata as Record<string, unknown>;
  const createdAt = metadata.createdAt as string | undefined;
  if (createdAt) {
    try {
      const age = Date.now() - new Date(createdAt).getTime();
      const recencyDays = age / (24 * 60 * 60 * 1000);
      score *= (1 + config.recencyBoost * Math.exp(-recencyDays / 30));
    } catch { /* ignore */ }
  }

  return score;
}

function generateSnippet(content: string, queryTokens: string[], maxLength = 200): string {
  const lower = content.toLowerCase();
  let bestPos = 0;
  let bestScore = 0;

  const step = Math.max(1, Math.floor(maxLength / 4));
  for (let i = 0; i < lower.length; i += step) {
    let score = 0;
    for (const term of queryTokens) {
      if (lower.substring(i, i + term.length + 20).includes(term)) {
        score++;
      }
    }
    if (score > bestScore) {
      bestScore = score;
      bestPos = i;
    }
  }

  const start = Math.max(0, bestPos - Math.floor(maxLength / 4));
  const end = Math.min(content.length, start + maxLength);
  let snippet = content.slice(start, end);
  if (start > 0) snippet = '...' + snippet;
  if (end < content.length) snippet += '...';
  return snippet;
}

function findHighlights(entry: CorpusEntry, queryTokens: string[]): string[] {
  const highlights: string[] = [];
  const titleLower = entry.title.toLowerCase();
  const titleZhLower = entry.titleZh.toLowerCase();

  for (const term of queryTokens) {
    if (titleLower.includes(term)) highlights.push(term);
    else if (titleZhLower.includes(term)) highlights.push(term);
  }

  return Array.from(new Set(highlights));
}

export function getDefaultSources(): SearchSource[] {
  return [
    { id: 'articles', name: 'Articles', nameZh: '文章', type: 'articles', enabled: true, weight: 1.0 },
    { id: 'grammar', name: 'Grammar', nameZh: '语法', type: 'grammar', enabled: true, weight: 0.9 },
    { id: 'quiz', name: 'Quiz', nameZh: '测试', type: 'quiz', enabled: true, weight: 0.8 },
    { id: 'exams', name: 'Exams', nameZh: '考试', type: 'exams', enabled: true, weight: 0.85 },
    { id: 'vocabulary', name: 'Vocabulary', nameZh: '词汇', type: 'vocabulary', enabled: true, weight: 0.95 },
    { id: 'idioms', name: 'Idioms', nameZh: '习语', type: 'idioms', enabled: true, weight: 0.7 },
    { id: 'quotes', name: 'Quotes', nameZh: '名言', type: 'quotes', enabled: true, weight: 0.5 },
    { id: 'courses', name: 'Courses', nameZh: '课程', type: 'courses', enabled: true, weight: 0.9 },
    { id: 'listening', name: 'Listening', nameZh: '听力', type: 'listening', enabled: true, weight: 0.8 },
    { id: 'reading', name: 'Reading', nameZh: '阅读', type: 'reading', enabled: true, weight: 0.85 },
    { id: 'blog', name: 'Blog', nameZh: '博客', type: 'blog', enabled: true, weight: 0.6 },
    { id: 'tutor', name: 'Tutors', nameZh: '导师', type: 'tutor', enabled: true, weight: 0.7 },
  ];
}

export function federateSearch(
  query: string,
  sources?: SearchSource[],
  limit = 20
): FederatedResult[] {
  const enabledSources = (sources || getDefaultSources()).filter(s => s.enabled);
  if (enabledSources.length === 0) return [];

  const corpus = buildCorpus();
  const queryTokens = tokenize(query);
  if (queryTokens.length === 0) return [];

  const enabledTypes = new Set(enabledSources.map(s => s.type));
  const sourceWeightMap = new Map(enabledSources.map(s => [s.type, s.weight]));

  const results: FederatedResult[] = [];

  for (const entry of corpus) {
    const entrySourceType = SOURCE_TYPE_MAP[entry.type] || entry.type as SourceType;
    if (!enabledTypes.has(entrySourceType)) continue;

    const baseScore = computeBM25Score(queryTokens, entry);
    if (baseScore <= 0) continue;

    const config = DEFAULT_SOURCE_CONFIGS[entrySourceType] || DEFAULT_SOURCE_CONFIGS.articles;
    const sourceWeight = sourceWeightMap.get(entrySourceType) || 1;
    const score = computeSourceScore(baseScore, entry, entrySourceType, config) * sourceWeight;

    results.push({
      entry,
      score,
      source: entrySourceType,
      sourceType: entrySourceType,
      snippet: generateSnippet(entry.content, queryTokens),
      highlights: findHighlights(entry, queryTokens),
    });
  }

  results.sort((a, b) => b.score - a.score);
  return results.slice(0, limit);
}

export function getSourceStats(results: FederatedResult[]): Record<SourceType, number> {
  const stats: Partial<Record<SourceType, number>> = {};
  for (const result of results) {
    stats[result.sourceType] = (stats[result.sourceType] || 0) + 1;
  }
  return stats as Record<SourceType, number>;
}

export function mergeFederatedResults(
  resultSets: FederatedResult[][],
  limit = 20
): FederatedResult[] {
  const merged = new Map<string, FederatedResult>();

  for (const results of resultSets) {
    for (const result of results) {
      const existing = merged.get(result.entry.id);
      if (existing) {
        existing.score = Math.max(existing.score, result.score);
      } else {
        merged.set(result.entry.id, { ...result });
      }
    }
  }

  return Array.from(merged.values())
    .sort((a, b) => b.score - a.score)
    .slice(0, limit);
}

export function getSourceTypeLabel(type: SourceType, isZh: boolean): string {
  const labels: Record<SourceType, { en: string; zh: string }> = {
    articles: { en: 'Articles', zh: '文章' },
    grammar: { en: 'Grammar', zh: '语法' },
    quiz: { en: 'Quiz', zh: '测试' },
    exams: { en: 'Exams', zh: '考试' },
    vocabulary: { en: 'Vocabulary', zh: '词汇' },
    idioms: { en: 'Idioms', zh: '习语' },
    quotes: { en: 'Quotes', zh: '名言' },
    courses: { en: 'Courses', zh: '课程' },
    listening: { en: 'Listening', zh: '听力' },
    reading: { en: 'Reading', zh: '阅读' },
    blog: { en: 'Blog', zh: '博客' },
    tutor: { en: 'Tutors', zh: '导师' },
  };
  return labels[type]?.[isZh ? 'zh' : 'en'] || type;
}
