import React, { useMemo, useState } from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import { FileText, Plus, Search, Trash2, Download } from 'lucide-react';
import Header from '../components/Header';
import PageContainer from '../components/ui/PageContainer';
import Button from '../components/ui/Button';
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

const NotesPage: React.FC = () => {
  const [searchParams, setSearchParams] = useSearchParams();
  const { toast } = useToast();
  const [notes, setNotes] = useState<Note[]>(() => getNotes());
  const safeNotes = useMemo(() => (Array.isArray(notes) ? notes : []), [notes]);
  const [query, setQuery] = useState('');
  const [draft, setDraft] = useState('');
  const [composerOpen, setComposerOpen] = useState(searchParams.get('new') === '1');

  const annotations = useMemo(() => safeNotes.map(noteToAnnotation), [safeNotes]);
  const stats = useMemo(() => getAnnotationStats(annotations), [annotations]);

  const visibleNotes = useMemo(() => {
    const byDate = (a: Note, b: Note) =>
      new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime();
    const term = query.trim();
    if (!term) return [...safeNotes].sort(byDate);
    const matchedIds = new Set(searchAnnotations(annotations, term).map((a) => a.id));
    return safeNotes.filter((note) => matchedIds.has(note.id)).sort(byDate);
  }, [annotations, safeNotes, query]);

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
    refresh();
    toast({ description: '笔记已删除', variant: 'success' });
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

        <div className="relative mb-5">
          <Search className="w-4 h-4 absolute left-3 top-1/2 -translate-y-1/2 text-text-muted" />
          <input
            type="search"
            value={query}
            onChange={(event) => setQuery(event.target.value)}
            placeholder="搜索笔记内容、分类或批注"
            aria-label="搜索笔记"
            className="w-full pl-9 pr-3 py-2.5 rounded-control border border-default bg-surface text-sm text-text-primary focus:outline-none focus:ring-2 focus:ring-indigo-500"
          />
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

        {visibleNotes.length === 0 ? (
          <div className="text-center py-16 rounded-card border border-dashed border-default bg-surface">
            <FileText className="w-10 h-10 mx-auto text-text-muted mb-3" />
            <p className="text-text-primary font-medium">
              {query.trim() ? '没有匹配的笔记' : '还没有笔记'}
            </p>
            <p className="text-sm text-text-muted mt-1">
              {query.trim() ? '换个关键词试试。' : '阅读文章时高亮句子，或点击下方按钮新建一条。'}
            </p>
            {!query.trim() && (
              <Button variant="primary" size="sm" className="mt-4" onClick={openComposer}>
                <Plus className="w-4 h-4" />
                新建笔记
              </Button>
            )}
          </div>
        ) : (
          <ul className="space-y-3">
            {visibleNotes.map((note) => {
              const category = noteCategory(note);
              const text = note.highlightText || note.content;
              const hasArticle = Boolean(note.articleId && note.articleId !== 'notes');
              return (
                <li key={note.id} className="p-4 rounded-card border border-default bg-surface">
                  <div className="flex items-start justify-between gap-3">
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
