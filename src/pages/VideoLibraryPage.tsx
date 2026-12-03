import EmptyState from '../components/ui/EmptyState';
import { useMemo, useState } from 'react';
import Header from '../components/Header';
import { Play, Search, Clock, Eye, Heart, X, Inbox, ExternalLink } from 'lucide-react';
import { allMockVideos } from '../data/mockContent';
import type { VideoItem } from '../data/mockVideos';
import Button from '../components/ui/Button';
import PageContainer from '../components/ui/PageContainer';
import PageHeader from '../components/ui/PageHeader';
import { Link } from 'react-router-dom';


type Level = '初级' | '中级' | '高级';

interface Video {
  id: string;
  title: string;
  titleZh: string;
  description: string;
  duration: string;
  views: number;
  level: Level;
  category: string;
  gradient: string;
}

const CATEGORIES = ['全部', '英语动画', '电影片段', '纪录片', '教学视频', '音乐MV', 'TED演讲'];
const LEVELS: Level[] = ['初级', '中级', '高级'];

const VIDEOS: Video[] = [
  {
    id: 'v1',
    title: 'Peppa Pig: Shopping Day',
    titleZh: '小猪佩奇：购物日',
    description: '跟着佩奇一家学习购物场景中的简单日常英语表达，适合零基础入门。',
    duration: '5:20',
    views: 128000,
    level: '初级',
    category: '英语动画',
    gradient: 'from-pink-400 to-rose-500',
  },
  {
    id: 'v2',
    title: 'Frozen: Let It Go Scene',
    titleZh: '冰雪奇缘：随它吧片段',
    description: '经典动画片段，学习歌曲中的地道发音与连读技巧，轻松培养语感。',
    duration: '3:45',
    views: 256000,
    level: '中级',
    category: '英语动画',
    gradient: 'from-sky-400 to-indigo-500',
  },
  {
    id: 'v3',
    title: 'The Devil Wears Prada: Interview',
    titleZh: '穿普拉达的女王：面试片段',
    description: '职场面试经典对白，掌握面试场景高频词汇与礼貌表达方式。',
    duration: '4:12',
    views: 89000,
    level: '中级',
    category: '电影片段',
    gradient: 'from-fuchsia-500 to-violet-600',
  },
  {
    id: 'v4',
    title: 'Forrest Gump: Life Is Like a Box of Chocolates',
    titleZh: '阿甘正传：经典台词',
    description: '阿甘正传最著名的台词片段，感受美式口语的自然节奏与语调。',
    duration: '2:58',
    views: 312000,
    level: '中级',
    category: '电影片段',
    gradient: 'from-amber-400 to-orange-500',
  },
  {
    id: 'v5',
    title: 'Harry Potter: The Sorting Hat',
    titleZh: '哈利·波特：分院帽',
    description: '霍格沃茨分院仪式片段，学习英式发音与魔法主题特色词汇。',
    duration: '6:30',
    views: 174000,
    level: '高级',
    category: '电影片段',
    gradient: 'from-yellow-500 to-amber-700',
  },
  {
    id: 'v6',
    title: 'Planet Earth: Ocean Deep',
    titleZh: '地球脉动：深海',
    description: 'BBC 经典纪录片解说，学习自然科学类词汇与严谨的叙述方式。',
    duration: '12:40',
    views: 67000,
    level: '高级',
    category: '纪录片',
    gradient: 'from-cyan-500 to-indigo-700',
  },
  {
    id: 'v7',
    title: 'Blue Planet II: Coral Reefs',
    titleZh: '蓝色星球II：珊瑚礁',
    description: '跟随大卫·爱登堡的解说探索珊瑚礁生态，提升学术听力水平。',
    duration: '10:15',
    views: 54000,
    level: '高级',
    category: '纪录片',
    gradient: 'from-teal-400 to-cyan-600',
  },
  {
    id: 'v8',
    title: '50 Daily English Phrases',
    titleZh: '50个日常英语短语',
    description: '精选50个日常高频短语，跟读练习，快速提升口语表达能力。',
    duration: '8:25',
    views: 198000,
    level: '初级',
    category: '教学视频',
    gradient: 'from-green-400 to-emerald-600',
  },
  {
    id: 'v9',
    title: 'English Grammar: Tenses Made Easy',
    titleZh: '英语语法：时态入门',
    description: '用最简单的方式讲清英语时态，配套例句与练习，一次学会。',
    duration: '15:00',
    views: 145000,
    level: '中级',
    category: '教学视频',
    gradient: 'from-indigo-400 to-indigo-600',
  },
  {
    id: 'v10',
    title: 'Business Email Writing',
    titleZh: '商务邮件写作技巧',
    description: '职场商务邮件写作模板与用词技巧，让英文沟通更专业。',
    duration: '11:20',
    views: 72000,
    level: '高级',
    category: '教学视频',
    gradient: 'from-slate-500 to-gray-700',
  },
  {
    id: 'v11',
    title: 'Taylor Swift: Love Story (Lyrics)',
    titleZh: '泰勒·斯威夫特：爱情故事',
    description: '歌词字幕版 MV，在旋律中记忆单词，学习叙事性表达。',
    duration: '3:55',
    views: 421000,
    level: '初级',
    category: '音乐MV',
    gradient: 'from-rose-400 to-pink-600',
  },
  {
    id: 'v12',
    title: 'Ed Sheeran: Perfect (Lyrics)',
    titleZh: '艾德·希兰：完美',
    description: '经典情歌歌词精讲，学习押韵、隐喻与浪漫表达方式。',
    duration: '4:23',
    views: 358000,
    level: '中级',
    category: '音乐MV',
    gradient: 'from-violet-500 to-violet-700',
  },
  {
    id: 'v13',
    title: 'How to Learn Any Language',
    titleZh: '如何学习任何语言',
    description: 'TED 热门演讲，学习高效语言学习方法，同时提升学术听力。',
    duration: '14:30',
    views: 233000,
    level: '高级',
    category: 'TED演讲',
    gradient: 'from-red-500 to-rose-700',
  },
  {
    id: 'v14',
    title: 'The Power of Vulnerability',
    titleZh: '脆弱的力量',
    description: '布琳·布朗经典演讲，感受真实情感表达与演讲节奏把控。',
    duration: '20:10',
    views: 187000,
    level: '高级',
    category: 'TED演讲',
    gradient: 'from-orange-500 to-red-600',
  },
  {
    id: 'v15',
    title: 'Inside the Mind of a Master Procrastinator',
    titleZh: '拖延症大师的内心世界',
    description: '幽默又深刻的演讲，在笑声中学习地道表达与演讲技巧。',
    duration: '14:04',
    views: 401000,
    level: '高级',
    category: 'TED演讲',
    gradient: 'from-lime-500 to-green-700',
  },
];

