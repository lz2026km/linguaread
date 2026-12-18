import { articles } from '../../data/articles';
import { grammarData } from '../../data/grammar';
import { quizQuestions } from '../../data/quiz';
import { exams } from '../../data/exams';
import { idioms } from '../../data/idioms';
import { dailyQuotes } from '../../data/dailyQuotes';
import { courses } from '../../data/courses';
import { blogPosts } from '../../data/blog/posts';
import { listeningLessons } from '../../data/listening/listeningLessons';
import { readingComprehensions } from '../../data/reading/readingComprehensions';
import { mockTutors } from '../../data/tutors/mockTutors';
import { getVocabulary } from '../vocabulary/vocabularyCache';
import { lazyImport } from '../../utils/dedupe';
import { logger } from '../../utils/logger';
import { readSearchCache, writeSearchCache, deleteSearchCache } from './idbCache';

/**
 * IMPORTANT — bundle boundaries
 * -----------------------------
 * This module statically imports the whole content corpus (tens of MB). It is
 * only reachable through the lazy `search` / `CommandPalette` chunks; never
 * import it from the initial route/Header. Callers that can await should call
 * `buildCorpusAsync()` (re-exported by `services/search`) so data modules load
 * on demand and the corpus build happens off the interaction path. The sync
 * `buildCorpus()` API is kept for existing synchronous consumers.
 */

export interface CorpusEntry {
  id: string;
  type: 'article' | 'grammar' | 'quiz' | 'exam' | 'vocabulary' | 'idiom' | 'quote' | 'course' | 'listening' | 'reading' | 'blog' | 'tutor';
  title: string;
  titleZh: string;
  content: string;
  level: string;
  category: string;
  tags: string[];
  metadata: Record<string, unknown>;
}

const CACHE_KEY = 'linguaread_corpus_cache';
const CACHE_TTL = 5 * 60 * 1000;
const VERSION_KEY = 'linguaread_corpus_version';
const CURRENT_VERSION = '1.1.0';
const IDB_KEY = 'corpus';
let cachedCorpus: CorpusEntry[] | null = null;
let cacheTimestamp = 0;

interface CorpusPointer {
  storage: 'idb';
  version: string;
  totalDocuments: number;
  timestamp: number;
}

function isCacheValid(): boolean {
  return cachedCorpus !== null && Date.now() - cacheTimestamp < CACHE_TTL;
}

/**
 * Persist the corpus in IndexedDB (tens of MB do not fit in localStorage) and
 * keep only a small validated pointer in localStorage.
 */
function persistCache(corpus: CorpusEntry[]): void {
  const pointer: CorpusPointer = {
    storage: 'idb',
    version: CURRENT_VERSION,
    totalDocuments: corpus.length,
    timestamp: Date.now(),
  };
  try {
    localStorage.setItem(CACHE_KEY, JSON.stringify(pointer));
    localStorage.setItem(VERSION_KEY, CURRENT_VERSION);
  } catch {
    // localStorage may be unavailable (private mode); IndexedDB still works.
  }
  void writeSearchCache('corpus', {
    key: IDB_KEY,
    version: CURRENT_VERSION,
    totalDocuments: corpus.length,
    timestamp: Date.now(),
    data: corpus,
  });
}

function readPointer(): CorpusPointer | null {
  try {
    const raw = localStorage.getItem(CACHE_KEY);
    if (!raw) return null;
    const parsed = JSON.parse(raw) as Partial<CorpusPointer> & { data?: unknown };
    if (parsed.storage !== 'idb') return null;
    if (parsed.version !== CURRENT_VERSION) return null;
    if (typeof parsed.totalDocuments !== 'number' || typeof parsed.timestamp !== 'number') return null;
    return parsed as CorpusPointer;
  } catch {
    return null;
  }
}

