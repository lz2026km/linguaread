import type { Article } from '../../types';

/**
 * Compact, build-time generated search sources.
 *
 * The full corpora (articles / grammar / courses / exams / quiz) weigh 50+ MB
 * together and take 20+ seconds to parse in the browser. SearchPage renders
 * from these compact rows first so the page is usable immediately; the full
 * engine remains available on demand.
 */
export interface GrammarQuickEntry {
  id: string;
  title: string;
  titleZh: string;
  content: string;
  level: string;
  category: string;
}

export interface CourseQuickEntry {
  id: string;
  title: string;
  titleZh: string;
  en: string;
  zh: string;
}

/** [paperId, title, titleZh] */
export type ExamPaperQuick = [string, string, string];
/** [paperIndex, questionId, question, questionZh] */
export type ExamQuestionQuick = [number, string, string, string];

export interface QuizQuickEntry {
  id: string;
  word: string;
  correctAnswer: string;
  phonetic: string;
}

export interface QuickSearchSources {
  articles: Article[];
  grammar: GrammarQuickEntry[];
  courses: CourseQuickEntry[];
  exams: {
    papers: ExamPaperQuick[];
    questions: ExamQuestionQuick[];
  };
  quiz: QuizQuickEntry[];
}

export interface QuickSearchResult {
  type: 'article' | 'grammar' | 'course' | 'exam' | 'quiz';
  id: string;
  title: string;
  titleZh: string;
  content: string;
  matchField: 'title' | 'content';
}

export interface QuickSearchStats {
  articles: number;
  grammar: number;
  courses: number;
  exams: number;
  examQuestions: number;
  quiz: number;
}

interface PreparedQuickSearchData {
  sources: QuickSearchSources;
  articles: Array<{
    item: Article;
    titleZhLower: string;
    contentEnLower: string;
    contentZhLower: string;
  }>;
  grammar: Array<{
    item: GrammarQuickEntry;
    titleZhLower: string;
    contentLower: string;
  }>;
  courses: Array<{
    item: CourseQuickEntry;
    titleZhLower: string;
    enLower: string;
    zhLower: string;
  }>;
  examQuestions: Array<{
    paperIndex: number;
    id: string;
    question: string;
    questionZh: string;
    questionLower: string;
    questionZhLower: string;
  }>;
  quiz: Array<{
    item: QuizQuickEntry;
    wordLower: string;
    answerLower: string;
  }>;
  spellCandidates: string[];
  featured: QuickSearchResult[];
  cache: Map<string, QuickSearchResult[]>;
}

const QUICK_CACHE_LIMIT = 40;
const PER_DOMAIN_LIMIT = 5;
const preparedCache = new WeakMap<QuickSearchSources, PreparedQuickSearchData>();

function lower(value: unknown): string {
  return typeof value === 'string' ? value.toLowerCase() : '';
}

function buildFeatured(sources: QuickSearchSources): QuickSearchResult[] {
  const featured: QuickSearchResult[] = [];

  for (const article of sources.articles.slice(0, 2)) {
    featured.push({
      type: 'article',
      id: article.id,
      title: article.title,
      titleZh: article.titleZh,
      content: article.contentZh || article.contentEn,
      matchField: 'title',
    });
  }

  for (const item of sources.grammar.slice(0, 2)) {
    featured.push({
      type: 'grammar',
      id: item.id,
      title: item.title,
      titleZh: item.titleZh,
      content: item.content,
      matchField: 'title',
    });
  }

  for (const item of sources.courses.slice(0, 2)) {
    featured.push({
      type: 'course',
      id: item.id,
      title: item.title,
      titleZh: item.titleZh,
      content: item.zh || item.en,
      matchField: 'title',
    });
  }

  const papers = sources.exams.papers;
  for (const question of sources.exams.questions.slice(0, 2)) {
    const paper = papers[question[0]];
    if (!paper) continue;
    featured.push({
      type: 'exam',
      id: `${paper[0]}-${question[1]}`,
      title: paper[1],
      titleZh: paper[2],
      content: question[3] || question[2],
      matchField: 'title',
    });
  }

  for (const item of sources.quiz.slice(0, 2)) {
    featured.push({
      type: 'quiz',
      id: item.id,
      title: item.word,
      titleZh: item.correctAnswer,
      content: item.phonetic ? `音标: ${item.phonetic}` : item.correctAnswer,
      matchField: 'title',
    });
  }

  return featured;
}

