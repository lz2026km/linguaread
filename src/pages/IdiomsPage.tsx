import React, { useState, useMemo } from 'react';
import { motion } from 'framer-motion';
import Header from '../components/Header';
import { idioms } from '../data/idioms';
import { idiomsV7 } from '../data/idioms-v7';
import { idiomsExpansion1 } from '../data/idioms-expansion-1';
import { idiomsExpansion2 } from '../data/idioms-expansion-2';
import { aggregatedIdioms } from '../data/idioms/index';
import { Search, BookOpen, Languages } from 'lucide-react';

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
  const [search, setSearch] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('all');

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

  return (
    <div className="min-h-screen bg-gradient-to-b from-indigo-50/50 to-white dark:from-gray-900 dark:to-gray-800">
      <Header title="英语习语" />
      <div className="pt-20 pb-24 px-3 sm:px-4 lg:px-6 xl:px-8 max-w-4xl xl:max-w-6xl 2xl:max-w-[1600px] mx-auto">
        <motion.div initial="hidden" animate="visible" variants={fadeUp} custom={0}
          className="flex items-center gap-3 mb-6">
          <Languages className="w-7 h-7 text-indigo-600 dark:text-indigo-400" />
          <h1 className="text-2xl font-bold text-gray-800 dark:text-gray-100">英语习语</h1>
          <span className="ml-auto text-sm text-gray-500 dark:text-gray-400">{allIdioms.length} 条</span>
        </motion.div>

        <motion.div initial="hidden" animate="visible" variants={fadeUp} custom={1} className="relative mb-4">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
          <input type="text" placeholder="搜索习语（支持中英文）..." value={search} onChange={e => setSearch(e.target.value)}
            className="w-full pl-10 pr-4 py-2.5 rounded-xl border border-gray-200 dark:border-gray-700 bg-white dark:bg-gray-800 text-gray-800 dark:text-gray-100 text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-transparent"
            aria-label="搜索习语" />
        </motion.div>

        <motion.div initial="hidden" animate="visible" variants={fadeUp} custom={2}
          className="flex gap-2 overflow-x-auto pb-2 mb-4 scrollbar-hide">
          {categoryIds.map(catId => (
            <button key={catId} onClick={() => setSelectedCategory(catId)}
              className={`px-3 py-1 rounded-full text-xs whitespace-nowrap transition-colors btn-press focus-visible:ring-2 focus-visible:ring-indigo-500 focus-visible:outline-none ${selectedCategory === catId ? 'bg-indigo-600 text-white' : 'bg-gray-100 dark:bg-gray-700 text-gray-600 dark:text-gray-300 hover:bg-indigo-100'}`}
              aria-label={`筛选${CATEGORY_LABELS[catId] || catId}`}>
              {CATEGORY_LABELS[catId] || catId}
            </button>
          ))}
        </motion.div>

        <p className="text-sm text-gray-500 dark:text-gray-400 mb-4">
          {filtered.length === allIdioms.length ? `全部习语 · ${allIdioms.length} 条` : `找到 ${filtered.length} 条相关习语`}
        </p>

        <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 2xl:grid-cols-4 gap-3 xl:gap-4">
          {filtered.map((idiom, idx) => (
            <motion.div key={idiom.key} initial="hidden" animate="visible" variants={fadeUp} custom={Math.min(idx, 20)}
              className="bg-white dark:bg-gray-800 rounded-xl p-4 shadow-sm border border-gray-100 dark:border-gray-700 card-hover">
              <div className="flex items-start gap-3">
                <div className="w-8 h-8 rounded-full bg-indigo-100 dark:bg-indigo-900 flex items-center justify-center flex-shrink-0 mt-0.5">
                  <span className="text-xs font-bold text-indigo-600 dark:text-indigo-400">{idx + 1}</span>
                </div>
                <div className="flex-1 min-w-0">
                  <h3 className="text-base font-semibold text-gray-800 dark:text-gray-100 mb-1">{idiom.phrase}</h3>
                  <p className="text-sm text-gray-600 dark:text-gray-300">{idiom.meaning}</p>
                  {idiom.meaningZh && (
                    <p className="text-sm text-indigo-500 dark:text-indigo-400 mb-1">{idiom.meaningZh}</p>
                  )}
                  <p className="text-xs text-gray-400 dark:text-gray-500 italic mt-1">"{idiom.example}"</p>
                  {idiom.exampleZh && (
                    <p className="text-xs text-gray-400 dark:text-gray-500 mt-0.5">{idiom.exampleZh}</p>
                  )}
                </div>
              </div>
            </motion.div>
          ))}
        </div>

        {filtered.length === 0 && (
          <div className="text-center py-16">
            <BookOpen className="w-12 h-12 text-gray-300 mx-auto mb-3" />
            <p className="text-gray-400 dark:text-gray-500">未找到匹配的习语</p>
          </div>
        )}
      </div>
    </div>
  );
};

export default IdiomsPage;
