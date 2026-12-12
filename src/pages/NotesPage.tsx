import React, { useMemo, useState } from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import { FileText, Plus, Search, Trash2, Download } from 'lucide-react';
import Header from '../components/Header';
import PageContainer from '../components/ui/PageContainer';
import Button from '../components/ui/Button';
import QuickSearchField from '../components/learning/QuickSearchField';
import BulkSelectionBar from '../components/learning/BulkSelectionBar';
import { useToast } from '../components/ui/useToast';
import {
  addNote,
  deleteNote,
  getNotes,
  type Note,
} from '../utils/storage';
import {
  exportAnnotations,
  getAnnotationStats,
  searchAnnotations,
  type Annotation,
} from '../services/annotations';

const CATEGORY_RULES: Array<{ id: string; label: string; matches: (note: Note) => boolean }> = [
  { id: 'word', label: '生词', matches: (note) => note.isHighlight === true && note.highlightType === 'word' },
  { id: 'quote', label: '佳句', matches: (note) => note.isHighlight === true && note.highlightType !== 'paragraph' },
  { id: 'important', label: '重点', matches: (note) => note.isHighlight === true },
];

function noteCategory(note: Note): string {
  return CATEGORY_RULES.find((rule) => rule.matches(note))?.label ?? '笔记';
}

function noteToAnnotation(note: Note): Annotation {
  return {
    id: note.id,
    text: note.highlightText || note.content,
    category: noteCategory(note),
    note: note.highlightComment || note.content,
    createdAt: note.createdAt,
  };
}

type SortOrder = 'newest' | 'oldest';

