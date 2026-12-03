import React, { useState, useMemo, useEffect } from 'react';
import { useTranslation } from 'react-i18next';
import Header from '../components/Header';
import PageContainer from '../components/ui/PageContainer';
import PageHeader from '../components/ui/PageHeader';
import EmptyState from '../components/ui/EmptyState';
import Skeleton from '../components/skeletons/Skeleton';
import { dailyQuotes } from '../data/dailyQuotes';
import { Search, Quote, SearchX } from 'lucide-react';
import Button from '../components/ui/Button';

const CATEGORIES = ['All', 'Wisdom', 'Courage', 'Life', 'Motivation', 'Philosophy', 'Knowledge', 'Creativity', 'Change', 'Strength', 'Forgiveness', 'Actions', 'Perseverance', 'Success', 'Happiness'];

const DailyQuotePage: React.FC = () => {
  const { t } = useTranslation();
  const [search, setSearch] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('All');
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    const id = requestAnimationFrame(() => setIsLoading(false));
    return () => cancelAnimationFrame(id);
  }, []);

  const filtered = useMemo(() => {
    return dailyQuotes.filter(q => {
      const matchSearch = search === '' ||
        q.text.toLowerCase().includes(search.toLowerCase()) ||
        q.author.toLowerCase().includes(search.toLowerCase());
      const matchCat = selectedCategory === 'All' || q.category === selectedCategory;
      return matchSearch && matchCat;
    });
  }, [search, selectedCategory]);

  return (
    <div className="min-h-screen bg-gradient-to-b from-indigo-50/50 to-white dark:from-gray-900 dark:to-gray-800">
      <Header />
      <PageContainer width="wide">
        <PageHeader
          title={t('dailyQuote.title', '每日谚语')}
          subtitle={t('dailyQuote.subtitle', '发现值得回味的句子')}
          icon={<Quote />}
          count={t('dailyQuote.count', dailyQuotes.length + ' 条')}
        />

        {/* 搜索框 */}
        <div className="relative mb-4">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-text-muted" />
          <input
            type="text"
            aria-label={t('dailyQuote.search', '搜索谚语或作者')}
            placeholder={t('dailyQuote.searchPlaceholder', '搜索谚语或作者...')}
            value={search}
            onChange={e => setSearch(e.target.value)}
            className="w-full pl-10 pr-4 py-2.5 rounded-control border border-gray-200 dark:border-gray-700 bg-white dark:bg-gray-800 text-gray-800 dark:text-gray-100 text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500"
          />
        </div>

        {/* 分类筛选 */}
        <div className="flex gap-2 overflow-x-auto pb-2 mb-4 scrollbar-hide">
          {CATEGORIES.map(cat => (
            <Button
              key={cat}
              onClick={() => setSelectedCategory(cat)}
              variant={selectedCategory === cat ? 'primary' : 'secondary'}
              size="xs"
              className="!rounded-full !h-auto !py-1 !px-3 whitespace-nowrap"
            >
              {cat === 'All' ? t('common.all', '全部') : cat}
            </Button>
          ))}
        </div>

        {/* 结果统计 */}
        <p className="text-sm text-text-muted mb-4">
          {filtered.length === dailyQuotes.length ? t('dailyQuote.allQuotes', '全部谚语') : t('dailyQuote.found', '找到 ' + filtered.length + ' 条')}
        </p>

        {/* 谚语列表 */}
        <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 2xl:grid-cols-4 gap-3 xl:gap-4" aria-busy={isLoading}>
          {isLoading
            ? Array.from({ length: 8 }).map((_, i) => (
                <div key={i} className="bg-white dark:bg-gray-800 rounded-card p-5 shadow-e1 border border-gray-100 dark:border-gray-700 transition-shadow hover:shadow-md">
                  <div className="flex gap-3"><Skeleton className="w-10 h-10 rounded-full flex-shrink-0" /><div className="flex-1 space-y-2"><Skeleton className="h-4 w-full" /><Skeleton className="h-4 w-2/3" /><Skeleton className="h-3 w-1/2" /></div></div>
                </div>
              ))
            : filtered.map((quote) => (
            <div
              key={quote.id}
              className="bg-white dark:bg-gray-800 rounded-card p-5 shadow-e1 border border-gray-100 dark:border-gray-700 transition-colors hover:border-indigo-300 dark:hover:border-indigo-600"
            >
              <div className="flex items-start gap-3">
                <div className="w-10 h-10 rounded-full bg-gradient-to-br from-indigo-500 to-violet-600 flex items-center justify-center flex-shrink-0">
                  <Quote className="w-5 h-5 text-white" />
                </div>
                <div className="flex-1 min-w-0">
                  <p className="text-base text-gray-700 dark:text-gray-200 italic mb-3 leading-relaxed">
                    "{quote.text}"
                  </p>
                  <div className="flex items-center justify-between">
                    <span className="text-sm font-medium text-indigo-600 dark:text-indigo-400">
                      — {quote.author}
                    </span>
                    <span className={`px-2 py-0.5 rounded-full text-xs ${
                      quote.category === 'Wisdom' ? 'bg-indigo-100 text-indigo-600 dark:bg-indigo-900 dark:text-indigo-300' :
                      quote.category === 'Courage' ? 'bg-red-100 text-red-600 dark:bg-red-900 dark:text-red-300' :
                      quote.category === 'Life' ? 'bg-green-100 text-green-600 dark:bg-green-900 dark:text-green-300' :
                      quote.category === 'Motivation' ? 'bg-orange-100 text-orange-600 dark:bg-orange-900 dark:text-orange-300' :
                      'bg-gray-100 text-gray-600 dark:bg-gray-700 dark:text-text-muted'
                    }`}>
                      {quote.category}
                    </span>
                  </div>
                </div>
              </div>
            </div>
            ))}
        </div>

        {!isLoading && filtered.length === 0 && (
          <EmptyState icon={<SearchX />} title={t('dailyQuote.noResults', '未找到匹配的谚语')} description={t('dailyQuote.noResultsHint', '试试其他关键词或分类')} />
        )}
      </PageContainer>
    </div>
  );
};

export default DailyQuotePage;