/** Synchronous legacy path: only full payloads written by older versions. */
function loadCache(): CorpusEntry[] | null {
  try {
    const raw = localStorage.getItem(CACHE_KEY);
    if (!raw) return null;
    const parsed = JSON.parse(raw);
    if (!parsed || !parsed.data || !Array.isArray(parsed.data)) return null;
    if (Date.now() - parsed.timestamp > CACHE_TTL) return null;
    if (parsed.version !== CURRENT_VERSION) return null;
    return parsed.data as CorpusEntry[];
  } catch {
    return null;
  }
}

/** Async path used by search initialisation: validate pointer + IDB payload. */
async function loadCacheAsync(): Promise<CorpusEntry[] | null> {
  const pointer = readPointer();
  if (!pointer || Date.now() - pointer.timestamp > CACHE_TTL) return null;
  const record = await readSearchCache<CorpusEntry[]>('corpus', IDB_KEY);
  if (!record) return null;
  if (record.version !== CURRENT_VERSION || record.totalDocuments !== pointer.totalDocuments) {
    return null;
  }
  if (!Array.isArray(record.data)) return null;
  return record.data;
}

function safeArray<T>(arr: T[] | undefined | null): T[] {
  return Array.isArray(arr) ? arr : [];
}

/** 数据集合扩容后可能出现同类型重复 id，检索索引要求同类型内 id 唯一。 */
function dedupeCorpus(entries: CorpusEntry[]): CorpusEntry[] {
  const seen = new Set<string>();
  return entries.filter(entry => {
    const key = `${entry.type}:${entry.id}`;
    if (seen.has(key)) return false;
    seen.add(key);
    return true;
  });
}

function buildArticleCorpus(): CorpusEntry[] {
  return safeArray(articles).map(a => ({
    id: `article-${a.id}`,
    type: 'article' as const,
    title: a.title || '',
    titleZh: a.titleZh || '',
    content: `${a.contentEn || ''} ${a.contentZh || ''}`.trim(),
    level: a.level || 'all',
    category: a.category || 'article',
    tags: [a.author || '', a.category || '', a.level || ''],
    metadata: { author: a.author, wordCount: a.wordCount, difficulty: a.difficulty },
  }));
}

function buildGrammarCorpus(): CorpusEntry[] {
  return safeArray(grammarData).map(g => ({
    id: `grammar-${g.id}`,
    type: 'grammar' as const,
    title: g.title || '',
    titleZh: g.titleZh || '',
    content: `${g.content || ''} ${safeArray(g.examples).join(' ')}`.trim(),
    level: g.level || 'all',
    category: g.category || 'grammar',
    tags: [g.category || '', g.level || '', 'grammar'],
    metadata: { examples: g.examples },
  }));
}

function buildQuizCorpus(): CorpusEntry[] {
  return safeArray(quizQuestions).map(q => ({
    id: `quiz-${q.id}`,
    type: 'quiz' as const,
    title: q.word || '',
    titleZh: q.correctAnswer || '',
    content: `${q.word || ''} ${q.phonetic || ''} ${q.correctAnswer || ''} ${safeArray(q.options).join(' ')}`.trim(),
    level: q.level || 'all',
    category: 'vocabulary',
    tags: [q.level || '', 'quiz', q.word || ''],
    metadata: { phonetic: q.phonetic, options: q.options },
  }));
}

function buildExamCorpus(): CorpusEntry[] {
  return safeArray(exams).flatMap(exam =>
    safeArray(exam.questions).map(q => ({
      id: `exam-${q.id}`,
      type: 'exam' as const,
      title: q.question || '',
      titleZh: q.questionZh || '',
      content: `${q.question || ''} ${q.questionZh || ''} ${safeArray(q.options).join(' ')}`.trim(),
      level: exam.level || 'all',
      category: exam.levelName || exam.title || 'exam',
      tags: [exam.level || '', 'exam', exam.title || ''],
      metadata: { examTitle: exam.title, options: q.options },
    }))
  );
}