const NotesPage: React.FC = () => {
  const [searchParams, setSearchParams] = useSearchParams();
  const { toast } = useToast();
  const [notes, setNotes] = useState<Note[]>(() => getNotes());
  const safeNotes = useMemo(() => (Array.isArray(notes) ? notes : []), [notes]);
  const [query, setQuery] = useState('');
  const [sortOrder, setSortOrder] = useState<SortOrder>('newest');
  const [bulkMode, setBulkMode] = useState(false);
  const [selectedIds, setSelectedIds] = useState<Set<string>>(() => new Set());
  const [draft, setDraft] = useState('');
  const [composerOpen, setComposerOpen] = useState(searchParams.get('new') === '1');

  const annotations = useMemo(() => safeNotes.map(noteToAnnotation), [safeNotes]);
  const stats = useMemo(() => getAnnotationStats(annotations), [annotations]);

  const visibleNotes = useMemo(() => {
    const sign = sortOrder === 'newest' ? 1 : -1;
    const byDate = (a: Note, b: Note) =>
      sign * (new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime());
    const term = query.trim();
    if (!term) return [...safeNotes].sort(byDate);
    const matchedIds = new Set(searchAnnotations(annotations, term).map((a) => a.id));
    return safeNotes.filter((note) => matchedIds.has(note.id)).sort(byDate);
  }, [annotations, safeNotes, query, sortOrder]);

  const refresh = () => setNotes(getNotes());

  const openComposer = () => {
    setComposerOpen(true);
    if (searchParams.get('new') !== '1') {
      const next = new URLSearchParams(searchParams);
      next.set('new', '1');
      setSearchParams(next, { replace: true });
    }
  };

  const closeComposer = () => {
    setComposerOpen(false);
    if (searchParams.has('new')) {
      const next = new URLSearchParams(searchParams);
      next.delete('new');
      setSearchParams(next, { replace: true });
    }
  };

  const handleCreate = () => {
    const content = draft.trim();
    if (!content) return;
    try {
      addNote({
        articleId: 'notes',
        paragraphIndex: 0,
        content,
      });
      setDraft('');
      closeComposer();
      refresh();
      toast({ description: '笔记已保存', variant: 'success' });
    } catch {
      toast({ description: '笔记保存失败，请重试', variant: 'error' });
    }
  };

  const handleDelete = (note: Note) => {
    if (typeof window !== 'undefined' && !window.confirm('确定删除这条笔记吗？')) return;
    deleteNote(note.id);
    setSelectedIds((prev) => {
      if (!prev.has(note.id)) return prev;
      const next = new Set(prev);
      next.delete(note.id);
      return next;
    });
    refresh();
    toast({ description: '笔记已删除', variant: 'success' });
  };

  const toggleSelect = (id: string) => {
    setSelectedIds((prev) => {
      const next = new Set(prev);
      if (next.has(id)) next.delete(id);
      else next.add(id);
      return next;
    });
  };

  const handleBulkDelete = () => {
    const count = selectedIds.size;
    if (count === 0) return;
    if (typeof window !== 'undefined' && !window.confirm(`确定删除选中的 ${count} 条笔记吗？`)) return;
    try {
      for (const id of selectedIds) deleteNote(id);
      refresh();
      setSelectedIds(new Set());
      setBulkMode(false);
      toast({ description: `已删除 ${count} 条笔记`, variant: 'success' });
    } catch {
      toast({ description: '批量删除失败，请重试', variant: 'error' });
    }
  };

  const exitBulkMode = () => {
    setBulkMode(false);
    setSelectedIds(new Set());
  };

  return (
    <div className="min-h-screen bg-surface-page">
      <Header title="我的笔记" showBack />
      <PageContainer width="default">
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3 mb-6">
          <div>
            <h1 className="text-2xl xl:text-3xl font-bold text-text-primary flex items-center gap-2">
              <FileText className="w-6 h-6 text-indigo-500" />
              我的笔记
            </h1>
            <p className="text-sm text-text-muted mt-1">
              共 {stats.total} 条 · 本周新增 {stats.recentCount} 条 · 含批注 {stats.withNotes} 条
            </p>
          </div>
          <div className="flex items-center gap-2">
            <Button
              variant="outline"
              size="sm"
              disabled={annotations.length === 0}
              onClick={() => exportAnnotations(annotations, 'markdown')}
            >
              <Download className="w-4 h-4" />
              导出
            </Button>
            <Button variant="primary" size="sm" onClick={openComposer}>
              <Plus className="w-4 h-4" />
              新建笔记
            </Button>
          </div>
        </div>

        <QuickSearchField
          value={query}
          onChange={setQuery}
          placeholder="搜索笔记内容、分类或批注"
          ariaLabel="搜索笔记"
          resultCount={visibleNotes.length}
        />

        <div className="mb-4 flex flex-wrap items-center gap-2">
          <span className="text-xs text-text-muted">排序</span>
          <button
            type="button"
            aria-pressed={sortOrder === 'newest'}
            onClick={() => setSortOrder('newest')}
            className={`rounded-full px-3 py-1 text-xs font-medium transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-indigo-500 ${
              sortOrder === 'newest'
                ? 'bg-indigo-100 text-indigo-700 dark:bg-indigo-900/40 dark:text-indigo-200'
                : 'bg-gray-100 text-gray-600 hover:bg-gray-200 dark:bg-gray-800 dark:text-gray-300'
            }`}
          >
            最新优先
          </button>
          <button
            type="button"
            aria-pressed={sortOrder === 'oldest'}
            onClick={() => setSortOrder('oldest')}
            className={`rounded-full px-3 py-1 text-xs font-medium transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-indigo-500 ${
              sortOrder === 'oldest'
                ? 'bg-indigo-100 text-indigo-700 dark:bg-indigo-900/40 dark:text-indigo-200'
                : 'bg-gray-100 text-gray-600 hover:bg-gray-200 dark:bg-gray-800 dark:text-gray-300'
            }`}
          >
            最早优先
          </button>
          <button
            type="button"
            onClick={() => (bulkMode ? exitBulkMode() : setBulkMode(true))}
            aria-pressed={bulkMode}
            className="ml-auto rounded-full border border-gray-200 px-3 py-1 text-xs font-medium text-gray-600 transition-colors hover:bg-gray-50 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-indigo-500 dark:border-gray-700 dark:text-gray-300 dark:hover:bg-gray-800"
          >
            {bulkMode ? '退出批量管理' : '批量管理'}
          </button>
        </div>

        {composerOpen && (
          <div className="mb-5 p-4 rounded-card border border-default bg-surface">
            <label className="block text-sm font-medium text-text-primary mb-2" htmlFor="note-draft">
              新笔记
            </label>
            <textarea
              id="note-draft"
              value={draft}
              onChange={(event) => setDraft(event.target.value)}
              rows={3}
              placeholder="记录一个单词、句子或学习心得…"
              className="w-full px-3 py-2 rounded-control border border-default bg-surface text-sm text-text-primary focus:outline-none focus:ring-2 focus:ring-indigo-500"
            />
            <div className="flex justify-end gap-2 mt-3">
              <Button variant="ghost" size="sm" onClick={closeComposer}>取消</Button>
              <Button variant="primary" size="sm" onClick={handleCreate} disabled={!draft.trim()}>
                保存笔记
              </Button>
            </div>
          </div>
        )}

        {bulkMode && visibleNotes.length > 0 && (
          <BulkSelectionBar
            selectedCount={selectedIds.size}
            totalCount={visibleNotes.length}
            onSelectAll={() => setSelectedIds(new Set(visibleNotes.map((note) => note.id)))}
            onClearSelection={() => setSelectedIds(new Set())}
            onDeleteSelected={handleBulkDelete}
            onDone={exitBulkMode}
          />
        )}

        {visibleNotes.length === 0 ? (
          query.trim() ? (
            <div className="text-center py-16 rounded-card border border-dashed border-default bg-surface">
              <Search className="w-10 h-10 mx-auto text-text-muted mb-3" />
              <p className="text-text-primary font-medium">没有匹配的笔记</p>
              <p className="text-sm text-text-muted mt-1">换个关键词试试。</p>
              <Button variant="primary" size="sm" className="mt-4" onClick={() => setQuery('')}>
                清除搜索
              </Button>
            </div>
          ) : (
            <div className="text-center py-16 rounded-card border border-dashed border-default bg-surface">
              <FileText className="w-10 h-10 mx-auto text-text-muted mb-3" />
              <p className="text-text-primary font-medium">还没有笔记</p>
              <p className="text-sm text-text-muted mt-1">
                阅读文章时高亮句子，或点击下方按钮新建一条。
              </p>
              <Button variant="primary" size="sm" className="mt-4" onClick={openComposer}>
                <Plus className="w-4 h-4" />
                新建笔记
              </Button>
            </div>
          )
        ) : (
          <ul className="space-y-3">
            {visibleNotes.map((note) => {
              const category = noteCategory(note);
              const text = note.highlightText || note.content;
              const hasArticle = Boolean(note.articleId && note.articleId !== 'notes');
              return (
                <li key={note.id} className="p-4 rounded-card border border-default bg-surface">
                  <div className="flex items-start justify-between gap-3">
                    <div className="flex min-w-0 flex-1 items-start gap-2">
                      {bulkMode && (
                        <input
                          type="checkbox"
                          checked={selectedIds.has(note.id)}
                          onChange={() => toggleSelect(note.id)}
                          aria-label={`选择笔记：${text.slice(0, 20)}`}
                          className="mt-1 h-4 w-4 shrink-0 accent-indigo-600"
                        />
                      )}
                      <div className="min-w-0">
                        <div className="flex items-center gap-2 mb-1">
                          <span className="text-2xs px-2 py-0.5 rounded-full bg-indigo-50 text-indigo-600 dark:bg-indigo-900/30 dark:text-indigo-300">
                            {category}
                          </span>
                          <span className="text-xs text-text-muted">
                            {new Date(note.createdAt).toLocaleDateString()}
                          </span>
                        </div>
                        <p className="text-sm text-text-primary whitespace-pre-wrap break-words">{text}</p>
                        {note.highlightComment && note.highlightComment !== text && (
                          <p className="text-xs text-text-muted mt-2">批注：{note.highlightComment}</p>
                        )}
                        {hasArticle && (
                          <Link
                            to={`/articles/${note.articleId}`}
                            className="inline-block text-xs text-indigo-600 hover:underline mt-2"
                          >
                            查看原文
                          </Link>
                        )}
                      </div>
                    </div>
                    <Button
                      variant="ghost"
                      size="sm"
                      aria-label="删除笔记"
                      onClick={() => handleDelete(note)}
                      className="shrink-0 text-red-500 hover:bg-red-50 dark:hover:bg-red-900/20"
                    >
                      <Trash2 className="w-4 h-4" />
                    </Button>
                  </div>
                </li>
              );
            })}
          </ul>
        )}
      </PageContainer>
    </div>
  );
};

export default NotesPage;
