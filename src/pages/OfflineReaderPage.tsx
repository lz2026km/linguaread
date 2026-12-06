import PageContainer from '../components/ui/PageContainer';
import PageHeader from '../components/ui/PageHeader';
import Button from '../components/ui/Button';
import React, { useCallback, useEffect, useState } from 'react';
import { useParams, useSearchParams } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import { WifiOff, BookOpen, Trash2, Save, Maximize, Minimize } from 'lucide-react';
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
import {
  getSyncStatus,
  forceSyncNow,
  getQueueItems,
  retryItem,
  removeItem,
  onSyncStatusChange,
  type SyncItem,
  type SyncStatus,
} from '../services/offline/syncManager';
import useFullscreen from '../hooks/useFullscreen';

const OfflineReaderPage: React.FC = () => {
  const { t } = useTranslation();
  const { isFullscreen, toggle: toggleFullscreen, isSupported: fullscreenSupported } = useFullscreen();
  const [params] = useSearchParams();
  const { id: pathId } = useParams<{ id: string }>();
  const requestedId = params.get('id') || pathId || '';
  const [articles, setArticles] = useState<ArticleRecord[]>([]);
  const [active, setActive] = useState<ArticleRecord | null>(null);
  const [progress, setProgress] = useState<ReadingProgress | null>(null);
  const [notice, setNotice] = useState('');
  const [syncQueue, setSyncQueue] = useState<SyncItem[]>(() => getQueueItems());
  const [syncStatus, setSyncStatus] = useState<SyncStatus>(() => getSyncStatus());

  useEffect(() => {
    setSyncQueue(getQueueItems());
    setSyncStatus(getSyncStatus());
    return onSyncStatusChange((status) => {
      setSyncStatus(status);
      setSyncQueue(getQueueItems());
    });
  }, []);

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
      setNotice(t('offline.cacheUnavailable', '离线缓存不可用（IndexedDB 初始化失败）'));
    }
  }, [requestedId, t]);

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
      setNotice(t('offline.progressSaveFailed', '进度保存失败：离线缓存不可用，本次进度未写入'));
      return;
    }
    setProgress({
      articleId: active.id,
      scrollPosition: Math.round((percentage / 100) * 1000),
      readPercentage: percentage,
      lastReadAt: Date.now(),
    });
    setNotice(t('offline.progressSaved', '阅读进度已保存到本地'));
  };

  return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-900 pb-20">
      <Header showBack title={t('offline.title', '离线阅读')} />
      <PageContainer width="default" className="space-y-4">
        <PageHeader
          title={t('offline.readerTitle', '离线阅读器')}
          subtitle={t('offline.readerSubtitle', '阅读已缓存的文章与书籍，无需网络')}
          icon={<WifiOff className="w-5 h-5 text-indigo-600" />}
          actions={fullscreenSupported ? (
            <Button variant="outline" size="sm"
              onClick={() => void toggleFullscreen()}
              icon={isFullscreen ? <Minimize className="w-4 h-4" /> : <Maximize className="w-4 h-4" />}
              aria-label={isFullscreen ? t('offline.exitFullscreen', '退出全屏') : t('offline.fullscreen', '全屏阅读')}
            >
              {isFullscreen ? t('offline.exitFullscreen', '退出全屏') : t('offline.fullscreen', '全屏阅读')}
            </Button>
          ) : undefined}
        />

        {notice && <p className="rounded-lg bg-amber-50 dark:bg-amber-900/20 p-3 text-sm text-amber-700 dark:text-amber-300">{notice}</p>}

        <div className="rounded-lg bg-white dark:bg-gray-800 p-3 text-sm border border-gray-100 dark:border-gray-700 space-y-2">
          <div className="flex items-center justify-between">
            <span>
              {t('offline.syncSummary', '待同步 {{n}} 项 · {{state}}', {
                n: syncQueue.length,
                state: syncStatus.isOnline ? t('offline.online', '在线') : t('offline.offline', '离线'),
              })}
              {syncStatus.failedItems > 0 ? ` · ${t('offline.failedCount', '{{n}} 项失败', { n: syncStatus.failedItems })}` : ''}
            </span>
            <Button
              variant="outline"
              size="sm"
              onClick={async () => {
                try {
                  await forceSyncNow();
                } catch {
                  setNotice(t('offline.syncFailed', '同步失败，请稍后重试'));
                } finally {
                  setSyncQueue(getQueueItems());
                }
              }}
            >
              {t('offline.syncNow', '立即同步')}
            </Button>
          </div>
          {syncQueue.length > 0 && (
            <ul className="space-y-1" aria-label={t('offline.queueAria', '待同步项目')}>
              {syncQueue.map(item => (
                <li key={item.id} className="flex items-center justify-between gap-2 rounded bg-gray-50 dark:bg-gray-900/50 p-2 text-xs">
                  <span className="min-w-0 truncate">
                    {item.action} · {item.endpoint}
                    {item.retries > 0 ? ` · ${t('offline.retries', '重试 {{n}} 次', { n: item.retries })}` : ''}
                    {item.lastError ? ` · ${item.lastError}` : ''}
                  </span>
                  <span className="flex flex-shrink-0 gap-1">
                    <Button variant="ghost" size="sm" className="!px-2 !text-indigo-600"
                      aria-label={t('offline.retryAria', '重试此项')}
                      onClick={() => { retryItem(item.id); setSyncQueue(getQueueItems()); }}>
                      {t('offline.retry', '重试')}
                    </Button>
                    <Button variant="ghost" size="sm" className="!px-2 !text-red-500"
                      aria-label={t('offline.removeAria', '移除此项')}
                      onClick={() => { removeItem(item.id); setSyncQueue(getQueueItems()); }}>
                      {t('offline.remove', '移除')}
                    </Button>
                  </span>
                </li>
              ))}
            </ul>
          )}
        </div>

        <div className="grid md:grid-cols-[260px_1fr] gap-4">
          <aside className="bg-white dark:bg-gray-800 rounded-2xl p-3 shadow-sm border border-gray-100 dark:border-gray-700">
            <h2 className="text-sm font-semibold text-gray-800 dark:text-white mb-2 flex items-center gap-1">
              <BookOpen className="w-4 h-4" />{t('offline.cachedCount', '已缓存 {{n}} 篇', { n: articles.length })}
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
                  <Button variant="ghost" size="sm" aria-label={t('offline.deleteCacheAria', '删除缓存')} onClick={async () => {
                    try {
                      await removeCachedArticle(article.id);
                      if (active?.id === article.id) setActive(null);
                      await refresh();
                    } catch {
                      setNotice(t('offline.deleteCacheFailed', '删除缓存失败，请重试'));
                    }
                  }} className="p-1 text-gray-600 dark:text-gray-300 hover:text-red-500">
                    <Trash2 className="w-3.5 h-3.5" />
                  </Button>
                </div>
              ))}
              {articles.length === 0 && (
                <p className="text-xs text-gray-500 py-6 text-center">{t('offline.emptyCache', '暂无缓存内容，可先在文章阅读页或书籍页缓存')}</p>
              )}
            </div>
          </aside>

          <section className="bg-white dark:bg-gray-800 rounded-2xl p-5 shadow-sm border border-gray-100 dark:border-gray-700 min-h-[420px]">
            {active ? (
              <>
                <h2 className="text-xl font-bold text-gray-900 dark:text-white">{active.titleZh || active.title}</h2>
                <p className="text-xs text-gray-500 mt-1">{active.title}</p>
                {progress && (
                  <p className="mt-2 text-xs text-green-600">{t('offline.lastRead', '上次读到 {{n}}%', { n: progress.readPercentage })}</p>
                )}
                <article className="mt-4 prose dark:prose-invert max-w-none whitespace-pre-wrap text-sm leading-relaxed text-gray-800 dark:text-gray-200">
                  {active.content}
                </article>
                <div className="mt-6 flex items-center gap-3">
                  <Button variant="ghost" size="sm" onClick={() => void saveProgress(Math.min(100, (progress?.readPercentage ?? 0) + 25))}
                    className="flex items-center gap-1 px-3 py-2 rounded-lg bg-indigo-600 text-white dark:text-white text-sm">
                    <Save className="w-4 h-4" />{t('offline.recordProgress', '记录进度 +25%')}
                  </Button>
                  <span className="text-xs text-gray-500">{t('offline.progressStored', '进度保存在 IndexedDB')}</span>
                </div>
              </>
            ) : (
              <div className="flex flex-col items-center justify-center h-full text-gray-600 dark:text-gray-300">
                <BookOpen className="w-12 h-12 mb-3" />
                <p className="text-sm">{t('offline.selectHint', '选择左侧已缓存内容开始离线阅读')}</p>
              </div>
            )}
          </section>
        </div>
      </PageContainer>
    </div>
  );
};

export default OfflineReaderPage;
