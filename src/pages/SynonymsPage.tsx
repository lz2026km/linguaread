import Button from '../components/ui/Button';
import React, { useMemo, useState } from 'react';
import { useTranslation } from 'react-i18next';
import { Search, BookMarked, ChevronDown, ChevronUp, ListFilter } from 'lucide-react';
import Header from '../components/Header';
import PageContainer from '../components/ui/PageContainer';
import PageHeader from '../components/ui/PageHeader';
import EmptyState from '../components/ui/EmptyState';
import { synonymsAntonyms } from '../data/synonyms-antonyms';
import { megaSynonyms } from '../data/mega-synonyms';
import { megaSynonyms2 } from '../data/mega-synonyms-2';
import { useApp } from '../context/useApp';

interface WordEntry {
  word: string;
  synonyms: string[];
  antonyms: string[];
  level: string;
  nuance?: string;
  example?: string;
  exampleZh?: string;
}

const allWords: WordEntry[] = [
  ...synonymsAntonyms.map((w) => ({ ...w })),
  ...megaSynonyms.map((w) => ({ ...w })),
  ...megaSynonyms2.map((w) => ({ ...w })),
];

const SynonymsPage: React.FC = () => {
  const { t } = useTranslation();
  const { darkMode } = useApp();
  const [query, setQuery] = useState('');
  const [level, setLevel] = useState('all');
  const [expandedWord, setExpandedWord] = useState<string | null>(null);
  const [visibleCount, setVisibleCount] = useState(60);

  const levels = useMemo(() => ['all', ...Array.from(new Set(allWords.map((w) => w.level))).sort()], []);

  const deduped = useMemo(() => {
    const seen = new Set<string>();
    return allWords.filter((w) => {
      const key = `${w.word.toLowerCase()}-${w.level}`;
      if (seen.has(key)) return false;
      seen.add(key);
      return true;
    });
  }, []);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return deduped.filter((w) => {
      if (level !== 'all' && w.level !== level) return false;
      if (!q) return true;
      return w.word.toLowerCase().includes(q) || w.synonyms.some((s) => s.toLowerCase().includes(q)) || w.antonyms.some((a) => a.toLowerCase().includes(q)) || (w.nuance || '').includes(q);
    });
  }, [deduped, query, level]);

  const shown = filtered.slice(0, visibleCount);
  const cardBg = darkMode ? 'bg-stone-800 border-stone-700' : 'bg-white border-stone-200';
  const textPrimary = darkMode ? 'text-stone-100' : 'text-stone-800';
  const textSecondary = darkMode ? 'text-stone-400' : 'text-stone-500';

  return (
    <div className={`min-h-screen ${darkMode ? 'bg-stone-900' : 'bg-stone-50'}`}>
      <Header />
      <PageContainer className="xl:max-w-6xl 2xl:max-w-[1600px]" width="wide">
        <PageHeader
          title={t('synonyms.title', '同义词与反义词')}
          subtitle={t('synonyms.subtitle', '共 {{count}} 组词汇关系 · 含语义细微差别与例句', { count: deduped.length })}
          icon={<BookMarked className="w-5 h-5" />}
        />

        <div className={`flex items-center gap-2 rounded-xl px-3 py-2 mb-3 border ${cardBg}`}>
          <Search className="w-4 h-4 text-stone-400" />
          <input
            value={query}
            onChange={(e) => { setQuery(e.target.value); setVisibleCount(60); }}
            placeholder={t('synonyms.search', '搜索单词 / 同义词 / 反义词')}
            className={`flex-1 bg-transparent outline-none text-sm ${textPrimary}`}
          />
        </div>

        <div className="flex gap-2 overflow-x-auto pb-2 mb-3 scrollbar-hide">
          {levels.map((lv) => (
            <Button variant="outline"
              key={lv}
              onClick={() => { setLevel(lv); setVisibleCount(60); }}
              className={`whitespace-nowrap px-3 py-1.5 rounded-full text-xs font-medium transition-colors ${
                level === lv ? 'bg-amber-600 text-white'
                  : darkMode ? 'bg-stone-800 text-stone-300 hover:bg-stone-700'
                    : 'bg-white text-stone-600 border border-stone-200 hover:bg-stone-100'
              }`}
            >
              {lv === 'all' ? t('common.all', '全部') : lv}
            </Button>
          ))}
        </div>

        <p className={`text-xs mb-3 ${textSecondary}`}>{t('synonyms.matchCount', '匹配 {{count}} 条', { count: filtered.length })}</p>

        {filtered.length === 0 ? (
          <EmptyState
            icon={<ListFilter className="w-12 h-12" />}
            title={t('synonyms.emptyTitle', '没有匹配的词汇')}
            description={t('synonyms.emptyDesc', '试试更换关键词或等级筛选')}
            action={{ label: t('synonyms.reset', '重置筛选'), onClick: () => { setQuery(''); setLevel('all'); setVisibleCount(60); } }}
          />
        ) : (
          <div className="space-y-2">
            {shown.map((w) => {
              const key = `${w.word}-${w.level}`;
              const expanded = expandedWord === key;
              return (
                <Button variant="outline"
                  key={key}
                  onClick={() => setExpandedWord(expanded ? null : key)}
                  className={`w-full text-left rounded-xl p-4 border transition-shadow hover:shadow-md ${cardBg}`}
                >
                  <div className="flex items-center justify-between gap-3">
                    <div className="min-w-0">
                      <p className={`font-semibold ${textPrimary}`}>{w.word}</p>
                      <p className={`text-sm truncate ${textSecondary}`}>{w.synonyms.slice(0, 4).join(' · ')}</p>
                    </div>
                    <div className="flex items-center gap-2 flex-shrink-0">
                      <span className="text-[10px] px-2 py-0.5 rounded-full bg-amber-50 text-amber-700 dark:bg-amber-900/40 dark:text-amber-300">{w.level}</span>
                      {expanded ? <ChevronUp className="w-4 h-4 text-stone-400" /> : <ChevronDown className="w-4 h-4 text-stone-400" />}
                    </div>
                  </div>
                  {expanded && (
                    <div className={`mt-3 pt-3 border-t space-y-2 ${darkMode ? 'border-stone-700' : 'border-stone-100'}`}>
                      <p className={`text-sm ${textPrimary}`}><span className="font-medium">{t('synonyms.synonymLabel', '同义词：')}</span>{w.synonyms.join(', ')}</p>
                      <p className={`text-sm ${textPrimary}`}><span className="font-medium">{t('synonyms.antonymLabel', '反义词：')}</span>{w.antonyms.join(', ')}</p>
                      {w.nuance && <p className={`text-sm ${textSecondary}`}>{w.nuance}</p>}
                      {w.example && (
                        <div className="rounded-lg bg-amber-50/60 dark:bg-amber-900/20 p-3">
                          <p className={`text-sm ${textPrimary}`}>{w.example}</p>
                          <p className={`text-sm mt-1 ${textSecondary}`}>{w.exampleZh}</p>
                        </div>
                      )}
                    </div>
                  )}
                </Button>
              );
            })}
          </div>
        )}

        {visibleCount < filtered.length && (
          <Button onClick={() => setVisibleCount((n) => n + 60)} variant="soft" size="lg" fullWidth className="mt-4">
            {t('synonyms.loadMore', '加载更多（剩余 {{count}} 条）', { count: filtered.length - visibleCount })}
          </Button>
        )}
      </PageContainer>
    </div>
  );
};

export default SynonymsPage;
