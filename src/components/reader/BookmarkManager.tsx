import React, { useRef, useState, useMemo, useCallback } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  Bookmark,
  Plus,
  Trash2,
  Edit3,
  Download,
  ArrowUpDown,
  Check,
  X,
} from 'lucide-react';
import { usePrefersReducedMotion } from '../../hooks/useMediaQuery';
import { useTranslation } from 'react-i18next';
import Button from '../ui/Button';


interface BookmarkItem {
  id: string;
  label: string;
  position: number;
  createdAt: string;
}

interface BookmarkManagerProps {
  bookmarks: BookmarkItem[];
  currentArticleId: string;
  onAddBookmark: (position: number, label: string) => void;
  onRemoveBookmark: (id: string) => void;
  onRenameBookmark: (id: string, label: string) => void;
  onJumpToPosition: (position: number) => void;
  onExport?: (bookmarks: BookmarkItem[]) => void;
  onImport?: (bookmarks: BookmarkItem[]) => void;
  currentPosition?: number;
}

type SortMode = 'position' | 'date';

export default function BookmarkManager({
  bookmarks,
  currentArticleId: _currentArticleId,
  onAddBookmark,
  onRemoveBookmark,
  onRenameBookmark,
  onJumpToPosition,
  onExport,
  onImport,
  currentPosition = 0,
}: BookmarkManagerProps) {
  const prefersReducedMotion = usePrefersReducedMotion();
  const { t } = useTranslation();
  const [sortMode, setSortMode] = useState<SortMode>('position');
  const [editingId, setEditingId] = useState<string | null>(null);
  const [editLabel, setEditLabel] = useState('');
  const [deleteConfirmId, setDeleteConfirmId] = useState<string | null>(null);
  const [newBookmarkLabel, setNewBookmarkLabel] = useState('');
  const [showAddForm, setShowAddForm] = useState(false);
  const [importError, setImportError] = useState('');
  const importInputRef = useRef<HTMLInputElement>(null);

  const handleImportFile = useCallback(
    async (file: File) => {
      setImportError('');
      try {
        const parsed = JSON.parse(await file.text()) as unknown;
        const list = Array.isArray(parsed)
          ? parsed
          : parsed && typeof parsed === 'object' && Array.isArray((parsed as { bookmarks?: unknown }).bookmarks)
            ? (parsed as { bookmarks: unknown[] }).bookmarks
            : [];
        const items = list
          .map((entry, index) => {
            const record = entry as Partial<BookmarkItem>;
            if (typeof record.position !== 'number') return null;
            return {
              id: record.id || `imported-bookmark-${Date.now()}-${index}`,
              label: record.label || t('readerChrome.bookmarks.bookmarkAt', { pos: record.position, defaultValue: 'Bookmark at {{pos}}' }),
              position: record.position,
              createdAt: record.createdAt || new Date().toISOString(),
            } satisfies BookmarkItem;
          })
          .filter((item): item is BookmarkItem => item !== null);
        if (items.length === 0) {
          setImportError(t('readerChrome.bookmarks.importEmpty', 'No bookmarks to import in this file'));
          return;
        }
        onImport?.(items);
      } catch {
        setImportError(t('readerChrome.bookmarks.importError', 'Import failed: invalid bookmark file format'));
      }
    },
    [onImport, t]
  );

  const sortedBookmarks = useMemo(() => {
    const sorted = [...bookmarks];
    if (sortMode === 'date') {
      sorted.sort((a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime());
    } else {
      sorted.sort((a, b) => a.position - b.position);
    }
    return sorted;
  }, [bookmarks, sortMode]);

  const handleAdd = useCallback(
    (position: number) => {
      const label = newBookmarkLabel.trim() || t('readerChrome.bookmarks.bookmarkAt', { pos: position, defaultValue: 'Bookmark at {{pos}}' });
      onAddBookmark(position, label);
      setNewBookmarkLabel('');
      setShowAddForm(false);
    },
    [newBookmarkLabel, onAddBookmark, t]
  );

  const handleStartEdit = useCallback((bookmark: BookmarkItem) => {
    setEditingId(bookmark.id);
    setEditLabel(bookmark.label);
  }, []);

  const handleSaveEdit = useCallback(() => {
    if (editingId && editLabel.trim()) {
      onRenameBookmark(editingId, editLabel.trim());
      setEditingId(null);
    }
  }, [editingId, editLabel, onRenameBookmark]);

  const handleDelete = useCallback(
    (id: string) => {
      onRemoveBookmark(id);
      setDeleteConfirmId(null);
    },
    [onRemoveBookmark]
  );

  const formatDate = (dateStr: string) => {
    const date = new Date(dateStr);
    const now = new Date();
    const diff = now.getTime() - date.getTime();
    const days = Math.floor(diff / (1000 * 60 * 60 * 24));
    if (days === 0) return t('readerChrome.bookmarks.today', 'Today');
    if (days === 1) return t('readerChrome.bookmarks.yesterday', 'Yesterday');
    if (days < 7) return t('readerChrome.bookmarks.daysAgo', { days, defaultValue: '{{days}}d ago' });
    return date.toLocaleDateString();
  };

  return (
    <div className="flex flex-col h-full bg-white dark:bg-gray-800 border-l border-gray-200 dark:border-gray-700">
      {/* Header */}
      <div className="flex items-center justify-between px-4 py-3 border-b border-gray-200 dark:border-gray-700">
        <div className="flex items-center gap-2">
          <Bookmark className="w-4 h-4 text-amber-500" />
          <h2 className="text-sm font-semibold text-gray-900 dark:text-white">{t('readerChrome.bookmarks.title', 'Bookmarks')}</h2>
          <span className="px-1.5 py-0.5 text-2xs font-medium bg-amber-100 text-amber-600 dark:bg-amber-900/30 dark:text-amber-400 rounded-full">
            {bookmarks.length}
          </span>
        </div>
        <div className="flex items-center gap-1.5">
          <Button variant="ghost"
            onClick={() => setSortMode(sortMode === 'position' ? 'date' : 'position')}
            className="flex items-center gap-1 px-2 py-1 text-2xs font-medium text-text-muted hover:bg-gray-100 dark:hover:bg-gray-700 rounded-lg transition-colors"
          >
            <ArrowUpDown className="w-3 h-3" />
            {sortMode === 'position' ? t('readerChrome.bookmarks.sortByPosition', 'By Pos') : t('readerChrome.bookmarks.sortByDate', 'By Date')}
          </Button>
          {onImport && (
            <>
              <input
                ref={importInputRef}
                type="file"
                accept="application/json,.json"
                className="hidden"
                aria-label="导入书签"
                onChange={(event) => {
                  const file = event.target.files?.[0];
                  if (file) void handleImportFile(file);
                  event.target.value = '';
                }}
              />
              <Button variant="ghost"
                onClick={() => importInputRef.current?.click()}
                className="flex h-11 w-11 items-center justify-center rounded-lg text-text-muted hover:bg-gray-100 dark:hover:bg-gray-700 transition-colors"
                aria-label="导入书签"
              >
                <Download className="w-3.5 h-3.5 rotate-180" />
              </Button>
            </>
          )}
          {onExport && (
            <Button variant="ghost"
              onClick={() => onExport(sortedBookmarks)}
              className="p-1.5 text-text-muted hover:text-indigo-500 rounded-lg hover:bg-gray-100 dark:hover:bg-gray-700 transition-colors"
              aria-label="导出书签"
            >
              <Download className="w-3.5 h-3.5" />
            </Button>
          )}
        </div>
      </div>

      {importError && (
        <p role="alert" className="mx-4 mt-2 rounded-lg bg-red-50 px-3 py-2 text-xs text-red-600 dark:bg-red-900/20 dark:text-red-400">
          {importError}
        </p>
      )}

      {/* Add Bookmark */}
      <div className="px-4 py-3 border-b border-gray-100 dark:border-gray-700/50">
        {showAddForm ? (
          <motion.div
            initial={prefersReducedMotion ? false : { height: 0, opacity: 0 }}
            animate={{ height: 'auto', opacity: 1 }}
            transition={{ duration: prefersReducedMotion ? 0 : 0.2 }}
            className="space-y-2"
          >
            <input
              type="text"
              placeholder={t('readerChrome.bookmarks.labelPlaceholder', 'Bookmark label...')}
              value={newBookmarkLabel}
              onChange={(e) => setNewBookmarkLabel(e.target.value)}
              className="w-full px-3 py-2 text-sm bg-gray-50 dark:bg-gray-700/50 border border-gray-200 dark:border-gray-600 rounded-lg focus:outline-none focus:ring-2 focus:ring-amber-500/50 dark:text-white"
              autoFocus
            />
            <div className="flex gap-2">
              <Button variant="ghost"
                onClick={() => handleAdd(currentPosition)}
                className="flex-1 px-3 py-1.5 text-xs font-medium text-white bg-amber-500 hover:bg-amber-600 rounded-lg transition-colors"
              >
                {t('readerChrome.bookmarks.addAtCurrent', 'Add at Current')}
              </Button>
              <Button variant="ghost"
                onClick={() => {
                  setShowAddForm(false);
                  setNewBookmarkLabel('');
                }}
                className="px-3 py-1.5 text-xs font-medium text-text-muted hover:bg-gray-100 dark:hover:bg-gray-700 rounded-lg transition-colors"
              >
                {t('common.cancel', 'Cancel')}
              </Button>
            </div>
          </motion.div>
        ) : (
          <Button variant="outline"
            onClick={() => setShowAddForm(true)}
            className="w-full flex items-center justify-center gap-1.5 px-3 py-2 text-xs font-medium text-amber-600 dark:text-amber-400 bg-amber-50 dark:bg-amber-900/20 hover:bg-amber-100 dark:hover:bg-amber-900/30 border border-amber-200 dark:border-amber-800/30 rounded-lg transition-colors"
          >
            <Plus className="w-3.5 h-3.5" />
            {t('readerChrome.bookmarks.addBookmark', 'Add Bookmark')}
          </Button>
        )}
      </div>

      {/* Bookmarks List */}
      <div className="flex-1 overflow-y-auto">
        {sortedBookmarks.length === 0 ? (
          <div className="flex flex-col items-center justify-center h-40 text-text-muted">
            <Bookmark className="w-8 h-8 mb-2 opacity-50" />
            <p className="text-sm">{t('readerChrome.bookmarks.empty', 'No bookmarks yet')}</p>
            <p className="text-xs mt-1">{t('readerChrome.bookmarks.emptyHint', 'Add a bookmark to save your position')}</p>
          </div>
        ) : (
          <div className="p-2 space-y-1">
            <AnimatePresence>
              {sortedBookmarks.map((bookmark) => (
                <motion.div
                  key={bookmark.id}
                  layout={!prefersReducedMotion}
                  initial={prefersReducedMotion ? false : { opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, x: -20 }}
                  transition={{ duration: prefersReducedMotion ? 0 : 0.2 }}
                  className="group flex items-center gap-2 p-2.5 rounded-lg hover:bg-gray-50 dark:hover:bg-gray-700/50 transition-colors"
                >
                  <Button variant="ghost"
                    onClick={() => onJumpToPosition(bookmark.position)}
                    className="flex-1 flex items-center gap-2 text-left min-w-0"
                  >
                    <Bookmark className="w-3.5 h-3.5 text-amber-400 shrink-0" />
                    <div className="min-w-0 flex-1">
                      {editingId === bookmark.id ? (
                        <div className="flex items-center gap-1">
                          <input
                            type="text"
                            value={editLabel}
                            onChange={(e) => setEditLabel(e.target.value)}
                            onKeyDown={(e) => e.key === 'Enter' && handleSaveEdit()}
                            className="flex-1 px-1.5 py-0.5 text-xs bg-white dark:bg-gray-700 border border-gray-200 dark:border-gray-600 rounded focus:outline-none focus:ring-1 focus:ring-amber-500 dark:text-white"
                            autoFocus
                          />
                          <Button variant="ghost"
                            onClick={handleSaveEdit}
                            className="p-0.5 text-green-500 hover:text-green-600"
                            aria-label={t('readerChrome.bookmarks.saveLabel', 'Save bookmark label')}
                          >
                            <Check className="w-3 h-3" />
                          </Button>
                          <Button variant="ghost"
                            onClick={() => setEditingId(null)}
                            className="p-0.5 text-text-muted hover:text-gray-600"
                            aria-label={t('readerChrome.bookmarks.cancelEdit', 'Cancel editing')}
                          >
                            <X className="w-3 h-3" />
                          </Button>
                        </div>
                      ) : (
                        <>
                          <p className="text-xs font-medium text-gray-700 dark:text-gray-200 truncate">
                            {bookmark.label}
                          </p>
                          <div className="flex items-center gap-2 text-2xs text-text-muted">
                            <span>{t('readerChrome.bookmarks.position', { pos: bookmark.position, defaultValue: 'Pos {{pos}}' })}</span>
                            <span>·</span>
                            <span>{formatDate(bookmark.createdAt)}</span>
                          </div>
                        </>
                      )}
                    </div>
                  </Button>

                  {editingId !== bookmark.id && (
                    <div className="shrink-0 flex items-center gap-0.5 opacity-0 group-hover:opacity-100 transition-opacity">
                      <Button variant="ghost"
                        onClick={() => handleStartEdit(bookmark)}
                        className="p-1 text-text-muted hover:text-indigo-500 rounded transition-colors"
                        aria-label={t('readerChrome.bookmarks.editBookmark', 'Edit bookmark')}
                      >
                        <Edit3 className="w-3 h-3" />
                      </Button>
                      {deleteConfirmId === bookmark.id ? (
                        <div className="flex items-center gap-0.5">
                          <Button variant="danger"
                            onClick={() => handleDelete(bookmark.id)}
                            className="px-1.5 py-0.5 text-2xs font-medium text-white bg-red-500 rounded hover:bg-red-600"
                          >
                            {t('common.yes', 'Yes')}
                          </Button>
                          <Button variant="ghost"
                            onClick={() => setDeleteConfirmId(null)}
                            className="px-1.5 py-0.5 text-2xs font-medium text-text-muted hover:bg-gray-100 dark:hover:bg-gray-700 rounded"
                          >
                            {t('common.no', 'No')}
                          </Button>
                        </div>
                      ) : (
                        <Button variant="ghost"
                          onClick={() => setDeleteConfirmId(bookmark.id)}
                          className="p-1 text-text-muted hover:text-red-500 rounded transition-colors"
                          aria-label={t('readerChrome.bookmarks.deleteBookmark', 'Delete bookmark')}
                        >
                          <Trash2 className="w-3 h-3" />
                        </Button>
                      )}
                    </div>
                  )}
                </motion.div>
              ))}
            </AnimatePresence>
          </div>
        )}
      </div>
    </div>
  );
}
