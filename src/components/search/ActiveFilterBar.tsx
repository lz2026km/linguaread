import React from 'react';
import { X } from 'lucide-react';

export interface ActiveFilterChip {
  key: string;
  label: string;
  onRemove: () => void;
}

export interface ActiveFilterBarProps {
  /** 当前生效的筛选条件，每一项都可单独移除。 */
  filters: ReadonlyArray<ActiveFilterChip>;
  /** 当前结果数，供读屏器实时播报。 */
  resultCount: number;
  /** 一次清除全部筛选条件。 */
  onClearAll: () => void;
  /** 结果尚在检索中时显示进行态。 */
  busy?: boolean;
}

/**
 * 搜索结果上方的轻量反馈条：结果数 + 可移除的筛选标签 + 一键清除。
 * 纯展示组件，不读写存储，便于在搜索页与测试中复用。
 */
const ActiveFilterBar: React.FC<ActiveFilterBarProps> = ({
  filters,
  resultCount,
  onClearAll,
  busy = false,
}) => {
  const hasFilters = filters.length > 0;

  return (
    <div
      data-testid="active-filter-bar"
      className="mb-4 rounded-xl border border-gray-100 bg-surface px-3 py-2.5 shadow-sm dark:border-gray-700 dark:bg-gray-800"
    >
      <div className="flex flex-wrap items-center gap-2">
        <span
          data-testid="result-count"
          role="status"
          aria-live="polite"
          className="text-xs font-semibold text-gray-700 dark:text-gray-200"
        >
          {busy ? '正在检索…' : `找到 ${resultCount} 条结果`}
        </span>
        {hasFilters && (
          <button
            type="button"
            data-testid="clear-all-filters"
            onClick={onClearAll}
            className="ml-auto inline-flex items-center gap-1 rounded-full px-2.5 py-1 text-xs font-medium text-indigo-600 transition-colors hover:bg-indigo-50 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-indigo-500 dark:text-indigo-300 dark:hover:bg-indigo-900/40"
          >
            <X className="h-3.5 w-3.5" aria-hidden="true" />
            清除全部筛选
          </button>
        )}
      </div>

      {hasFilters && (
        <div className="mt-2 flex flex-wrap items-center gap-2">
          <span className="text-xs text-gray-500 dark:text-gray-400">当前筛选</span>
          {filters.map((filter) => (
            <span
              key={filter.key}
              data-testid="filter-chip"
              className="inline-flex items-center gap-1 rounded-full bg-indigo-50 px-2.5 py-1 text-xs text-indigo-700 dark:bg-indigo-900/40 dark:text-indigo-200"
            >
              <span>{filter.label}</span>
              <button
                type="button"
                aria-label={`移除筛选：${filter.label}`}
                onClick={filter.onRemove}
                className="inline-flex h-4 w-4 items-center justify-center rounded-full text-indigo-500 transition-colors hover:bg-indigo-200 hover:text-indigo-800 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-indigo-500 dark:text-indigo-300 dark:hover:bg-indigo-800"
              >
                <X className="h-3 w-3" aria-hidden="true" />
              </button>
            </span>
          ))}
        </div>
      )}
    </div>
  );
};

export default React.memo(ActiveFilterBar);
