import React from 'react';
import { Search, X } from 'lucide-react';

export interface QuickSearchFieldProps {
  value: string;
  onChange: (value: string) => void;
  placeholder: string;
  ariaLabel: string;
  /** 有筛选词时展示命中数，便于用户判断是否需要改词。 */
  resultCount?: number;
}

/** 笔记 / 生词共用的轻量搜索框，带清除按钮与命中反馈。 */
const QuickSearchField: React.FC<QuickSearchFieldProps> = ({
  value,
  onChange,
  placeholder,
  ariaLabel,
  resultCount,
}) => (
  <div className="mb-4">
    <div className="relative">
      <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-text-muted" aria-hidden="true" />
      <input
        type="search"
        value={value}
        onChange={(event) => onChange(event.target.value)}
        onKeyDown={(event) => {
          if (event.key === 'Escape') onChange('');
        }}
        placeholder={placeholder}
        aria-label={ariaLabel}
        className="w-full rounded-control border border-default bg-surface py-2.5 pl-9 pr-10 text-sm text-text-primary focus:outline-none focus:ring-2 focus:ring-indigo-500"
      />
      {value && (
        <button
          type="button"
          aria-label="清除搜索"
          onClick={() => onChange('')}
          className="absolute right-2 top-1/2 inline-flex h-7 w-7 -translate-y-1/2 items-center justify-center rounded-full text-text-muted transition-colors hover:bg-gray-100 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-indigo-500 dark:hover:bg-gray-800"
        >
          <X className="h-4 w-4" aria-hidden="true" />
        </button>
      )}
    </div>
    {value.trim() && typeof resultCount === 'number' && (
      <p className="mt-1.5 text-xs text-text-muted" role="status" aria-live="polite">
        找到 {resultCount} 条匹配结果
      </p>
    )}
  </div>
);

export default React.memo(QuickSearchField);
