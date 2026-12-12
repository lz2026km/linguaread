import React from 'react';
import { Search, SearchX } from 'lucide-react';

export interface SearchEmptyStateProps {
  /** 无输入时的引导态，或有输入但无结果时的空结果态。 */
  variant: 'no-query' | 'no-results';
  /** 空结果态下是否存在可清除的筛选条件。 */
  hasActiveFilters?: boolean;
  /** 可点击的推荐关键词。 */
  suggestions?: ReadonlyArray<string>;
  onSuggestion?: (term: string) => void;
  onClearFilters?: () => void;
}

/**
 * 搜索空状态：文案与原有页面保持一致，同时给出下一步操作建议，
 * 避免用户停在“没有结果”的死胡同里。
 */
const SearchEmptyState: React.FC<SearchEmptyStateProps> = ({
  variant,
  hasActiveFilters = false,
  suggestions = [],
  onSuggestion,
  onClearFilters,
}) => {
  const isNoResults = variant === 'no-results';

  return (
    <div
      data-testid={isNoResults ? 'search-empty-results' : 'search-empty-query'}
      className="flex flex-col items-center justify-center py-16"
    >
      {isNoResults ? (
        <SearchX className="mb-4 h-12 w-12 text-gray-400 dark:text-gray-500" aria-hidden="true" />
      ) : (
        <Search className="mb-4 h-12 w-12 text-gray-400 dark:text-gray-500" aria-hidden="true" />
      )}

      <h3 className="mb-2 text-lg font-semibold text-gray-700 dark:text-gray-200">
        {isNoResults ? '未找到相关结果' : '输入关键词开始搜索'}
      </h3>
      <p className="text-sm text-gray-500 dark:text-gray-400">
        {isNoResults
          ? hasActiveFilters
            ? '换个关键词，或清除筛选条件后再试。'
            : '换个关键词试试，也可从下方推荐开始。'
          : '支持搜索文章、语法、课程、试卷和测验'}
      </p>

      {isNoResults && hasActiveFilters && onClearFilters && (
        <button
          type="button"
          onClick={onClearFilters}
          className="mt-4 rounded-full bg-indigo-50 px-4 py-2 text-sm font-medium text-indigo-700 transition-colors hover:bg-indigo-100 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-indigo-500 dark:bg-indigo-900/40 dark:text-indigo-200 dark:hover:bg-indigo-900/70"
        >
          清除筛选条件
        </button>
      )}

      {suggestions.length > 0 && onSuggestion && (
        <div className="mt-4 flex flex-wrap items-center justify-center gap-2">
          <span className="text-xs text-gray-500 dark:text-gray-400">
            {isNoResults ? '试试这些词' : '大家都在搜'}
          </span>
          {suggestions.map((term) => (
            <button
              key={term}
              type="button"
              onClick={() => onSuggestion(term)}
              className="rounded-full bg-gray-100 px-3 py-1 text-sm text-gray-700 transition-colors hover:bg-indigo-50 hover:text-indigo-700 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-indigo-500 dark:bg-gray-800 dark:text-gray-200 dark:hover:bg-indigo-900/40"
            >
              {term}
            </button>
          ))}
        </div>
      )}
    </div>
  );
};

export default React.memo(SearchEmptyState);
