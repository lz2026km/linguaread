import EmptyState from '../components/ui/EmptyState';
import React, { useEffect, useMemo, useState } from 'react';
import { Headphones, Play, Pause, Clock, X, HardDrive, CheckCircle2 , Inbox} from 'lucide-react';
import Header from '../components/Header';
import { getAudio, cacheAudio, getCacheSize } from '../services/audio/audioCache';
import {
  trackListening,
  getListeningStreak,
  getMostListenedCategories,
  getListeningHistory,
} from '../services/audio/audioAnalytics';
import { useLazyCorpus } from '../hooks/useLazyCorpus';
import { CorpusErrorState, CorpusSkeleton } from './_CorpusState';
import type { PodcastShow } from '../data/podcasts/podcast-shows';
import Button from '../components/ui/Button';
import PageContainer from '../components/ui/PageContainer';
import PageHeader from '../components/ui/PageHeader';


const CATEGORIES = ['全部', '新闻', '故事', '访谈', '文化', '科技', '商业'] as const;
const LEVELS = ['全部', '初级', '中级', '高级'] as const;
const SPEEDS = [0.5, 1, 1.5];

type CategoryFilter = (typeof CATEGORIES)[number];
type LevelFilter = (typeof LEVELS)[number];
type Level = Exclude<LevelFilter, '全部'>;
type Category = Exclude<CategoryFilter, '全部'>;

interface PodcastEpisode {
  id: string;
  cover: string;
  title: string;
  titleZh: string;
  host: string;
  duration: string;
  level: Level;
  category: Category;
}

const EPISODES: PodcastEpisode[] = [
  { id: 'p1', cover: '🌍', title: 'World News in 5 Minutes', titleZh: '五分钟环球新闻', host: 'Sarah Johnson', duration: '5:20', level: '初级', category: '新闻' },
  { id: 'p2', cover: '📰', title: 'The Daily Brief', titleZh: '每日时事简报', host: 'Michael Chen', duration: '12:45', level: '中级', category: '新闻' },
  { id: 'p3', cover: '📖', title: 'Bedtime Stories for Kids', titleZh: '儿童睡前故事', host: 'Emily Parker', duration: '8:30', level: '初级', category: '故事' },
  { id: 'p4', cover: '🐉', title: 'Mystery Tales of the Old Town', titleZh: '古镇神秘故事集', host: 'David Miller', duration: '18:15', level: '中级', category: '故事' },
  { id: 'p5', cover: '🎙️', title: 'Talk with Great Minds', titleZh: '与大师对话', host: 'Anna Lee', duration: '25:40', level: '高级', category: '访谈' },
  { id: 'p6', cover: '💼', title: 'Startup Stories', titleZh: '创业故事访谈', host: 'James Wilson', duration: '22:10', level: '高级', category: '访谈' },
  { id: 'p7', cover: '🏮', title: 'Chinese Culture Explained', titleZh: '中国文化解读', host: 'Lily Zhang', duration: '15:00', level: '中级', category: '文化' },
  { id: 'p8', cover: '🎭', title: 'Festivals Around the World', titleZh: '世界节日文化', host: 'Tom Brown', duration: '10:25', level: '初级', category: '文化' },
  { id: 'p9', cover: '🤖', title: 'AI and Our Future', titleZh: '人工智能与我们的未来', host: 'Dr. Kevin Wu', duration: '20:50', level: '高级', category: '科技' },
  { id: 'p10', cover: '🚀', title: 'Space Exploration Weekly', titleZh: '太空探索周报', host: 'Rachel Green', duration: '14:35', level: '中级', category: '科技' },
  { id: 'p11', cover: '📈', title: 'Business English Podcast', titleZh: '商务英语播客', host: 'Robert Taylor', duration: '16:20', level: '中级', category: '商业' },
  { id: 'p12', cover: '💰', title: 'Money Matters', titleZh: '理财那些事', host: 'Sophia Liu', duration: '9:45', level: '初级', category: '商业' },
];

const LEVEL_BADGE: Record<Level, string> = {
  初级: 'bg-green-100 text-green-600 dark:bg-green-900/50 dark:text-green-300',
  中级: 'bg-amber-100 text-amber-600 dark:bg-amber-900/50 dark:text-amber-300',
  高级: 'bg-red-100 text-red-600 dark:bg-red-900/50 dark:text-red-300',
};

