import PageContainer from '../components/ui/PageContainer';
import PageHeader from '../components/ui/PageHeader';
import EmptyState from '../components/ui/EmptyState';
import { useTranslation } from 'react-i18next';
import React, { useEffect, useMemo, useState } from 'react';
import { BookOpen, ChevronDown, Lightbulb, Search, X, Sparkles, Layers } from 'lucide-react';
import Header from '../components/Header';
import Button from '../components/ui/Button';
import Pagination from '../components/ui/Pagination';
import { useLazyCorpus } from '../hooks/useLazyCorpus';
import { CorpusErrorState, CorpusSkeleton } from './_CorpusState';

const WordFamilyPage: React.FC = () => {
  const { t } = useTranslation();
  const [search, setSearch] = useState('');
  const [expandedId, setExpandedId] = useState<string | null>(null);
  const PAGE_SIZE = 24;
  const [page, setPage] = useState(0);

  // Load the word-family corpus on demand; the old fixed 200 ms fake spinner
  // is replaced by the real chunk-loading state below.
  const { data: corpus, loading, error, retry } = useLazyCorpus(
    'wordFamilies',
    () => import('../data/mega-word-families').then((module) => module.wordFamilyRoots),
  );
  const wordFamilyRoots = useMemo(() => corpus ?? [], [corpus]);

  const totalDerivatives = useMemo(
    () => wordFamilyRoots.reduce((sum, root) => sum + root.derivatives.length, 0),
    [wordFamilyRoots]
  );

  const filteredRoots = useMemo(() => {
    const keyword = search.trim().toLowerCase();
    if (!keyword) return wordFamilyRoots;
    return wordFamilyRoots.filter(
      (root) =>
        root.root.toLowerCase().includes(keyword) ||
        root.meaning.toLowerCase().includes(keyword) ||
        root.meaningZh.includes(search.trim()) ||
        root.derivatives.some(
          (word) =>
            word.word.toLowerCase().includes(keyword) ||
            word.meaningZh.includes(search.trim())
        )
    );
  }, [search, wordFamilyRoots]);

  // 230 个词根按页挂载；搜索或换页时收起详情，避免跨页残留。
  useEffect(() => setPage(0), [search]);
  const totalPages = Math.max(1, Math.ceil(filteredRoots.length / PAGE_SIZE));
  const currentPage = Math.min(page, totalPages - 1);
  const pageRoots = filteredRoots.slice(currentPage * PAGE_SIZE, (currentPage + 1) * PAGE_SIZE);
  const handlePageChange = (next: number) => {
    setPage(next);
    setExpandedId(null);
  };

  const toggleRoot = (id: string) => {
    setExpandedId((prev) => (prev === id ? null : id));
  };

  const keywordLabel = search.trim()
    ? t('wordFamily.found', '找到 {{count}} 个词根', { count: filteredRoots.length })
    : t('wordFamily.summary', '共 {{roots}} 个词根 · {{words}} 个衍生词', {
        roots: wordFamilyRoots.length,
        words: totalDerivatives,
      });

  if (loading || error) {
    return (
      <div className="min-h-screen bg-gradient-to-b from-indigo-50/50 to-white dark:from-gray-900 dark:to-gray-800">
        <Header title={t('wordFamily.title', '词族学习')} />
        <PageContainer width="wide">
          <PageHeader
            title={t('wordFamily.title', '词族学习')}
            subtitle={t('wordFamily.subtitleNew', '一个词根，串起一整族单词')}
            icon={<Sparkles className="w-5 h-5" />}
          />
          {loading ? (
            <CorpusSkeleton label="词族词库" />
          ) : (
            <CorpusErrorState error={error} onRetry={retry} label="词族词库" />
          )}
        </PageContainer>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-b from-indigo-50/50 to-white dark:from-gray-900 dark:to-gray-800">
      <Header title={t('wordFamily.title', '词族学习')} />

      <PageContainer width="wide">
        <PageHeader
          title={t('wordFamily.title', '词族学习')}
          subtitle={t('wordFamily.subtitleNew', '一个词根，串起一整族单词')}
          icon={<Sparkles className="w-5 h-5" />}
        />

        <div className="flex items-start gap-3 p-4 rounded-card bg-gradient-to-r from-indigo-500 to-violet-600 text-white shadow-lg mb-5">
          <div className="w-10 h-10 rounded-full bg-white/20 flex items-center justify-center flex-shrink-0">
            <Lightbulb className="w-5 h-5" aria-hidden="true" />
          </div>
          <div>
            <h2 className="font-semibold mb-1">{t('wordFamily.whatIs', '什么是词族？')}</h2>
            <p className="text-sm text-white/85 leading-relaxed">
              {t('wordFamily.whatIsDesc', '掌握一个词根，记住一串单词：词根决定核心含义，前后缀改变词性与方向。')}
            </p>
          </div>
        </div>

        <div className="relative mb-4">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-text-muted" aria-hidden="true" />
          <input
            type="search"
            placeholder={t('wordFamily.searchPlaceholder', '搜索词根、含义或衍生词...')}
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            aria-label={t('wordFamily.searchLabel', '搜索词族')}
            className="w-full pl-10 pr-4 py-2.5 rounded-control border border-gray-200 dark:border-gray-700 bg-white dark:bg-gray-800 text-gray-800 dark:text-gray-100 text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500"
          />
        </div>

        <div className="flex flex-wrap items-center justify-between gap-2 mb-4">
          <p className="text-sm text-text-muted">{keywordLabel}</p>
          <span className="inline-flex items-center gap-1 text-xs text-text-muted">
            <Layers className="w-3.5 h-3.5" aria-hidden="true" />
            {t('wordFamily.dataSource', '230 个拉丁 / 希腊词根数据集')}
          </span>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-3 xl:gap-4">
          {pageRoots.map((root) => {
              const isExpanded = expandedId === root.root;
              return (
                <React.Fragment key={root.root}>
                  <Button
                    variant="outline"
                    onClick={() => toggleRoot(root.root)}
                    aria-expanded={isExpanded}
                    className={`text-left bg-white dark:bg-gray-800 rounded-card p-4 border shadow-e1 transition-all !h-auto ${
                      isExpanded
                        ? 'border-indigo-400 dark:border-indigo-500 ring-2 ring-indigo-200 dark:ring-indigo-900'
                        : 'border-gray-100 dark:border-gray-700 hover:border-indigo-200 dark:hover:border-indigo-700'
                    }`}
                  >
                    <div className="flex items-center justify-between mb-1 w-full">
                      <span className="text-lg font-bold text-indigo-600 dark:text-indigo-400">{root.root}</span>
                      <ChevronDown
                        className={`w-4 h-4 text-text-muted transition-transform ${isExpanded ? 'rotate-180' : ''}`}
                        aria-hidden="true"
                      />
                    </div>
                    <p className="text-sm text-gray-600 dark:text-text-muted">
                      {root.meaningZh} · {root.meaning}
                    </p>
                    <div className="flex items-center justify-between mt-3 w-full">
                      <span className="text-xs px-2 py-0.5 rounded-full bg-indigo-50 dark:bg-indigo-900/30 text-indigo-600 dark:text-indigo-300">
                        {t('wordFamily.derivativeCount', '衍生词 {{count}} 个', { count: root.derivatives.length })}
                      </span>
                    </div>
                  </Button>

                  {isExpanded && (
                    <div className="col-span-1 md:col-span-2 xl:col-span-3 bg-white dark:bg-gray-800 rounded-card border border-indigo-100 dark:border-indigo-900 shadow-e1 p-4 sm:p-5 transition-shadow hover:shadow-md">
                      <div className="flex items-center justify-between mb-4">
                        <div className="flex items-center gap-2 min-w-0">
                          <BookOpen className="w-5 h-5 text-indigo-600 dark:text-indigo-400 flex-shrink-0" aria-hidden="true" />
                          <h3 className="font-semibold text-gray-800 dark:text-gray-100 truncate">
                            {root.root} · {root.meaningZh}
                          </h3>
                        </div>
                        <Button
                          variant="ghost"
                          onClick={() => setExpandedId(null)}
                          aria-label={t('wordFamily.collapse', '收起详情')}
                          className="p-1.5 rounded-full text-text-muted hover:text-gray-600 hover:bg-gray-100 dark:hover:text-gray-200 dark:hover:bg-gray-700 transition-colors"
                        >
                          <X className="w-4 h-4" />
                        </Button>
                      </div>

                      <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-2">
                        {root.derivatives.map((item) => (
                          <div
                            key={item.word}
                            className="p-3 rounded-control bg-gray-50 dark:bg-gray-900/60 border border-gray-100 dark:border-gray-700"
                          >
                            <div className="flex flex-wrap items-center gap-2">
                              <span className="font-semibold text-gray-800 dark:text-gray-100">{item.word}</span>
                              <span className="text-xs px-1.5 py-0.5 rounded bg-indigo-100 text-indigo-600 dark:bg-indigo-900/40 dark:text-indigo-300">
                                {item.pos}
                              </span>
                            </div>
                            <p className="text-sm text-gray-600 dark:text-text-muted mt-1">{item.meaningZh}</p>
                          </div>
                        ))}
                      </div>
                    </div>
                  )}
                </React.Fragment>
              );
          })}
        </div>

        {totalPages > 1 && (
          <div className="mt-5 flex flex-col items-center gap-2">
            <span className="text-xs text-text-muted">
              {t('wordFamily.pageOf', '第 {{page}} / {{total}} 页', { page: currentPage + 1, total: totalPages })}
            </span>
            <Pagination
              page={currentPage}
              totalPages={totalPages}
              onPageChange={handlePageChange}
              label={t('wordFamily.pagination', '词族分页')}
              className="flex-wrap justify-center"
            />
          </div>
        )}

        {filteredRoots.length === 0 && (
          <EmptyState
            icon={<Search className="w-12 h-12" />}
            title={t('wordFamily.emptyTitle', '未找到匹配的词根')}
            description={t('wordFamily.emptyDesc', '换个关键词再试试')}
            action={{ label: t('wordFamily.reset', '清空搜索'), onClick: () => setSearch('') }}
          />
        )}
      </PageContainer>
    </div>
  );
};

export default WordFamilyPage;
