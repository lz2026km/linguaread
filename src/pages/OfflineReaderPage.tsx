import PageContainer from '../components/ui/PageContainer';
import PageHeader from '../components/ui/PageHeader';
import Button from '../components/ui/Button';
import React, { useCallback, useEffect, useState } from 'react';
import { useParams, useSearchParams } from 'react-router-dom';
import { WifiOff, BookOpen, Trash2, Save } from 'lucide-react';
import Header from '../components/Header';
import {
  getAllCachedArticles,
  getCachedArticle,
  removeCachedArticle,
  cacheReadingProgress,
  getCachedReadingProgress,
  type ReadingProgress,
} from '../services/cache/articleCache';
import type { ArticleRecord } from '../services/cache/idb';
import { getSyncQueue, getSyncStatus, forceSyncNow } from '../services/offline/syncManager';

const OfflineReaderPage: React.FC = () => {
  const [params] = useSearchParams();
  const { id: pathId } = useParams<{ id: string }>();
  const requestedId = params.get('id') || pathId || '';
  const [articles, setArticles] = useState<ArticleRecord[]>([]);
  const [active, setActive] = useState<ArticleRecord | null>(null);
  const [progress, setProgress] = useState<ReadingProgress | null>(null);
  const [notice, setNotice] = useState('');
  const [syncQueueSize, setSyncQueueSize] = useState(() => getSyncQueue().length);
  const syncStatus = getSyncStatus();

  const refresh = useCallback(async () => {
    try {
      const all = await getAllCachedArticles();
      setArticles(all);
      if (requestedId) {
        const found = await getCachedArticle(requestedId);
        if (found) {
          setActive(found);
          const saved = await getCachedReadingProgress(requestedId);
          if (saved) setProgress(saved);
        }
      }
      setNotice('');
    } catch {
      setNotice('离线缓存不可用（IndexedDB 初始化失败）');
    }
  }, [requestedId]);

  useEffect(() => { void refresh(); }, [refresh]);

  const selectArticle = async (article: ArticleRecord) => {
    setActive(article);
    try {
      const saved = await getCachedReadingProgress(article.id);
      setProgress(saved ?? null);
    } catch {
      setProgress(null);
    }
  };

  const saveProgress = async (percentage: number) => {
    if (!active) return;
    try {
      await cacheReadingProgress(active.id, {
        scrollPosition: Math.round((percentage / 100) * 1000),
        readPercentage: percentage,
      });
    } catch {
      setNotice('进度保存失败：离线缓存不可用，本次进度未写入');
      return;
    }
    setProgress({
      articleId: active.id,
      scrollPosition: Math.round((percentage / 100) * 1000),
      readPercentage: percentage,
      lastReadAt: Date.now(),
    });
    setNotice('阅读进度已保存到本地');
  };

  return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-900 pb-20">
      <Header showBack title="离线阅读" />
      <PageContainer width="default" className="space-y-4">
        <PageHeader title="离线阅读器" subtitle="阅读已缓存的文章与书籍，无需网络" icon={<WifiOff className="w-5 h-5 text-indigo-600" />} />

        {notice && <p className="rounded-lg bg-amber-50 dark:bg-amber-900/20 p-3 text-sm text-amber-700 dark:text-amber-300">{notice}</p>}

        <div className="flex items-center justify-between rounded-lg bg-white dark:bg-gray-800 p-3 text-sm border border-gray-100 dark:border-gray-700">
          <span>
            {syncQueueSize} queued changes · {syncStatus.isOnline ? 'online' : 'offline'}
            {syncStatus.failedItems > 0 ? ` · ${syncStatus.failedItems} failed` : ''}
          </span>
          <Button
            variant="outline"
            size="sm"
            onClick={async () => { await forceSyncNow(); setSyncQueueSize(getSyncQueue().length); }}
          >
            Sync now
          </Button>
        </div>

        <div className="grid md:grid-cols-[260px_1fr] gap-4">
          <aside className="bg-white dark:bg-gray-800 rounded-2xl p-3 shadow-sm border border-gray-100 dark:border-gray-700">
            <h2 className="text-sm font-semibold text-gray-800 dark:text-white mb-2 flex items-center gap-1">
              <BookOpen className="w-4 h-4" />已缓存 {articles.length} 篇
            </h2>
            <div className="space-y-2 max-h-[520px] overflow-y-auto">
              {articles.map(article => (
                <div key={article.id} className="flex items-center gap-1">
                  <Button variant="soft" size="sm" onClick={() => selectArticle(article)}
                    className={`flex-1 text-left rounded-lg p-2 text-sm ${
                      active?.id === article.id
                        ? 'bg-indigo-100 dark:bg-indigo-900/40 text-indigo-700 dark:text-indigo-300'
                        : 'hover:bg-gray-50 dark:hover:bg-gray-700 text-gray-700 dark:text-gray-200'
                    }`}>
                    <span className="block truncate">{article.titleZh || article.title}</span>
                    <span className="block text-[10px] text-gray-600 dark:text-gray-300">{article.level}</span>
                  </Button>
                  <Button variant="ghost" size="sm" aria-label="删除缓存" onClick={async () => {
                    try {
                      await removeCachedArticle(article.id);
                      if (active?.id === article.id) setActive(null);
                      await refresh();
                    } catch {
                      setNotice('删除缓存失败，请重试');
                    }
                  }} className="p-1 text-gray-600 dark:text-gray-300 hover:text-red-500">
                    <Trash2 className="w-3.5 h-3.5" />
                  </Button>
                </div>
              ))}
              {articles.length === 0 && (
                <p className="text-xs text-gray-500 py-6 text-center">暂无缓存内容，可先在文章阅读页或书籍页缓存</p>
              )}
            </div>
          </aside>

          <section className="bg-white dark:bg-gray-800 rounded-2xl p-5 shadow-sm border border-gray-100 dark:border-gray-700 min-h-[420px]">
            {active ? (
              <>
                <h2 className="text-xl font-bold text-gray-900 dark:text-white">{active.titleZh || active.title}</h2>
                <p className="text-xs text-gray-500 mt-1">{active.title}</p>
                {progress && (
                  <p className="mt-2 text-xs text-green-600">上次读到 {progress.readPercentage}%</p>
                )}
                <article className="mt-4 prose dark:prose-invert max-w-none whitespace-pre-wrap text-sm leading-relaxed text-gray-800 dark:text-gray-200">
                  {active.content}
                </article>
                <div className="mt-6 flex items-center gap-3">
                  <Button variant="ghost" size="sm" onClick={() => void saveProgress(Math.min(100, (progress?.readPercentage ?? 0) + 25))}
                    className="flex items-center gap-1 px-3 py-2 rounded-lg bg-indigo-600 text-white text-sm">
                    <Save className="w-4 h-4" />记录进度 +25%
                  </Button>
                  <span className="text-xs text-gray-500">进度保存在 IndexedDB</span>
                </div>
              </>
            ) : (
              <div className="flex flex-col items-center justify-center h-full text-gray-600 dark:text-gray-300">
                <BookOpen className="w-12 h-12 mb-3" />
                <p className="text-sm">选择左侧已缓存内容开始离线阅读</p>
              </div>
            )}
          </section>
        </div>
      </PageContainer>
    </div>
  );
};

export default OfflineReaderPage;