const parseDuration = (value: string): number => {
  const [minutes, seconds] = value.split(':').map(Number);
  return minutes * 60 + (seconds || 0);
};

const formatTime = (totalSeconds: number): string => {
  const safe = Math.max(0, Math.floor(totalSeconds));
  const minutes = Math.floor(safe / 60);
  const seconds = safe % 60;
  return `${minutes}:${seconds.toString().padStart(2, '0')}`;
};

const SHOW_COVERS: Record<string, string> = {
  News: '📰',
  Education: '🎓',
  Science: '🔬',
  Business: '💼',
  Entertainment: '🎭',
  'Language Learning': '🗣️',
};

const difficultyToLevel = (difficulty: string): Level => {
  if (difficulty === 'beginner') return '初级';
  if (difficulty === 'advanced') return '高级';
  return '中级';
};

const showToEpisode = (show: PodcastShow): PodcastEpisode => ({
  id: show.id,
  cover: SHOW_COVERS[show.category] ?? '🎙️',
  title: show.title,
  titleZh: show.titleZh,
  host: show.host,
  duration: `${Math.max(1, Math.round(show.averageDuration))}:00`,
  level: difficultyToLevel(show.difficulty),
  category: (CATEGORIES.includes(show.categoryZh as Category)
    ? show.categoryZh
    : show.category === 'Language Learning' || show.category === 'Education'
      ? '文化'
      : '新闻') as Category,
});