const LEVEL_STYLES: Record<Level, string> = {
  初级: 'bg-green-100 text-green-700 dark:bg-green-900/50 dark:text-green-300',
  中级: 'bg-indigo-100 text-indigo-700 dark:bg-indigo-900/50 dark:text-indigo-300',
  高级: 'bg-violet-100 text-violet-700 dark:bg-violet-900/50 dark:text-violet-300',
};

const formatViews = (views: number) => {
  return views >= 10000 ? `${(views / 10000).toFixed(1)}万` : `${views}`;
};

const DATA_CATEGORY_ZH: Record<string, string> = {
  speaking: '口语',
  grammar: '语法',
  business: '商务',
  exam: '考试',
  vocabulary: '词汇',
  culture: '文化',
};

const DATA_GRADIENTS = [
  'from-sky-400 to-indigo-500',
  'from-violet-400 to-purple-600',
  'from-emerald-400 to-teal-600',
  'from-amber-400 to-orange-600',
];

const fromDataVideo = (item: VideoItem, index: number): Video => ({
  id: item.id,
  title: item.title,
  titleZh: item.titleZh,
  description: item.description,
  duration: `${Math.floor(item.duration / 60)}:${String(item.duration % 60).padStart(2, '0')}`,
  views: item.views,
  level: item.level === 'beginner' || item.level === 'elementary'
    ? '初级'
    : item.level === 'advanced' || item.level === 'university'
      ? '高级'
      : '中级',
  category: DATA_CATEGORY_ZH[item.category] ?? item.category,
  gradient: DATA_GRADIENTS[index % DATA_GRADIENTS.length],
});

const ALL_VIDEOS: Video[] = [...VIDEOS, ...allMockVideos.map(fromDataVideo)];
const ALL_CATEGORIES = [...CATEGORIES, ...Array.from(new Set(allMockVideos.map(v => DATA_CATEGORY_ZH[v.category] ?? v.category)))];

