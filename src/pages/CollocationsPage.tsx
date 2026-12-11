import Button from '../components/ui/Button';
import React, { useMemo, useState } from 'react';
import { useTranslation } from 'react-i18next';
import { Search, Layers3, ChevronDown, ChevronUp, ListFilter } from 'lucide-react';
import Header from '../components/Header';
import PageContainer from '../components/ui/PageContainer';
import PageHeader from '../components/ui/PageHeader';
import EmptyState from '../components/ui/EmptyState';
import Pagination from '../components/ui/Pagination';
import { useApp } from '../context/useApp';
import { useLazyCorpus } from '../hooks/useLazyCorpus';
import { CorpusErrorState, CorpusSkeleton } from './_CorpusState';

const CollocationsPage: React.FC = () => {
  const { t } = useTranslation();
  const { darkMode } = useApp();
  const [query, setQuery] = useState('');
  const [category, setCategory] = useState('all');
  const [expandedId, setExpandedId] = useState<string | null>(null);
  const PAGE_SIZE = 60;
  const [page, setPage] = useState(0);

  // Load the ~1 MB collocation corpus on demand instead of bundling it into
  // this page's initial JS. All filtering/pagination below stays unchanged.
  const { data: corpus, loading, error, retry } = useLazyCorpus(
    'collocations',
    () => import('../data/collocations').then((module) => module.allCollocations),
  );
  const allCollocations = useMemo(() => corpus ?? [], [corpus]);

  const categories = useMemo(() => {
    const set = new Set<string>();
    allCollocations.forEach((c) => c.category && set.add(c.category));
    return ['all', ...Array.from(set).sort()];
  }, [allCollocations]);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return allCollocations.filter((c) => {
      if (category !== 'all' && c.category !== category) return false;
      if (!q) return true;
      return (
        c.collocation.toLowerCase().includes(q) ||
        c.collocationZh.includes(q) ||
        (c.definition || '').toLowerCase().includes(q) ||
        (c.definitionZh || '').includes(q) ||
        c.example.toLowerCase().includes(q)
      );
    });
  }, [query, category, allCollocations]);

  const totalPages = Math.max(1, Math.ceil(filtered.length / PAGE_SIZE));
  const currentPage = Math.min(page, totalPages - 1);
  const shown = filtered.slice(currentPage * PAGE_SIZE, (currentPage + 1) * PAGE_SIZE);
  const cardBg = darkMode ? 'bg-stone-800 border-stone-700' : 'bg-white border-stone-200';
  const textPrimary = darkMode ? 'text-stone-100' : 'text-stone-800';
  const textSecondary = darkMode ? 'text-stone-400' : 'text-stone-500';

  if (loading || error) {
    return (
      <div className={`min-h-screen ${darkMode ? 'bg-stone-900' : 'bg-stone-50'}`}>
        <Header />
        <PageContainer className="xl:max-w-6xl 2xl:max-w-[1600px]" width="wide">
          <PageHeader
            title={t('collocations.title', '搭配词库')}
            subtitle={t('collocations.subtitle', '共 {{count}} 组自然搭配 · 学术、商务与日常语境', { count: 0 })}
            icon={<Layers3 className="w-5 h-5" />}
          />
          {loading ? (
            <CorpusSkeleton label="搭配词库" dark={darkMode} />
          ) : (
            <CorpusErrorState error={error} onRetry={retry} label="搭配词库" dark={darkMode} />
          )}
        </PageContainer>
      </div>
    );
  }

  return (
    <div className={`min-h-screen ${darkMode ? 'bg-stone-900' : 'bg-stone-50'}`}>
      <Header />
      <PageContainer className="xl:max-w-6xl 2xl:max-w-[1600px]" width="wide">
        <PageHeader
          title={t('collocations.title', '搭配词库')}
          subtitle={t('collocations.subtitle', '共 {{count}} 组自然搭配 · 学术、商务与日常语境', { count: allCollocations.length })}
          icon={<Layers3 className="w-5 h-5" />}
        />

        <div className={`flex items-center gap-2 rounded-xl px-3 py-2 mb-3 border ${cardBg}`}>
          <Search className="w-4 h-4 text-stone-400" />
          <input
            value={query}
            onChange={(e) => { setQuery(e.target.value); setPage(0); }}
            placeholder={t('collocations.search', '搜索搭配 / 中文释义')}
            className={`flex-1 bg-transparent outline-none text-sm ${textPrimary}`}
          />
        </div>

        <div className="flex gap-2 overflow-x-auto pb-2 mb-3 scrollbar-hide">
          {categories.map((cat) => (
            <Button variant="outline"
              key={cat}
              onClick={() => { setCategory(cat); setPage(0); }}
              className={`whitespace-nowrap px-3 py-1.5 rounded-full text-xs font-medium transition-colors ${
                category === cat
                  ? 'bg-amber-600 text-white'
                  : darkMode
                    ? 'bg-stone-800 text-stone-300 hover:bg-stone-700'
                    : 'bg-white text-stone-600 border border-stone-200 hover:bg-stone-100'
              }`}
            >
              {cat === 'all' ? t('common.all', '全部') : cat}
            </Button>
          ))}
        </div>

        <p className={`text-xs mb-3 ${textSecondary}`}>{t('collocations.matchCount', '匹配 {{count}} 条', { count: filtered.length })}</p>

        {filtered.length === 0 ? (
          <EmptyState
            icon={<ListFilter className="w-12 h-12" />}
            title={t('collocations.emptyTitle', '没有匹配的搭配')}
            description={t('collocations.emptyDesc', '试试更换关键词或分类筛选')}
            action={{ label: t('collocations.reset', '重置筛选'), onClick: () => { setQuery(''); setCategory('all'); setPage(0); } }}
          />
        ) : (
          <div className="space-y-2">
            {shown.map((c) => {
              const expanded = expandedId === c.id;
              return (
                <Button variant="outline"
                  key={c.id}
                  onClick={() => setExpandedId(expanded ? null : c.id)}
                  className={`w-full text-left rounded-xl p-4 border transition-shadow hover:shadow-md ${cardBg}`}
                >
                  <div className="flex items-center justify-between gap-3">
                    <div className="min-w-0">
                      <p className={`font-semibold ${textPrimary}`}>{c.collocation}</p>
                      <p className={`text-sm ${textSecondary} truncate`}>{c.collocationZh}</p>
                    </div>
                    <div className="flex items-center gap-2 flex-shrink-0">
                      <span className="text-[10px] px-2 py-0.5 rounded-full bg-amber-50 text-amber-700 dark:bg-amber-900/40 dark:text-amber-300">{c.partOfSpeech || 'phrase'}</span>
                      {expanded ? <ChevronUp className="w-4 h-4 text-stone-400" /> : <ChevronDown className="w-4 h-4 text-stone-400" />}
                    </div>
                  </div>
                  {expanded && (
                    <div className={`mt-3 pt-3 border-t space-y-2 ${darkMode ? 'border-stone-700' : 'border-stone-100'}`}>
                      <p className={`text-sm ${textPrimary}`}>{c.definition || c.collocationZh}</p>
                      <p className={`text-sm ${textSecondary}`}>{c.definitionZh || c.collocationZh}</p>
                      <div className="rounded-lg bg-amber-50/60 dark:bg-amber-900/20 p-3">
                        <p className={`text-sm ${textPrimary}`}>{c.example}</p>
                        <p className={`text-sm mt-1 ${textSecondary}`}>{c.exampleZh}</p>
                      </div>
                    </div>
                  )}
                </Button>
              );
            })}
          </div>
        )}

        {totalPages > 1 && (
          <div className="mt-4 flex flex-col items-center gap-2">
            <p className={`text-xs ${textSecondary}`}>
              {t('collocations.pageOf', '第 {{page}} / {{total}} 页', { page: currentPage + 1, total: totalPages })}
            </p>
            <Pagination
              page={currentPage}
              totalPages={totalPages}
              onPageChange={setPage}
              label={t('collocations.pagination', '搭配词库分页')}
              className="flex-wrap justify-center"
            />
          </div>
        )}
      </PageContainer>
    </div>
  );
};

export default CollocationsPage;
