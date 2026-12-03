import React, { useState, useRef, useEffect } from 'react';
import { useSearchParams } from 'react-router-dom';
import { Play, Pause, Volume2, VolumeX, Maximize, SkipBack, SkipForward, Heart, Share2, MessageCircle, RefreshCw, WifiOff, Video } from 'lucide-react';
import Header from '../components/Header';
import Button from '../components/ui/Button';
import PageContainer from '../components/ui/PageContainer';
import PageHeader from '../components/ui/PageHeader';
import StickyToolbar from '../components/ui/StickyToolbar';
import { videoList } from '../data/mockVideos';
import ShareSheet from '../components/social/ShareSheet';
import { useToast } from '../components/ui/useToast';
import { addComment, getCommentsByArticle, type Comment } from '../services/social/comments';

interface Video {
  id: string;
  title: string;
  titleZh: string;
  description: string;
  duration: string;
  thumbnail: string;
  videoUrl: string;
  views: number;
  likes: number;
  category: string;
}

const CATEGORY_ZH: Record<string, string> = {
  speaking: '口语',
  grammar: '语法',
  business: '商务',
  exam: '考试',
  vocabulary: '词汇',
  culture: '文化',
};

// 视频数据来自 data/mockVideos（allMockVideos / videoList）
const sampleVideos: Video[] = videoList.map(item => ({
  id: item.id,
  title: item.title,
  titleZh: item.titleZh,
  description: item.description,
  duration: `${Math.floor(item.duration / 60)}:${String(item.duration % 60).padStart(2, '0')}`,
  thumbnail: item.thumbnail,
  videoUrl: item.videoUrl,
  views: item.views,
  likes: Math.round(item.views / 12),
  category: CATEGORY_ZH[item.category] ?? item.category,
}));

