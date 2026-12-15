import React, { useDeferredValue, useEffect, useMemo, useState } from 'react';
import { useTranslation } from 'react-i18next';
import {
  BarChart3,
  BookmarkPlus,
  Brain,
  ChevronLeft,
  ChevronRight,
  GraduationCap,
  Search,
  Tags,
  Volume2,
} from 'lucide-react';
import Header from '../components/Header';
import PageContainer from '../components/ui/PageContainer';
import PageHeader from '../components/ui/PageHeader';
import EmptyState from '../components/ui/EmptyState';
import Button from '../components/ui/Button';
import { useLazyCorpus } from '../hooks/useLazyCorpus';
import { CorpusErrorState, CorpusSkeleton } from './_CorpusState';
import { addFavoriteWord, getFavoriteWords } from '../utils/storage';
import { addCard, loadUnifiedDeck } from '../services/srs/unifiedDeck';
import { speakTextDirect } from '../services/ttsKaraoke';

interface ExplorerEntry {
  id: string;
  word: string;
  phonetic?: string;
  definition?: string;
  definitionZh?: string;
  partOfSpeech?: string;
  level?: string;
  example?: string;
  exampleZh?: string;
  frequency?: number;
  category?: string;
}

type TabKey = 'level' | 'category' | 'exam' | 'frequency';

const CEFR_LEVELS = ['A1', 'A2', 'B1', 'B2', 'C1', 'C2'];
const EXAMS = ['SAT', 'GRE', 'TOEFL'];
const PAGE_SIZE = 48;

const TABS: Array<{ id: TabKey; labelZh: string; icon: React.ReactNode }> = [
  { id: 'level', labelZh: '按等级', icon: <GraduationCap className="w-4 h-4" /> },
  { id: 'category', labelZh: '按分类', icon: <Tags className="w-4 h-4" /> },
  { id: 'exam', labelZh: '考试词表', icon: <BookmarkPlus className="w-4 h-4" /> },
  { id: 'frequency', labelZh: '高频', icon: <BarChart3 className="w-4 h-4" /> },
];

function examTagsOf(entry: ExplorerEntry): string[] {
  const id = (entry.id || '').toLowerCase();
  const tags: string[] = [];
  if (id.startsWith('sat')) tags.push('SAT');
  else if (id.startsWith('gre')) tags.push('GRE');
  else if (id.startsWith('te') || id.startsWith('toefl')) tags.push('TOEFL');
  if (entry.level && CEFR_LEVELS.includes(entry.level)) tags.push(`CEFR ${entry.level}`);
  return tags;
}

function matchesExamFilter(entry: ExplorerEntry, filter: string): boolean {
  if (filter === 'all') return true;
  if (filter.startsWith('CEFR ')) return entry.level === filter.slice(5);
  const id = (entry.id || '').toLowerCase();
  switch (filter) {
    case 'SAT':
      return id.startsWith('sat');
    case 'GRE':
      return id.startsWith('gre');
    case 'TOEFL':
      return id.startsWith('te') || id.startsWith('toefl');
    default:
      return false;
  }
}

function speak(text: string): boolean {
  return speakTextDirect(text, { lang: 'en-US', rate: 0.9 });
}

