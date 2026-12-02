import React, { useEffect, useMemo, useRef, useState } from 'react';
import {

  AlignJustify,
  ArrowUpDown,
  Check,
  ChevronDown,
  ChevronLeft,
  ChevronRight,
  ChevronsLeft,
  ChevronsRight,
  ChevronUp,
  Columns3,
  Download,
  Inbox,
  Rows3,
  Search,
} from 'lucide-react';
import Button from './Button';

export interface Column<T> {
  key: string;
  header: string;
  headerZh?: string;
  sortable?: boolean;
  render?: (item: T) => React.ReactNode;
  width?: string;
  exportValue?: (item: T) => string | number;
}

export interface DataTableFilter {
  key: string;
  label: string;
  options: string[];
}

export type DataTableDensity = 'compact' | 'normal';

export interface DataTableProps<T> {
  columns: Column<T>[];
  data: T[];
  pageSize?: number;
  searchable?: boolean;
  searchPlaceholder?: string;
  filterable?: boolean;
  filters?: DataTableFilter[];
  onRowClick?: (item: T) => void;
  emptyMessage?: string;
  enableColumnToggle?: boolean;
  selectable?: boolean;
  onSelectionChange?: (selectedRows: T[]) => void;
  exportable?: boolean;
  exportFileName?: string;
  stickyHeader?: boolean;
  maxHeight?: string;
  pageSizeOptions?: number[];
  showPagination?: boolean;
  defaultDensity?: DataTableDensity;
}

const DEFAULT_PAGE_SIZE_OPTIONS = [10, 25, 50, 100];

const toolbarButtonClass =
  'inline-flex items-center gap-1.5 px-3 h-9 text-sm rounded-lg border border-gray-200 dark:border-gray-600 bg-white dark:bg-gray-800 text-gray-600 dark:text-text-muted hover:bg-gray-100 dark:hover:bg-gray-700 transition-colors';

const headerCellClass =
  'text-left font-semibold text-gray-600 dark:text-text-muted bg-gray-50 dark:bg-gray-800 border-b border-gray-200 dark:border-gray-700';