const VideoLearningPage: React.FC = () => {
  const [searchParams, setSearchParams] = useSearchParams();
  const videoParam = searchParams.get('video');
  // Deep links such as /video-learning?video=<id> (used by ShareSheet and
  // external shares) open the requested video instead of the first one.
  const [currentVideo, setCurrentVideo] = useState<Video>(() => {
    const requested = videoParam ? sampleVideos.find((item) => item.id === videoParam) : undefined;
    return requested ?? sampleVideos[0];
  });
  const [isPlaying, setIsPlaying] = useState(false);
  const [isMuted, setIsMuted] = useState(false);
  const [progress, setProgress] = useState(0);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [selectedCategory, setSelectedCategory] = useState<string>('全部');
  const [favorites, setFavorites] = useState<string[]>([]);
  const [shareOpen, setShareOpen] = useState(false);
  const [commentsOpen, setCommentsOpen] = useState(false);
  const [comments, setComments] = useState<Comment[]>([]);
  const [commentText, setCommentText] = useState('');
  const videoRef = useRef<HTMLVideoElement>(null);
  const progressRef = useRef<HTMLDivElement>(null);
  const playerRef = useRef<HTMLDivElement>(null);
  const { toast } = useToast();

  const categories = ['全部', '口语', '语法', '商务', '考试', '词汇', '文化'];

  const filteredVideos = selectedCategory === '全部'
    ? sampleVideos
    : sampleVideos.filter(v => v.category === selectedCategory);

  useEffect(() => {
    // 重置状态
    setIsPlaying(false);
    setProgress(0);
    setIsLoading(true);
    setError(null);
    setComments(getCommentsByArticle(`video-${currentVideo.id}`));
  }, [currentVideo.id]);

  // Keep the player in sync with browser back/forward and manual URL edits.
  useEffect(() => {
    if (!videoParam) return;
    const requested = sampleVideos.find((item) => item.id === videoParam);
    if (requested && requested.id !== currentVideo.id) {
      setCurrentVideo(requested);
    }
  }, [videoParam, currentVideo.id]);

  const selectVideo = (video: Video) => {
    setCurrentVideo(video);
    const next = new URLSearchParams(searchParams);
    next.set('video', video.id);
    setSearchParams(next, { replace: true });
  };

  const togglePlay = () => {
    if (videoRef.current) {
      if (isPlaying) {
        videoRef.current.pause();
      } else {
        videoRef.current.play();
      }
      setIsPlaying(!isPlaying);
    }
  };

  const toggleMute = () => {
    if (videoRef.current) {
      videoRef.current.muted = !isMuted;
      setIsMuted(!isMuted);
    }
  };

  const handleTimeUpdate = () => {
    if (videoRef.current) {
      const percent = (videoRef.current.currentTime / videoRef.current.duration) * 100;
      setProgress(percent);
    }
  };

  const handleVideoLoaded = () => {
    setIsLoading(false);
  };

  const handleError = () => {
    setError('视频加载失败，请检查网络连接');
    setIsLoading(false);
  };

  const handleProgressClick = (e: React.MouseEvent<HTMLDivElement>) => {
    if (progressRef.current && videoRef.current) {
      const rect = progressRef.current.getBoundingClientRect();
      const percent = (e.clientX - rect.left) / rect.width;
      videoRef.current.currentTime = percent * videoRef.current.duration;
    }
  };

  const skipBackward = () => {
    if (videoRef.current) {
      videoRef.current.currentTime = Math.max(0, videoRef.current.currentTime - 10);
    }
  };

  const skipForward = () => {
    if (videoRef.current) {
      videoRef.current.currentTime = Math.min(videoRef.current.duration, videoRef.current.currentTime + 10);
    }
  };

  const toggleFavorite = (videoId: string) => {
    setFavorites(prev =>
      prev.includes(videoId)
        ? prev.filter(id => id !== videoId)
        : [...prev, videoId]
    );
  };

  const handleFullscreen = async () => {
    try {
      if (!document.fullscreenElement) {
        await playerRef.current?.requestFullscreen();
      } else {
        await document.exitFullscreen();
      }
    } catch {
      toast({ description: '当前浏览器不支持全屏播放', variant: 'error' });
    }
  };

  const handleAddComment = () => {
    const content = commentText.trim();
    if (!content) return;
    try {
      addComment(`video-${currentVideo.id}`, content);
      setComments(getCommentsByArticle(`video-${currentVideo.id}`));
      setCommentText('');
      toast({ description: '评论已发布', variant: 'success' });
    } catch {
      toast({ description: '评论发布失败，请重试', variant: 'error' });
    }
  };

  const formatViews = (views: number) => {
    if (views >= 10000) {
      return `${(views / 10000).toFixed(1)}万`;
    }
    return views.toString();
  };

  return (
    <div className="min-h-screen bg-gray-900 text-white">
      <Header showBack title="视频学习" />

      <PageContainer width="wide" className="flex flex-col lg:flex-row 2xl:gap-8">
        <PageHeader
          title="视频学习"
          subtitle="精选英语原声视频，边看边学地道表达"
          icon={<Video className="w-5 h-5" />}
          titleClassName="!text-white"
          subtitleClassName="!text-gray-300"
        />
        {/* 视频播放区域 */}
        <div className="lg:w-2/3">
          {/* 视频容器 */}
          <div ref={playerRef} className="relative bg-black aspect-video lg:max-h-[70vh]">
            {/* 视频元素 */}
            <video
              ref={videoRef}
              className="w-full h-full"
              poster={currentVideo.thumbnail}
              onTimeUpdate={handleTimeUpdate}
              onLoadedMetadata={handleVideoLoaded}
              onError={handleError}
              onEnded={() => setIsPlaying(false)}
              playsInline
            >
              <source src={currentVideo.videoUrl} type="video/mp4" />
              您的浏览器不支持视频播放。
            </video>

            {/* 加载中覆盖层 */}
            {isLoading && (
              <div className="absolute inset-0 flex items-center justify-center bg-black/50">
                <div className="text-center">
                  <RefreshCw className="w-10 h-10 text-indigo-400 animate-spin mx-auto mb-2" />
                  <p className="text-gray-300 text-sm">视频加载中...</p>
                </div>
              </div>
            )}

            {/* 错误覆盖层 */}
            {error && (
              <div className="absolute inset-0 flex items-center justify-center bg-black/70">
                <div className="text-center px-4">
                  <WifiOff className="w-12 h-12 text-red-400 mx-auto mb-3" />
                  <p className="text-gray-300 mb-3">{error}</p>
                  <Button
                    variant="primary"
                    size="sm"
                    onClick={() => {
                      setError(null);
                      setIsLoading(true);
                      if (videoRef.current) {
                        videoRef.current.load();
                      }
                    }}
                  >
                    重试
                  </Button>
                </div>
              </div>
            )}

            {/* 播放控制栏 */}
            {!error && !isLoading && (
              <>
                {/* 进度条 */}
                <div
                  ref={progressRef}
                  onClick={handleProgressClick}
                  className="absolute bottom-14 left-0 right-0 h-1 bg-gray-700 cursor-pointer group"
                >
                  <div
                    className="h-full bg-indigo-500 relative"
                    style={{ width: `${progress}%` }}
                  >
                    <div className="absolute right-0 top-1/2 -translate-y-1/2 w-3 h-3 bg-surface rounded-full opacity-0 group-hover:opacity-100 transition-opacity" />
                  </div>
                </div>

                {/* 控制按钮 */}
                <div className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-black/80 to-transparent px-4 py-3">
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-3">
                      {/* 跳过 */}
                      <Button variant="ghost" size="sm" onClick={skipBackward} aria-label="后退10秒" className="w-8 h-8 p-0 !text-white/85 hover:!text-white hover:!bg-white/10">
                        <SkipBack className="w-5 h-5" />
                      </Button>

                      {/* 播放/暂停 */}
                      <Button
                        variant="ghost"
                        size="sm"
                        onClick={togglePlay}
                        aria-label={isPlaying ? '暂停' : '播放'}
                        className="w-10 h-10 p-0 !bg-white !text-gray-800 rounded-full hover:!bg-gray-100"
                      >
                        {isPlaying ? (
                          <Pause className="w-5 h-5 text-gray-800" />
                        ) : (
                          <Play className="w-5 h-5 text-gray-800 ml-0.5" />
                        )}
                      </Button>

                      {/* 跳过 */}
                      <Button variant="ghost" size="sm" onClick={skipForward} aria-label="前进10秒" className="w-8 h-8 p-0 !text-white/85 hover:!text-white hover:!bg-white/10">
                        <SkipForward className="w-5 h-5" />
                      </Button>

                      {/* 静音 */}
                      <Button variant="ghost" size="sm" onClick={toggleMute} aria-label="静音切换" className="w-8 h-8 p-0 !text-white/85 hover:!text-white hover:!bg-white/10">
                        {isMuted ? <VolumeX className="w-5 h-5" /> : <Volume2 className="w-5 h-5" />}
                      </Button>

                      {/* 时间 */}
                      <span className="text-white/85 text-xs ml-2">
                        {currentVideo.duration}
                      </span>
                    </div>

                    {/* 全屏 */}
                    <Button
                      variant="ghost"
                      size="sm"
                      onClick={() => void handleFullscreen()}
                      aria-label="全屏"
                      className="w-8 h-8 p-0 !text-white/85 hover:!text-white hover:!bg-white/10"
                    >
                      <Maximize className="w-5 h-5" />
                    </Button>
                  </div>
                </div>
              </>
            )}
          </div>

          {/* 视频信息 */}
          <div className="p-4 bg-gray-900">
            <h2 className="text-lg font-bold">{currentVideo.title}</h2>
            <p className="text-gray-300 text-sm mt-1">{currentVideo.titleZh}</p>
            <p className="text-gray-300 text-sm mt-2">{currentVideo.description}</p>

            <div className="flex items-center gap-4 mt-3 text-sm text-gray-300">
              <span>{formatViews(currentVideo.views)} 次观看</span>
              <span>{currentVideo.likes} 点赞</span>
            </div>

            {/* 操作按钮 */}
            <div className="flex items-center gap-4 mt-4 pt-4 border-t border-gray-800">
              <Button
                variant="ghost"
                size="sm"
                onClick={() => toggleFavorite(currentVideo.id)}
                className={`rounded-full ${
                  favorites.includes(currentVideo.id)
                    ? '!text-red-400 !bg-red-500/20'
                    : '!text-gray-300 hover:!text-red-400'
                }`}
              >
                <Heart className={`w-5 h-5 ${favorites.includes(currentVideo.id) ? 'fill-current' : ''}`} />
                <span className="text-sm">收藏</span>
              </Button>
              <Button
                variant="ghost"
                size="sm"
                onClick={() => setShareOpen(true)}
                className="rounded-full !text-gray-300 hover:!text-indigo-400"
              >
                <Share2 className="w-5 h-5" />
                <span className="text-sm">分享</span>
              </Button>
              <Button
                variant="ghost"
                size="sm"
                onClick={() => setCommentsOpen((open) => !open)}
                aria-expanded={commentsOpen}
                className="rounded-full !text-gray-300 hover:!text-indigo-400"
              >
                <MessageCircle className="w-5 h-5" />
                <span className="text-sm">评论 ({comments.length})</span>
              </Button>
            </div>

            {commentsOpen && (
              <div className="mt-4 border-t border-gray-800 pt-4">
                <h3 className="font-semibold mb-3">评论</h3>
                <div className="flex gap-2 mb-4">
                  <input
                    value={commentText}
                    onChange={(e) => setCommentText(e.target.value)}
                    onKeyDown={(e) => { if (e.key === 'Enter') handleAddComment(); }}
                    placeholder="写下你的评论..."
                    className="flex-1 px-3 py-2 rounded-lg bg-gray-800 border border-gray-700 text-sm text-white placeholder-gray-500 focus:outline-none focus:border-indigo-500"
                  />
                  <Button variant="primary" size="sm" onClick={handleAddComment} disabled={!commentText.trim()}>
                    发布
                  </Button>
                </div>
                <div className="space-y-3 max-h-56 overflow-y-auto">
                  {comments.length === 0 && <p className="text-sm text-gray-400">还没有评论，来抢沙发吧。</p>}
                  {comments.map((comment) => (
                    <div key={comment.id} className="p-2 rounded-lg bg-gray-800/60">
                      <div className="flex justify-between text-xs text-gray-300">
                        <span>{comment.author}</span>
                        <span>{new Date(comment.createdAt).toLocaleDateString()}</span>
                      </div>
                      <p className="text-sm text-gray-200 mt-1 whitespace-pre-wrap">{comment.content}</p>
                    </div>
                  ))}
                </div>
              </div>
            )}
          </div>
        </div>

        {/* 视频列表 */}
        <div className="lg:w-1/3 lg:max-h-[calc(100vh-80px)] lg:overflow-y-auto border-l border-gray-800">
          {/* 分类筛选 */}
          <StickyToolbar label="视频分类筛选" inverted className="p-3">
            <div className="flex flex-wrap gap-2">
              {categories.map(cat => (
                <Button
                  key={cat}
                  variant={selectedCategory === cat ? 'primary' : 'ghost'}
                  size="xs"
                  onClick={() => setSelectedCategory(cat)}
                  className={`rounded-full ${
                    selectedCategory === cat ? '' : '!bg-gray-800 !text-gray-300 hover:!bg-gray-700'
                  }`}
                >
                  {cat}
                </Button>
              ))}
            </div>
          </StickyToolbar>

          {/* 视频列表 */}
          <div className="divide-y divide-gray-800">
            {filteredVideos.map(video => (
              <Button
                key={video.id}
                variant="ghost"
                onClick={() => selectVideo(video)}
                className={`!w-full !h-auto !p-3 !justify-start !text-left gap-3 hover:!bg-gray-800/50 ${
                  currentVideo.id === video.id ? '!bg-gray-800' : ''
                }`}
              >
                {/* 缩略图 */}
                <div className="relative w-28 h-16 flex-shrink-0 rounded-lg overflow-hidden">
                  <img
                    src={video.thumbnail}
                    alt={video.title}
                    className="w-full h-full object-cover"
                  />
                  <div className="absolute bottom-1 right-1 bg-black/70 px-1 rounded text-xs">
                    {video.duration}
                  </div>
                  {currentVideo.id === video.id && isPlaying && (
                    <div className="absolute inset-0 flex items-center justify-center bg-black/30">
                      <div className="w-6 h-6 bg-white/90 rounded-full flex items-center justify-center">
                        <Pause className="w-3 h-3 text-gray-800" />
                      </div>
                    </div>
                  )}
                </div>

                {/* 信息 */}
                <div className="flex-1 min-w-0">
                  <h3 className={`text-sm font-medium line-clamp-2 ${
                    currentVideo.id === video.id ? 'text-indigo-400' : 'text-white'
                  }`}>
                    {video.title}
                  </h3>
                  <p className="text-xs text-gray-400 mt-1">{video.titleZh}</p>
                  <div className="flex items-center gap-2 mt-1">
                    <span className="text-xs text-gray-400">{formatViews(video.views)}</span>
                    <span className="text-gray-300">•</span>
                    <span className="text-xs px-1.5 py-0.5 bg-gray-800 text-gray-300 rounded">
                      {video.category}
                    </span>
                  </div>
                </div>
              </Button>
            ))}
          </div>
        </div>
      </PageContainer>

      <ShareSheet
        open={shareOpen}
        onClose={() => setShareOpen(false)}
        title={currentVideo.title}
        description={currentVideo.description}
        url={`${window.location.origin}/video-learning?video=${encodeURIComponent(currentVideo.id)}`}
      />
    </div>
  );
};

export default VideoLearningPage;
