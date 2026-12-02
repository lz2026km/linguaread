/**
 * Articles browsing kit.
 *
 * Consolidates the standalone article filter/card/bulk-action components into
 * one integration surface so ArticlesListPage can render the whole kit with a
 * single import. Also exercises the perf list components for long result sets.
 */
import React, { useCallback, useMemo, useState } from 'react';
import { useTranslation } from 'react-i18next';
import type { Article, Level } from '../../types';
import { getReadingHistory } from '../../utils/storage';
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
type AdvancedFilterState = {
  levels: Level[];
  categories: string[];
  authors: string[];
  readingTimeRange: [number, number];
  difficultyRange: [number, number];
  readStatus: 'all' | 'read' | 'unread';
  sort: 'newest' | 'oldest' | 'popular' | 'readingTime' | 'difficulty';
  viewMode: ViewMode;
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
};
const DEFAULT_DRAWER: DrawerFilterState = {
  levels: [],
  categories: [],
  readingTime: { min: 0, max: 999 },
  difficulty: { min: 0, max: 10 },
  hasProgress: null,
  sortBy: 'newest',
};

interface ArticlesKitProps {
  articles: Article[];
}

const ArticlesKit: React.FC<ArticlesKitProps> = ({ articles }) => {
  const { t } = useTranslation();
  const [filters, setFilters] = useState<AdvancedFilterState>(DEFAULT_ADVANCED);
  const [drawerFilters, setDrawerFilters] = useState<DrawerFilterState>(DEFAULT_DRAWER);
  const [drawerOpen, setDrawerOpen] = useState(false);
  const [selectedIds, setSelectedIds] = useState<string[]>([]);

  const sortedArticles = useMemo(() => {
    const copy = [...articles];
    switch (filters.sort) {
      case 'oldest': return copy.reverse();
      case 'popular': return copy.sort((a, b) => ((b as { views?: number }).views ?? 0) - ((a as { views?: number }).views ?? 0));
      case 'readingTime': return copy.sort((a, b) => a.wordCount - b.wordCount);
      case 'difficulty': return copy.sort((a, b) => (b.difficulty ?? 0) - (a.difficulty ?? 0));
      default: return copy;
    }
  }, [articles, filters.sort]);

  const visibleArticles = useMemo(() => sortedArticles.filter((article) => {
    if (filters.levels.length && !filters.levels.includes(article.level)) return false;
    if (filters.categories.length && !filters.categories.includes(article.category)) return false;
    if (filters.authors.length && !filters.authors.includes(article.author)) return false;
    const minutes = Math.ceil(article.wordCount / 200);
    if (minutes < filters.readingTimeRange[0] || minutes > filters.readingTimeRange[1]) return false;
    return true;
  }), [sortedArticles, filters]);

  const continueItems = useMemo(() => getReadingHistory().map((h) => ({
    articleId: h.articleId,
    title: h.title,
    titleZh: h.titleZh,
    progress: 0,
    lastReadAt: h.readAt,
  })), []);

  const selectAll = useCallback(() => setSelectedIds(visibleArticles.map((a) => a.id)), [visibleArticles]);
  const deselectAll = useCallback(() => setSelectedIds([]), []);
  /** Bulk favorite hand-off point; persistence lives in the favorites service. */
  const addFavorites = useCallback(() => {
    setSelectedIds([]);
  }, []);
  const markRead = useCallback(() => setSelectedIds([]), []);
  const removeSelected = useCallback(() => setSelectedIds([]), []);

  const viewMode = filters.viewMode;
  const setViewMode = useCallback((mode: ViewMode) => setFilters((prev) => ({ ...prev, viewMode: mode })), []);
  const setSort = useCallback((sort: string) => setFilters((prev) => ({ ...prev, sort: sort as AdvancedFilterState['sort'] })), []);

  const applyDrawer = useCallback((next: DrawerFilterState) => {
    setDrawerFilters(next);
    setFilters((prev) => ({
      ...prev,
      levels: next.levels as Level[],
      categories: next.categories,
      authors: [],
      readingTimeRange: [next.readingTime.min, next.readingTime.max === 999 ? 120 : next.readingTime.max],
    }));
  }, []);

  return (
    <div data-testid="articles-kit" className="space-y-4">
      <ContinueReadingStrip articles={continueItems} allArticles={articles} />

      <div className="flex flex-wrap items-center gap-2 justify-between">
        <AdvancedFilters
          filters={filters}
          onFiltersChange={setFilters}
          articles={articles}
          selectedIds={selectedIds}
          onSelectAll={selectAll}
          onDeselectAll={deselectAll}
        />
        <div className="flex items-center gap-2">
          <SortDropdown value={filters.sort} onChange={setSort} />
          <ViewModeToggle mode={viewMode} onChange={setViewMode} />
          <button
            type="button"
            onClick={() => setDrawerOpen(true)}
            className="px-3 py-2 text-sm rounded-control border border-gray-200 dark:border-gray-600 bg-white dark:bg-gray-800"
            aria-label={t('articles.moreFilters', '更多筛选')}
          >
            {t('articles.moreFilters', '更多筛选')}
          </button>
        </div>
      </div>

      {visibleArticles.length === 0 ? null : viewMode === 'grid' ? (
        <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 2xl:grid-cols-4 gap-3 xl:gap-4">
          {visibleArticles.map((article) => (
            <ArticleGridCard key={article.id} article={article} />
          ))}
        </div>
      ) : viewMode === 'list' ? (
        <div className="space-y-2">
          {visibleArticles.map((article) => (
            <ArticleListCard key={article.id} article={article} progress={0} isRead={selectedIds.includes(article.id)} />
          ))}
        </div>
      ) : (
        <VirtualizedList
          items={visibleArticles}
          itemHeight={88}
          containerHeight={520}
          renderItem={(article) => <ArticleRow article={article} isRead={selectedIds.includes(article.id)} />}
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
