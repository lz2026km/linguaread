import React, { useMemo, useState } from 'react';
import { Search, Layers, ChevronDown, ChevronUp } from 'lucide-react';
import Header from '../components/Header';
import PageContainer from '../components/ui/PageContainer';
import { allPhrasalVerbs } from '../data/phrasalVerbs';
import { useApp } from '../context/useApp';

const PhrasalVerbsPage: React.FC = () => {
  const { darkMode } = useApp();
  const [query, setQuery] = useState('');
  const [category, setCategory] = useState('all');
  const [expandedId, setExpandedId] = useState<string | null>(null);
  const [visibleCount, setVisibleCount] = useState(60);

  const categories = useMemo(() => {
    const set = new Set<string>();
    allPhrasalVerbs.forEach((p) => p.category && set.add(p.category));
    return ['all', ...Array.from(set).sort()];
  }, []);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return allPhrasalVerbs.filter((p) => {
      if (category !== 'all' && p.category !== category) return false;
      if (!q) return true;
      return (
        p.verb.toLowerCase().includes(q) ||
        p.meaning.toLowerCase().includes(q) ||
        (p.meaningZh || '').includes(q)
      );
    });
  }, [query, category]);

  const shown = filtered.slice(0, visibleCount);

  const cardBg = darkMode ? 'bg-gray-800 border-gray-700' : 'bg-white border-gray-100';
  const textPrimary = darkMode ? 'text-gray-100' : 'text-gray-800';
  const textSecondary = darkMode ? 'text-gray-400' : 'text-gray-500';

  return (
    <div className={`min-h-screen ${darkMode ? 'bg-gray-900' : 'bg-gray-50'}`}>
      <Header />
      <PageContainer>
        <div className="mb-5">
          <div className="flex items-center gap-2">
            <Layers className="w-6 h-6 text-indigo-600" />
            <h1 className={`text-xl font-bold ${textPrimary}`}>短语动词</h1>
          </div>
          <p className={`text-sm mt-1 ${textSecondary}`}>
            共 {allPhrasalVerbs.length} 个高频短语动词 · 适合口语与写作提分
          </p>
        </div>

        {/* 搜索 */}
        <div className={`flex items-center gap-2 rounded-xl px-3 py-2 mb-3 border ${cardBg}`}>
          <Search className="w-4 h-4 text-gray-400" />
          <input
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="搜索短语动词 / 释义"
            className={`flex-1 bg-transparent outline-none text-sm ${textPrimary}`}
          />
        </div>

        {/* 分类 */}
        <div className="flex gap-2 overflow-x-auto pb-2 mb-3 scrollbar-hide">
          {categories.map((cat) => (
            <button
              key={cat}
              onClick={() => { setCategory(cat); setVisibleCount(60); }}
              className={`whitespace-nowrap px-3 py-1.5 rounded-full text-xs font-medium transition-colors ${
                category === cat
                  ? 'bg-indigo-600 text-white'
                  : darkMode
                    ? 'bg-gray-800 text-gray-300 hover:bg-gray-700'
                    : 'bg-white text-gray-600 border border-gray-200 hover:bg-gray-50'
              }`}
            >
              {cat === 'all' ? '全部' : cat}
            </button>
          ))}
        </div>

        <p className={`text-xs mb-3 ${textSecondary}`}>匹配 {filtered.length} 条</p>

        <div className="space-y-2">
          {shown.map((p) => {
            const expanded = expandedId === p.id;
            return (
              <button
                key={p.id}
                onClick={() => setExpandedId(expanded ? null : p.id)}
                className={`w-full text-left rounded-xl p-4 border transition-shadow hover:shadow-md ${cardBg}`}
              >
                <div className="flex items-center justify-between gap-3">
                  <div className="min-w-0">
                    <p className={`font-semibold ${textPrimary}`}>{p.verb}</p>
                    <p className={`text-sm ${textSecondary} truncate`}>{p.meaningZh || p.meaning}</p>
                  </div>
                  <div className="flex items-center gap-2 flex-shrink-0">
                    <span className="text-[10px] px-2 py-0.5 rounded-full bg-indigo-50 text-indigo-600 dark:bg-indigo-900/40 dark:text-indigo-300">
                      {p.level || 'B1'}
                    </span>
                    {expanded ? <ChevronUp className="w-4 h-4 text-gray-400" /> : <ChevronDown className="w-4 h-4 text-gray-400" />}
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
              </button>
            );
          })}
        </div>

        {visibleCount < filtered.length && (
          <button
            onClick={() => setVisibleCount((c) => c + 60)}
            className="w-full mt-4 py-3 rounded-xl bg-indigo-600 hover:bg-indigo-700 text-white text-sm font-medium transition-colors"
          >
            加载更多（剩余 {filtered.length - visibleCount} 条）
          </button>
        )}
      </PageContainer>
    </div>
  );
};

export default PhrasalVerbsPage;
