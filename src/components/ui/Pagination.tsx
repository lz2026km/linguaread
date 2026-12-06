import React from 'react';
import { ChevronLeft, ChevronRight, ChevronsLeft, ChevronsRight } from 'lucide-react';
import Button from './Button';

export interface PaginationProps {
  /** Zero-based current page. */
  page: number;
  totalPages: number;
  onPageChange: (page: number) => void;
  className?: string;
  /** Accessible name for the nav landmark. */
  label?: string;
}

function buildPageItems(pageIndex: number, totalPages: number): (number | 'ellipsis')[] {
  if (totalPages <= 7) return Array.from({ length: totalPages }, (_, i) => i);
  const items: (number | 'ellipsis')[] = [0];
  const start = Math.max(1, pageIndex - 1);
  const end = Math.min(totalPages - 2, pageIndex + 1);
  if (start > 1) items.push('ellipsis');
  for (let i = start; i <= end; i += 1) items.push(i);
  if (end < totalPages - 2) items.push('ellipsis');
  items.push(totalPages - 1);
  return items;
}

const arrowClass =
  'h-11 w-11 rounded-lg border border-gray-200 p-0 text-gray-600 hover:bg-gray-100 disabled:cursor-not-allowed disabled:opacity-40 dark:border-gray-600 dark:text-gray-300 dark:hover:bg-gray-700';

/** Accessible page navigation shared by DataTable and list pages. */
const Pagination: React.FC<PaginationProps> = ({
  page,
  totalPages,
  onPageChange,
  className = '',
  label = '分页',
}) => {
  if (totalPages <= 1) return null;
  const safePage = Math.min(Math.max(page, 0), totalPages - 1);
  const items = buildPageItems(safePage, totalPages);

  return (
    <nav aria-label={label} className={`flex items-center gap-1 ${className}`}>
      <Button
        variant="ghost"
        type="button"
        onClick={() => onPageChange(0)}
        disabled={safePage === 0}
        aria-label="首页"
        className={arrowClass}
      >
        <ChevronsLeft className="h-4 w-4" aria-hidden="true" />
      </Button>
      <Button
        variant="ghost"
        type="button"
        onClick={() => onPageChange(safePage - 1)}
        disabled={safePage === 0}
        aria-label="上一页"
        className={arrowClass}
      >
        <ChevronLeft className="h-4 w-4" aria-hidden="true" />
      </Button>

      {items.map((item, index) =>
        item === 'ellipsis' ? (
          <span key={`ellipsis-${index}`} aria-hidden="true" className="px-1 text-sm text-text-muted">
            …
          </span>
        ) : (
          <Button
            variant="ghost"
            key={item}
            type="button"
            onClick={() => onPageChange(item)}
            aria-label={`第 ${item + 1} 页`}
            aria-current={item === safePage ? 'page' : undefined}
            className={`h-9 min-w-9 rounded-lg border px-2 text-sm transition-colors ${
              item === safePage
                ? 'border-indigo-600 bg-indigo-600 text-white hover:bg-indigo-700'
                : 'border-gray-200 text-gray-600 hover:bg-gray-100 dark:border-gray-600 dark:text-gray-300 dark:hover:bg-gray-700'
            }`}
          >
            {item + 1}
          </Button>
        )
      )}

      <Button
        variant="ghost"
        type="button"
        onClick={() => onPageChange(safePage + 1)}
        disabled={safePage >= totalPages - 1}
        aria-label="下一页"
        className={arrowClass}
      >
        <ChevronRight className="h-4 w-4" aria-hidden="true" />
      </Button>
      <Button
        variant="ghost"
        type="button"
        onClick={() => onPageChange(totalPages - 1)}
        disabled={safePage >= totalPages - 1}
        aria-label="末页"
        className={arrowClass}
      >
        <ChevronsRight className="h-4 w-4" aria-hidden="true" />
      </Button>
    </nav>
  );
};

export default Pagination;
