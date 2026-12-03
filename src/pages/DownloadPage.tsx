import React, { useState, useEffect, useCallback } from 'react';
import { useTranslation } from 'react-i18next';
import { Download, Trash2, Wifi, WifiOff, CheckCircle, FileText, BookOpen, Clock, HardDrive, Database, RefreshCw, CloudOff, Package, Lightbulb } from 'lucide-react';
import Header from '../components/Header';
import PageContainer from '../components/ui/PageContainer';
import PageHeader from '../components/ui/PageHeader';
import Button from '../components/ui/Button';
import EmptyState from '../components/ui/EmptyState';
import Skeleton from '../components/skeletons/Skeleton';
import { getDownloadBooks, deleteDownloadBook, BookDownload, getAvailableBooks, addDownloadBook } from '../utils/storage';
import { useNavigate } from 'react-router-dom';
import { useToast } from '../components/ui/useToast';
import { downloadBlob } from '../services/dataExport';
import { getCacheStats, clearAllCache } from '../services/cache/articleCache';
import {
  getSyncStatus,
  onSyncStatusChange,
  forceSyncNow,
  getQueueItems,
  retryItem,
  removeItem,
  type SyncItem,
} from '../services/offline/syncManager';
import { getAssetLoader } from '../services/cdn/assetLoader';
import { useNetworkState } from '../hooks/useNetworkState';

type CacheStats = Awaited<ReturnType<typeof getCacheStats>>;
type SyncStatus = ReturnType<typeof getSyncStatus>;
type AssetStats = ReturnType<ReturnType<typeof getAssetLoader>['getStats']>;

const CORE_ASSET_PATHS = ['/', '/articles', '/courses', '/new-words'];

