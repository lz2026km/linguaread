import React, { useRef, useState, useMemo, useCallback } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  Search,
  Filter,
  SortAsc,
  Edit3,
  Trash2,
  Download,
  CheckSquare,
  Square,
  X,
  FileText,
  ChevronRight,
} from 'lucide-react';
import { usePrefersReducedMotion } from '../../hooks/useMediaQuery';
import { useTranslation } from 'react-i18next';
import Button from '../ui/Button';


export interface AnnotationItem {
  id: string;
  text: string;
  category: string;
  note?: string;
  tags?: string[];
  position?: number;
  paragraphIndex?: number;
  createdAt: string;
  selected?: boolean;
}

interface AnnotationSidebarProps {
  annotations: AnnotationItem[];
  onUpdate: (id: string, data: Partial<AnnotationItem>) => void;
  onDelete: (id: string) => void;
  onBulkDelete: (ids: string[]) => void;
  onExport: (annotations: AnnotationItem[]) => void;
  onImport?: (annotations: AnnotationItem[]) => void;
  onJump?: (position: number) => void;
  onClose: () => void;
}

type SortField = 'date' | 'position' | 'category';
type SortOrder = 'asc' | 'desc';

const ALL_CATEGORIES = '全部';

const categoryColors: Record<string, string> = {
  重点: 'bg-red-100 text-red-700 dark:bg-red-900/30 dark:text-red-400',
  生词: 'bg-indigo-100 text-indigo-700 dark:bg-indigo-900/30 dark:text-indigo-400',
  佳句: 'bg-violet-100 text-violet-700 dark:bg-violet-900/30 dark:text-violet-400',
  疑问: 'bg-amber-100 text-amber-700 dark:bg-amber-900/30 dark:text-amber-400',
  全部: 'bg-gray-100 text-gray-700 dark:bg-gray-900/30 dark:text-text-muted',
};