function prepare(sources: QuickSearchSources): PreparedQuickSearchData {
  const terms = new Set<string>();
  const articles = sources.articles.map((item) => {
    if (item.title) terms.add(item.title);
    return {
      item,
      titleZhLower: lower(item.titleZh),
      contentEnLower: lower(item.contentEn),
      contentZhLower: lower(item.contentZh),
    };
  });
  const grammar = sources.grammar.map((item) => {
    if (item.title) terms.add(item.title);
    return {
      item,
      titleZhLower: lower(item.titleZh),
      contentLower: lower(item.content),
    };
  });
  const courses = sources.courses.map((item) => ({
    item,
    titleZhLower: lower(item.titleZh),
    enLower: lower(item.en),
    zhLower: lower(item.zh),
  }));
  const examQuestions = sources.exams.questions.map((row) => ({
    paperIndex: row[0],
    id: row[1],
    question: row[2],
    questionZh: row[3],
    questionLower: lower(row[2]),
    questionZhLower: lower(row[3]),
  }));
  const quiz = sources.quiz.map((item) => {
    if (item.word) terms.add(item.word);
    return {
      item,
      wordLower: lower(item.word),
      answerLower: lower(item.correctAnswer),
    };
  });

  const spellCandidates = Array.from(terms)
    .filter((term) => /^[a-zA-Z][a-zA-Z\s'-]*$/.test(term) && term.length <= 30)
    .slice(0, 300);

  return {
    sources,
    articles,
    grammar,
    courses,
    examQuestions,
    quiz,
    spellCandidates,
    featured: buildFeatured(sources),
    cache: new Map(),
  };
}

function getPrepared(sources: QuickSearchSources): PreparedQuickSearchData {
  let prepared = preparedCache.get(sources);
  if (!prepared) {
    prepared = prepare(sources);
    preparedCache.set(sources, prepared);
  }
  return prepared;
}

/**
 * Filter the compact index with the same per-domain rules and ordering as the
 * original quick search (5 hits per domain: articles, grammar, courses, exams,
 * quiz), without touching the heavy corpora.
 */
export function searchQuickIndex(sources: QuickSearchSources, lowerQuery: string): QuickSearchResult[] {
  if (!lowerQuery) return [];
  const data = getPrepared(sources);
  const cached = data.cache.get(lowerQuery);
  if (cached) return cached;

  const results: QuickSearchResult[] = [];

  let count = 0;
  for (const row of data.articles) {
    if (
      row.titleZhLower.includes(lowerQuery) ||
      row.contentEnLower.includes(lowerQuery) ||
      row.contentZhLower.includes(lowerQuery)
    ) {
      const article = row.item;
      results.push({
        type: 'article',
        id: article.id,
        title: article.title,
        titleZh: article.titleZh,
        content: article.contentZh || article.contentEn,
        matchField: row.titleZhLower.includes(lowerQuery) ? 'title' : 'content',
      });
      count += 1;
      if (count >= PER_DOMAIN_LIMIT) break;
    }
  }

  count = 0;
  for (const row of data.grammar) {
    if (row.titleZhLower.includes(lowerQuery) || row.contentLower.includes(lowerQuery)) {
      const item = row.item;
      results.push({
        type: 'grammar',
        id: item.id,
        title: item.title,
        titleZh: item.titleZh,
        content: item.content,
        matchField: row.titleZhLower.includes(lowerQuery) ? 'title' : 'content',
      });
      count += 1;
      if (count >= PER_DOMAIN_LIMIT) break;
    }
  }

  count = 0;
  for (const row of data.courses) {
    if (
      row.titleZhLower.includes(lowerQuery) ||
      row.enLower.includes(lowerQuery) ||
      row.zhLower.includes(lowerQuery)
    ) {
      const item = row.item;
      results.push({
        type: 'course',
        id: item.id,
        title: item.title,
        titleZh: item.titleZh,
        content: item.zh || item.en,
        matchField: row.titleZhLower.includes(lowerQuery) ? 'title' : 'content',
      });
      count += 1;
      if (count >= PER_DOMAIN_LIMIT) break;
    }
  }

  count = 0;
  const papers = data.sources.exams.papers;
  for (const row of data.examQuestions) {
    if (row.questionLower.includes(lowerQuery) || row.questionZhLower.includes(lowerQuery)) {
      const paper = papers[row.paperIndex];
      if (!paper) continue;
      results.push({
        type: 'exam',
        id: `${paper[0]}-${row.id}`,
        title: paper[1],
        titleZh: paper[2],
        content: row.questionZh || row.question,
        matchField: row.questionZhLower.includes(lowerQuery) ? 'title' : 'content',
      });
      count += 1;
      if (count >= PER_DOMAIN_LIMIT) break;
    }
  }

  count = 0;
  for (const row of data.quiz) {
    if (row.wordLower.includes(lowerQuery) || row.answerLower.includes(lowerQuery)) {
      const item = row.item;
      results.push({
        type: 'quiz',
        id: item.id,
        title: item.word,
        titleZh: item.correctAnswer,
        content: item.phonetic ? `音标: ${item.phonetic}` : item.correctAnswer,
        matchField: row.wordLower.includes(lowerQuery) ? 'title' : 'content',
      });
      count += 1;
      if (count >= PER_DOMAIN_LIMIT) break;
    }
  }

  data.cache.set(lowerQuery, results);
  if (data.cache.size > QUICK_CACHE_LIMIT) {
    const oldest = data.cache.keys().next().value;
    if (oldest !== undefined) data.cache.delete(oldest);
  }
  return results;
}

/** Spelling candidates derived from the compact titles (same rules as before). */
export function getQuickSpellCandidates(sources: QuickSearchSources): string[] {
  return getPrepared(sources).spellCandidates;
}

/** Deterministic real entries shown on the empty search page. */
export function getFeaturedQuickResults(sources: QuickSearchSources): QuickSearchResult[] {
  return getPrepared(sources).featured;
}

export function getQuickSearchStats(sources: QuickSearchSources): QuickSearchStats {
  return {
    articles: sources.articles.length,
    grammar: sources.grammar.length,
    courses: sources.courses.length,
    exams: sources.exams.papers.length,
    examQuestions: sources.exams.questions.length,
    quiz: sources.quiz.length,
  };
}