const DownloadPage: React.FC = () => {
  const { t } = useTranslation();
  const navigate = useNavigate();
  const { toast } = useToast();
  const { isOnline, effectiveType, saveData } = useNetworkState();
  const [downloadedBooks, setDownloadedBooks] = useState<BookDownload[]>([]);
  const [availableBooks, setAvailableBooks] = useState<BookDownload[]>([]);
  const [activeTab, setActiveTab] = useState<'downloaded' | 'available'>('downloaded');
  const [downloadingId, setDownloadingId] = useState<string | null>(null);
  const [cacheStats, setCacheStats] = useState<CacheStats | null>(null);
  const [cacheError, setCacheError] = useState(false);
  const [cacheMessage, setCacheMessage] = useState('');
  const [isClearingCache, setIsClearingCache] = useState(false);
  const [syncStatus, setSyncStatus] = useState<SyncStatus | null>(null);
  const [syncQueue, setSyncQueue] = useState<SyncItem[]>(() => getQueueItems());
  const [syncError, setSyncError] = useState(false);
  const [isSyncingNow, setIsSyncingNow] = useState(false);
  const [syncMessage, setSyncMessage] = useState('');

  const [assetStats, setAssetStats] = useState<AssetStats | null>(null);
  const [assetError, setAssetError] = useState(false);
  const [assetMessage, setAssetMessage] = useState('');
  const [isPreloading, setIsPreloading] = useState(false);

  const loadCacheStats = useCallback(async () => {
    try {
      const stats = await getCacheStats();
      setCacheStats(stats);
      setCacheError(false);
    } catch (error) {
      console.error('[Download] Cache stats unavailable:', error);
      setCacheStats(null);
      setCacheError(true);
    }
  }, []);

  const loadAssetStats = useCallback(() => {
    try {
      setAssetStats(getAssetLoader().getStats());
      setAssetError(false);
    } catch (error) {
      console.error('[Download] Asset stats unavailable:', error);
      setAssetStats(null);
      setAssetError(true);
    }
  }, []);

  useEffect(() => {
    // 加载已下载的书籍（网络状态由 useNetworkState 统一订阅）
    setDownloadedBooks(getDownloadBooks());
    setAvailableBooks(getAvailableBooks());
  }, []);

  // 加载缓存统计并订阅离线同步状态
  useEffect(() => {
    loadCacheStats();
    loadAssetStats();

    try {
      setSyncStatus(getSyncStatus());
      setSyncQueue(getQueueItems());
      const unsubscribe = onSyncStatusChange((status) => {
        setSyncStatus(status);
        setSyncQueue(getQueueItems());
        setSyncError(false);
      });
      return () => unsubscribe();
    } catch (error) {
      console.error('[Download] Sync status unavailable:', error);
      setSyncError(true);
      return undefined;
    }
  }, [loadCacheStats, loadAssetStats]);

  // 处理下载：优先获取真实文件；没有下载地址时生成真实的 JSON 副本文件
  const handleDownload = async (book: BookDownload) => {
    if (!isOnline) {
      toast({ description: t('download.offlineNoDownload', '当前处于离线状态，无法下载'), variant: 'warning' });
      return;
    }

    setDownloadingId(book.id);
    try {
      let blob: Blob;
      if (book.url) {
        const response = await fetch(book.url);
        if (!response.ok) throw new Error(`HTTP ${response.status}`);
        blob = await response.blob();
      } else {
        // The bundled catalog has no hosted file: save an honest JSON copy
        // containing the book metadata instead of pretending to download a book.
        const content = {
          title: book.title,
          author: book.author,
          description: book.description,
          category: book.category,
          note: 'Offline metadata copy — full text is not bundled in this demo.',
          savedAt: new Date().toISOString(),
        };
        blob = new Blob([JSON.stringify(content, null, 2)], { type: 'application/json' });
      }
      downloadBlob(blob, `${book.title.replace(/[^\w\u4e00-\u9fa5-]+/g, '_')}.${book.url ? 'pdf' : 'json'}`);
      addDownloadBook({ ...book, url: book.url, fileSize: book.fileSize });
      setDownloadedBooks(getDownloadBooks());
      toast({ description: book.url ? t('download.downloadComplete', '下载完成') : t('download.savedJsonCopy', '已保存离线副本 (JSON)'), variant: 'success' });
    } catch (error) {
      toast({
        description: t('download.downloadFailed', '下载失败：{{error}}', { error: error instanceof Error ? error.message : t('download.tryLater', '请稍后重试') }),
        variant: 'error',
      });
    } finally {
      setDownloadingId(null);
    }
  };

  // 处理删除
  const handleDelete = (bookId: string) => {
    if (confirm(t('download.confirmDeleteOne', '确定要删除这本书吗？'))) {
      const updated = downloadedBooks.filter(b => b.id !== bookId);
      setDownloadedBooks(updated);
      deleteDownloadBook(bookId);
    }
  };

  // 清除文章缓存
  const handleClearCache = async () => {
    if (!confirm(t('download.confirmClearCache', '确定要清除文章缓存吗？清除后离线内容需要重新缓存。'))) return;
    setIsClearingCache(true);
    setCacheMessage('');
    try {
      await clearAllCache();
      await loadCacheStats();
      setCacheMessage(t('download.cacheCleared', '缓存已清除'));
    } catch (error) {
      console.error('[Download] Cache clear failed:', error);
      setCacheError(true);
      setCacheMessage(t('download.cacheUnavailable', '缓存服务暂不可用'));
    } finally {
      setIsClearingCache(false);
    }
  };

  // 立即同步离线变更
  const handleForceSync = async () => {
    if (!isOnline) {
      setSyncMessage('当前离线，无法同步');
      return;
    }
    setIsSyncingNow(true);
    setSyncMessage('');
    try {
      await forceSyncNow();
      setSyncStatus(getSyncStatus());
      setSyncQueue(getQueueItems());
      setSyncMessage('同步已完成');
    } catch (error) {
      console.error('[Download] Force sync failed:', error);
      setSyncError(true);
      setSyncMessage('同步服务暂不可用');
    } finally {
      setIsSyncingNow(false);
    }
  };

  // 预加载核心资源
  const handlePreloadAssets = async () => {
    setIsPreloading(true);
    setAssetMessage('');
    try {
      const loader = getAssetLoader();
      const results = await loader.prefetchMultiple(CORE_ASSET_PATHS, {
        priority: 'low',
        timeout: 8000,
        retries: 1,
      });
      const okCount = results.filter(Boolean).length;
      setAssetStats(loader.getStats());
      setAssetError(false);
      setAssetMessage(`预加载完成：${okCount}/${results.length} 项可用`);
    } catch (error) {
      console.error('[Download] Asset preload failed:', error);
      setAssetError(true);
      setAssetMessage('资源加载服务不可用');
    } finally {
      setIsPreloading(false);
    }
  };

  // 计算总下载大小（模拟）
  const totalDownloadSize = downloadedBooks.reduce((acc, book) => {
    const size = parseFloat(book.fileSize || '0');
    return acc + size;
  }, 0);

  return (
    <div className="min-h-screen bg-gradient-to-b from-indigo-50/50 to-white dark:from-gray-900 dark:to-gray-800">
      <Header showBack title={t('download.title', '下载管理')} />
      <PageContainer width="default">
        <PageHeader title={t('download.heading', '下载管理')} subtitle={t('download.subtitle', '离线内容一键管理')} icon={<Download />} />
        {/* 网络状态提示 */}
        <div className={`flex items-center justify-center gap-2 py-3 px-4 rounded-xl mb-6 ${
          isOnline
            ? 'bg-green-50 text-green-600 dark:bg-green-900/20 dark:text-green-400'
            : 'bg-amber-50 text-amber-600 dark:bg-amber-900/20 dark:text-amber-400'
        }`}>
          {isOnline ? (
            <>
              <Wifi className="w-4 h-4" />
              <span className="text-sm font-medium">{t('download.online', '在线模式 - 可下载内容')}</span>
              {effectiveType && (
                <span className="text-xs opacity-80">({effectiveType}{saveData ? ' · 省流' : ''})</span>
              )}
            </>
          ) : (
            <>
              <WifiOff className="w-4 h-4" />
              <span className="text-sm font-medium">{t('download.offline', '离线模式 - 可阅读已下载内容')}</span>
            </>
          )}
        </div>

        {/* 存储信息 */}
        <div className="bg-white dark:bg-gray-800 rounded-2xl p-4 shadow-sm border border-gray-100 dark:border-gray-700 mb-6">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2">
              <HardDrive className="w-5 h-5 text-indigo-500" />
              <span className="font-medium text-gray-800 dark:text-gray-100">本地存储</span>
            </div>
            <div className="text-right">
              <p className="text-sm text-gray-500 dark:text-gray-300">
                已下载 <span className="font-bold text-indigo-600 dark:text-indigo-400">{downloadedBooks.length}</span> 本书
              </p>
              <p className="text-xs text-gray-600 dark:text-gray-300 dark:text-gray-500">
                共 {totalDownloadSize.toFixed(1)} MB
              </p>
            </div>
          </div>
        </div>

        {/* 文章缓存统计 */}
        <div className="bg-white dark:bg-gray-800 rounded-2xl p-4 shadow-sm border border-gray-100 dark:border-gray-700 mb-6">
          <div className="flex items-center justify-between mb-3">
            <div className="flex items-center gap-2">
              <Database className="w-5 h-5 text-indigo-500" />
              <span className="font-medium text-gray-800 dark:text-gray-100">文章缓存</span>
            </div>
            <Button onClick={handleClearCache} disabled={isClearingCache} variant="outline" size="sm" className="!text-red-500 !border-red-200 dark:!border-red-800 hover:!bg-red-50 dark:hover:!bg-red-900/20" icon={<Trash2 className="w-3.5 h-3.5" />}>
              {isClearingCache ? t('download.clearing', '清除中...') : t('download.clearCache', '清除缓存')}
            </Button>
          </div>
          {cacheError ? (
            <p className="text-sm text-amber-600 dark:text-amber-400">缓存服务暂不可用</p>
          ) : cacheStats ? (
            <>
              <div className="grid grid-cols-2 md:grid-cols-3 xl:grid-cols-4 2xl:grid-cols-6 gap-3">
                <div className="rounded-xl bg-gray-50 dark:bg-gray-900/50 p-3">
                  <p className="text-xs text-gray-500 dark:text-gray-300 mb-1">已缓存文章</p>
                  <p className="text-lg font-bold text-gray-800 dark:text-gray-100">{cacheStats.articleCount} 篇</p>
                </div>
                <div className="rounded-xl bg-gray-50 dark:bg-gray-900/50 p-3">
                  <p className="text-xs text-gray-500 dark:text-gray-300 mb-1">占用空间</p>
                  <p className="text-lg font-bold text-gray-800 dark:text-gray-100">{cacheStats.totalSizeEstimate}</p>
                </div>
              </div>
              {cacheStats.newestCache && (
                <p className="text-xs text-gray-600 dark:text-gray-300 dark:text-gray-500 mt-2">
                  最近缓存：{new Date(cacheStats.newestCache).toLocaleString()}
                </p>
              )}
            </>
          ) : (
            <div className="grid grid-cols-2 md:grid-cols-3 xl:grid-cols-4 2xl:grid-cols-6 gap-3" aria-busy="true"><Skeleton className="h-14 w-full rounded-xl" /><Skeleton className="h-14 w-full rounded-xl" /></div>
          )}
          {cacheMessage && (
            <p className="text-xs text-green-600 dark:text-green-400 mt-2" role="status" aria-live="polite">{cacheMessage}</p>
          )}
        </div>

        {/* 资源加载 */}
        <div className="bg-white dark:bg-gray-800 rounded-2xl p-4 shadow-sm border border-gray-100 dark:border-gray-700 mb-6">
          <div className="flex items-center justify-between mb-3">
            <div className="flex items-center gap-2">
              <Package className="w-5 h-5 text-indigo-500" />
              <span className="font-medium text-gray-800 dark:text-gray-100">资源加载</span>
            </div>
            <Button variant="ghost" onClick={handlePreloadAssets} disabled={isPreloading} size="sm" icon={<RefreshCw className={`w-3.5 h-3.5 ${isPreloading ? 'animate-spin' : ''}`} />}>
              {isPreloading ? t('download.preloading', '预加载中...') : t('download.preload', '预加载核心资源')}
            </Button>
          </div>
          {assetError ? (
            <p className="text-sm text-amber-600 dark:text-amber-400">资源加载服务不可用</p>
          ) : assetStats ? (
            <div className="grid grid-cols-3 md:grid-cols-4 xl:grid-cols-6 2xl:grid-cols-8 gap-3">
              <div className="rounded-xl bg-gray-50 dark:bg-gray-900/50 p-3">
                <p className="text-xs text-gray-500 dark:text-gray-300 mb-1">已缓存资源</p>
                <p className="text-lg font-bold text-gray-800 dark:text-gray-100">{assetStats.total} 项</p>
              </div>
              <div className="rounded-xl bg-gray-50 dark:bg-gray-900/50 p-3">
                <p className="text-xs text-gray-500 dark:text-gray-300 mb-1">加载成功</p>
                <p className="text-lg font-bold text-green-600 dark:text-green-400">{assetStats.loaded} 项</p>
              </div>
              <div className="rounded-xl bg-gray-50 dark:bg-gray-900/50 p-3">
                <p className="text-xs text-gray-500 dark:text-gray-300 mb-1">加载失败</p>
                <p className={`text-lg font-bold ${
                  assetStats.failed > 0 ? 'text-red-500' : 'text-gray-800 dark:text-gray-100'
                }`}>
                  {assetStats.failed} 项
                </p>
              </div>
            </div>
          ) : (
            <div className="grid grid-cols-3 md:grid-cols-4 xl:grid-cols-6 2xl:grid-cols-8 gap-3" aria-busy="true"><Skeleton className="h-14 w-full rounded-xl" /><Skeleton className="h-14 w-full rounded-xl" /><Skeleton className="h-14 w-full rounded-xl" /></div>
          )}
          {assetMessage && (
            <p className={`text-xs mt-2 ${assetError ? 'text-amber-600 dark:text-amber-400' : 'text-green-600 dark:text-green-400'}`}>
              {assetMessage}
            </p>
          )}
        </div>

        {/* 离线同步状态 */}
        <div className="bg-white dark:bg-gray-800 rounded-2xl p-4 shadow-sm border border-gray-100 dark:border-gray-700 mb-6">
          <div className="flex items-center justify-between mb-3">
            <div className="flex items-center gap-2">
              {isOnline ? (
                <RefreshCw className="w-5 h-5 text-indigo-500" />
              ) : (
                <CloudOff className="w-5 h-5 text-amber-500" />
              )}
              <span className="font-medium text-gray-800 dark:text-gray-100">离线同步</span>
            </div>
            <Button variant="ghost" onClick={handleForceSync} disabled={isSyncingNow || !isOnline} size="sm" icon={<RefreshCw className={`w-3.5 h-3.5 ${isSyncingNow ? 'animate-spin' : ''}`} />}>
              {isSyncingNow ? t('download.syncing', '同步中...') : t('download.syncNow', '立即同步')}
            </Button>
          </div>
          {syncError ? (
            <p className="text-sm text-amber-600 dark:text-amber-400">同步服务暂不可用</p>
          ) : syncStatus ? (
            <>
              <div className="grid grid-cols-2 md:grid-cols-3 xl:grid-cols-4 2xl:grid-cols-6 gap-3">
                <div className="rounded-xl bg-gray-50 dark:bg-gray-900/50 p-3">
                  <p className="text-xs text-gray-500 dark:text-gray-300 mb-1">待同步变更</p>
                  <p className="text-lg font-bold text-gray-800 dark:text-gray-100">{syncStatus.pendingItems} 项</p>
                </div>
                <div className="rounded-xl bg-gray-50 dark:bg-gray-900/50 p-3">
                  <p className="text-xs text-gray-500 dark:text-gray-300 mb-1">同步失败</p>
                  <p className={`text-lg font-bold ${
                    syncStatus.failedItems > 0 ? 'text-red-500' : 'text-gray-800 dark:text-gray-100'
                  }`}>
                    {syncStatus.failedItems} 项
                  </p>
                </div>
              </div>
              <p className="text-xs text-gray-600 dark:text-gray-300 dark:text-gray-500 mt-2">
                状态：{syncStatus.isSyncing ? '同步中' : isOnline ? '在线' : '离线'}
                {' · '}
                最近同步：{syncStatus.lastSyncTime ? new Date(syncStatus.lastSyncTime).toLocaleString() : '暂无'}
              </p>
            </>
          ) : (
            <div className="grid grid-cols-2 md:grid-cols-3 xl:grid-cols-4 2xl:grid-cols-6 gap-3" aria-busy="true"><Skeleton className="h-14 w-full rounded-xl" /><Skeleton className="h-14 w-full rounded-xl" /></div>
          )}
          {syncQueue.length > 0 && (
            <div className="mt-3 space-y-2" aria-label={t('download.syncQueue', '待同步项目')}>
              <p className="text-xs font-medium text-gray-600 dark:text-gray-300">
                {t('download.syncQueue', '待同步项目')} ({syncQueue.length})
              </p>
              {syncQueue.map((item) => (
                <div
                  key={item.id}
                  className="flex items-center justify-between gap-2 rounded-lg bg-gray-50 dark:bg-gray-900/50 p-2 text-xs"
                >
                  <span className="min-w-0 truncate text-gray-700 dark:text-gray-200">
                    <span className="font-medium">{item.action}</span>
                    {' · '}
                    {item.endpoint}
                    {item.retries > 0 && ` · ${t('download.syncRetries', '重试 {{n}} 次', { n: item.retries })}`}
                    {item.lastError && ` · ${item.lastError}`}
                  </span>
                  <span className="flex flex-shrink-0 gap-1">
                    <Button
                      variant="ghost"
                      size="sm"
                      onClick={() => { retryItem(item.id); setSyncQueue(getQueueItems()); }}
                      aria-label={t('download.syncRetryItem', '重试此项')}
                      className="!px-2 !text-indigo-600 dark:!text-indigo-400"
                    >
                      {t('download.retry', '重试')}
                    </Button>
                    <Button
                      variant="ghost"
                      size="sm"
                      onClick={() => { removeItem(item.id); setSyncQueue(getQueueItems()); }}
                      aria-label={t('download.syncRemoveItem', '移除此项')}
                      className="!px-2 !text-red-500"
                    >
                      {t('common.delete', '删除')}
                    </Button>
                  </span>
                </div>
              ))}
            </div>
          )}
          {syncMessage && (
            <p className="text-xs text-green-600 dark:text-green-400 mt-2" role="status" aria-live="polite">{syncMessage}</p>
          )}
        </div>

        {/* Tab切换 */}
        <div className="flex bg-white dark:bg-gray-800 rounded-2xl p-1 shadow-sm border border-gray-100 dark:border-gray-700 mb-6">
          <Button onClick={() => setActiveTab('downloaded')} variant={activeTab === 'downloaded' ? 'soft' : 'ghost'} size="sm" className="flex-1 !rounded-xl">
            {t('download.downloaded', '已下载')} ({downloadedBooks.length})
          </Button>
          <Button onClick={() => setActiveTab('available')} variant={activeTab === 'available' ? 'soft' : 'ghost'} size="sm" className="flex-1 !rounded-xl">
            {t('download.available', '可下载')} ({availableBooks.length})
          </Button>
        </div>

        {/* 已下载列表 */}
        {activeTab === 'downloaded' && (
          <div>
            {downloadedBooks.length === 0 ? (
              <EmptyState
                icon={<BookOpen />}
                title={t('download.noDownloads', '暂无已下载内容')}
                description={t('download.noDownloadsHint', '去下载一些书，随时离线阅读')}
                action={{ label: t('download.goDownload', '去下载'), onClick: () => setActiveTab('available') }}
              />
            ) : (
              <div className="space-y-3">
                {downloadedBooks.map((book) => (
                  <div
                    key={book.id}
                    className="bg-white dark:bg-gray-800 rounded-xl p-4 shadow-sm border border-gray-100 dark:border-gray-700 flex items-start gap-3"
                  >
                    {/* 书籍图标 */}
                    <div className="w-12 h-16 bg-gradient-to-br from-indigo-100 to-violet-100 rounded-lg flex items-center justify-center flex-shrink-0">
                      <FileText className="w-5 h-5 text-indigo-500" />
                    </div>

                    {/* 书籍信息 */}
                    <div className="flex-1 min-w-0">
                      <h3 className="font-semibold text-gray-800 dark:text-gray-100 truncate">{book.title}</h3>
                      <p className="text-xs text-gray-600 dark:text-gray-300 dark:text-gray-500 mb-1">{book.author}</p>
                      <div className="flex items-center gap-2 text-xs text-gray-600 dark:text-gray-300 dark:text-gray-500">
                        <span className="bg-gray-100 dark:bg-gray-700 px-2 py-0.5 rounded">{book.category}</span>
                        <span>{book.fileSize}</span>
                      </div>
                      {book.downloadedAt && (
                        <p className="text-xs text-gray-600 dark:text-gray-300 dark:text-gray-500 mt-1 flex items-center gap-1">
                          <Clock className="w-3 h-3" />
                          {new Date(book.downloadedAt).toLocaleDateString()} 下载
                        </p>
                      )}
                    </div>

                    {/* 操作按钮 */}
                    <div className="flex flex-col gap-2">
                      <Button
                        onClick={() => navigate(`/offline-reader?id=${encodeURIComponent(book.id)}`)}
                        variant="ghost"
                        size="sm"
                        className="!px-2 !text-indigo-600 dark:!text-indigo-400"
                        aria-label={t('download.read', '阅读')}
                      >
                        <BookOpen className="w-4 h-4" />
                      </Button>
                      <Button onClick={() => handleDelete(book.id)} variant="ghost" size="sm" className="!px-2 !text-red-500" aria-label={t('common.delete', '删除')}><Trash2 className="w-4 h-4" /></Button>
                    </div>
                  </div>
                ))}
              </div>
            )}

            {/* 清除全部按钮 */}
            {downloadedBooks.length > 0 && (
              <Button
                onClick={() => {
                  if (confirm(t('download.confirmDeleteAll', '确定要删除所有已下载的书籍吗？'))) {
                    downloadedBooks.forEach(b => deleteDownloadBook(b.id));
                    setDownloadedBooks([]);
                  }
                }}
                variant="outline"
                fullWidth
                className="mt-4 !text-red-500 !border-red-200 dark:!border-red-800 hover:!bg-red-50 dark:hover:!bg-red-900/20"
              >
                {t('download.clearAll', '清除全部已下载')}
              </Button>
            )}
          </div>
        )}

        {/* 可下载列表 */}
        {activeTab === 'available' && (
          <div className="space-y-3">
            {availableBooks.map((book) => {
              const isDownloaded = downloadedBooks.some(d => d.title === book.title);
              const isDownloading = downloadingId === book.id;

              return (
                <div
                  key={book.id}
                  className="bg-white dark:bg-gray-800 rounded-xl p-4 shadow-sm border border-gray-100 dark:border-gray-700 flex items-start gap-3"
                >
                  {/* 书籍图标 */}
                  <div className="w-12 h-16 bg-gradient-to-br from-amber-100 to-orange-100 rounded-lg flex items-center justify-center flex-shrink-0">
                    <FileText className="w-5 h-5 text-amber-500" />
                  </div>

                  {/* 书籍信息 */}
                  <div className="flex-1 min-w-0">
                    <h3 className="font-semibold text-gray-800 dark:text-gray-100 truncate">{book.title}</h3>
                    <p className="text-xs text-gray-600 dark:text-gray-300 dark:text-gray-500 mb-1">{book.author}</p>
                    <p className="text-xs text-gray-500 dark:text-gray-300 mb-2">{book.description}</p>
                    <div className="flex items-center gap-2">
                      <span className="bg-gray-100 dark:bg-gray-700 px-2 py-0.5 rounded text-xs text-gray-500 dark:text-gray-300">
                        {book.category}
                      </span>
                      <span className="text-xs text-gray-600 dark:text-gray-300 dark:text-gray-500">{book.fileSize}</span>
                    </div>
                  </div>

                  {/* 操作按钮 */}
                  <div className="flex-shrink-0">
                    {isDownloaded ? (
                      <div className="flex items-center gap-1 text-green-500">
                        <CheckCircle className="w-4 h-4" />
                        <span className="text-xs">已下载</span>
                      </div>
                    ) : isDownloading ? (
                      <div className="flex items-center gap-1 text-indigo-500">
                        <div className="w-4 h-4 border-2 border-indigo-500 border-t-transparent rounded-full animate-spin" />
                        <span className="text-xs">下载中</span>
                      </div>
                    ) : (
                      <Button onClick={() => void handleDownload(book)} disabled={!isOnline} variant="ghost" size="sm" className="!px-2 !text-indigo-600 dark:!text-indigo-400" aria-label={book.url ? t('download.downloadBook', '下载书籍') : t('download.saveMetadata', '保存离线副本 (JSON)')}>
                        <Download className="w-4 h-4" />
                      </Button>
                    )}
                  </div>
                </div>
              );
            })}
          </div>
        )}

        {/* 离线阅读说明 */}
        <div className="mt-6 bg-indigo-50 dark:bg-indigo-900/20 rounded-xl p-4 border border-indigo-100 dark:border-indigo-800">
          <h4 className="font-medium text-indigo-800 dark:text-indigo-200 mb-2 flex items-center gap-2"><Lightbulb className="w-4 h-4" aria-hidden="true" />{t('download.offlineGuide', '离线阅读说明')}</h4>
          <ul className="text-sm text-indigo-600 dark:text-indigo-300 space-y-1">
            <li>• 下载的书籍会在本地存储，随时可阅读</li>
            <li>• 下载完成后即使离线也能继续阅读</li>
            <li>• 删除下载内容可以释放存储空间</li>
            <li>• 建议在WiFi环境下下载大文件</li>
          </ul>
        </div>
      </PageContainer>

    </div>
  );
};

export default DownloadPage;