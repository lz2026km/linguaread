import { Article, Level } from '../types';

export interface RecommendationInput {
  articles: Article[];
  readingHistory: string[];
  favorites: string[];
  level: string;
}

export interface RecommendationResult {
  article: Article;
  score: number;
  reason: string;
}

const LEVEL_ORDER: Record<string, number> = {
  elementary: 0,
  junior: 1,
  senior: 2,
  university: 3,
};

const CATEGORY_DIVERSITY_MAP: Record<string, string[]> = {
  literature: ['news', 'science', 'essay'],
  news: ['literature', 'science', 'technology'],
  science: ['news', 'technology', 'environment'],
  essay: ['literature', 'culture', 'education'],
  technology: ['science', 'news', 'education'],
  environment: ['science', 'society', 'health'],
  culture: ['literature', 'history', 'education'],
  education: ['science', 'technology', 'culture'],
  economy: ['news', 'society', 'technology'],
  society: ['news', 'economy', 'health'],
  history: ['culture', 'literature', 'education'],
  health: ['science', 'society', 'environment'],
};

export const getLevelMatch = (articleLevel: string, userLevel: string): number => {
  const articleIdx = LEVEL_ORDER[articleLevel] ?? 1;
  const userIdx = LEVEL_ORDER[userLevel] ?? 1;
  const diff = Math.abs(articleIdx - userIdx);
  if (diff === 0) return 1;
  if (diff === 1) return 0.7;
  if (diff === 2) return 0.4;
  return 0.2;
};

export const getRecencyScore = (articleId: string, history: string[]): number => {
  if (!history || history.length === 0) return 0.5;
  const idx = history.indexOf(articleId);
  if (idx === -1) return 0.3;
  const recency = 1 - idx / history.length;
  return 0.3 + recency * 0.7;
};

export const getPopularityScore = (articleId: string, allHistory: string[]): number => {
  if (!allHistory || allHistory.length === 0) return 0.5;
  const count = allHistory.filter(id => id === articleId).length;
  const maxCount = Math.max(
    ...Object.values(
      allHistory.reduce((acc, id) => {
        acc[id] = (acc[id] || 0) + 1;
        return acc;
      }, {} as Record<string, number>)
    ),
    1
  );
  return 0.3 + (count / maxCount) * 0.7;
};

export const getDiversityScore = (article: Article, selectedCategories: string[]): number => {
  if (!selectedCategories || selectedCategories.length === 0) return 0.5;
  const relatedCategories = CATEGORY_DIVERSITY_MAP[article.category] || [];
  const hasRelated = selectedCategories.some(cat => relatedCategories.includes(cat));
  const hasSame = selectedCategories.includes(article.category);
  if (hasSame) return 0.3;
  if (hasRelated) return 0.8;
  return 0.6;
};

export const calculateScore = (
  article: Article,
  readingHistory: string[],
  favorites: string[],
  level: string,
  allArticles: Article[] = []
): number => {
  const levelMatch = getLevelMatch(article.level, level);
  const recency = getRecencyScore(article.id, readingHistory);
  const popularity = getPopularityScore(article.id, readingHistory);
  const readSet = new Set(readingHistory);
  const userCategories = allArticles
    .filter(a => readSet.has(a.id))
    .map(a => a.category);
  const diversity = getDiversityScore(article, userCategories);

  const score = levelMatch * 0.4 + recency * 0.2 + popularity * 0.2 + diversity * 0.2;
  return Math.round(score * 1000) / 1000;
};

const getReason = (
  article: Article,
  levelMatch: number,
  recency: number,
  isFavorited: boolean
): string => {
  if (isFavorited) return 'Based on your favorites';
  if (levelMatch >= 0.9) return 'Perfect match for your level';
  if (recency >= 0.8) return 'Based on your recent reading';
  if (levelMatch >= 0.7) return 'Matches your current level';
  return 'Recommended for you';
};

export const getReadingTimeEstimate = (wordCount: number): string => {
  const minutes = Math.ceil(wordCount / 200);
  if (minutes < 1) return '< 1 min';
  return `${minutes} min`;
};

export const getRecommendations = (
  input: RecommendationInput,
  limit: number = 6
): RecommendationResult[] => {
  const { articles, readingHistory, favorites, level } = input;

  if (!articles || articles.length === 0) return [];

  const readSet = new Set(readingHistory);
  const userCategories = articles
    .filter(a => readSet.has(a.id))
    .map(a => a.category);

  const results: RecommendationResult[] = [];

  for (const article of articles) {
    const levelMatch = getLevelMatch(article.level, level);
    const recency = getRecencyScore(article.id, readingHistory);
    const popularity = getPopularityScore(article.id, readingHistory);
    const diversity = getDiversityScore(article, userCategories);

    const score = levelMatch * 0.4 + recency * 0.2 + popularity * 0.2 + diversity * 0.2;
    const isFavorited = favorites.includes(article.id);
    const reason = getReason(article, levelMatch, recency, isFavorited);

    results.push({
      article,
      score: Math.round(score * 1000) / 1000,
      reason,
    });
  }

  results.sort((a, b) => {
    if (b.score !== a.score) return b.score - a.score;
    return a.article.title.localeCompare(b.article.title);
  });

  return results.slice(0, limit);
};
