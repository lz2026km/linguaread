import PageContainer from '../components/ui/PageContainer';
import PageHeader from '../components/ui/PageHeader';
import { useTranslation } from 'react-i18next';
import React, { useEffect, useMemo, useState } from 'react';
import EmptyVocabulary from '../components/ui/empty/EmptyVocabulary';
import VocabularySkeleton from '../components/skeletons/VocabularySkeleton';
import { BookOpen, Calendar, Lightbulb, Search, Sparkles, Trash2 } from 'lucide-react';
import Header from '../components/Header';
import VocabularyList from '../components/VocabularyList';
import QuickSearchField from '../components/learning/QuickSearchField';
import BulkSelectionBar from '../components/learning/BulkSelectionBar';
import { useToast } from '../components/ui/useToast';
import { useApp } from '../context/useApp';

type SortBy = 'recent' | 'alpha';

const NewWordsPage: React.FC = () => {
  const { t } = useTranslation();
  const { favorites, removeFromFavorites } = useApp();
  const { toast } = useToast();
  const [loading, setLoading] = useState(true);
  const [query, setQuery] = useState('');
  const [sortBy, setSortBy] = useState<SortBy>('recent');
  const [bulkMode, setBulkMode] = useState(false);
  const [selectedIds, setSelectedIds] = useState<Set<string>>(() => new Set());

  const safeFavorites = useMemo(() => (Array.isArray(favorites) ? favorites : []), [favorites]);

  useEffect(() => {
    const timer = setTimeout(() => setLoading(false), 200);
    return () => clearTimeout(timer);
  }, []);

  // 今日新增单词
  const todayCount = safeFavorites.filter((favorite) => {
    const today = new Date().toDateString();
    return new Date(favorite.createdAt).toDateString() === today;
  }).length;

  const visibleFavorites = useMemo(() => {
    const term = query.trim().toLowerCase();
    const list = term
      ? safeFavorites.filter((favorite) =>
          [favorite.word, favorite.definition, favorite.partOfSpeech, favorite.phonetic, favorite.exampleSentence]
            .some((value) => (value || '').toLowerCase().includes(term))
        )
      : [...safeFavorites];

    if (sortBy === 'alpha') {
      list.sort((a, b) => a.word.localeCompare(b.word, 'en'));
    } else {
      list.sort((a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime());
    }
    return list;
  }, [safeFavorites, query, sortBy]);

  const handleDeleteWord = (wordId: string) => {
    removeFromFavorites(wordId);
    setSelectedIds((prev) => {
      if (!prev.has(wordId)) return prev;
      const next = new Set(prev);
      next.delete(wordId);
      return next;
    });
  };

  const toggleSelect = (id: string) => {
    setSelectedIds((prev) => {
      const next = new Set(prev);
      if (next.has(id)) next.delete(id);
      else next.add(id);
      return next;
    });
  };

  const exitBulkMode = () => {
    setBulkMode(false);
    setSelectedIds(new Set());
  };

  const handleBulkRemove = () => {
    const count = selectedIds.size;
    if (count === 0) return;
    if (typeof window !== 'undefined' && !window.confirm(`确定移除选中的 ${count} 个生词吗？`)) return;
    try {
      for (const id of selectedIds) removeFromFavorites(id);
      exitBulkMode();
      toast({ description: `已移除 ${count} 个生词`, variant: 'success' });
    } catch {
      toast({ description: '批量移除失败，请重试', variant: 'error' });
    }
  };

  return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-900">
      <Header title="生词词本" />

      <PageContainer width="wide">
        <PageHeader title={t('newWords.title', '生词词本')} subtitle={t('newWords.subtitle', '高效学习，每天进步一点点')} icon={<Sparkles className="w-5 h-5" />} />

        {/* 统计卡片 */}
        <div className="grid grid-cols-2 xl:grid-cols-4 gap-3 xl:gap-4 mb-5 sm:mb-6">
          <div className="bg-white dark:bg-gray-800 rounded-control p-3 sm:p-4 shadow-e1 border border-gray-100 dark:border-gray-700 xl:col-span-2">
            <div className="flex items-center space-x-2 mb-1 sm:mb-2">
              <div className="w-6 sm:w-8 h-6 sm:h-8 bg-green-100 rounded-lg flex items-center justify-center">
                <BookOpen className="w-3 sm:w-4 h-3 sm:h-4 text-green-600" />
              </div>
            </div>
            <p className="text-xl sm:text-2xl font-bold text-gray-800 dark:text-gray-100">{safeFavorites.length}</p>
            <p className="text-xs text-text-muted">总计生词</p>
          </div>
          <div className="bg-white dark:bg-gray-800 rounded-control p-3 sm:p-4 shadow-e1 border border-gray-100 dark:border-gray-700 xl:col-span-2">
            <div className="flex items-center space-x-2 mb-1 sm:mb-2">
              <div className="w-6 sm:w-8 h-6 sm:h-8 bg-amber-100 rounded-lg flex items-center justify-center">
                <Calendar className="w-4 h-4 text-amber-600" />
              </div>
            </div>
            <p className="text-xl sm:text-2xl font-bold text-gray-800 dark:text-gray-100">{todayCount}</p>
            <p className="text-xs text-text-muted">今日新增</p>
          </div>
        </div>

        {/* 提示信息 */}
        {safeFavorites.length > 0 && !bulkMode && (
          <div className="mb-4 p-3 bg-amber-50 border border-amber-100 rounded-control">
            <p className="text-sm text-amber-700 flex items-center gap-1.5">
              <Lightbulb className="w-4 h-4 shrink-0" />点击单词可听发音，点击删除按钮可移除生词
            </p>
          </div>
        )}

        {/* 快速搜索与排序 */}
        {safeFavorites.length > 0 && (
          <>
            <QuickSearchField
              value={query}
              onChange={setQuery}
              placeholder="搜索单词、释义或例句"
              ariaLabel="搜索生词"
              resultCount={visibleFavorites.length}
            />
            <div className="mb-4 flex flex-wrap items-center gap-2">
              <span className="text-xs text-text-muted">排序</span>
              <button
                type="button"
                aria-pressed={sortBy === 'recent'}
                onClick={() => setSortBy('recent')}
                className={`rounded-full px-3 py-1 text-xs font-medium transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-indigo-500 ${
                  sortBy === 'recent'
                    ? 'bg-indigo-100 text-indigo-700 dark:bg-indigo-900/40 dark:text-indigo-200'
                    : 'bg-gray-100 text-gray-600 hover:bg-gray-200 dark:bg-gray-800 dark:text-gray-300'
                }`}
              >
                按添加时间
              </button>
              <button
                type="button"
                aria-pressed={sortBy === 'alpha'}
                onClick={() => setSortBy('alpha')}
                className={`rounded-full px-3 py-1 text-xs font-medium transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-indigo-500 ${
                  sortBy === 'alpha'
                    ? 'bg-indigo-100 text-indigo-700 dark:bg-indigo-900/40 dark:text-indigo-200'
                    : 'bg-gray-100 text-gray-600 hover:bg-gray-200 dark:bg-gray-800 dark:text-gray-300'
                }`}
              >
                按字母顺序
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
          </>
        )}

        {bulkMode && visibleFavorites.length > 0 && (
          <BulkSelectionBar
            selectedCount={selectedIds.size}
            totalCount={visibleFavorites.length}
            onSelectAll={() => setSelectedIds(new Set(visibleFavorites.map((favorite) => favorite.id)))}
            onClearSelection={() => setSelectedIds(new Set())}
            onDeleteSelected={handleBulkRemove}
            onDone={exitBulkMode}
            actionLabel="移除所选"
          />
        )}

        {/* 生词列表 */}
        {loading ? (
          <VocabularySkeleton />
        ) : safeFavorites.length === 0 ? (
          <EmptyVocabulary />
        ) : visibleFavorites.length === 0 ? (
          <div className="text-center py-16 rounded-card border border-dashed border-default bg-surface">
            <Search className="w-10 h-10 mx-auto text-text-muted mb-3" />
            <p className="text-text-primary font-medium">没有匹配的生词</p>
            <p className="text-sm text-text-muted mt-1">换个关键词试试。</p>
            <button
              type="button"
              onClick={() => setQuery('')}
              className="mt-4 rounded-full bg-indigo-600 px-4 py-2 text-sm font-medium text-white transition-colors hover:bg-indigo-700 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-indigo-500"
            >
              清除搜索
            </button>
          </div>
        ) : bulkMode ? (
          <ul className="space-y-2">
            {visibleFavorites.map((favorite) => (
              <li
                key={favorite.id}
                className="flex items-center gap-3 rounded-control border border-default bg-surface p-3"
              >
                <input
                  type="checkbox"
                  checked={selectedIds.has(favorite.id)}
                  onChange={() => toggleSelect(favorite.id)}
                  aria-label={`选择生词：${favorite.word}`}
                  className="h-4 w-4 shrink-0 accent-indigo-600"
                />
                <div className="min-w-0 flex-1">
                  <p className="truncate text-sm font-semibold text-text-primary">{favorite.word}</p>
                  <p className="truncate text-xs text-text-muted">{favorite.definition}</p>
                </div>
                <button
                  type="button"
                  aria-label={`移除生词 ${favorite.word}`}
                  onClick={() => handleDeleteWord(favorite.id)}
                  className="rounded-full p-2 text-red-500 transition-colors hover:bg-red-50 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-red-500 dark:hover:bg-red-900/20"
                >
                  <Trash2 className="h-4 w-4" />
                </button>
              </li>
            ))}
          </ul>
        ) : (
          <VocabularyList favorites={visibleFavorites} onDelete={handleDeleteWord} />
        )}
      </PageContainer>

    </div>
  );
};

export default NewWordsPage;
