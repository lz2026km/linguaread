import { useTranslation } from 'react-i18next';
import React, { useEffect, useMemo, useState } from 'react';
import { Search, Volume2, X, Images } from 'lucide-react';
import Header from '../components/Header';
import PageHeader from '../components/ui/PageHeader';
import PageContainer from '../components/ui/PageContainer';
import EmptyState from '../components/ui/EmptyState';
import Button from '../components/ui/Button';
import Pagination from '../components/ui/Pagination';
import type { PictureDictionaryEntry } from '../data/mega-picture-dictionary';
import { useLazyCorpus } from '../hooks/useLazyCorpus';
import { CorpusErrorState, CorpusSkeleton } from './_CorpusState';

const PictureDictionaryPage: React.FC = () => {
  const { t } = useTranslation();
  const [theme, setTheme] = useState('animals-nature');
  const [search, setSearch] = useState('');
  const [detail, setDetail] = useState<PictureDictionaryEntry | null>(null);
  const PAGE_SIZE = 48;
  const [page, setPage] = useState(0);

  // ~1,000 illustrated entries: load the corpus only when this page mounts.
  const { data: corpus, loading, error, retry } = useLazyCorpus(
    'pictureDictionary',
    async () => {
      const module = await import('../data/mega-picture-dictionary');
      return { dictionary: module.pictureDictionary, themes: module.pictureThemes };
    },
  );
  const pictureDictionary = useMemo(() => corpus?.dictionary ?? [], [corpus]);
  const pictureThemes = useMemo(() => corpus?.themes ?? [], [corpus]);

  const isSearching = search.trim() !== '';

  // 搜索可命中全部 1000 个词条：分页挂载，避免一次性铺开整张词表。
  useEffect(() => setPage(0), [theme, search]);

  const currentTheme = pictureThemes.find((item) => item.key === theme) ?? pictureThemes[0];

  const words = useMemo<PictureDictionaryEntry[]>(() => {
    const keyword = search.trim().toLowerCase();
    if (keyword) {
      return pictureDictionary.filter(
        (entry) =>
          entry.word.toLowerCase().includes(keyword) ||
          entry.wordZh.includes(search.trim()) ||
          entry.themeZh.includes(search.trim())
      );
    }
    return pictureDictionary.filter((entry) => entry.theme === theme);
  }, [theme, search, pictureDictionary]);

  const totalPages = Math.max(1, Math.ceil(words.length / PAGE_SIZE));
  const currentPage = Math.min(page, totalPages - 1);
  const pageWords = words.slice(currentPage * PAGE_SIZE, (currentPage + 1) * PAGE_SIZE);

  const speak = (text: string) => {
    if (typeof window === 'undefined' || typeof window.speechSynthesis === 'undefined') return;
    window.speechSynthesis.cancel();
    const utterance = new SpeechSynthesisUtterance(text);
    utterance.lang = 'en-US';
    utterance.rate = 0.9;
    window.speechSynthesis.speak(utterance);
  };

  const countByTheme = useMemo(() => {
    const counts: Record<string, number> = {};
    pictureDictionary.forEach((entry) => {
      counts[entry.theme] = (counts[entry.theme] ?? 0) + 1;
    });
    return counts;
  }, [pictureDictionary]);

  if (loading || error) {
    return (
      <div className="min-h-screen bg-gradient-to-b from-indigo-50/50 to-white dark:from-gray-900 dark:to-gray-800">
        <Header title={t('picture.title', '图片词典')} />
        <PageContainer width="wide">
          <PageHeader
            title={t('picture.title', '图片词典')}
            subtitle={t('picture.subtitle', '共 {{count}} 个单词，看图学词更轻松', { count: 0 })}
            icon={<Images className="w-5 h-5" />}
          />
          {loading ? (
            <CorpusSkeleton label="图片词典" />
          ) : (
            <CorpusErrorState error={error} onRetry={retry} label="图片词典" />
          )}
        </PageContainer>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-b from-indigo-50/50 to-white dark:from-gray-900 dark:to-gray-800">
      <Header title={t('picture.title', '图片词典')} />

      <PageContainer width="wide">
        <PageHeader
          title={t('picture.title', '图片词典')}
          subtitle={t('picture.subtitle', '共 {{count}} 个单词，看图学词更轻松', { count: pictureDictionary.length })}
          icon={<Images className="w-5 h-5" />}
        />

        {/* 搜索框 */}
        <div className="relative mb-4">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-text-muted" aria-hidden="true" />
          <input
            type="search"
            placeholder={t('picture.searchPlaceholder', '搜索单词或中文释义...')}
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            aria-label={t('picture.searchLabel', '搜索图片词典')}
            className="w-full pl-10 pr-4 py-2.5 rounded-control border border-gray-200 dark:border-gray-700 bg-white dark:bg-gray-800 text-gray-800 dark:text-gray-100 text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500"
          />
        </div>

        {/* 主题分类 */}
        <div className="flex gap-2 overflow-x-auto pb-2 mb-4 scrollbar-hide" role="group" aria-label={t('picture.themes', '主题分类')}>
          {pictureThemes.map((item) => (
            <Button
              variant="ghost"
              key={item.key}
              onClick={() => {
                setTheme(item.key);
                setSearch('');
              }}
              aria-pressed={!isSearching && theme === item.key}
              className={`flex items-center gap-1 px-3 py-1.5 rounded-full text-xs whitespace-nowrap transition-colors ${
                !isSearching && theme === item.key
                  ? 'bg-indigo-600 text-white'
                  : 'bg-gray-100 dark:bg-gray-700 text-gray-600 dark:text-text-muted hover:bg-indigo-100 dark:hover:bg-gray-600'
              }`}
            >
              <span aria-hidden="true">{item.emoji}</span>
              {item.nameZh}
              <span className="opacity-70">{countByTheme[item.key] ?? 0}</span>
            </Button>
          ))}
        </div>

        <p className="text-sm text-text-muted mb-4">
          {isSearching
            ? t('picture.searchResult', '找到 {{count}} 个单词', { count: words.length })
            : t('picture.themeSummary', '{{theme}} · 共 {{count}} 个单词，点击卡片查看例句', {
                theme: currentTheme?.nameZh ?? '',
                count: words.length,
              })}
        </p>

        {/* 单词卡片 */}
        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 xl:grid-cols-5 2xl:grid-cols-6 gap-3 xl:gap-4">
          {pageWords.map((item) => (
            <div
              key={item.id}
              role="button"
              tabIndex={0}
              onClick={() => setDetail(item)}
              onKeyDown={(e) => {
                if (e.key === 'Enter' || e.key === ' ') {
                  e.preventDefault();
                  setDetail(item);
                }
              }}
              aria-label={`${item.word} ${item.wordZh}`}
              className="flex flex-col items-center bg-white dark:bg-gray-800 rounded-card border border-gray-100 dark:border-gray-700 p-4 shadow-e1 cursor-pointer transition-all hover:shadow-md hover:-translate-y-0.5"
            >
              <span className="text-4xl sm:text-5xl mb-2" aria-hidden="true">{item.emoji}</span>
              <span className="text-sm sm:text-base font-semibold text-gray-800 dark:text-gray-100 text-center break-words">
                {item.word}
              </span>
              <span className="text-xs text-text-muted mt-1 text-center">{item.wordZh}</span>
              {isSearching && (
                <span className="text-2xs px-1.5 py-0.5 rounded-full bg-gray-100 dark:bg-gray-700 text-text-muted mt-1.5">
                  {item.themeZh}
                </span>
              )}
              <Button
                variant="soft"
                type="button"
                onClick={(e) => {
                  e.stopPropagation();
                  speak(item.word);
                }}
                aria-label={t('picture.speak', '朗读 {{word}}', { word: item.word })}
                className="mt-2 w-8 h-8 rounded-full bg-indigo-50 dark:bg-indigo-500/10 text-indigo-600 dark:text-indigo-400 flex items-center justify-center hover:bg-indigo-100 dark:hover:bg-indigo-500/20 transition-colors"
              >
                <Volume2 className="w-4 h-4" />
              </Button>
            </div>
          ))}
        </div>

        {totalPages > 1 && (
          <div className="mt-5 flex flex-col items-center gap-2">
            <span className="text-xs text-text-muted">
              {t('picture.pageOf', '第 {{page}} / {{total}} 页', { page: currentPage + 1, total: totalPages })}
            </span>
            <Pagination
              page={currentPage}
              totalPages={totalPages}
              onPageChange={setPage}
              label={t('picture.pagination', '图片词典分页')}
              className="flex-wrap justify-center"
            />
          </div>
        )}

        {words.length === 0 && (
          <EmptyState
            icon={<Search className="w-12 h-12" />}
            title={t('picture.emptyTitle', '未找到匹配的单词')}
            description={t('picture.emptyDesc', '换个关键词或切换主题再试试')}
            action={{ label: t('picture.reset', '清空搜索'), onClick: () => setSearch('') }}
          />
        )}
      </PageContainer>

      {/* 单词详情弹窗 */}
      {detail && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 backdrop-blur-sm p-4"
          onClick={() => setDetail(null)}
          role="presentation"
        >
          <div
            className="relative w-full max-w-sm bg-white dark:bg-gray-800 rounded-card shadow-xl p-6"
            onClick={(e) => e.stopPropagation()}
            role="dialog"
            aria-modal="true"
            aria-label={detail.word}
          >
            <Button
              variant="ghost"
              onClick={() => setDetail(null)}
              aria-label={t('common.close', '关闭')}
              className="absolute top-3 right-3 p-1.5 rounded-full text-text-muted hover:text-gray-600 dark:hover:text-gray-200 hover:bg-gray-100 dark:hover:bg-gray-700 transition-colors"
            >
              <X className="w-4 h-4" />
            </Button>
            <div className="flex flex-col items-center text-center">
              <span className="text-6xl mb-3" aria-hidden="true">{detail.emoji}</span>
              <div className="flex items-center gap-2">
                <h2 className="text-2xl font-bold text-gray-800 dark:text-gray-100">{detail.word}</h2>
                <Button
                  variant="soft"
                  type="button"
                  onClick={() => speak(detail.word)}
                  aria-label={t('picture.speak', '朗读 {{word}}', { word: detail.word })}
                  className="w-8 h-8 rounded-full bg-indigo-50 dark:bg-indigo-500/10 text-indigo-600 dark:text-indigo-400 flex items-center justify-center hover:bg-indigo-100 dark:hover:bg-indigo-500/20 transition-colors"
                >
                  <Volume2 className="w-4 h-4" />
                </Button>
              </div>
              <p className="text-base text-gray-600 dark:text-text-muted mt-2">{detail.wordZh}</p>
              <span className="text-2xs px-2 py-0.5 rounded-full bg-indigo-50 dark:bg-indigo-500/10 text-indigo-600 dark:text-indigo-400 mt-3">
                {detail.themeZh}
              </span>
              <div className="w-full mt-5 text-left bg-gray-50 dark:bg-gray-700/50 rounded-control p-4">
                <p className="text-xs text-text-muted mb-1.5">{t('picture.example', '例句')}</p>
                <p className="text-sm text-gray-700 dark:text-gray-200 leading-relaxed">{detail.example}</p>
                <p className="text-xs text-text-muted mt-1.5">{detail.exampleZh}</p>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default PictureDictionaryPage;
