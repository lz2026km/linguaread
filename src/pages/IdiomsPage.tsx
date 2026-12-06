import React, { useState, useMemo, useEffect } from 'react';
import { motion } from 'framer-motion';
import { useTranslation } from 'react-i18next';
import Header from '../components/Header';
import PageContainer from '../components/ui/PageContainer';
import PageHeader from '../components/ui/PageHeader';
import EmptyState from '../components/ui/EmptyState';
import Skeleton from '../components/skeletons/Skeleton';
import { idioms } from '../data/idioms';
import { idiomsV7 } from '../data/idioms-v7';
import { idiomsExpansion1 } from '../data/idioms-expansion-1';
import { idiomsExpansion2 } from '../data/idioms-expansion-2';
import { aggregatedIdioms } from '../data/idioms/index';
import { Search, Languages, SearchX } from 'lucide-react';
import Button from '../components/ui/Button';
import VirtualGrid from '../components/perf/VirtualGrid';
import { shouldVirtualize } from '../components/perf/VirtualizedList';

const fadeUp = {
  hidden: { opacity: 0, y: 20 },
  visible: (i: number) => ({
    opacity: 1, y: 0,
    transition: { delay: i * 0.03, duration: 0.4, ease: 'easeOut' },
  }),
};

interface DisplayIdiom {
  key: string;
  phrase: string;
  meaning: string;
  meaningZh?: string;
  example: string;
  exampleZh?: string;
  category: string;
}

const CATEGORY_LABELS: Record<string, string> = {
  all: '全部',
  common: '常用',
  business: '商务',
  communication: '沟通',
  study: '学习',
  'daily-life': '日常',
  emotion: '情感',
  time: '时间',
  money: '金钱',
  decision: '决策',
  work: '职场',
  health: '健康',
  weather: '天气',
  society: '社会',
  responsibility: '责任',
  culture: '文化',
  academic: '学术',
  slang: '俚语',
  british: '英式',
  story: '故事',
  sports: '体育',
};

// 合并三套数据源并按短语去重
const allIdioms: DisplayIdiom[] = (() => {
  const seen = new Set<string>();
  const items: DisplayIdiom[] = [];
  for (const i of idioms) {
    const key = i.phrase.toLowerCase();
    if (seen.has(key)) continue;
    seen.add(key);
    items.push({
      key: 'a-' + i.id,
      phrase: i.phrase,
      meaning: i.meaning,
      example: i.example,
      category: 'common',
    });
  }
  for (const i of idiomsV7) {
    const key = i.idiom.toLowerCase();
    if (seen.has(key)) continue;
    seen.add(key);
    items.push({
      key: 'v7-' + key,
      phrase: i.idiom,
      meaning: i.meaning,
      meaningZh: i.meaningZh,
      example: i.example,
      exampleZh: i.exampleZh,
      category: i.category || 'common',
    });
  }
  for (const i of idiomsExpansion1) {
    const key = i.idiom.toLowerCase();
    if (seen.has(key)) continue;
    seen.add(key);
    items.push({
      key: 'ex1-' + key,
      phrase: i.idiom,
      meaning: i.meaning,
      meaningZh: i.meaningZh,
      example: i.example,
      exampleZh: i.exampleZh,
      category: i.category || 'common',
    });
  }
  for (const i of idiomsExpansion2) {
    const key = i.idiom.toLowerCase();
    if (seen.has(key)) continue;
    seen.add(key);
    items.push({
      key: 'ex2-' + key,
      phrase: i.idiom,
      meaning: i.meaning,
      meaningZh: i.meaningZh,
      example: i.example,
      exampleZh: i.exampleZh,
      category: i.category || 'common',
    });
  }
  for (const i of aggregatedIdioms) {
    const key = i.idiom.toLowerCase();
    if (seen.has(key)) continue;
    seen.add(key);
    items.push({
      key: i.key,
      phrase: i.idiom,
      meaning: i.meaning,
      meaningZh: i.meaningZh,
      example: i.example,
      exampleZh: i.exampleZh,
      category: i.category || 'common',
    });
  }
  return items;
})();

const categoryIds = ['all', ...Array.from(new Set(allIdioms.map(i => i.category))).filter(c => CATEGORY_LABELS[c])];

