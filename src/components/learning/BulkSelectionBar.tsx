import React from 'react';
import { CheckSquare, Square, Trash2, X } from 'lucide-react';

export interface BulkSelectionBarProps {
  selectedCount: number;
  totalCount: number;
  onSelectAll: () => void;
  onClearSelection: () => void;
  onDeleteSelected: () => void;
  onDone: () => void;
  /** 批量操作名称，例如“删除所选”或“移除所选”。 */
  actionLabel?: string;
}

/** 笔记 / 生词共用的批量操作条：全选、清空选择、批量删除、退出。 */
const BulkSelectionBar: React.FC<BulkSelectionBarProps> = ({
  selectedCount,
  totalCount,
  onSelectAll,
  onClearSelection,
  onDeleteSelected,
  onDone,
  actionLabel = '删除所选',
}) => (
  <div
    data-testid="bulk-selection-bar"
    className="mb-4 flex flex-wrap items-center gap-2 rounded-control border border-indigo-100 bg-indigo-50/70 px-3 py-2 dark:border-indigo-900/50 dark:bg-indigo-950/30"
  >
    <span className="text-sm font-medium text-indigo-700 dark:text-indigo-200" role="status" aria-live="polite">
      已选 {selectedCount}/{totalCount} 条
    </span>
    <div className="ml-auto flex flex-wrap items-center gap-2">
      <button
        type="button"
        onClick={onSelectAll}
        className="inline-flex items-center gap-1 rounded-full px-2.5 py-1 text-xs font-medium text-indigo-700 transition-colors hover:bg-indigo-100 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-indigo-500 dark:text-indigo-200 dark:hover:bg-indigo-900/60"
      >
        <CheckSquare className="h-3.5 w-3.5" aria-hidden="true" />全选
      </button>
      <button
        type="button"
        onClick={onClearSelection}
        disabled={selectedCount === 0}
        className="inline-flex items-center gap-1 rounded-full px-2.5 py-1 text-xs font-medium text-gray-600 transition-colors hover:bg-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-indigo-500 disabled:cursor-not-allowed disabled:opacity-40 dark:text-gray-300 dark:hover:bg-gray-800"
      >
        <Square className="h-3.5 w-3.5" aria-hidden="true" />取消全选
      </button>
      <button
        type="button"
        onClick={onDeleteSelected}
        disabled={selectedCount === 0}
        className="inline-flex items-center gap-1 rounded-full bg-red-500 px-3 py-1 text-xs font-medium text-white transition-colors hover:bg-red-600 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-red-500 disabled:cursor-not-allowed disabled:opacity-40"
      >
        <Trash2 className="h-3.5 w-3.5" aria-hidden="true" />
        {actionLabel}{selectedCount > 0 ? ` (${selectedCount})` : ''}
      </button>
      <button
        type="button"
        onClick={onDone}
        aria-label="完成批量管理"
        className="inline-flex items-center gap-1 rounded-full px-2.5 py-1 text-xs font-medium text-gray-600 transition-colors hover:bg-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-indigo-500 dark:text-gray-300 dark:hover:bg-gray-800"
      >
        <X className="h-3.5 w-3.5" aria-hidden="true" />完成
      </button>
    </div>
  </div>
);

export default React.memo(BulkSelectionBar);
