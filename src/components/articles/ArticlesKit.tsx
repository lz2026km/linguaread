/**
 * Articles browsing kit.
 *
 * Consolidates the standalone article filter/card/bulk-action components into
 * one integration surface so ArticlesListPage can render the whole kit with a
 * single import. Filters, sorting and the search query are URL-synced and
 * honour the learner's real reading history / progress.
 */
import React, { useCallback, useEffect, useMemo, useState } from 'react';
import { useSearchParams } from 'react-router-dom';
import { Link } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import { Search, X } from 'lucide-react';
import type { Article, Level } from '../../types';
import { getReadingHistory } from '../../utils/storage';
import {
  addFavoriteArticle,
  getFavoriteArticles,
  removeFavoriteArticle,
} from '../../utils/storage/favoriteArticles';
import { getAllReadingProgress, type ReadingProgress } from '../../services/cache/articleCache';
import { getRecommendations } from '../../services/recommendation';
import { setArticleFinished } from '../reader/readerSettings';
import AdvancedFilters from './AdvancedFilters';
import ArticleFilterDrawer from './ArticleFilterDrawer';
import ArticleGridCard from './ArticleGridCard';
import ArticleListCard from './ArticleListCard';
import ArticleRow from './ArticleRow';
import BulkActionBar from './BulkActionBar';
import ContinueReadingStrip from './ContinueReadingStrip';
import SortDropdown from './SortDropdown';
import ViewModeToggle from './ViewModeToggle';
import VirtualizedList from '../perf/VirtualizedList';

type ViewMode = 'grid' | 'list' | 'compact';
type SortValue = 'newest' | 'oldest' | 'popular' | 'readingTime' | 'difficulty';
type ReadStatus = 'all' | 'read' | 'unread';
type AdvancedFilterState = {
  levels: Level[];
  categories: string[];
  authors: string[];
  readingTimeRange: [number, number];
  difficultyRange: [number, number];
  readStatus: ReadStatus;
  sort: SortValue;
  viewMode: ViewMode;
  hasProgress: boolean | null;
};
type DrawerFilterState = {
  levels: string[];
  categories: string[];
  readingTime: { min: number; max: number };
  difficulty: { min: number; max: number };
  hasProgress: boolean | null;
  sortBy: string;
};

const DEFAULT_ADVANCED: AdvancedFilterState = {
  levels: [],
  categories: [],
  authors: [],
  readingTimeRange: [0, 60],
  difficultyRange: [0, 10],
  readStatus: 'all',
  sort: 'newest',
  viewMode: 'grid',
  hasProgress: null,
};
const DEFAULT_DRAWER: DrawerFilterState = {
  levels: [],
  categories: [],
  readingTime: { min: 0, max: 999 },
  difficulty: { min: 0, max: 10 },
  hasProgress: null,
  sortBy: 'newest',
};

const SORT_VALUES: SortValue[] = ['newest', 'oldest', 'popular', 'readingTime', 'difficulty'];
const VIEW_VALUES: ViewMode[] = ['grid', 'list', 'compact'];

function parseSort(value: string | null): SortValue {
  return SORT_VALUES.includes(value as SortValue) ? (value as SortValue) : 'newest';
}

function parseView(value: string | null): ViewMode {
  return VIEW_VALUES.includes(value as ViewMode) ? (value as ViewMode) : 'grid';
}

function snippetFor(article: Article, query: string): string | undefined {
  if (!query) return undefined;
  const lower = query.toLowerCase();
  const content = article.contentEn || '';
  const index = content.toLowerCase().indexOf(lower);
  if (index < 0) return undefined;
  const start = Math.max(0, index - 40);
  const end = Math.min(content.length, index + query.length + 60);
  return `${start > 0 ? '…' : ''}${content.slice(start, end).trim()}${end < content.length ? '…' : ''}`;
}

