import React, { useMemo, useState } from 'react';
import { useTranslation } from 'react-i18next';
import { Search, Layers, ChevronDown, ChevronUp } from 'lucide-react';
import Header from '../components/Header';
import PageContainer from '../components/ui/PageContainer';
import PageHeader from '../components/ui/PageHeader';
import EmptyState from '../components/ui/EmptyState';
import NoResultsIllustration from '../components/ui/illustrations/NoResultsIllustration';
import { useApp } from '../context/useApp';
import { useLazyCorpus } from '../hooks/useLazyCorpus';
import { CorpusErrorState, CorpusSkeleton } from './_CorpusState';
import Button from '../components/ui/Button';
import Pagination from '../components/ui/Pagination';
import { Checkbox } from '../components/ui/Checkbox';
import PerfWidgets from '../components/perf/PerfWidgets';

const PhrasalVerbsPage: React.FC = () => {
  const { t } = useTranslation();
  const { darkMode } = useApp();
  const [query, setQuery] = useState('');
  const [category, setCategory] = useState('all');
  const [expandedId, setExpandedId] = useState<string | null>(null);
  const PAGE_SIZE = 60;
  const [page, setPage] = useState(0);
  const [exactMatch, setExactMatch] = useState(false);

  // The phrasal-verb corpus is ~400 KB; load it only when this page is opened.
  const { data: corpus, loading, error, retry } = useLazyCorpus(
    'phrasalVerbs',
    () => import('../data/phrasalVerbs').then((module) => module.allPhrasalVerbs),
  );
  const allPhrasalVerbs = useMemo(() => corpus ?? [], [corpus]);

  const categories = useMemo(() => {
    const set = new Set<string>();
    allPhrasalVerbs.forEach((p) => p.category && set.add(p.category));
    return ['all', ...Array.from(set).sort()];
  }, [allPhrasalVerbs]);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return allPhrasalVerbs.filter((p) => {
      if (category !== 'all' && p.category !== category) return false;
      if (!q) return true;
      if (exactMatch) return p.verb.toLowerCase() === q;
      return (
        p.verb.toLowerCase().includes(q) ||
        p.meaning.toLowerCase().includes(q) ||
        (p.meaningZh || '').includes(q)
      );
    });
  }, [query, category, exactMatch, allPhrasalVerbs]);

  const totalPages = Math.max(1, Math.ceil(filtered.length / PAGE_SIZE));
  const currentPage = Math.min(page, totalPages - 1);
  const shown = filtered.slice(currentPage * PAGE_SIZE, (currentPage + 1) * PAGE_SIZE);

  const cardBg = darkMode ? 'bg-gray-800 border-gray-700' : 'bg-white border-gray-100';
  const textPrimary = darkMode ? 'text-gray-100' : 'text-gray-800';
  const textSecondary = darkMode ? 'text-text-muted' : 'text-text-muted';

  if (loading || error) {
    return (
      <div className={`min-h-screen ${darkMode ? 'bg-gray-900' : 'bg-gray-50'}`}>
        <Header />
        <PageContainer width="wide" className="xl:px-12">
          <PageHeader
            title={t('phrasal.title', '短语动词')}
            subtitle={t('phrasal.subtitle', '共 {{count}} 个高频短语动词 · 适合口语与写作提分', { count: 0 })}
            icon={<Layers className="w-5 h-5" />}
          />
          {loading ? (
            <CorpusSkeleton label="短语动词词库" dark={darkMode} />
          ) : (
            <CorpusErrorState error={error} onRetry={retry} label="短语动词词库" dark={darkMode} />
          )}
        </PageContainer>
      </div>
    );
  }

  return (
    <div className={`min-h-screen ${darkMode ? 'bg-gray-900' : 'bg-gray-50'}`}>
      <Header />
      <PageContainer width="wide" className="xl:px-12">
        <PageHeader
          title={t('phrasal.title', '短语动词')}
          subtitle={t('phrasal.subtitle', '共 {{count}} 个高频短语动词 · 适合口语与写作提分', { count: allPhrasalVerbs.length })}
          icon={<Layers className="w-5 h-5" />}
        />

        <div className="mb-3 flex items-center gap-4">
          <Checkbox
            checked={exactMatch}
            onCheckedChange={(checked) => { setExactMatch(checked === 'checked'); setPage(0); }}
            label={t('phrasal.exactMatch', 'Exact verb match')}
          />
          <PerfWidgets
            items={allPhrasalVerbs.slice(0, 12).map((p) => ({ id: p.verb, label: p.verb }))}
            mode="list"
          />
        </div>

        {/* 搜索 */}
        <div className={`flex items-center gap-2 rounded-control px-3 py-2 mb-3 border ${cardBg}`}>
          <Search className="w-4 h-4 text-text-muted" />
          <input
            value={query}
            onChange={(e) => { setQuery(e.target.value); setPage(0); }}
            placeholder="搜索短语动词 / 释义"
            className={`flex-1 bg-transparent outline-none text-sm ${textPrimary}`}
          />
        </div>

        {/* 分类 */}
        <div className="flex gap-2 overflow-x-auto pb-2 mb-3 scrollbar-hide">
          {categories.map((cat) => (
            <Button variant="outline"
              key={cat}
              onClick={() => { setCategory(cat); setPage(0); }}
              className={`whitespace-nowrap px-3 py-1.5 rounded-full text-xs font-medium transition-colors ${
                category === cat
                  ? 'bg-indigo-600 text-white'
                  : darkMode
                    ? 'bg-gray-800 text-text-muted hover:bg-gray-700'
                    : 'bg-white text-gray-600 border border-gray-200 hover:bg-gray-50'
              }`}
            >
              {cat === 'all' ? '全部' : cat}
            </Button>
          ))}
        </div>

        <p className={`text-xs mb-3 ${textSecondary}`}>{t('phrasal.matchCount', '匹配 {{count}} 条', { count: filtered.length })}</p>

        {filtered.length === 0 ? (
          <EmptyState
            illustration={<NoResultsIllustration size={96} />}
            title={t('phrasal.emptyTitle', '没有匹配的短语动词')}
            description={t('phrasal.emptyDesc', '试试更换关键词或分类筛选')}
            action={{ label: t('phrasal.reset', '重置筛选'), onClick: () => { setQuery(''); setCategory('all'); setPage(0); } }}
          />
        ) : (
        <div className="space-y-2">
          {shown.map((p) => {
            const expanded = expandedId === p.id;
            return (
              <Button variant="outline"
                key={p.id}
                onClick={() => setExpandedId(expanded ? null : p.id)}
                className={`w-full text-left rounded-control p-4 border transition-shadow hover:shadow-md ${cardBg}`}
              >
                <div className="flex items-center justify-between gap-3">
                  <div className="min-w-0">
                    <p className={`font-semibold ${textPrimary}`}>{p.verb}</p>
                    <p className={`text-sm ${textSecondary} truncate`}>{p.meaningZh || p.meaning}</p>
                  </div>
                  <div className="flex items-center gap-2 flex-shrink-0">
                    <span className="text-2xs px-2 py-0.5 rounded-full bg-indigo-50 text-indigo-600 dark:bg-indigo-900/40 dark:text-indigo-300">
                      {p.level || 'B1'}
                    </span>
                    {expanded ? <ChevronUp className="w-4 h-4 text-text-muted" /> : <ChevronDown className="w-4 h-4 text-text-muted" />}
                  </div>
                </div>
                {expanded && (
                  <div className={`mt-3 pt-3 border-t space-y-2 ${darkMode ? 'border-gray-700' : 'border-gray-100'}`}>
                    <p className={`text-sm ${textPrimary}`}>{p.meaning}</p>
                    <div className="rounded-lg bg-indigo-50/60 dark:bg-indigo-900/20 p-3">
                      <p className={`text-sm ${textPrimary}`}>{p.example}</p>
                      <p className={`text-sm mt-1 ${textSecondary}`}>{p.exampleZh}</p>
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
              {t('phrasal.pageOf', '第 {{page}} / {{total}} 页', { page: currentPage + 1, total: totalPages })}
            </p>
            <Pagination
              page={currentPage}
              totalPages={totalPages}
              onPageChange={setPage}
              label={t('phrasal.pagination', '短语动词分页')}
              className="flex-wrap justify-center"
            />
          </div>
        )}
      </PageContainer>
    </div>
  );
};

export default PhrasalVerbsPage;
