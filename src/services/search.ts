import Fuse, { IFuseOptions } from 'fuse.js';
import { Article, GrammarItem, QuizQuestion, Course, Level } from '../types';

export interface SearchResultEntry {
  type: 'article' | 'grammar' | 'quiz' | 'course' | 'page';
  id: string;
  title: string;
  titleZh: string;
  excerpt: string;
  level?: string;
  tags?: string[];
}

export interface SearchResult {
  type: 'article' | 'grammar' | 'quiz' | 'course' | 'page';
  id: string;
  title: string;
  titleZh: string;
  excerpt: string;
  score: number;
  icon?: string;
  entry: SearchResultEntry;
}

export interface SearchOptions {
  query: string;
  types?: string[];
  levels?: Level[];
  limit?: number;
}

interface SearchableItem {
  type: 'article' | 'grammar' | 'quiz' | 'course' | 'page';
  id: string;
  title: string;
  titleZh: string;
  excerpt: string;
  keywords: string;
  level?: string;
  tags?: string[];
}

const RECENT_SEARCHES_KEY = 'linguaread_recent_searches';
const MAX_RECENT = 10;

let articleIndex: Fuse<SearchableItem> | null = null;
let grammarIndex: Fuse<SearchableItem> | null = null;
let quizIndex: Fuse<SearchableItem> | null = null;
let courseIndex: Fuse<SearchableItem> | null = null;
let globalIndex: Fuse<SearchableItem> | null = null;

const fuseOptions: IFuseOptions<SearchableItem> = {
  keys: [
    { name: 'title', weight: 0.35 },
    { name: 'titleZh', weight: 0.35 },
    { name: 'keywords', weight: 0.2 },
    { name: 'excerpt', weight: 0.1 },
  ],
  threshold: 0.4,
  includeScore: true,
  minMatchCharLength: 1,
};

function toSearchable(article: Article): SearchableItem {
  return {
    type: 'article',
    id: article.id,
    title: article.title,
    titleZh: article.titleZh,
    excerpt: article.contentEn.slice(0, 120),
    keywords: `${article.category} ${article.level} ${article.author}`,
    level: article.level,
  };
}

function toSearchableGrammar(g: GrammarItem): SearchableItem {
  return {
    type: 'grammar',
    id: g.id,
    title: g.title,
    titleZh: g.titleZh,
    excerpt: g.content.slice(0, 120),
    keywords: `${g.category} ${g.level}`,
    level: g.level,
  };
}

function toSearchableQuiz(q: QuizQuestion): SearchableItem {
  return {
    type: 'quiz',
    id: q.id,
    title: q.word,
    titleZh: q.correctAnswer,
    excerpt: q.phonetic,
    keywords: `${q.level} ${q.options.join(' ')}`,
    level: q.level,
  };
}

function toSearchableCourse(c: Course): SearchableItem {
  return {
    type: 'course',
    id: c.id,
    title: c.title,
    titleZh: c.titleZh,
    excerpt: c.description.slice(0, 120),
    keywords: `${c.level} ${c.publisher} ${c.grade}`,
    level: c.level,
  };
}

export function createIndex(
  articles: Article[],
  grammar: GrammarItem[],
  quizzes: QuizQuestion[],
  courses: Course[]
): void {
  const articleItems = articles.map(toSearchable);
  const grammarItems = grammar.map(toSearchableGrammar);
  const quizItems = quizzes.map(toSearchableQuiz);
  const courseItems = courses.map(toSearchableCourse);

  articleIndex = new Fuse(articleItems, fuseOptions);
  grammarIndex = new Fuse(grammarItems, fuseOptions);
  quizIndex = new Fuse(quizItems, fuseOptions);
  courseIndex = new Fuse(courseItems, fuseOptions);

  const allItems = [...articleItems, ...grammarItems, ...quizItems, ...courseItems];
  globalIndex = new Fuse(allItems, fuseOptions);
}

function searchIndex(
  index: Fuse<SearchableItem> | null,
  query: string,
  limit: number
): SearchResult[] {
  if (!index) return [];
  return index.search(query, { limit }).map(r => ({
    type: r.item.type,
    id: r.item.id,
    title: r.item.title,
    titleZh: r.item.titleZh,
    excerpt: r.item.excerpt,
    score: r.score ?? 0,
    entry: {
      type: r.item.type,
      id: r.item.id,
      title: r.item.title,
      titleZh: r.item.titleZh,
      excerpt: r.item.excerpt,
      level: r.item.level,
      tags: r.item.tags,
    },
  }));
}

export function search(options: SearchOptions): SearchResult[] {
  const { query, types, levels, limit = 20 } = options;
  if (!query.trim()) return [];

  const typeSet = types && types.length > 0 ? new Set(types) : null;
  const levelSet = levels && levels.length > 0 ? new Set(levels as string[]) : null;

  const results: SearchResult[] = [];

  if (!typeSet || typeSet.has('article')) {
    results.push(...searchIndex(articleIndex, query, limit));
  }
  if (!typeSet || typeSet.has('grammar')) {
    results.push(...searchIndex(grammarIndex, query, limit));
  }
  if (!typeSet || typeSet.has('quiz')) {
    results.push(...searchIndex(quizIndex, query, limit));
  }
  if (!typeSet || typeSet.has('course')) {
    results.push(...searchIndex(courseIndex, query, limit));
  }

  const filtered = levelSet
    ? results.filter(r => r.entry?.level && levelSet.has(r.entry.level))
    : results;

  filtered.sort((a, b) => a.score - b.score);
  return filtered.slice(0, limit);
}

export function getRecentSearches(): string[] {
  try {
    const data = localStorage.getItem(RECENT_SEARCHES_KEY);
    return data ? JSON.parse(data) : [];
  } catch {
    return [];
  }
}

export function addRecentSearch(query: string): void {
  if (!query.trim()) return;
  const recent = getRecentSearches().filter(r => r !== query);
  recent.unshift(query);
  if (recent.length > MAX_RECENT) recent.pop();
  localStorage.setItem(RECENT_SEARCHES_KEY, JSON.stringify(recent));
}

export function clearRecentSearches(): void {
  localStorage.removeItem(RECENT_SEARCHES_KEY);
}

export function getSearchSuggestions(query: string): string[] {
  if (!query.trim()) return getRecentSearches().slice(0, 5);

  const recent = getRecentSearches().filter(r =>
    r.toLowerCase().includes(query.toLowerCase())
  );

  const indexResults = globalIndex
    ? globalIndex.search(query, { limit: 5 }).map(r => r.item.title)
    : [];

  const combined = [...new Set([...recent, ...indexResults])];
  return combined.slice(0, 8);
}

export const getSuggestions = getSearchSuggestions;