const IdiomsPage: React.FC = () => {
  const { t } = useTranslation();
  const [search, setSearch] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('all');
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    const id = requestAnimationFrame(() => setIsLoading(false));
    return () => cancelAnimationFrame(id);
  }, []);

  const filtered = useMemo(() => {
    const q = search.toLowerCase();
    return allIdioms.filter(i => {
      const matchCategory = selectedCategory === 'all' || i.category === selectedCategory;
      const matchSearch = q === '' ||
        i.phrase.toLowerCase().includes(q) ||
        i.meaning.toLowerCase().includes(q) ||
        (i.meaningZh || '').includes(search) ||
        i.example.toLowerCase().includes(q);
      return matchCategory && matchSearch;
    });
  }, [search, selectedCategory]);

  // 1000+ 条习语时只挂载视口内的行，避免一次性渲染全部卡片。
  const useVirtualGrid = shouldVirtualize(filtered.length, 196, 640);

  const renderIdiomCard = (idiom: DisplayIdiom, idx: number) => (
    <motion.div key={idiom.key} initial="hidden" animate="visible" variants={fadeUp} custom={Math.min(idx, 8)}
      className="h-full overflow-hidden bg-white dark:bg-gray-800 rounded-card p-4 shadow-e1 border border-gray-100 dark:border-gray-700 card-hover transition-colors hover:border-indigo-300">
      <div className="flex items-start gap-3">
        <div className="w-8 h-8 rounded-full bg-indigo-100 dark:bg-indigo-900 flex items-center justify-center flex-shrink-0 mt-0.5">
          <span className="text-xs font-bold text-indigo-600 dark:text-indigo-400">{idx + 1}</span>
        </div>
        <div className="flex-1 min-w-0">
          <h3 className="text-base font-semibold text-gray-800 dark:text-gray-100 mb-1 truncate">{idiom.phrase}</h3>
          <p className="text-sm text-gray-600 dark:text-text-muted line-clamp-2">{idiom.meaning}</p>
          {idiom.meaningZh && (
            <p className="text-sm text-indigo-500 dark:text-indigo-400 mb-1 truncate">{idiom.meaningZh}</p>
          )}
          <p className="text-xs text-text-muted italic mt-1 line-clamp-2">"{idiom.example}"</p>
          {idiom.exampleZh && (
            <p className="text-xs text-text-muted mt-0.5 truncate">{idiom.exampleZh}</p>
          )}
        </div>
      </div>
    </motion.div>
  );

  return (
    <div className="min-h-screen bg-gradient-to-b from-indigo-50/50 to-white dark:from-gray-900 dark:to-gray-800">
      <Header title={t('idioms.title', '英语习语')} />
      <PageContainer width="wide">
        <PageHeader
          title={t('idioms.heading', '英语习语')}
          subtitle={t('idioms.subtitle', '掌握地道表达')}
          icon={<Languages />}
          count={t('idioms.count', allIdioms.length + ' 条')}
        />

        <motion.div initial="hidden" animate="visible" variants={fadeUp} custom={1} className="relative mb-4">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-text-muted" />
          <input type="text" placeholder={t('idioms.searchPlaceholder', '搜索习语（支持中英文）...')} value={search} onChange={e => setSearch(e.target.value)}
            className="w-full pl-10 pr-4 py-2.5 rounded-control border border-gray-200 dark:border-gray-700 bg-white dark:bg-gray-800 text-gray-800 dark:text-gray-100 text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-transparent"
            aria-label="搜索习语" />
        </motion.div>

        <motion.div initial="hidden" animate="visible" variants={fadeUp} custom={2}
          className="flex gap-2 overflow-x-auto pb-2 mb-4 scrollbar-hide">
          {categoryIds.map(catId => (
            <Button key={catId} onClick={() => setSelectedCategory(catId)}
              variant={selectedCategory === catId ? 'primary' : 'secondary'}
              size="xs"
              className="!rounded-full !h-auto !py-1 !px-3 whitespace-nowrap"
              aria-label={t('idioms.filter', '筛选' + (CATEGORY_LABELS[catId] || catId))}>
              {t('idioms.category.' + catId, CATEGORY_LABELS[catId] || catId)}
            </Button>
          ))}
        </motion.div>

        <p className="text-sm text-text-muted mb-4">
          {filtered.length === allIdioms.length ? t('idioms.all', '全部习语 · ' + allIdioms.length + ' 条') : t('idioms.found', '找到 ' + filtered.length + ' 条相关习语')}
        </p>

        {isLoading && (
          <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 2xl:grid-cols-4 gap-3 xl:gap-4" aria-busy="true">
            {Array.from({ length: 9 }).map((_, i) => (
              <div key={i} className="bg-white dark:bg-gray-800 rounded-card p-4 shadow-e1 border border-gray-100 dark:border-gray-700 transition-shadow hover:shadow-md">
                <div className="flex gap-3"><Skeleton className="w-8 h-8 rounded-full flex-shrink-0" /><div className="flex-1 space-y-2"><Skeleton className="h-4 w-2/3" /><Skeleton className="h-3 w-full" /><Skeleton className="h-3 w-1/2" /></div></div>
              </div>
            ))}
          </div>
        )}

        {!isLoading && filtered.length > 0 && (
          useVirtualGrid ? (
            <VirtualGrid
              items={filtered}
              getKey={(idiom) => idiom.key}
              renderItem={renderIdiomCard}
              minColumnWidth={280}
              rowHeight={196}
            />
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 2xl:grid-cols-4 gap-3 xl:gap-4">
              {filtered.map(renderIdiomCard)}
            </div>
          )
        )}

        {!isLoading && filtered.length === 0 && (
          <EmptyState icon={<SearchX />} title={t('idioms.noResults', '未找到匹配的习语')} description={t('idioms.noResultsHint', '试试其他关键词或分类')} />
        )}
      </PageContainer>
    </div>
  );
};

export default IdiomsPage;