const PodcastsPage: React.FC = () => {
  const [category, setCategory] = useState<CategoryFilter>('全部');
  const [level, setLevel] = useState<LevelFilter>('全部');
  const [episodes, setEpisodes] = useState<PodcastEpisode[]>(EPISODES);
  // 播客节目库按需加载，分类/难度筛选与播放器逻辑保持不变。
  const { data: podcastModule, loading: corpusLoading, error: corpusError, retry: retryCorpus } = useLazyCorpus(
    'podcasts',
    () => import('../data/podcasts/index'),
  );
  const [listeningStreak, setListeningStreak] = useState(0);
  const [topCategories, setTopCategories] = useState<Array<{ category: string; count: number }>>([]);
  const [historyCount, setHistoryCount] = useState(0);
  const [activeEpisode, setActiveEpisode] = useState<PodcastEpisode | null>(null);
  const [isPlaying, setIsPlaying] = useState(false);
  const [progress, setProgress] = useState(0);
  const [speed, setSpeed] = useState(1);
  // 音频缓存状态（audioCache 服务）
  const [cachedIds, setCachedIds] = useState<Set<string>>(new Set());
  const [cacheCount, setCacheCount] = useState(0);
  const [cacheError, setCacheError] = useState(false);

  // 加载各节目缓存状态
  useEffect(() => {
    let cancelled = false;
    const loadCacheStatus = async () => {
      try {
        const results = await Promise.all(
          EPISODES.map(async (ep) => ((await getAudio(ep.id)) ? ep.id : null))
        );
        const count = await getCacheSize();
        if (!cancelled) {
          setCachedIds(new Set(results.filter((id): id is string => id !== null)));
          setCacheCount(count);
          setCacheError(false);
        }
      } catch {
        if (!cancelled) setCacheError(true);
      }
    };
    void loadCacheStatus();
    return () => {
      cancelled = true;
    };
  }, []);

  // 合并数据层播客节目库（podcast-shows / allPodcastShows）
  useEffect(() => {
    if (!podcastModule) return;
    const shows: PodcastShow[] = podcastModule.allPodcastShows;
    const showEpisodes = shows.map(showToEpisode);
    setEpisodes([...EPISODES, ...showEpisodes]);
  }, [podcastModule]);

  const refreshListeningAnalytics = () => {
    setListeningStreak(getListeningStreak());
    setTopCategories(getMostListenedCategories().slice(0, 3));
    setHistoryCount(getListeningHistory(30).length);
  };

  useEffect(() => {
    refreshListeningAnalytics();
  }, []);

  // 播放时缓存节目音频元数据
  const cacheEpisodeAudio = async (episode: PodcastEpisode) => {
    try {
      const existing = await getAudio(episode.id);
      if (!existing) {
        const metadata = JSON.stringify({
          id: episode.id,
          title: episode.title,
          titleZh: episode.titleZh,
          host: episode.host,
          duration: episode.duration,
          level: episode.level,
          category: episode.category,
        });
        await cacheAudio(episode.id, new Blob([metadata], { type: 'application/json' }));
      }
      const count = await getCacheSize();
      setCachedIds((prev) => {
        const next = new Set(prev);
        next.add(episode.id);
        return next;
      });
      setCacheCount(count);
      setCacheError(false);
    } catch {
      setCacheError(true);
    }
  };

  const filtered = useMemo(
    () =>
      episodes.filter(
        (ep) =>
          (category === '全部' || ep.category === category) &&
          (level === '全部' || ep.level === level)
      ),
    [category, level, episodes]
  );

  useEffect(() => {
    if (!isPlaying || !activeEpisode) return;
    const timer = window.setInterval(() => {
      setProgress((prev) => Math.min(100, prev + speed * 2));
    }, 1000);
    return () => window.clearInterval(timer);
  }, [isPlaying, activeEpisode, speed]);

  useEffect(() => {
    if (progress >= 100) setIsPlaying(false);
  }, [progress]);

  const handlePlay = (episode: PodcastEpisode) => {
    if (activeEpisode && activeEpisode.id === episode.id) {
      if (progress >= 100) setProgress(0);
      setIsPlaying((prev) => !prev);
      return;
    }
    setActiveEpisode(episode);
    setProgress(0);
    setIsPlaying(true);
    trackListening(episode.titleZh, episode.category);
    refreshListeningAnalytics();
    void cacheEpisodeAudio(episode);
  };

  const closePlayer = () => {
    setActiveEpisode(null);
    setIsPlaying(false);
    setProgress(0);
  };

  const totalSeconds = activeEpisode ? parseDuration(activeEpisode.duration) : 0;
  const elapsedSeconds = totalSeconds * (progress / 100);

  return (
    <div className="min-h-screen bg-gradient-to-b from-indigo-50/50 to-white dark:from-gray-900 dark:to-gray-800">
      <Header title="英语播客" />
      <PageContainer width="wide">

      <div className={`pt-20 px-3 sm:px-4 xl:px-8 max-w-4xl mx-auto ${activeEpisode ? 'pb-56' : 'pb-24'}`}>
        <PageHeader
          title="英语播客"
          subtitle="精听地道英语，随时离线收听"
          count={`${episodes.length} 期节目`}
          icon={<Headphones aria-hidden="true" />}
          className="mb-6"
        />

        {/* 收听统计（audioAnalytics） */}
        <div className="mb-5 grid grid-cols-3 xl:grid-cols-4 gap-3">
          <div className="rounded-control bg-white dark:bg-gray-800 border border-gray-100 dark:border-gray-700 p-3 text-center">
            <p className="text-lg font-bold text-indigo-600">{listeningStreak}</p>
            <p className="text-2xs text-text-muted">连续收听天数</p>
          </div>
          <div className="rounded-control bg-white dark:bg-gray-800 border border-gray-100 dark:border-gray-700 p-3 text-center">
            <p className="text-lg font-bold text-indigo-600">{historyCount}</p>
            <p className="text-2xs text-text-muted">近 30 天收听</p>
          </div>
          <div className="rounded-control bg-white dark:bg-gray-800 border border-gray-100 dark:border-gray-700 p-3 text-center">
            <p className="text-sm font-bold text-indigo-600 truncate">
              {topCategories.map(c => c.category).join(' / ') || '暂无'}
            </p>
            <p className="text-2xs text-text-muted">常听分类</p>
          </div>
        </div>

        {/* 分类筛选 */}
        <div className="mb-3">
          <p className="text-xs text-text-muted mb-2">分类</p>
          <div className="flex gap-2 overflow-x-auto pb-1 scrollbar-hide">
            {CATEGORIES.map((cat) => (
              <Button variant="ghost"
                key={cat}
                onClick={() => setCategory(cat)}
                className={`px-3 py-1 rounded-full text-xs whitespace-nowrap transition-colors ${
                  category === cat
                    ? 'bg-indigo-600 text-white'
                    : 'bg-gray-100 dark:bg-gray-700 text-gray-600 dark:text-text-muted hover:bg-indigo-100 dark:hover:bg-gray-600'
                }`}
              >
                {cat}
              </Button>
            ))}
          </div>
        </div>

        {/* 难度筛选 */}
        <div className="mb-5">
          <p className="text-xs text-text-muted mb-2">难度</p>
          <div className="flex gap-2">
            {LEVELS.map((item) => (
              <Button variant="ghost"
                key={item}
                onClick={() => setLevel(item)}
                className={`px-3 py-1 rounded-full text-xs whitespace-nowrap transition-colors ${
                  level === item
                    ? 'bg-indigo-600 text-white'
                    : 'bg-gray-100 dark:bg-gray-700 text-gray-600 dark:text-text-muted hover:bg-indigo-100 dark:hover:bg-gray-600'
                }`}
              >
                {item}
              </Button>
            ))}
          </div>
        </div>

        <p className="text-sm text-text-muted mb-4">
          {filtered.length === EPISODES.length ? '全部节目' : `找到 ${filtered.length} 期节目`}
        </p>

        {/* 节目列表 */}
        {corpusError ? (
          <CorpusErrorState error={corpusError} onRetry={retryCorpus} label="播客节目库" />
        ) : corpusLoading ? (
          <CorpusSkeleton label="播客节目库" rows={5} />
        ) : (
        <>
        <div className="space-y-3">
          {filtered.map((ep) => {
            const isCurrent = activeEpisode !== null && activeEpisode.id === ep.id;
            const isCurrentPlaying = isCurrent && isPlaying;
            return (
              <div
                key={ep.id}
                role="button"
                tabIndex={0}
                onClick={() => handlePlay(ep)}
                onKeyDown={(e) => {
                  if (e.key === 'Enter' || e.key === ' ') {
                    e.preventDefault();
                    handlePlay(ep);
                  }
                }}
                className={`group cursor-pointer rounded-control border bg-white dark:bg-gray-800 p-4 shadow-e1 transition-all hover:shadow-md hover:-translate-y-0.5 ${
                  isCurrent
                    ? 'border-indigo-300 dark:border-indigo-600 ring-1 ring-indigo-200 dark:ring-indigo-800'
                    : 'border-gray-100 dark:border-gray-700'
                }`}
              >
                <div className="flex items-center gap-3 sm:gap-4">
                  <div className="w-12 h-12 sm:w-14 sm:h-14 rounded-control bg-gradient-to-br from-indigo-100 to-violet-100 dark:from-indigo-900/40 dark:to-violet-900/40 flex items-center justify-center text-2xl sm:text-3xl flex-shrink-0">
                    {ep.cover}
                  </div>
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center gap-2 mb-0.5">
                      <h3 className="text-sm sm:text-base font-semibold text-gray-800 dark:text-gray-100 truncate">
                        {ep.title}
                      </h3>
                      <span className={`px-2 py-0.5 rounded-full text-2xs flex-shrink-0 ${LEVEL_BADGE[ep.level]}`}>
                        {ep.level}
                      </span>
                      {cachedIds.has(ep.id) && (
                        <span className="flex items-center gap-0.5 px-2 py-0.5 rounded-full text-2xs flex-shrink-0 bg-emerald-100 text-emerald-600 dark:bg-emerald-900/50 dark:text-emerald-300">
                          <CheckCircle2 className="w-3 h-3" />
                          已缓存
                        </span>
                      )}
                    </div>
                    <p className="text-xs sm:text-sm text-text-muted truncate">{ep.titleZh}</p>
                    <div className="flex items-center gap-3 mt-1.5 text-2xs sm:text-xs text-text-muted">
                      <span className="truncate">主讲：{ep.host}</span>
                      <span className="flex items-center gap-1 flex-shrink-0">
                        <Clock className="w-3 h-3" />
                        {ep.duration}
                      </span>
                      <span className="hidden sm:inline px-1.5 py-0.5 rounded bg-gray-100 dark:bg-gray-700 text-text-muted flex-shrink-0">
                        {ep.category}
                      </span>
                    </div>
                  </div>
                  <Button variant="ghost"
                    onClick={(e) => {
                      e.stopPropagation();
                      handlePlay(ep);
                    }}
                    aria-label={isCurrentPlaying ? `暂停 ${ep.titleZh}` : `播放 ${ep.titleZh}`}
                    className={`w-10 h-10 rounded-full flex items-center justify-center flex-shrink-0 text-white transition-all active:scale-90 ${
                      isCurrent
                        ? 'bg-indigo-600 hover:bg-indigo-700'
                        : 'bg-gradient-to-br from-indigo-500 to-violet-600 hover:from-indigo-600 hover:to-violet-700'
                    }`}
                  >
                    {isCurrentPlaying ? (
                      <Pause className="w-5 h-5" />
                    ) : (
                      <Play className="w-5 h-5 ml-0.5" />
                    )}
                  </Button>
                </div>
              </div>
            );
          })}
        </div>

        <EmptyState icon={<Inbox />} title="未找到匹配的节目" size="sm" />
        </>
        )}
      </div>

      {/* 内嵌播放器 */}
      {activeEpisode && (
        <div className="fixed bottom-16 lg:bottom-0 left-0 right-0 z-30 border-t border-gray-200/60 dark:border-gray-700/60 bg-white/95 dark:bg-gray-900/95 backdrop-blur-xl shadow-[0_-4px_20px_rgba(0,0,0,0.08)]">
          <div className="max-w-4xl mx-auto px-3 sm:px-4 xl:px-8 py-3">
            <div className="flex items-center gap-3">
              <div className="text-2xl sm:text-3xl flex-shrink-0">{activeEpisode.cover}</div>
              <div className="flex-1 min-w-0">
                <p className="text-sm font-medium text-gray-800 dark:text-gray-100 truncate">{activeEpisode.title}</p>
                <p className="text-xs text-text-muted truncate">
                  {activeEpisode.titleZh} · {activeEpisode.host}
                </p>
              </div>
              <Button variant="ghost"
                onClick={() => {
                  if (progress >= 100) setProgress(0);
                  setIsPlaying((prev) => !prev);
                }}
                aria-label={isPlaying ? '暂停' : '播放'}
                className="w-10 h-10 rounded-full bg-indigo-600 hover:bg-indigo-700 text-white dark:text-white flex items-center justify-center flex-shrink-0 transition-colors active:scale-95"
              >
                {isPlaying ? <Pause className="w-5 h-5" /> : <Play className="w-5 h-5 ml-0.5" />}
              </Button>
              <Button variant="ghost"
                onClick={closePlayer}
                aria-label="关闭播放器"
                className="p-1.5 rounded-full text-text-muted hover:text-gray-600 dark:hover:text-gray-200 hover:bg-gray-100 dark:hover:bg-gray-700 transition-colors flex-shrink-0"
              >
                <X className="w-4 h-4" />
              </Button>
            </div>

            <div className="flex items-center gap-3 mt-2.5">
              <span className="text-2xs text-text-muted w-9 text-right tabular-nums">
                {formatTime(elapsedSeconds)}
              </span>
              <div className="flex-1 h-1.5 rounded-full bg-gray-200 dark:bg-gray-700 overflow-hidden">
                <div
                  className="h-full rounded-full bg-gradient-to-r from-indigo-500 to-violet-500 transition-[width] duration-1000 ease-linear"
                  style={{ width: `${progress}%` }}
                />
              </div>
              <span className="text-2xs text-text-muted w-9 tabular-nums">
                {activeEpisode.duration}
              </span>
            </div>

            <div className="flex items-center justify-between mt-2">
              <span className="text-2xs text-text-muted">播放速度</span>
              <div className="flex gap-1.5">
                {SPEEDS.map((item) => (
                  <Button variant="primary"
                    key={item}
                    onClick={() => setSpeed(item)}
                    className={`px-2.5 py-1 rounded-full text-2xs transition-colors ${
                      speed === item
                        ? 'bg-indigo-600 text-white'
                        : 'bg-gray-100 dark:bg-gray-700 text-text-muted hover:bg-indigo-100 dark:hover:bg-gray-600'
                    }`}
                  >
                    {item}x
                  </Button>
                ))}
              </div>
            </div>

            <div className="flex items-center gap-1.5 mt-2 text-2xs text-text-muted">
              <HardDrive className="w-3 h-3 flex-shrink-0" />
              {cacheError ? (
                <span className="text-amber-500">缓存服务暂不可用</span>
              ) : (
                <span>
                  缓存状态：{cachedIds.has(activeEpisode.id) ? '已缓存' : '未缓存'} · 音频缓存库共 {cacheCount} 条
                </span>
              )}
            </div>
          </div>
        </div>
      )}

    
      </PageContainer>
    </div>
  );
};

export default PodcastsPage;