function compareValues(a: unknown, b: unknown): number {
  if (a == null && b == null) return 0;
  if (a == null) return -1;
  if (b == null) return 1;
  if (typeof a === 'number' && typeof b === 'number') return a - b;
  const an = Number(a);
  const bn = Number(b);
  if (String(a).trim() !== '' && String(b).trim() !== '' && !Number.isNaN(an) && !Number.isNaN(bn)) {
    return an - bn;
  }
  return String(a).localeCompare(String(b), 'zh-CN');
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

function escapeCsvValue(value: unknown): string {
  if (value == null) return '';
  const str = String(value);
  if (/[",\r\n]/.test(str)) return `"${str.replace(/"/g, '""')}"`;
  return str;
}

function DataTable<T extends Record<string, unknown>>({
  columns,
  data,
  pageSize = 10,
  searchable = false,
  searchPlaceholder = '搜索...',
  filterable = false,
  filters = [],
  onRowClick,
  emptyMessage = '没有数据',
  enableColumnToggle = false,
  selectable = false,
  onSelectionChange,
  exportable = false,
  exportFileName,
  stickyHeader = true,
  maxHeight = '70vh',
  pageSizeOptions = DEFAULT_PAGE_SIZE_OPTIONS,
  showPagination = true,
  defaultDensity = 'normal',
}: DataTableProps<T>) {
  const [sortKey, setSortKey] = useState<string | null>(null);
  const [sortDir, setSortDir] = useState<'asc' | 'desc'>('asc');
  const [searchQuery, setSearchQuery] = useState('');
  const [activeFilters, setActiveFilters] = useState<Record<string, string>>({});
  const [currentPage, setCurrentPage] = useState(0);
  const [activePageSize, setActivePageSize] = useState(pageSize);
  const [hiddenColumns, setHiddenColumns] = useState<Set<string>>(new Set());
  const [columnMenuOpen, setColumnMenuOpen] = useState(false);
  const [selectedRows, setSelectedRows] = useState<T[]>([]);
  const [density, setDensity] = useState<DataTableDensity>(defaultDensity);
  const columnMenuRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    setActivePageSize(pageSize);
  }, [pageSize]);

  useEffect(() => {
    if (!columnMenuOpen) return;
    const handleClickOutside = (event: MouseEvent) => {
      if (columnMenuRef.current && !columnMenuRef.current.contains(event.target as Node)) {
        setColumnMenuOpen(false);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, [columnMenuOpen]);

  const handleSort = (key: string) => {
    if (sortKey === key) setSortDir(sortDir === 'asc' ? 'desc' : 'asc');
    else {
      setSortKey(key);
      setSortDir('asc');
    }
    setCurrentPage(0);
  };

  const hasActiveFilters = Object.values(activeFilters).some(Boolean);

  const filteredData = useMemo(() => {
    let result = [...data];
    const query = searchQuery.trim().toLowerCase();
    if (query) {
      result = result.filter((item) =>
        Object.values(item).some((value) => {
          if (value == null || typeof value === 'object') return false;
          return String(value).toLowerCase().includes(query);
        })
      );
    }
    Object.entries(activeFilters).forEach(([key, value]) => {
      if (value) result = result.filter((item) => String(item[key]) === value);
    });
    if (sortKey) {
      result.sort((a, b) => {
        const cmp = compareValues(a[sortKey], b[sortKey]);
        return sortDir === 'asc' ? cmp : -cmp;
      });
    }
    return result;
  }, [data, searchQuery, activeFilters, sortKey, sortDir]);

  const total = filteredData.length;
  const totalPages = Math.ceil(total / activePageSize);
  const safePage = totalPages > 0 ? Math.min(currentPage, totalPages - 1) : 0;
  const paginatedData = useMemo(
    () => filteredData.slice(safePage * activePageSize, (safePage + 1) * activePageSize),
    [filteredData, safePage, activePageSize]
  );

  const visibleColumns = useMemo(
    () => columns.filter((col) => !hiddenColumns.has(col.key)),
    [columns, hiddenColumns]
  );

  const sizeOptions = useMemo(() => {
    if (pageSizeOptions.includes(activePageSize)) return pageSizeOptions;
    return [...pageSizeOptions, activePageSize].sort((a, b) => a - b);
  }, [pageSizeOptions, activePageSize]);

  const toggleColumn = (key: string) => {
    setHiddenColumns((prev) => {
      const next = new Set(prev);
      if (next.has(key)) next.delete(key);
      else if (columns.length - next.size > 1) next.add(key);
      return next;
    });
  };

  const emitSelection = (next: T[]) => {
    setSelectedRows(next);
    onSelectionChange?.(next);
  };

  const toggleRow = (row: T) => {
    const next = selectedRows.includes(row)
      ? selectedRows.filter((item) => item !== row)
      : [...selectedRows, row];
    emitSelection(next);
  };

  const pageAllSelected =
    paginatedData.length > 0 && paginatedData.every((row) => selectedRows.includes(row));
  const pageSomeSelected = !pageAllSelected && paginatedData.some((row) => selectedRows.includes(row));

  const toggleAllOnPage = () => {
    if (pageAllSelected) {
      emitSelection(selectedRows.filter((row) => !paginatedData.includes(row)));
      return;
    }
    const additions = paginatedData.filter((row) => !selectedRows.includes(row));
    emitSelection([...selectedRows, ...additions]);
  };

  const handleExportCsv = () => {
    const headers = visibleColumns.map((col) => col.headerZh || col.header);
    const lines = filteredData.map((item) =>
      visibleColumns
        .map((col) => escapeCsvValue(col.exportValue ? col.exportValue(item) : item[col.key]))
        .join(',')
    );
    const csv = [headers.map(escapeCsvValue).join(','), ...lines].join('\r\n');
    const blob = new Blob([`\uFEFF${csv}`], { type: 'text/csv;charset=utf-8;' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = exportFileName || `数据导出_${new Date().toISOString().slice(0, 10)}.csv`;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    URL.revokeObjectURL(url);
  };

  const isCompact = density === 'compact';
  const cellPadding = isCompact ? 'px-3 py-1.5' : 'px-4 py-3';
  const stickyClasses = stickyHeader ? 'sticky top-0 z-10' : '';
  const showToolbar = searchable || filterable || enableColumnToggle || exportable || selectable;
  const columnCount = visibleColumns.length + (selectable ? 1 : 0);
  const pageItems = buildPageItems(safePage, totalPages);
  const emptyCellPadding = isCompact ? 'py-8' : 'py-12';

  return (
    <div className="w-full">
      {showToolbar && (
        <div className="flex flex-wrap items-center gap-3 mb-4">
          {searchable && (
            <div className="relative flex-1 min-w-[200px]">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-text-muted" />
              <input
                type="text"
                placeholder={searchPlaceholder}
                value={searchQuery}
                onChange={(e) => {
                  setSearchQuery(e.target.value);
                  setCurrentPage(0);
                }}
                className="w-full pl-10 pr-4 py-2 border border-gray-200 dark:border-gray-600 rounded-lg bg-white dark:bg-gray-800 text-gray-800 dark:text-gray-200 text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500"
              />
            </div>
          )}
          {filterable &&
            filters.map((f) => (
              <select
                key={f.key}
                value={activeFilters[f.key] || ''}
                onChange={(e) => {
                  setActiveFilters({ ...activeFilters, [f.key]: e.target.value });
                  setCurrentPage(0);
                }}
                className="px-3 py-2 border border-gray-200 dark:border-gray-600 rounded-lg bg-white dark:bg-gray-800 text-gray-800 dark:text-gray-200 text-sm"
              >
                <option value="">{f.label}</option>
                {f.options.map((opt) => (
                  <option key={opt} value={opt}>
                    {opt}
                  </option>
                ))}
              </select>
            ))}
          <div className="flex items-center gap-2 ml-auto">
            {selectable && selectedRows.length > 0 && (
              <span className="text-sm text-text-muted whitespace-nowrap">
                已选 {selectedRows.length} 项
              </span>
            )}
            <Button variant="ghost"
              type="button"
              onClick={() => setDensity(isCompact ? 'normal' : 'compact')}
              title={isCompact ? '切换为标准行高' : '切换为紧凑行高'}
              aria-label={isCompact ? '切换为标准行高' : '切换为紧凑行高'}
              className={toolbarButtonClass}
            >
              {isCompact ? <Rows3 className="w-4 h-4" /> : <AlignJustify className="w-4 h-4" />}
              {isCompact ? '紧凑' : '标准'}
            </Button>
            {enableColumnToggle && (
              <div className="relative" ref={columnMenuRef}>
                <Button variant="ghost"
                  type="button"
                  onClick={() => setColumnMenuOpen((open) => !open)}
                  aria-haspopup="true"
                  aria-expanded={columnMenuOpen}
                  className={toolbarButtonClass}
                >
                  <Columns3 className="w-4 h-4" />
                  列
                </Button>
                {columnMenuOpen && (
                  <div className="absolute right-0 top-full mt-1 z-30 w-48 py-1 rounded-lg border border-gray-200 dark:border-gray-700 bg-white dark:bg-gray-800 shadow-lg">
                    <div className="px-3 py-1.5 text-xs font-medium text-text-muted">
                      显示列
                    </div>
                    {columns.map((col) => {
                      const visible = !hiddenColumns.has(col.key);
                      const disabled = visible && visibleColumns.length <= 1;
                      return (
                        <Button variant="ghost"
                          key={col.key}
                          type="button"
                          onClick={() => toggleColumn(col.key)}
                          disabled={disabled}
                          className="w-full flex items-center gap-2 px-3 py-1.5 text-sm text-left text-gray-700 dark:text-text-muted hover:bg-gray-100 dark:hover:bg-gray-700 disabled:opacity-40 disabled:cursor-not-allowed"
                        >
                          <span
                            className={`flex items-center justify-center w-4 h-4 rounded border ${
                              visible
                                ? 'bg-indigo-600 border-indigo-600 text-white'
                                : 'border-gray-300 dark:border-gray-600'
                            }`}
                          >
                            {visible && <Check className="w-3 h-3" />}
                          </span>
                          <span className="truncate">{col.headerZh || col.header}</span>
                        </Button>
                      );
                    })}
                  </div>
                )}
              </div>
            )}
            {exportable && (
              <Button variant="ghost" type="button" onClick={handleExportCsv} className={toolbarButtonClass}>
                <Download className="w-4 h-4" />
                导出 CSV
              </Button>
            )}
          </div>
        </div>
      )}
      <div
        className="overflow-auto rounded-lg border border-gray-200 dark:border-gray-700"
        style={stickyHeader ? { maxHeight } : undefined}
      >
        <table className="w-full text-sm border-separate border-spacing-0">
          <thead>
            <tr>
              {selectable && (
                <th className={`${stickyClasses} ${headerCellClass} ${cellPadding} w-10`}>
                  <input
                    type="checkbox"
                    checked={pageAllSelected}
                    ref={(el) => {
                      if (el) el.indeterminate = pageSomeSelected;
                    }}
                    onChange={toggleAllOnPage}
                    aria-label="全选当前页"
                    className="w-4 h-4 rounded border-gray-300 dark:border-gray-600 accent-indigo-600 cursor-pointer"
                  />
                </th>
              )}
              {visibleColumns.map((col) => {
                const sorted = col.sortable && sortKey === col.key;
                return (
                  <th
                    key={col.key}
                    onClick={col.sortable ? () => handleSort(col.key) : undefined}
                    aria-sort={sorted ? (sortDir === 'asc' ? 'ascending' : 'descending') : undefined}
                    className={`${stickyClasses} ${headerCellClass} ${cellPadding} ${
                      col.sortable
                        ? 'cursor-pointer select-none hover:text-indigo-600 dark:hover:text-indigo-400'
                        : ''
                    }`}
                    style={{ width: col.width }}
                  >
                    <div className="flex items-center gap-1">
                      <span>{col.headerZh || col.header}</span>
                      {col.sortable &&
                        (sorted ? (
                          sortDir === 'asc' ? (
                            <ChevronUp className="w-3.5 h-3.5 text-indigo-600 dark:text-indigo-400" />
                          ) : (
                            <ChevronDown className="w-3.5 h-3.5 text-indigo-600 dark:text-indigo-400" />
                          )
                        ) : (
                          <ArrowUpDown className="w-3.5 h-3.5 opacity-40" />
                        ))}
                    </div>
                  </th>
                );
              })}
            </tr>
          </thead>
          <tbody>
            {paginatedData.length === 0 ? (
              <tr>
                <td colSpan={columnCount}>
                  <div className={`flex flex-col items-center justify-center text-center ${emptyCellPadding}`}>
                    <div className="flex items-center justify-center w-12 h-12 mb-3 rounded-full bg-gray-100 dark:bg-gray-700/50">
                      <Inbox className="w-6 h-6 text-text-muted" />
                    </div>
                    <p className="text-sm font-medium text-gray-700 dark:text-gray-200">{emptyMessage}</p>
                    {(searchQuery.trim() || hasActiveFilters) && (
                      <p className="mt-1 text-xs text-text-muted">
                        试试调整搜索或筛选条件
                      </p>
                    )}
                  </div>
                </td>
              </tr>
            ) : (
              paginatedData.map((item, i) => {
                const selected = selectedRows.includes(item);
                return (
                  <tr
                    key={i}
                    onClick={() => onRowClick?.(item)}
                    className={`${onRowClick ? 'cursor-pointer' : ''} ${
                      selected
                        ? 'bg-indigo-50 dark:bg-indigo-900/20'
                        : 'hover:bg-gray-50 dark:hover:bg-gray-700/50'
                    }`}
                  >
                    {selectable && (
                      <td
                        className={`${cellPadding} border-b border-gray-100 dark:border-gray-700/60 align-middle`}
                        onClick={(e) => e.stopPropagation()}
                      >
                        <input
                          type="checkbox"
                          checked={selected}
                          onChange={() => toggleRow(item)}
                          aria-label="选择行"
                          className="w-4 h-4 rounded border-gray-300 dark:border-gray-600 accent-indigo-600 cursor-pointer"
                        />
                      </td>
                    )}
                    {visibleColumns.map((col) => (
                      <td
                        key={col.key}
                        className={`${cellPadding} text-gray-700 dark:text-text-muted border-b border-gray-100 dark:border-gray-700/60 align-middle`}
                      >
                        {col.render ? col.render(item) : String(item[col.key] ?? '')}
                      </td>
                    ))}
                  </tr>
                );
              })
            )}
          </tbody>
        </table>
      </div>
      {showPagination && total > 0 && (
        <div className="flex flex-wrap items-center justify-between gap-3 mt-4">
          <div className="flex items-center gap-3 text-sm text-text-muted">
            <span>共 {total} 条</span>
            <span className="flex items-center gap-1.5">
              每页
              <select
                value={activePageSize}
                onChange={(e) => {
                  setActivePageSize(Number(e.target.value));
                  setCurrentPage(0);
                }}
                aria-label="每页条数"
                className="px-2 py-1 border border-gray-200 dark:border-gray-600 rounded-lg bg-white dark:bg-gray-800 text-gray-700 dark:text-text-muted text-sm"
              >
                {sizeOptions.map((size) => (
                  <option key={size} value={size}>
                    {size}
                  </option>
                ))}
              </select>
              条
            </span>
          </div>
          {totalPages > 1 && (
            <div className="flex items-center gap-1">
              <Button variant="ghost"
                type="button"
                onClick={() => setCurrentPage(0)}
                disabled={safePage === 0}
                aria-label="首页"
                className="p-2 rounded-lg border border-gray-200 dark:border-gray-600 text-gray-600 dark:text-text-muted hover:bg-gray-100 dark:hover:bg-gray-700 disabled:opacity-40 disabled:cursor-not-allowed"
              >
                <ChevronsLeft className="w-4 h-4" />
              </Button>
              <Button variant="ghost"
                type="button"
                onClick={() => setCurrentPage(Math.max(0, safePage - 1))}
                disabled={safePage === 0}
                aria-label="上一页"
                className="p-2 rounded-lg border border-gray-200 dark:border-gray-600 text-gray-600 dark:text-text-muted hover:bg-gray-100 dark:hover:bg-gray-700 disabled:opacity-40 disabled:cursor-not-allowed"
              >
                <ChevronLeft className="w-4 h-4" />
              </Button>
              {pageItems.map((item, idx) =>
                item === 'ellipsis' ? (
                  <span key={`ellipsis-${idx}`} className="px-1 text-sm text-text-muted">
                    …
                  </span>
                ) : (
                  <Button variant="ghost"
                    key={item}
                    type="button"
                    onClick={() => setCurrentPage(item)}
                    aria-current={item === safePage ? 'page' : undefined}
                    className={`min-w-[32px] h-8 px-2 text-sm rounded-lg border transition-colors ${
                      item === safePage
                        ? 'bg-indigo-600 border-indigo-600 text-white'
                        : 'border-gray-200 dark:border-gray-600 text-gray-600 dark:text-text-muted hover:bg-gray-100 dark:hover:bg-gray-700'
                    }`}
                  >
                    {item + 1}
                  </Button>
                )
              )}
              <Button variant="ghost"
                type="button"
                onClick={() => setCurrentPage(Math.min(totalPages - 1, safePage + 1))}
                disabled={safePage >= totalPages - 1}
                aria-label="下一页"
                className="p-2 rounded-lg border border-gray-200 dark:border-gray-600 text-gray-600 dark:text-text-muted hover:bg-gray-100 dark:hover:bg-gray-700 disabled:opacity-40 disabled:cursor-not-allowed"
              >
                <ChevronRight className="w-4 h-4" />
              </Button>
              <Button variant="ghost"
                type="button"
                onClick={() => setCurrentPage(totalPages - 1)}
                disabled={safePage >= totalPages - 1}
                aria-label="末页"
                className="p-2 rounded-lg border border-gray-200 dark:border-gray-600 text-gray-600 dark:text-text-muted hover:bg-gray-100 dark:hover:bg-gray-700 disabled:opacity-40 disabled:cursor-not-allowed"
              >
                <ChevronsRight className="w-4 h-4" />
              </Button>
            </div>
          )}
        </div>
      )}
    </div>
  );
}

export default DataTable;