const VocabularyExplorerPage: React.FC = () => {
  const { t } = useTranslation();
  const [tab, setTab] = useState<TabKey>('level');
  const [search, setSearch] = useState('');
  const deferredSearch = useDeferredValue(search);
  const [levelFilter, setLevelFilter] = useState('all');
  const [categoryFilter, setCategoryFilter] = useState('all');
  const [examFilter, setExamFilter] = useState('all');
  const [page, setPage] = useState(0);
  const [favoriteWords, setFavoriteWords] = useState<Set<string>>(new Set());
  const [srsWords, setSrsWords] = useState<Set<string>>(new Set());
  const [feedback, setFeedback] = useState('');
  const [ttsError, setTtsError] = useState('');

  // ~数 MB 词汇语料按需加载，等级/分类/考试/词频筛选保持不变。
  const { data: vocabModule, loading, error, retry } = useLazyCorpus(
    'vocabularyExplorer',
    () => import('../data/vocabulary'),
  );
  const allVocabulary = useMemo(
    () => (vocabModule ? (vocabModule.getAllVocabulary() as ExplorerEntry[]) : []),
    [vocabModule],
  );

  useEffect(() => {
    setFavoriteWords(new Set(getFavoriteWords().map((item) => item.word.toLowerCase())));
    setSrsWords(new Set(loadUnifiedDeck().map((card) => card.front.toLowerCase())));
  }, []);

  const categories = useMemo(() => {
    const counts = new Map<string, number>();
    allVocabulary.forEach((entry) => {
      const category = entry.category || 'general';
      counts.set(category, (counts.get(category) ?? 0) + 1);
    });
    return Array.from(counts.entries())
      .sort((a, b) => b[1] - a[1])
      .map(([category, count]) => ({ category, count }));
  }, [allVocabulary]);

  const levelCounts = useMemo(() => {
    const counts: Record<string, number> = {};
    allVocabulary.forEach((entry) => {
      const level = entry.level || 'unknown';
      counts[level] = (counts[level] ?? 0) + 1;
    });
    return counts;
  }, [allVocabulary]);

  const filtered = useMemo(() => {
    let list = allVocabulary;
    if (tab === 'level' && levelFilter !== 'all') {
      list = list.filter((entry) => entry.level === levelFilter);
    }
    if (tab === 'category' && categoryFilter !== 'all') {
      list = list.filter((entry) => (entry.category || 'general') === categoryFilter);
    }
    if (tab === 'exam' && examFilter !== 'all') {
      list = list.filter((entry) => matchesExamFilter(entry, examFilter));
    }
    if (tab === 'frequency') {
      list = [...list].sort((a, b) => (b.frequency ?? 0) - (a.frequency ?? 0));
    }
    const keyword = deferredSearch.trim().toLowerCase();
    if (keyword) {
      list = list.filter(
        (entry) =>
          entry.word.toLowerCase().includes(keyword) ||
          (entry.definition || '').toLowerCase().includes(keyword) ||
          (entry.definitionZh || '').includes(deferredSearch.trim())
      );
    }
    return list;
  }, [allVocabulary, tab, levelFilter, categoryFilter, examFilter, deferredSearch]);

  useEffect(() => {
    setPage(0);
  }, [tab, levelFilter, categoryFilter, examFilter, deferredSearch]);

  const totalPages = Math.max(1, Math.ceil(filtered.length / PAGE_SIZE));
  const currentPage = Math.min(page, totalPages - 1);
  const pageEntries = filtered.slice(currentPage * PAGE_SIZE, currentPage * PAGE_SIZE + PAGE_SIZE);

  const handleFavorite = (entry: ExplorerEntry) => {
    addFavoriteWord({
      id: `fav_${entry.id}`,
      word: entry.word,
      phonetic: entry.phonetic || '',
      definition: entry.definitionZh || entry.definition || '',
      partOfSpeech: entry.partOfSpeech || '',
      exampleSentence: entry.example || '',
      articleTitle: '词汇探索',
      createdAt: new Date().toISOString(),
    });
    setFavoriteWords((prev) => new Set(prev).add(entry.word.toLowerCase()));
    setFeedback(t('vocabExplorer.addedFavorite', '已将「{{word}}」加入生词本', { word: entry.word }));
  };

  const handleAddSrs = (entry: ExplorerEntry) => {
    addCard({
      type: 'vocabulary',
      front: entry.word,
      back: [entry.definitionZh, entry.definition].filter(Boolean).join(' · '),
      source: '词汇探索',
      tags: [entry.level || '', entry.category || ''].filter(Boolean),
    });
    setSrsWords((prev) => new Set(prev).add(entry.word.toLowerCase()));
    setFeedback(t('vocabExplorer.addedSrs', '已将「{{word}}」加入 SRS 复习', { word: entry.word }));
  };

  const pageNumbers = useMemo(() => {
    const numbers: number[] = [];
    const start = Math.max(0, Math.min(currentPage - 2, totalPages - 5));
    const end = Math.min(totalPages, start + 5);
    for (let index = start; index < end; index += 1) numbers.push(index);
    return numbers;
  }, [currentPage, totalPages]);

  return (
    <div className="min-h-screen bg-gradient-to-b from-indigo-50/50 to-white dark:from-gray-900 dark:to-gray-800">
      <Header title={t('vocabExplorer.title', '词汇探索')} />
      <PageContainer width="wide">
        <PageHeader
          title={t('vocabExplorer.title', '词汇探索')}
          subtitle={t('vocabExplorer.subtitle', '共 {{count}} 个词条 · 按等级、分类、考试词表与词频浏览', { count: allVocabulary.length })}
          icon={<Search className="w-5 h-5" />}
        />

        <div className="relative mb-4">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-text-muted" aria-hidden="true" />
          <input
            type="search"
            value={search}
            onChange={(event) => setSearch(event.target.value)}
            placeholder={t('vocabExplorer.searchPlaceholder', '搜索单词、英文释义或中文释义…')}
            aria-label={t('vocabExplorer.search', '搜索词汇')}
            className="w-full pl-10 pr-4 py-2.5 rounded-control border border-gray-200 dark:border-gray-700 bg-white dark:bg-gray-800 text-gray-800 dark:text-gray-100 text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500"
          />
        </div>

        <div className="flex gap-2 overflow-x-auto pb-2 mb-3 scrollbar-hide" role="tablist" aria-label={t('vocabExplorer.tabs', '浏览方式')}>
            {TABS.map((item) => (
            <Button
              key={item.id}
              role="tab"
              aria-selected={tab === item.id}
              onClick={() => setTab(item.id)}
              variant={tab === item.id ? 'primary' : 'outline'}
              size="sm"
              className="!rounded-full whitespace-nowrap"
              icon={item.icon}
            >
              {t(`vocabExplorer.tab.${item.id}`, item.labelZh)}
            </Button>
          ))}
        </div>

        {tab === 'level' && (
          <div className="flex flex-wrap gap-1.5 mb-3" role="group" aria-label={t('vocabExplorer.levels', 'CEFR 等级')}>
            <Button size="xs" variant={levelFilter === 'all' ? 'primary' : 'ghost'} onClick={() => setLevelFilter('all')} className="!rounded-full">
              {t('common.all', '全部')} {allVocabulary.length}
            </Button>
            {CEFR_LEVELS.map((level) => (
              <Button
                key={level}
                size="xs"
                variant={levelFilter === level ? 'primary' : 'ghost'}
                onClick={() => setLevelFilter(level)}
                aria-pressed={levelFilter === level}
                className="!rounded-full"
              >
                {level} {levelCounts[level] ?? 0}
              </Button>
            ))}
          </div>
        )}

        {tab === 'category' && (
          <div className="flex flex-wrap gap-1.5 mb-3" role="group" aria-label={t('vocabExplorer.categories', '词汇分类')}>
            <Button size="xs" variant={categoryFilter === 'all' ? 'primary' : 'ghost'} onClick={() => setCategoryFilter('all')} className="!rounded-full">
              {t('common.all', '全部')}
            </Button>
            {categories.map(({ category, count }) => (
              <Button
                key={category}
                size="xs"
                variant={categoryFilter === category ? 'primary' : 'ghost'}
                onClick={() => setCategoryFilter(category)}
                aria-pressed={categoryFilter === category}
                className="!rounded-full"
              >
                {category} {count}
              </Button>
            ))}
          </div>
        )}

        {tab === 'exam' && (
          <div className="space-y-2 mb-3">
            <div className="flex flex-wrap gap-1.5" role="group" aria-label={t('vocabExplorer.examLists', '考试词表')}>
              <Button size="xs" variant={examFilter === 'all' ? 'primary' : 'ghost'} onClick={() => setExamFilter('all')} className="!rounded-full">
                {t('common.all', '全部')}
              </Button>
              {EXAMS.map((exam) => (
                <Button
                  key={exam}
                  size="xs"
                  variant={examFilter === exam ? 'primary' : 'ghost'}
                  onClick={() => setExamFilter(exam)}
                  aria-pressed={examFilter === exam}
                  className="!rounded-full"
                >
                  {exam}
                </Button>
              ))}
            </div>
            <div className="flex flex-wrap gap-1.5" role="group" aria-label={t('vocabExplorer.cefrLists', 'CEFR 词表')}>
              {CEFR_LEVELS.map((level) => (
                <Button
                  key={level}
                  size="xs"
                  variant={examFilter === `CEFR ${level}` ? 'primary' : 'ghost'}
                  onClick={() => setExamFilter(`CEFR ${level}`)}
                  aria-pressed={examFilter === `CEFR ${level}`}
                  className="!rounded-full"
                >
                  CEFR {level}
                </Button>
              ))}
            </div>
          </div>
        )}

        <div className="flex flex-wrap items-center justify-between gap-2 mb-3 text-sm text-text-muted">
          <span>{t('vocabExplorer.resultCount', '找到 {{count}} 个词条', { count: filtered.length })}</span>
          <span>{t('vocabExplorer.pageOf', '第 {{page}} / {{total}} 页', { page: currentPage + 1, total: totalPages })}</span>
        </div>

        {feedback && (
          <p className="text-xs text-indigo-600 dark:text-indigo-300 mb-3" role="status" aria-live="polite">
            {feedback}
          </p>
        )}
        {ttsError && (
          <p className="text-xs text-amber-600 mb-3" role="status" aria-live="polite">
            {ttsError}
          </p>
        )}

        {error ? (
          <CorpusErrorState error={error} onRetry={retry} label="词汇库" />
        ) : loading ? (
          <CorpusSkeleton label="词汇库" />
        ) : pageEntries.length > 0 ? (
          <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 2xl:grid-cols-4 gap-3 xl:gap-4">
            {pageEntries.map((entry) => {
              const isFavorite = favoriteWords.has(entry.word.toLowerCase());
              const isSrs = srsWords.has(entry.word.toLowerCase());
              const tags = examTagsOf(entry);
              return (
                <article
                  key={entry.id}
                  className="flex flex-col bg-white dark:bg-gray-800 rounded-card border border-gray-100 dark:border-gray-700 shadow-e1 p-4 transition-shadow hover:shadow-md"
                >
                  <div className="flex items-start justify-between gap-2">
                    <div className="min-w-0">
                      <h3 className="text-lg font-semibold text-gray-800 dark:text-gray-100 break-words">{entry.word}</h3>
                      <p className="text-xs font-mono text-text-muted mt-0.5">
                        {entry.phonetic || '—'}
                        {entry.partOfSpeech ? ` · ${entry.partOfSpeech}` : ''}
                      </p>
                    </div>
                    <Button
                      variant="ghost"
                      size="xs"
                      onClick={() => {
                        const ok = speak(entry.word);
                        setTtsError(ok ? '' : '当前浏览器不支持语音合成');
                      }}
                      aria-label={t('vocabExplorer.speak', '朗读 {{word}}', { word: entry.word })}
                      className="!rounded-full flex-shrink-0"
                      icon={<Volume2 className="w-4 h-4" />}
                    />
                  </div>

                  <div className="flex flex-wrap gap-1 mt-2">
                    {entry.level && (
                      <span className="text-[11px] px-2 py-0.5 rounded-full bg-indigo-50 dark:bg-indigo-900/30 text-indigo-600 dark:text-indigo-300">
                        {entry.level}
                      </span>
                    )}
                    {entry.category && (
                      <span className="text-[11px] px-2 py-0.5 rounded-full bg-gray-100 dark:bg-gray-700 text-gray-600 dark:text-gray-300">
                        {entry.category}
                      </span>
                    )}
                    {tags.map((tag) => (
                      <span key={tag} className="text-[11px] px-2 py-0.5 rounded-full bg-amber-50 dark:bg-amber-900/20 text-amber-700 dark:text-amber-300">
                        {tag}
                      </span>
                    ))}
                  </div>

                  <p className="text-sm text-gray-700 dark:text-gray-200 mt-2 line-clamp-3">{entry.definitionZh || entry.definition || '—'}</p>
                  {entry.definitionZh && entry.definition && (
                    <p className="text-xs text-text-muted mt-1 line-clamp-2">{entry.definition}</p>
                  )}
                  {entry.example && (
                    <p className="text-xs italic text-text-muted mt-2 line-clamp-2">“{entry.example}”</p>
                  )}

                  <div className="flex gap-2 mt-auto pt-3">
                    <Button
                      size="xs"
                      variant={isFavorite ? 'soft' : 'outline'}
                      disabled={isFavorite}
                      onClick={() => handleFavorite(entry)}
                      className="flex-1"
                      icon={<BookmarkPlus className="w-3.5 h-3.5" />}
                    >
                      {isFavorite ? t('vocabExplorer.inWordbook', '已在生词本') : t('vocabExplorer.addWordbook', '加入生词本')}
                    </Button>
                    <Button
                      size="xs"
                      variant={isSrs ? 'soft' : 'outline'}
                      disabled={isSrs}
                      onClick={() => handleAddSrs(entry)}
                      className="flex-1"
                      icon={<Brain className="w-3.5 h-3.5" />}
                    >
                      {isSrs ? t('vocabExplorer.inSrs', '已在 SRS') : t('vocabExplorer.addSrs', '加入 SRS')}
                    </Button>
                  </div>
                </article>
              );
            })}
          </div>
        ) : (
          <EmptyState
            icon={<Search className="w-12 h-12" />}
            title={t('vocabExplorer.emptyTitle', '没有匹配的词条')}
            description={t('vocabExplorer.emptyDesc', '试试更换等级、分类或搜索关键词')}
            action={{
              label: t('vocabExplorer.reset', '重置筛选'),
              onClick: () => {
                setSearch('');
                setLevelFilter('all');
                setCategoryFilter('all');
                setExamFilter('all');
              },
            }}
          />
        )}

        {totalPages > 1 && (
          <nav className="flex flex-wrap items-center justify-center gap-1.5 mt-6" aria-label={t('vocabExplorer.pagination', '分页')}>
            <Button size="sm" variant="outline" disabled={currentPage === 0} onClick={() => setPage(Math.max(0, currentPage - 1))} icon={<ChevronLeft className="w-4 h-4" />}>
              {t('common.prev', '上一页')}
            </Button>
            {pageNumbers.map((number) => (
              <Button
                key={number}
                size="sm"
                variant={number === currentPage ? 'primary' : 'ghost'}
                onClick={() => setPage(number)}
                aria-current={number === currentPage ? 'page' : undefined}
                aria-label={t('vocabExplorer.goToPage', '第 {{page}} 页', { page: number + 1 })}
              >
                {number + 1}
              </Button>
            ))}
            <Button size="sm" variant="outline" disabled={currentPage >= totalPages - 1} onClick={() => setPage(Math.min(totalPages - 1, currentPage + 1))}>
              {t('common.next', '下一页')}
              <ChevronRight className="w-4 h-4 ml-1" />
            </Button>
          </nav>
        )}
      </PageContainer>
    </div>
  );
};

export default VocabularyExplorerPage;