function buildVocabularyCorpus(): CorpusEntry[] {
  return safeArray(getVocabulary()).map(v => ({
    id: `vocabulary-${v.id}`,
    type: 'vocabulary' as const,
    title: v.word || '',
    titleZh: v.definitionZh || '',
    content: `${v.word || ''} ${v.phonetic || ''} ${v.definition || ''} ${v.definitionZh || ''} ${v.example || ''} ${v.exampleZh || ''}`.trim(),
    level: v.level || 'all',
    category: v.partOfSpeech || 'noun',
    tags: [v.partOfSpeech || '', v.level || '', v.word || ''],
    metadata: { phonetic: v.phonetic, partOfSpeech: v.partOfSpeech, frequency: v.frequency },
  }));
}

function buildIdiomCorpus(): CorpusEntry[] {
  return safeArray(idioms).map(i => ({
    id: `idiom-${i.id}`,
    type: 'idiom' as const,
    title: i.phrase || '',
    titleZh: i.meaning || '',
    content: `${i.phrase || ''} ${i.meaning || ''} ${i.example || ''}`.trim(),
    level: 'all',
    category: 'idioms',
    tags: ['idioms', 'phrases', i.phrase || ''],
    metadata: { example: i.example },
  }));
}

function buildQuoteCorpus(): CorpusEntry[] {
  return safeArray(dailyQuotes).map(q => ({
    id: `quote-${q.id}`,
    type: 'quote' as const,
    title: (q.text || '').slice(0, 80),
    titleZh: q.text || '',
    content: `${q.text || ''} ${q.author || ''} ${q.category || ''}`.trim(),
    level: 'all',
    category: q.category || 'quote',
    tags: [q.category || '', q.author || '', 'quote'],
    metadata: { author: q.author },
  }));
}

function buildCourseCorpus(): CorpusEntry[] {
  return safeArray(courses).flatMap(c =>
    safeArray(c.units).map(u => ({
      id: `course-${c.id}-${u.id}`,
      type: 'course' as const,
      title: `${c.title || ''} - ${u.title || ''}`,
      titleZh: `${c.titleZh || ''} - ${u.titleZh || ''}`,
      content: `${u.contentEn || ''} ${u.contentZh || ''} ${c.description || ''}`.trim(),
      level: c.level || 'all',
      category: c.publisher || 'course',
      tags: [c.level || '', c.publisher || '', c.grade || '', 'course'],
      metadata: { publisher: c.publisher, grade: c.grade, unitId: u.id },
    }))
  );
}

function buildListeningCorpus(): CorpusEntry[] {
  return safeArray(listeningLessons).map(l => ({
    id: `listening-${l.id}`,
    type: 'listening' as const,
    title: l.title || '',
    titleZh: l.titleZh || '',
    content: `${l.transcript || ''} ${l.transcriptZh || ''}`.trim(),
    level: l.level || 'all',
    category: l.category || 'listening',
    tags: [l.level || '', l.category || '', 'listening'],
    metadata: { duration: l.duration, categoryZh: l.categoryZh },
  }));
}

function buildReadingCorpus(): CorpusEntry[] {
  return safeArray(readingComprehensions).map(r => ({
    id: `reading-${r.id}`,
    type: 'reading' as const,
    title: r.title || '',
    titleZh: r.titleZh || '',
    content: `${r.passage || ''} ${r.passageZh || ''}`.trim(),
    level: r.level || 'all',
    category: r.category || 'reading',
    tags: [r.level || '', r.category || '', 'reading'],
    metadata: { questionCount: safeArray(r.questions).length },
  }));
}

function buildBlogCorpus(): CorpusEntry[] {
  return safeArray(blogPosts).map(p => ({
    id: `blog-${p.id}`,
    type: 'blog' as const,
    title: p.title || '',
    titleZh: p.title || '',
    content: `${p.title || ''} ${p.excerpt || ''} ${p.content || ''} ${safeArray(p.tags).join(' ')}`.trim(),
    level: 'all',
    category: p.category || 'blog',
    tags: [p.category || '', ...safeArray(p.tags), 'blog'],
    metadata: { author: p.author, readTime: p.readTime, publishedAt: p.publishedAt },
  }));
}