export default function AnnotationSidebar({
  annotations,
  onUpdate,
  onDelete,
  onBulkDelete,
  onExport,
  onImport,
  onJump,
  onClose,
}: AnnotationSidebarProps) {
  const prefersReducedMotion = usePrefersReducedMotion();
  const { t } = useTranslation();
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState(ALL_CATEGORIES);
  const [sortField, setSortField] = useState<SortField>('date');
  const [sortOrder, setSortOrder] = useState<SortOrder>('desc');
  const [editingId, setEditingId] = useState<string | null>(null);
  const [editText, setEditText] = useState('');
  const [editNote, setEditNote] = useState('');
  const [editTags, setEditTags] = useState('');
  const [selectedIds, setSelectedIds] = useState<Set<string>>(new Set());
  const [showFilters, setShowFilters] = useState(false);
  const [deleteConfirmId, setDeleteConfirmId] = useState<string | null>(null);
  const importInputRef = useRef<HTMLInputElement>(null);

  // Categories are derived from the actual annotations so custom categories
  // added elsewhere show up (and empty built-ins are not offered).
  const categories = useMemo(
    () => [ALL_CATEGORIES, ...Array.from(new Set(annotations.map((a) => a.category).filter(Boolean)))],
    [annotations]
  );

  const filteredAnnotations = useMemo(() => {
    let result = [...annotations];

    if (searchQuery) {
      const query = searchQuery.toLowerCase();
      result = result.filter(
        (a) =>
          a.text.toLowerCase().includes(query) ||
          a.category.toLowerCase().includes(query) ||
          a.note?.toLowerCase().includes(query) ||
          a.tags?.some((tag) => tag.toLowerCase().includes(query))
      );
    }

    if (selectedCategory !== ALL_CATEGORIES) {
      result = result.filter((a) => a.category === selectedCategory);
    }

    result.sort((a, b) => {
      let comparison = 0;
      switch (sortField) {
        case 'date':
          comparison = new Date(a.createdAt).getTime() - new Date(b.createdAt).getTime();
          break;
        case 'position':
          comparison = (a.position ?? a.paragraphIndex ?? 0) - (b.position ?? b.paragraphIndex ?? 0);
          break;
        case 'category':
          comparison = a.category.localeCompare(b.category);
          break;
      }
      return sortOrder === 'asc' ? comparison : -comparison;
    });

    return result;
  }, [annotations, searchQuery, selectedCategory, sortField, sortOrder]);

  const handleSelectAll = useCallback(() => {
    if (selectedIds.size === filteredAnnotations.length) {
      setSelectedIds(new Set());
    } else {
      setSelectedIds(new Set(filteredAnnotations.map((a) => a.id)));
    }
  }, [selectedIds, filteredAnnotations]);

  const handleToggleSelect = useCallback((id: string) => {
    setSelectedIds((prev) => {
      const next = new Set(prev);
      if (next.has(id)) next.delete(id);
      else next.add(id);
      return next;
    });
  }, []);

  const handleStartEdit = useCallback((annotation: AnnotationItem) => {
    setEditingId(annotation.id);
    setEditText(annotation.text);
    setEditNote(annotation.note || '');
    setEditTags((annotation.tags ?? []).join(', '));
  }, []);

  const handleSaveEdit = useCallback(() => {
    if (editingId) {
      const tags = editTags
        .split(',')
        .map((tag) => tag.trim())
        .filter(Boolean);
      onUpdate(editingId, {
        text: editText,
        note: editNote || undefined,
        tags: tags.length > 0 ? tags : undefined,
      });
      setEditingId(null);
    }
  }, [editingId, editText, editNote, editTags, onUpdate]);

  const handleImportFile = useCallback(
    async (file: File) => {
      try {
        const content = await file.text();
        const lower = file.name.toLowerCase();
        let imported: AnnotationItem[] = [];
        if (lower.endsWith('.csv')) {
          const { importFromCSV } = await import('../../services/annotations');
          imported = importFromCSV(content);
        } else if (lower.endsWith('.tsv') || lower.endsWith('.txt')) {
          const { importFromAnki } = await import('../../services/annotations');
          imported = importFromAnki(content);
        } else {
          const { importBundle } = await import('../../services/annotations');
          imported = importBundle(content).annotations;
        }
        onImport?.(
          imported.map((item, index) => ({
            id: item.id || `imported-${Date.now()}-${index}`,
            text: item.text,
            category: item.category || ALL_CATEGORIES,
            note: item.note,
            tags: item.tags,
            position: item.paragraphIndex,
            paragraphIndex: item.paragraphIndex,
            createdAt: item.createdAt,
          }))
        );
      } catch {
        // The parent surfaces import failures to the user.
      }
    },
    [onImport]
  );

  const handleDeleteConfirm = useCallback(
    (id: string) => {
      onDelete(id);
      setDeleteConfirmId(null);
      setSelectedIds((prev) => {
        const next = new Set(prev);
        next.delete(id);
        return next;
      });
    },
    [onDelete]
  );

  const handleBulkDelete = useCallback(() => {
    if (selectedIds.size > 0) {
      onBulkDelete(Array.from(selectedIds));
      setSelectedIds(new Set());
    }
  }, [selectedIds, onBulkDelete]);

  const handleExport = useCallback(() => {
    const toExport = selectedIds.size > 0
      ? annotations.filter((a) => selectedIds.has(a.id))
      : filteredAnnotations;
    onExport(toExport);
  }, [selectedIds, annotations, filteredAnnotations, onExport]);

  const formatDate = (dateStr: string) => {
    const date = new Date(dateStr);
    const now = new Date();
    const diff = now.getTime() - date.getTime();
    const days = Math.floor(diff / (1000 * 60 * 60 * 24));
    if (days === 0) return t('readerChrome.annotations.today', 'Today');
    if (days === 1) return t('readerChrome.annotations.yesterday', 'Yesterday');
    if (days < 7) return t('readerChrome.annotations.daysAgo', { days, defaultValue: '{{days}} days ago' });
    return date.toLocaleDateString();
  };

  return (
    <div className="flex flex-col h-full bg-white dark:bg-gray-800 border-l border-gray-200 dark:border-gray-700">
      {/* Header */}
      <div className="flex items-center justify-between px-4 py-3 border-b border-gray-200 dark:border-gray-700">
        <div className="flex items-center gap-2">
          <FileText className="w-4 h-4 text-indigo-500" />
          <h2 className="text-sm font-semibold text-gray-900 dark:text-white">
            {t('readerChrome.annotations.title', 'Annotations')}
          </h2>
          <span className="px-1.5 py-0.5 text-2xs font-medium bg-indigo-100 text-indigo-600 dark:bg-indigo-900/30 dark:text-indigo-400 rounded-full">
            {annotations.length}
          </span>
        </div>
        <div className="flex items-center gap-1">
          {onImport && (
            <>
              <input
                ref={importInputRef}
                type="file"
                accept=".json,.csv,.tsv,.txt"
                className="hidden"
                aria-label={t('readerChrome.annotations.importLabel', 'Import annotations')}
                onChange={(event) => {
                  const file = event.target.files?.[0];
                  if (file) void handleImportFile(file);
                  event.target.value = '';
                }}
              />
              <Button variant="ghost"
                onClick={() => importInputRef.current?.click()}
                className="flex h-11 w-11 items-center justify-center rounded-lg text-text-muted hover:bg-gray-100 dark:hover:bg-gray-700"
                aria-label={t('readerChrome.annotations.importLabel', 'Import annotations')}
                title={t('readerChrome.annotations.importLabel', 'Import annotations')}
              >
                <Download className="w-4 h-4 rotate-180" />
              </Button>
            </>
          )}
          <Button variant="ghost"
            onClick={onClose}
            className="flex h-11 w-11 items-center justify-center rounded-lg text-text-muted hover:bg-gray-100 dark:hover:bg-gray-700 transition-colors"
            aria-label={t('readerChrome.annotations.closeLabel', 'Close annotations panel')}
          >
            <X className="w-4 h-4" />
          </Button>
        </div>
      </div>

      {/* Search & Filters */}
      <div className="px-4 py-3 space-y-2 border-b border-gray-100 dark:border-gray-700/50">
        <div className="relative">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-3.5 h-3.5 text-text-muted" />
          <input
            type="text"
            placeholder={t('readerChrome.annotations.searchPlaceholder', 'Search annotations...')}
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            aria-label={t('readerChrome.annotations.searchLabel', 'Search annotations')}
            className="w-full pl-9 pr-3 py-2 text-sm bg-gray-50 dark:bg-gray-700/50 border border-gray-200 dark:border-gray-600 rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-500/50 focus:border-indigo-500 dark:text-white placeholder-text-muted"
          />
        </div>

        <div className="flex items-center gap-2">
          <Button variant="outline"
            onClick={() => setShowFilters(!showFilters)}
            className="flex items-center gap-1.5 px-2.5 py-1.5 text-xs font-medium rounded-lg border border-gray-200 dark:border-gray-600 text-gray-600 dark:text-text-muted hover:bg-gray-50 dark:hover:bg-gray-700 transition-colors"
          >
            <Filter className="w-3 h-3" />
            {t('readerChrome.annotations.filter', 'Filter')}
            {selectedCategory !== ALL_CATEGORIES && (
              <span className="px-1 py-0.5 text-2xs bg-indigo-100 text-indigo-600 dark:bg-indigo-900/30 dark:text-indigo-400 rounded">
                1
              </span>
            )}
          </Button>

          <div className="relative">
            <select
              value={`${sortField}-${sortOrder}`}
              onChange={(e) => {
                const [field, order] = e.target.value.split('-');
                setSortField(field as SortField);
                setSortOrder(order as SortOrder);
              }}
              className="appearance-none px-2.5 py-1.5 pr-6 text-xs font-medium rounded-lg border border-gray-200 dark:border-gray-600 text-gray-600 dark:text-text-muted bg-white dark:bg-gray-700 focus:outline-none focus:ring-2 focus:ring-indigo-500/50"
            >
              <option value="date-desc">{t('readerChrome.annotations.newest', 'Newest')}</option>
              <option value="date-asc">{t('readerChrome.annotations.oldest', 'Oldest')}</option>
              <option value="position-asc">{t('readerChrome.annotations.positionAsc', 'Position ↑')}</option>
              <option value="position-desc">{t('readerChrome.annotations.positionDesc', 'Position ↓')}</option>
              <option value="category-asc">{t('readerChrome.annotations.categoryAZ', 'Category A-Z')}</option>
            </select>
            <SortAsc className="absolute right-1.5 top-1/2 -translate-y-1/2 w-3 h-3 text-text-muted pointer-events-none" />
          </div>
        </div>

        {/* Category Filter Pills */}
        <AnimatePresence>
          {showFilters && (
            <motion.div
              initial={prefersReducedMotion ? false : { height: 0, opacity: 0 }}
              animate={{ height: 'auto', opacity: 1 }}
              exit={{ height: 0, opacity: 0 }}
              transition={{ duration: prefersReducedMotion ? 0 : 0.2 }}
              className="overflow-hidden"
            >
              <div className="flex flex-wrap gap-1.5 pt-1">
                {categories.map((cat) => (
                  <Button variant="ghost"
                    key={cat}
                    onClick={() => setSelectedCategory(cat)}
                    className={`px-2 py-1 text-2xs font-medium rounded-full transition-colors ${
                      selectedCategory === cat
                        ? 'bg-indigo-500 text-white'
                        : 'bg-gray-100 dark:bg-gray-700 text-gray-600 dark:text-text-muted hover:bg-gray-200 dark:hover:bg-gray-600'
                    }`}
                  >
                    {cat}
                  </Button>
                ))}
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>

      {/* Bulk Actions */}
      {selectedIds.size > 0 && (
        <motion.div
          initial={prefersReducedMotion ? false : { height: 0, opacity: 0 }}
          animate={{ height: 'auto', opacity: 1 }}
          transition={{ duration: prefersReducedMotion ? 0 : 0.2 }}
          className="px-4 py-2 bg-indigo-50 dark:bg-indigo-900/20 border-b border-indigo-100 dark:border-indigo-800/30"
        >
          <div className="flex items-center justify-between">
            <span className="text-xs font-medium text-indigo-600 dark:text-indigo-400">
              {t('readerChrome.annotations.selected', { count: selectedIds.size, defaultValue: '{{count}} selected' })}
            </span>
            <div className="flex items-center gap-2">
              <Button variant="ghost"
                onClick={handleExport}
                className="flex items-center gap-1 px-2 py-1 text-2xs font-medium text-indigo-600 dark:text-indigo-400 hover:bg-indigo-100 dark:hover:bg-indigo-800/30 rounded transition-colors"
              >
                <Download className="w-3 h-3" />
                {t('readerChrome.annotations.export', 'Export')}
              </Button>
              <Button variant="ghost"
                onClick={handleBulkDelete}
                className="flex items-center gap-1 px-2 py-1 text-2xs font-medium text-red-600 dark:text-red-400 hover:bg-red-100 dark:hover:bg-red-900/30 rounded transition-colors"
              >
                <Trash2 className="w-3 h-3" />
                {t('readerChrome.annotations.delete', 'Delete')}
              </Button>
            </div>
          </div>
        </motion.div>
      )}

      {/* Annotations List */}
      <div className="flex-1 overflow-y-auto">
        {filteredAnnotations.length === 0 ? (
          <div className="flex flex-col items-center justify-center h-40 text-text-muted">
            <FileText className="w-8 h-8 mb-2 opacity-50" />
            <p className="text-sm">{t('readerChrome.annotations.empty', 'No annotations found')}</p>
          </div>
        ) : (
          <div className="p-2 space-y-1">
            {filteredAnnotations.map((annotation) => (
              <motion.div
                key={annotation.id}
                layout={!prefersReducedMotion}
                initial={prefersReducedMotion ? false : { opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -10 }}
                transition={{ duration: prefersReducedMotion ? 0 : 0.2 }}
                className="group p-3 rounded-lg border border-gray-100 dark:border-gray-700/50 hover:border-indigo-200 dark:hover:border-indigo-600/50 hover:bg-gray-50 dark:hover:bg-gray-700/30 transition-all"
              >
                {editingId === annotation.id ? (
                  <div className="space-y-2">
                    <textarea
                      value={editText}
                      onChange={(e) => setEditText(e.target.value)}
                      className="w-full px-2 py-1.5 text-sm bg-white dark:bg-gray-700 border border-gray-200 dark:border-gray-600 rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-500/50 dark:text-white resize-none"
                      rows={2}
                    />
                    <input
                      type="text"
                      value={editNote}
                      onChange={(e) => setEditNote(e.target.value)}
                      placeholder={t('readerChrome.annotations.addNotePlaceholder', 'Add note...')}
                      className="w-full px-2 py-1.5 text-xs bg-white dark:bg-gray-700 border border-gray-200 dark:border-gray-600 rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-500/50 dark:text-white"
                    />
                    <input
                      type="text"
                      value={editTags}
                      onChange={(e) => setEditTags(e.target.value)}
                      placeholder={t('readerChrome.annotations.tagsPlaceholder', 'Tags (comma separated)')}
                      aria-label={t('readerChrome.annotations.tagsLabel', 'Tags')}
                      className="w-full px-2 py-1.5 text-xs bg-white dark:bg-gray-700 border border-gray-200 dark:border-gray-600 rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-500/50 dark:text-white"
                    />
                    <div className="flex justify-end gap-1.5">
                      <Button variant="ghost"
                        onClick={() => setEditingId(null)}
                        className="px-2 py-1 text-2xs font-medium text-text-muted hover:bg-gray-100 dark:hover:bg-gray-600 rounded transition-colors"
                      >
                        {t('readerChrome.annotations.cancel', 'Cancel')}
                      </Button>
                      <Button variant="primary"
                        onClick={handleSaveEdit}
                        className="px-2 py-1 text-2xs font-medium text-white bg-indigo-500 hover:bg-indigo-600 rounded transition-colors"
                      >
                        {t('readerChrome.annotations.save', 'Save')}
                      </Button>
                    </div>
                  </div>
                ) : (
                  <>
                    <div className="flex items-start gap-2">
                      <Button variant="ghost"
                        onClick={() => handleToggleSelect(annotation.id)}
                        className="mt-0.5 shrink-0 text-text-muted hover:text-indigo-500 transition-colors"
                      >
                        {selectedIds.has(annotation.id) ? (
                          <CheckSquare className="w-3.5 h-3.5 text-indigo-500" />
                        ) : (
                          <Square className="w-3.5 h-3.5" />
                        )}
                      </Button>
                      <div className="flex-1 min-w-0">
                        <p className="text-sm text-gray-800 dark:text-gray-200 line-clamp-2">
                          {annotation.text}
                        </p>
                        {annotation.note && (
                          <p className="mt-1 text-xs text-text-muted italic line-clamp-1">
                            {annotation.note}
                          </p>
                        )}
                        <div className="flex flex-wrap items-center gap-2 mt-1.5">
                          <span
                            className={`px-1.5 py-0.5 text-2xs font-medium rounded-full ${
                              categoryColors[annotation.category] ||
                              'bg-gray-100 text-gray-700 dark:bg-gray-700 dark:text-gray-200'
                            }`}
                          >
                            {annotation.category}
                          </span>
                          {(annotation.tags ?? []).map((tag) => (
                            <span
                              key={tag}
                              className="rounded-full bg-indigo-50 px-1.5 py-0.5 text-2xs text-indigo-600 dark:bg-indigo-900/30 dark:text-indigo-300"
                            >
                              #{tag}
                            </span>
                          ))}
                          <span className="text-2xs text-text-muted">
                            {formatDate(annotation.createdAt)}
                          </span>
                        </div>
                      </div>
                      <div className="shrink-0 flex items-center gap-1 opacity-0 group-hover:opacity-100 transition-opacity">
                        {onJump && (annotation.position !== undefined || annotation.paragraphIndex !== undefined) && (
                          <Button variant="ghost"
                            onClick={() => onJump(annotation.position ?? annotation.paragraphIndex ?? 0)}
                            className="p-1 text-text-muted hover:text-indigo-500 rounded transition-colors"
                            aria-label={t('readerChrome.annotations.jumpToPosition', 'Jump to annotation')}
                          >
                            <ChevronRight className="w-3 h-3" />
                          </Button>
                        )}
                        <Button variant="ghost"
                          onClick={() => handleStartEdit(annotation)}
                          className="p-1 text-text-muted hover:text-indigo-500 rounded transition-colors"
                          aria-label={t('readerChrome.annotations.editAnnotation', 'Edit annotation')}
                        >
                          <Edit3 className="w-3 h-3" />
                        </Button>
                        {deleteConfirmId === annotation.id ? (
                          <div className="flex items-center gap-1">
                            <Button variant="danger"
                              onClick={() => handleDeleteConfirm(annotation.id)}
                              className="px-1.5 py-0.5 text-2xs font-medium text-white bg-red-500 rounded hover:bg-red-600 transition-colors"
                            >
                              {t('common.yes', 'Yes')}
                            </Button>
                            <Button variant="ghost"
                              onClick={() => setDeleteConfirmId(null)}
                              className="px-1.5 py-0.5 text-2xs font-medium text-text-muted hover:bg-gray-100 dark:hover:bg-gray-700 rounded transition-colors"
                            >
                              {t('common.no', 'No')}
                            </Button>
                          </div>
                        ) : (
                          <Button variant="ghost"
                            onClick={() => setDeleteConfirmId(annotation.id)}
                            className="p-1 text-text-muted hover:text-red-500 rounded transition-colors"
                            aria-label={t('readerChrome.annotations.deleteAnnotation', 'Delete annotation')}
                          >
                            <Trash2 className="w-3 h-3" />
                          </Button>
                        )}
                      </div>
                    </div>
                  </>
                )}
              </motion.div>
            ))}
          </div>
        )}
      </div>

      {/* Footer */}
      <div className="px-4 py-3 border-t border-gray-200 dark:border-gray-700">
        <div className="flex items-center justify-between">
          <Button variant="ghost"
            onClick={handleSelectAll}
            className="flex items-center gap-1.5 px-2.5 py-1.5 text-xs font-medium text-gray-600 dark:text-text-muted hover:bg-gray-100 dark:hover:bg-gray-700 rounded-lg transition-colors"
          >
            {selectedIds.size === filteredAnnotations.length && filteredAnnotations.length > 0 ? (
              <CheckSquare className="w-3 h-3 text-indigo-500" />
            ) : (
              <Square className="w-3 h-3" />
            )}
            {t('readerChrome.annotations.selectAll', 'Select All')}
          </Button>
          <Button variant="primary"
            onClick={handleExport}
            className="flex items-center gap-1.5 px-3 py-1.5 text-xs font-medium text-white bg-indigo-500 hover:bg-indigo-600 rounded-lg transition-colors"
          >
            <Download className="w-3 h-3" />
            {t('readerChrome.annotations.exportAll', 'Export All')}
          </Button>
        </div>
      </div>
    </div>
  );
}