interface ArticlesKitProps {
  articles: Article[];
  /** Called when the user searches body text so the page can upgrade to the full corpus. */
  onRequestFullCorpus?: () => void;
  fullCorpusLoading?: boolean;
  fullCorpusError?: Error | null;
}

const ArticlesKit: React.FC<ArticlesKitProps> = ({
  articles,
  onRequestFullCorpus,
  fullCorpusLoading = false,
  fullCorpusError = null,
}) => {
  const { t } = useTranslation();
  const [searchParams, setSearchParams] = useSearchParams();
  const [filters, setFilters] = useState<AdvancedFilterState>(() => ({
    ...DEFAULT_ADVANCED,
    sort: parseSort(searchParams.get('sort')),
    viewMode: parseView(searchParams.get('view')),
    levels: searchParams.get('level') ? [searchParams.get('level') as Level] : [],
    authors: searchParams.get('author') ? [searchParams.get('author') as string] : [],
  }));
  const [drawerFilters, setDrawerFilters] = useState<DrawerFilterState>(DEFAULT_DRAWER);
  const [drawerOpen, setDrawerOpen] = useState(false);
  const [selectedIds, setSelectedIds] = useState<string[]>([]);
  const [hiddenIds, setHiddenIds] = useState<string[]>([]);
  const [query, setQuery] = useState(searchParams.get('q') ?? '');
  const [favoritesOnly, setFavoritesOnly] = useState(searchParams.get('favorites') === '1');
  const [readIds, setReadIds] = useState<Set<string>>(
    () => new Set(getReadingHistory().map((entry) => entry.articleId))
  );
  const [favoriteIds, setFavoriteIds] = useState<Set<string>>(
    () => new Set(getFavoriteArticles().map((favorite) => favorite.articleId))
  );
  const [progressMap, setProgressMap] = useState<Record<string, ReadingProgress>>({});

  // The list renders from the compact index first. As soon as the user
  // searches, ask the page to load the full corpus so body-text matching
  // keeps working exactly as before (the index only carries excerpts).
  useEffect(() => {
    if (query.trim()) onRequestFullCorpus?.();
  }, [query, onRequestFullCorpus]);

  // Load real per-article progress (IndexedDB-backed cache).
  useEffect(() => {
    let cancelled = false;
    void getAllReadingProgress().then((rows) => {
      if (cancelled) return;
      const map: Record<string, ReadingProgress> = {};
      rows.forEach((row) => {
        map[row.articleId] = row;
      });
      setProgressMap(map);
    });
    return () => {
      cancelled = true;
    };
  }, []);

  // Keep the URL in sync with the visible filter/search state.
  useEffect(() => {
    const next = new URLSearchParams();
    if (query.trim()) next.set('q', query.trim());
    if (favoritesOnly) next.set('favorites', '1');
    if (filters.levels.length === 1) next.set('level', filters.levels[0]);
    if (filters.authors.length === 1) next.set('author', filters.authors[0]);
    if (filters.sort !== 'newest') next.set('sort', filters.sort);
    if (filters.viewMode !== 'grid') next.set('view', filters.viewMode);
    if (next.toString() !== searchParams.toString()) {
      setSearchParams(next, { replace: true });
    }
  }, [query, favoritesOnly, filters.levels, filters.authors, filters.sort, filters.viewMode, searchParams, setSearchParams]);

  const sortedArticles = useMemo(() => {
    const copy = articles.filter((article) => !hiddenIds.includes(article.id));
    switch (filters.sort) {
      case 'oldest':
        return copy.sort((a, b) => new Date(a.createdAt).getTime() - new Date(b.createdAt).getTime());
      case 'popular':
        return copy.sort((a, b) => ((b as { views?: number }).views ?? 0) - ((a as { views?: number }).views ?? 0));
      case 'readingTime':
        return copy.sort((a, b) => a.wordCount - b.wordCount);
      case 'difficulty':
        return copy.sort((a, b) => (b.difficulty ?? 0) - (a.difficulty ?? 0));
      default:
        return copy.sort((a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime());
    }
  }, [articles, filters.sort, hiddenIds]);

  const visibleArticles = useMemo(() => {
    const lowerQuery = query.trim().toLowerCase();
    return sortedArticles.filter((article) => {
      if (favoritesOnly && !favoriteIds.has(article.id)) return false;
      if (filters.levels.length && !filters.levels.includes(article.level)) return false;
      if (filters.categories.length && !filters.categories.includes(article.category)) return false;
      if (filters.authors.length && !filters.authors.includes(article.author)) return false;
      if (article.difficulty < filters.difficultyRange[0] || article.difficulty > filters.difficultyRange[1]) {
        return false;
      }
      const minutes = Math.ceil(article.wordCount / 200);
      if (minutes < filters.readingTimeRange[0] || minutes > filters.readingTimeRange[1]) return false;

      const hasProgress = Boolean(progressMap[article.id] && progressMap[article.id].readPercentage > 0);
      if (filters.hasProgress === true && !hasProgress) return false;
      if (filters.hasProgress === false && hasProgress) return false;

      if (filters.readStatus === 'read' && !readIds.has(article.id)) return false;
      if (filters.readStatus === 'unread' && readIds.has(article.id)) return false;

      if (lowerQuery) {
        const haystack = `${article.title} ${article.titleZh} ${article.author} ${article.contentEn}`.toLowerCase();
        if (!haystack.includes(lowerQuery)) return false;
      }
      return true;
    });
  }, [sortedArticles, filters, query, progressMap, readIds, favoritesOnly, favoriteIds]);

  const continueItems = useMemo(
    () =>
      getReadingHistory().map((historyEntry) => ({
        articleId: historyEntry.articleId,
        title: historyEntry.title,
        titleZh: historyEntry.titleZh,
        progress: Math.round((progressMap[historyEntry.articleId]?.readPercentage ?? 0) * 100),
        lastReadAt: historyEntry.readAt,
      })),
    [progressMap]
  );

  const recommendations = useMemo(
    () =>
      getRecommendations(
        {
          articles,
          readingHistory: Array.from(readIds),
          favorites: Array.from(favoriteIds),
          level: 'senior',
        },
        3
      ),
    [articles, readIds, favoriteIds]
  );

  const selectAll = useCallback(() => setSelectedIds(visibleArticles.map((a) => a.id)), [visibleArticles]);
  const deselectAll = useCallback(() => setSelectedIds([]), []);

  const addFavorites = useCallback(() => {
    selectedIds.forEach((id) => {
      const article = articles.find((candidate) => candidate.id === id);
      if (!article) return;
      addFavoriteArticle({
        id: `fav_${article.id}`,
        articleId: article.id,
        title: article.title,
        titleZh: article.titleZh,
        author: article.author,
        level: article.level,
        createdAt: new Date().toISOString(),
      });
    });
    setFavoriteIds(new Set(getFavoriteArticles().map((favorite) => favorite.articleId)));
    setSelectedIds([]);
  }, [selectedIds, articles]);

  const markRead = useCallback(() => {
    selectedIds.forEach((id) => {
      if (!readIds.has(id)) setArticleFinished(id);
    });
    setReadIds((prev) => new Set([...prev, ...selectedIds]));
    setSelectedIds([]);
  }, [selectedIds, readIds]);

  const removeSelected = useCallback(() => {
    setHiddenIds((prev) => [...new Set([...prev, ...selectedIds])]);
    setSelectedIds([]);
  }, [selectedIds]);

  const toggleFavorite = useCallback((article: Article) => {
    if (favoriteIds.has(article.id)) {
      removeFavoriteArticle(article.id);
      setFavoriteIds((prev) => {
        const next = new Set(prev);
        next.delete(article.id);
        return next;
      });
    } else {
      addFavoriteArticle({
        id: `fav_${article.id}`,
        articleId: article.id,
        title: article.title,
        titleZh: article.titleZh,
        author: article.author,
        level: article.level,
        createdAt: new Date().toISOString(),
      });
      setFavoriteIds((prev) => new Set(prev).add(article.id));
    }
  }, [favoriteIds]);

  const viewMode = filters.viewMode;
  const setViewMode = useCallback((mode: ViewMode) => setFilters((prev) => ({ ...prev, viewMode: mode })), []);
  const setSort = useCallback((sort: string) => setFilters((prev) => ({ ...prev, sort: parseSort(sort) })), []);

  const applyDrawer = useCallback((next: DrawerFilterState) => {
    setDrawerFilters(next);
    setFilters((prev) => ({
      ...prev,
      levels: next.levels as Level[],
      categories: next.categories,
      authors: [],
      readingTimeRange: [next.readingTime.min, next.readingTime.max === 999 ? 120 : next.readingTime.max],
      difficultyRange: [next.difficulty.min, next.difficulty.max],
      hasProgress: next.hasProgress,
      readStatus: next.hasProgress === true ? 'unread' : prev.readStatus,
      sort: parseSort(next.sortBy),
    }));
  }, []);

  return (
    <div data-testid="articles-kit" className="space-y-4">
      <ContinueReadingStrip articles={continueItems} allArticles={articles} />

      {recommendations.length > 0 && (
        <section aria-label="为你推荐" className="rounded-card border border-indigo-100 bg-indigo-50/60 p-3 dark:border-indigo-900/40 dark:bg-indigo-900/10">
          <h2 className="mb-2 text-xs font-semibold uppercase tracking-wider text-indigo-600 dark:text-indigo-300">
            为你推荐
          </h2>
          <div className="flex flex-wrap gap-2">
            {recommendations.map(({ article, reason }) => (
              <Link
                key={article.id}
                to={`/articles/${article.id}`}
                className="max-w-full rounded-full bg-white px-3 py-1.5 text-xs font-medium text-gray-700 shadow-sm transition-colors hover:text-indigo-600 dark:bg-gray-800 dark:text-gray-200 dark:hover:text-indigo-300"
                title={reason}
              >
                {article.title}
                <span className="ml-1 text-2xs text-text-muted">· {reason}</span>
              </Link>
            ))}
          </div>
        </section>
      )}

      <div className="relative">
        <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-text-muted" aria-hidden="true" />
        <input
          type="search"
          value={query}
          onChange={(event) => setQuery(event.target.value)}
          placeholder={t('articles.searchBody', '搜索标题、作者或正文…')}
          aria-label={t('articles.searchBody', '搜索标题、作者或正文')}
          className="w-full rounded-control border border-gray-200 bg-white py-2 pl-9 pr-9 text-sm text-gray-900 focus:outline-none focus:ring-2 focus:ring-indigo-500 dark:border-gray-600 dark:bg-gray-800 dark:text-gray-100"
        />
        {query && (
          <button
            type="button"
            onClick={() => setQuery('')}
            aria-label="清除搜索"
            className="absolute right-2 top-1/2 -translate-y-1/2 rounded p-1 text-text-muted hover:text-gray-700"
          >
            <X className="h-4 w-4" />
          </button>
        )}
      </div>

      {fullCorpusLoading && (
        <p role="status" className="text-xs text-text-muted">
          正在加载全文语料，正文搜索稍后生效…
        </p>
      )}
      {fullCorpusError && (
        <p role="alert" className="text-xs text-amber-600 dark:text-amber-400">
          全文语料加载失败，当前仅匹配标题、作者与摘要。
          {onRequestFullCorpus && (
            <button type="button" onClick={onRequestFullCorpus} className="ml-1 underline">
              重试
            </button>
          )}
        </p>
      )}

      <div className="flex flex-wrap items-center justify-between gap-2">
        <div className="flex min-w-0 flex-wrap items-center gap-2">
          <AdvancedFilters
            filters={filters}
            onFiltersChange={(next) => setFilters((prev) => ({ ...prev, ...next }))}
            articles={articles}
            selectedIds={selectedIds}
            onSelectAll={selectAll}
            onDeselectAll={deselectAll}
          />
          <span className="text-xs text-text-muted" role="status">
            {visibleArticles.length} 篇
          </span>
          <button
            type="button"
            onClick={() => setFavoritesOnly((prev) => !prev)}
            aria-pressed={favoritesOnly}
            className={`rounded-full px-3 py-1 text-xs font-medium transition-colors ${
              favoritesOnly
                ? 'bg-amber-500 text-white'
                : 'bg-gray-100 text-gray-600 hover:bg-gray-200 dark:bg-gray-700 dark:text-gray-300'
            }`}
          >
            只看收藏
          </button>
        </div>
        <div className="flex flex-wrap items-center gap-2">
          <SortDropdown value={filters.sort} onChange={setSort} />
          <ViewModeToggle mode={viewMode} onChange={setViewMode} />
          <button
            type="button"
            onClick={() => setDrawerOpen(true)}
            className="rounded-control border border-gray-200 bg-white px-3 py-2 text-sm dark:border-gray-600 dark:bg-gray-800"
            aria-label={t('articles.moreFilters', '更多筛选')}
          >
            {t('articles.moreFilters', '更多筛选')}
          </button>
        </div>
      </div>

      {visibleArticles.length === 0 ? (
        <p className="rounded-card border border-dashed border-gray-200 p-8 text-center text-sm text-text-muted dark:border-gray-700">
          没有符合条件的文章，试试清除搜索或筛选条件。
        </p>
      ) : viewMode === 'grid' ? (
        <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 2xl:grid-cols-4 gap-3 xl:gap-4">
          {visibleArticles.map((article) => (
            <ArticleGridCard
              key={article.id}
              article={article}
              progress={Math.round((progressMap[article.id]?.readPercentage ?? 0) * 100)}
              isRead={readIds.has(article.id)}
              isFavorite={favoriteIds.has(article.id)}
              onToggleFavorite={toggleFavorite}
              snippet={snippetFor(article, query.trim())}
            />
          ))}
        </div>
      ) : viewMode === 'list' ? (
        <div className="space-y-2">
          {visibleArticles.map((article) => (
            <ArticleListCard
              key={article.id}
              article={article}
              progress={Math.round((progressMap[article.id]?.readPercentage ?? 0) * 100)}
              isRead={readIds.has(article.id)}
              isFavorite={favoriteIds.has(article.id)}
              onToggleFavorite={toggleFavorite}
              snippet={snippetFor(article, query.trim())}
            />
          ))}
        </div>
      ) : (
        <VirtualizedList
          items={visibleArticles}
          itemHeight={88}
          containerHeight={520}
          renderItem={(article) => (
            <ArticleRow
              article={article}
              progress={Math.round((progressMap[article.id]?.readPercentage ?? 0) * 100)}
              isRead={readIds.has(article.id)}
              isFavorite={favoriteIds.has(article.id)}
              onToggleFavorite={toggleFavorite}
            />
          )}
        />
      )}

      <BulkActionBar
        selectedCount={selectedIds.length}
        totalCount={visibleArticles.length}
        onSelectAll={selectAll}
        onDeselectAll={deselectAll}
        onAddToFavorites={addFavorites}
        onMarkAsRead={markRead}
        onDelete={removeSelected}
        onClose={deselectAll}
      />

      <ArticleFilterDrawer
        isOpen={drawerOpen}
        onClose={() => setDrawerOpen(false)}
        filters={drawerFilters}
        onApply={applyDrawer}
        onClear={() => setDrawerFilters(DEFAULT_DRAWER)}
      />
    </div>
  );
};

export default ArticlesKit;