const VideoLibraryPage = () => {
  const [search, setSearch] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('全部');
  const [selectedLevel, setSelectedLevel] = useState<Level | '全部'>('全部');
  const [selectedVideo, setSelectedVideo] = useState<Video | null>(null);
  const [favorites, setFavorites] = useState<string[]>([]);

  const filteredVideos = useMemo(() => ALL_VIDEOS.filter((video) => {
    const keyword = search.trim().toLowerCase();
    const matchSearch =
      keyword === '' ||
      video.title.toLowerCase().includes(keyword) ||
      video.titleZh.includes(search.trim()) ||
      video.description.toLowerCase().includes(keyword) ||
      video.category.includes(search.trim());
    const matchCategory = selectedCategory === '全部' || video.category === selectedCategory;
    const matchLevel = selectedLevel === '全部' || video.level === selectedLevel;
    return matchSearch && matchCategory && matchLevel;
  }), [search, selectedCategory, selectedLevel]);

  const openVideo = (video: Video) => {
    setSelectedVideo(video);
  };

  const toggleFavorite = (id: string) => {
    setFavorites((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]
    );
  };

  return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-900">
      <Header title="视频库" />
      <PageContainer width="default">

      <div className="pt-20 pb-24 px-3 sm:px-4 xl:px-8 max-w-wide mx-auto">
        <PageHeader
          title="视频库"
          subtitle="用真实语境练听力，边看边学"
          icon={<Play aria-hidden="true" />}
          className="mb-4"
        />
        {/* 搜索框 */}
        <div className="relative mb-4">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-text-muted" />
          <input
            type="text"
            placeholder="搜索视频标题..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="w-full pl-10 pr-4 py-2.5 rounded-control border border-gray-200 dark:border-gray-700 bg-white dark:bg-gray-800 text-gray-800 dark:text-gray-100 text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500"
          />
        </div>

        {/* 分类筛选 */}
        <div className="flex gap-2 overflow-x-auto pb-2 mb-3 scrollbar-hide">
          {ALL_CATEGORIES.map((cat) => (
            <Button variant="ghost"
              key={cat}
              onClick={() => setSelectedCategory(cat)}
              className={`px-3 py-1 rounded-full text-xs whitespace-nowrap transition-colors ${
                selectedCategory === cat
                  ? 'bg-indigo-600 text-white'
                  : 'bg-gray-100 dark:bg-gray-700 text-gray-600 dark:text-text-muted hover:bg-indigo-100 dark:hover:bg-gray-600'
              }`}
            >
              {cat}
            </Button>
          ))}
        </div>

        {/* 难度筛选 */}
        <div className="flex gap-2 mb-4">
          {(['全部', ...LEVELS] as const).map((level) => (
            <Button variant="ghost"
              key={level}
              onClick={() => setSelectedLevel(level)}
              className={`px-3 py-1 rounded-full text-xs transition-colors ${
                selectedLevel === level
                  ? 'bg-indigo-600 text-white'
                  : 'bg-gray-100 dark:bg-gray-700 text-gray-600 dark:text-text-muted hover:bg-indigo-100 dark:hover:bg-gray-600'
              }`}
            >
              {level}
            </Button>
          ))}
        </div>

        {/* 结果统计 */}
        <p className="text-sm text-text-muted mb-4">
          {filteredVideos.length === ALL_VIDEOS.length
            ? `共 ${ALL_VIDEOS.length} 个视频`
            : `找到 ${filteredVideos.length} 个视频`}
        </p>

        {/* 视频列表 */}
        <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-4">
          {filteredVideos.map((video) => (
            <Button variant="ghost"
              key={video.id}
              onClick={() => openVideo(video)}
              className="text-left bg-white dark:bg-gray-800 rounded-control overflow-hidden shadow-e1 border border-gray-100 dark:border-gray-700 hover:shadow-md transition-shadow active:scale-[0.99]"
            >
              <div
                className={`relative h-36 bg-gradient-to-br ${video.gradient} flex items-center justify-center`}
              >
                <div className="w-12 h-12 rounded-full bg-white/25 backdrop-blur flex items-center justify-center">
                  <Play className="w-6 h-6 text-white dark:text-white fill-white ml-0.5" />
                </div>
                <span
                  className={`absolute top-2 left-2 px-2 py-0.5 rounded-full text-2xs font-medium ${LEVEL_STYLES[video.level]}`}
                >
                  {video.level}
                </span>
                <span className="absolute bottom-2 right-2 flex items-center gap-1 px-2 py-0.5 rounded-md bg-black/60 text-white text-2xs">
                  <Clock className="w-3 h-3" />
                  {video.duration}
                </span>
              </div>

              <div className="p-3">
                <h3 className="text-sm font-semibold text-gray-800 dark:text-gray-100 truncate">
                  {video.title}
                </h3>
                <p className="text-xs text-text-muted truncate mt-0.5">
                  {video.titleZh}
                </p>
                <div className="flex items-center justify-between mt-2">
                  <span className="flex items-center gap-1 text-xs text-text-muted">
                    <Eye className="w-3.5 h-3.5" />
                    {formatViews(video.views)}
                  </span>
                  <span className="text-xs text-indigo-600 dark:text-indigo-400">
                    {video.category}
                  </span>
                </div>
              </div>
            </Button>
          ))}
        </div>

        <EmptyState icon={<Inbox />} title="未找到匹配的视频" size="sm" />
      </div>

      {/* 播放器弹窗 */}
      {selectedVideo && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 p-4"
          onClick={() => setSelectedVideo(null)}
        >
          <div
            className="w-full max-w-lg bg-white dark:bg-gray-800 rounded-card overflow-hidden shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            {/* This catalogue is demo content; no video file is bundled. Link to the real learning player. */}
            <div
              className={`relative h-52 sm:h-64 bg-gradient-to-br ${selectedVideo.gradient} flex flex-col items-center justify-center gap-3 text-white`}
            >
              <Play className="w-12 h-12 opacity-90 fill-white" />
              <p className="text-xs bg-black/50 px-3 py-1 rounded-md">演示目录：当前视频未提供可播放文件</p>
              <Link
                to="/video-learning"
                className="inline-flex items-center gap-1 px-3 py-1.5 rounded-lg bg-white/90 text-indigo-700 text-xs font-medium hover:bg-white"
              >
                前往视频学习页 <ExternalLink className="w-3 h-3" />
              </Link>
              <span className="absolute bottom-3 right-3 flex items-center gap-1 px-2 py-0.5 rounded-md bg-black/50 text-white text-xs">
                <Clock className="w-3 h-3" />
                {selectedVideo.duration}
              </span>
              <Button variant="ghost"
                onClick={() => setSelectedVideo(null)}
                aria-label="关闭"
                className="absolute top-3 right-3 p-1.5 rounded-full bg-black/40 text-white hover:bg-black/60 transition-colors"
              >
                <X className="w-4 h-4" />
              </Button>
            </div>

            {/* 视频信息 */}
            <div className="p-4 sm:p-5">
              <div className="flex items-start justify-between gap-3">
                <div className="min-w-0">
                  <h2 className="text-base font-bold text-gray-800 dark:text-gray-100 truncate">
                    {selectedVideo.title}
                  </h2>
                  <p className="text-sm text-text-muted truncate mt-0.5">
                    {selectedVideo.titleZh}
                  </p>
                </div>
                <span
                  className={`flex-shrink-0 px-2 py-0.5 rounded-full text-xs font-medium ${LEVEL_STYLES[selectedVideo.level]}`}
                >
                  {selectedVideo.level}
                </span>
              </div>

              <div className="flex items-center gap-4 mt-2 text-xs text-text-muted">
                <span className="flex items-center gap-1">
                  <Eye className="w-3.5 h-3.5" />
                  {formatViews(selectedVideo.views)}次观看
                </span>
                <span>{selectedVideo.category}</span>
              </div>

              <p className="text-sm text-gray-600 dark:text-text-muted leading-relaxed mt-3">
                {selectedVideo.description}
              </p>

              <Button variant="ghost"
                onClick={() => toggleFavorite(selectedVideo.id)}
                className={`mt-4 w-full flex items-center justify-center gap-2 py-2.5 rounded-control text-sm font-semibold transition-colors ${
                  favorites.includes(selectedVideo.id)
                    ? 'bg-rose-100 text-rose-600 dark:bg-rose-900/40 dark:text-rose-300'
                    : 'bg-indigo-600 text-white dark:text-white hover:bg-indigo-700 active:scale-[0.98]'
                }`}
              >
                <Heart
                  className={`w-4 h-4 ${
                    favorites.includes(selectedVideo.id) ? 'fill-rose-500 text-rose-500' : ''
                  }`}
                />
                {favorites.includes(selectedVideo.id) ? '已收藏' : '收藏'}
              </Button>
            </div>
          </div>
        </div>
      )}

    
      </PageContainer>
    </div>
  );
};

export default VideoLibraryPage;