function buildTutorCorpus(): CorpusEntry[] {
  return safeArray(mockTutors).map(t => ({
    id: `tutor-${t.id}`,
    type: 'tutor' as const,
    title: t.name || '',
    titleZh: t.bio || '',
    content: `${t.name || ''} ${t.bio || ''} ${safeArray(t.specializations).join(' ')} ${t.nationality || ''} ${safeArray(t.teachingStyle).join(' ')}`.trim(),
    level: 'all',
    category: 'tutors',
    tags: [...safeArray(t.specializations), t.nationality || '', 'tutor'],
    metadata: { rating: t.rating, hourlyRate: t.hourlyRate, verified: t.verified },
  }));
}

export interface BuildCorpusOptions {
  /**
   * Persist the built corpus to IndexedDB (default true). The full-text worker
   * disables this because the cache pointer lives in localStorage, which is not
   * available inside a Worker, so writing the payload there would be wasted work.
   */
  persist?: boolean;
}

export function buildCorpus(options: BuildCorpusOptions = {}): CorpusEntry[] {
  if (isCacheValid()) return cachedCorpus!;

  const localCache = loadCache();
  if (localCache) {
    cachedCorpus = dedupeCorpus(localCache);
    cacheTimestamp = Date.now();
    return cachedCorpus;
  }

  const builders = [
    buildArticleCorpus,
    buildGrammarCorpus,
    buildQuizCorpus,
    buildExamCorpus,
    buildVocabularyCorpus,
    buildIdiomCorpus,
    buildQuoteCorpus,
    buildCourseCorpus,
    buildListeningCorpus,
    buildReadingCorpus,
    buildBlogCorpus,
    buildTutorCorpus,
  ];

  const corpus: CorpusEntry[] = [];
  for (const builder of builders) {
    try {
      corpus.push(...builder());
    } catch (error) {
   logger.warn('[corpus.ts] Ignored error:', error);
 }
  }

  cachedCorpus = dedupeCorpus(corpus);
  cacheTimestamp = Date.now();
  if (options.persist !== false) {
    persistCache(cachedCorpus);
  }

  return cachedCorpus;
}

/**
 * Memoized async accessor for callers that can await (e.g. the command
 * palette). The synchronous `buildCorpus()` API is intentionally preserved for
 * the many existing sync consumers; this helper shares a single in-flight
 * module load and is safe to call repeatedly.
 */
const loadCorpusModules = lazyImport(async () => {
  await Promise.all([
    import('../../data/articles'),
    import('../../data/grammar'),
    import('../../data/quiz'),
    import('../../data/exams'),
    import('../../data/idioms'),
    import('../../data/dailyQuotes'),
    import('../../data/courses'),
    import('../../data/blog/posts'),
    import('../../data/listening/listeningLessons'),
    import('../../data/reading/readingComprehensions'),
    import('../../data/tutors/mockTutors'),
    import('../../data/vocabulary'),
  ]);
});

export async function buildCorpusAsync(): Promise<CorpusEntry[]> {
  await loadCorpusModules();
  if (!isCacheValid()) {
    const cached = await loadCacheAsync();
    if (cached) {
      cachedCorpus = dedupeCorpus(cached);
      cacheTimestamp = Date.now();
      return cachedCorpus;
    }
  }
  return buildCorpus();
}

export function invalidateCorpusCache(): void {
  cachedCorpus = null;
  cacheTimestamp = 0;
  try {
    localStorage.removeItem(CACHE_KEY);
    localStorage.removeItem(VERSION_KEY);
  } catch { /* ignore */ }
  void deleteSearchCache('corpus', IDB_KEY);
}

export function getCorpusStats(): Record<string, number> {
  const corpus = buildCorpus();
  const stats: Record<string, number> = {};
  for (const entry of corpus) {
    stats[entry.type] = (stats[entry.type] || 0) + 1;
  }
  stats.total = corpus.length;
  return stats;
}
