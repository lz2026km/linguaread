import React, { useState, useCallback, useEffect } from 'react';
import { useTranslation } from 'react-i18next';
import {
  Database,
  Trash2,
  Download,
  Upload,
  HardDrive,
  AlertTriangle,
  Check,
} from 'lucide-react';
import ConfirmDialog from '../ui/ConfirmDialog';
import Button from '../ui/Button';


interface CacheSettingsProps {
  onClearArticleCache?: () => void;
  onClearAudioCache?: () => void;
  onClearAllData?: () => void;
  onExportData?: () => void;
  onImportData?: (json: string) => void;
}

export default function CacheSettings({
  onClearArticleCache,
  onClearAudioCache,
  onClearAllData,
  onExportData,
  onImportData,
}: CacheSettingsProps) {
  const { t } = useTranslation();
  const [cacheSize, setCacheSize] = useState(() => t('settings.cache.calculating', '计算中...'));
  const [showClearAllConfirm, setShowClearAllConfirm] = useState(false);
  const [cleared, setCleared] = useState<string | null>(null);

  useEffect(() => {
    const estimateSize = () => {
      let total = 0;
      for (let i = 0; i < localStorage.length; i++) {
        const key = localStorage.key(i);
        if (key && key.startsWith('linguaread_')) {
          const value = localStorage.getItem(key);
          if (value) {
            total += key.length * 2 + value.length * 2;
          }
        }
      }
      if (total < 1024) return `${total} B`;
      if (total < 1024 * 1024) return `${(total / 1024).toFixed(1)} KB`;
      return `${(total / (1024 * 1024)).toFixed(1)} MB`;
    };
    setCacheSize(estimateSize());
  }, []);

  const handleClear = useCallback(
    async (type: string, handler?: () => void) => {
      handler?.();
      setCleared(type);
      setTimeout(() => setCleared(null), 2000);
    },
    []
  );

  const handleExport = useCallback(() => {
    onExportData?.();
  }, [onExportData]);

  const handleImport = useCallback(() => {
    const input = document.createElement('input');
    input.type = 'file';
    input.accept = '.json';
    input.onchange = (e) => {
      const file = (e.target as HTMLInputElement).files?.[0];
      if (file) {
        const reader = new FileReader();
        reader.onload = (ev) => {
          const json = ev.target?.result as string;
          onImportData?.(json);
        };
        reader.readAsText(file);
      }
    };
    input.click();
  }, [onImportData]);

  const handleClearAll = useCallback(() => {
    onClearAllData?.();
    setShowClearAllConfirm(false);
  }, [onClearAllData]);

  return (
    <div className="space-y-4">
      <div className="flex items-center gap-2 mb-4">
        <Database className="w-5 h-5 text-indigo-500" />
        <h3 className="text-lg font-semibold text-gray-900 dark:text-white">
          {t('settings.cache.title', '缓存管理')}
        </h3>
      </div>

      {/* Cache Size */}
      <div className="p-4 bg-white dark:bg-gray-800 rounded-control border border-gray-200 dark:border-gray-700">
        <div className="flex items-center gap-3">
          <div className="p-2 rounded-lg bg-indigo-50 dark:bg-indigo-900/20">
            <HardDrive className="w-4 h-4 text-indigo-500" />
          </div>
          <div>
            <p className="text-sm font-medium text-gray-900 dark:text-white">{t('settings.cache.cacheSize', '缓存大小')}</p>
            <p className="text-xs text-text-muted">
              {t('settings.cache.estimated', '预计占用空间：{{size}}', { size: cacheSize })}
            </p>
          </div>
        </div>
      </div>

      {/* Clear Article Cache */}
      <div className="p-4 bg-white dark:bg-gray-800 rounded-control border border-gray-200 dark:border-gray-700">
        <div className="flex items-center justify-between">
          <div>
            <p className="text-sm font-medium text-gray-900 dark:text-white">
              {t('settings.cache.articleCache', '文章缓存')}
            </p>
            <p className="text-xs text-text-muted">
              {t('settings.cache.articleCacheDesc', '清除已缓存的文章数据')}
            </p>
          </div>
          <Button variant="ghost"
            onClick={() => handleClear('article', onClearArticleCache)}
            className={`px-3 py-1.5 text-xs font-medium rounded-lg transition-colors ${
              cleared === 'article'
                ? 'bg-green-100 text-green-600 dark:bg-green-900/30 dark:text-green-400'
                : 'bg-gray-100 dark:bg-gray-700 text-gray-600 dark:text-text-muted hover:bg-gray-200 dark:hover:bg-gray-600'
            }`}
          >
            {cleared === 'article' ? (
              <span className="flex items-center gap-1">
                <Check className="w-3 h-3" /> {t('settings.cache.cleared', '已清除')}
              </span>
            ) : (
              t('settings.cache.clear', '清除')
            )}
          </Button>
        </div>
      </div>

      {/* Clear Audio Cache */}
      <div className="p-4 bg-white dark:bg-gray-800 rounded-control border border-gray-200 dark:border-gray-700">
        <div className="flex items-center justify-between">
          <div>
            <p className="text-sm font-medium text-gray-900 dark:text-white">{t('settings.cache.audioCache', '音频缓存')}</p>
            <p className="text-xs text-text-muted">
              {t('settings.cache.audioCacheDesc', '清除已缓存的音频文件')}
            </p>
          </div>
          <Button variant="ghost"
            onClick={() => handleClear('audio', onClearAudioCache)}
            className={`px-3 py-1.5 text-xs font-medium rounded-lg transition-colors ${
              cleared === 'audio'
                ? 'bg-green-100 text-green-600 dark:bg-green-900/30 dark:text-green-400'
                : 'bg-gray-100 dark:bg-gray-700 text-gray-600 dark:text-text-muted hover:bg-gray-200 dark:hover:bg-gray-600'
            }`}
          >
            {cleared === 'audio' ? (
              <span className="flex items-center gap-1">
                <Check className="w-3 h-3" /> {t('settings.cache.cleared', '已清除')}
              </span>
            ) : (
              t('settings.cache.clear', '清除')
            )}
          </Button>
        </div>
      </div>

      {/* Export / Import */}
      <div className="p-4 bg-white dark:bg-gray-800 rounded-control border border-gray-200 dark:border-gray-700 space-y-3">
        <p className="text-sm font-medium text-gray-900 dark:text-white">{t('settings.cache.dataManagement', '数据管理')}</p>
        <div className="flex gap-3">
          <Button variant="ghost"
            onClick={handleExport}
            className="flex-1 flex items-center justify-center gap-1.5 px-3 py-2.5 text-xs font-medium text-gray-600 dark:text-text-muted bg-gray-100 dark:bg-gray-700 rounded-lg hover:bg-gray-200 dark:hover:bg-gray-600 transition-colors"
          >
            <Download className="w-3.5 h-3.5" />
            {t('settings.cache.exportData', '导出数据')}
          </Button>
          <Button variant="ghost"
            onClick={handleImport}
            className="flex-1 flex items-center justify-center gap-1.5 px-3 py-2.5 text-xs font-medium text-gray-600 dark:text-text-muted bg-gray-100 dark:bg-gray-700 rounded-lg hover:bg-gray-200 dark:hover:bg-gray-600 transition-colors"
          >
            <Upload className="w-3.5 h-3.5" />
            {t('settings.cache.importData', '导入数据')}
          </Button>
        </div>
      </div>

      {/* Clear All */}
      <div className="p-4 bg-red-50 dark:bg-red-900/10 rounded-control border border-red-200 dark:border-red-800/30">
        <div className="flex items-start gap-3">
          <AlertTriangle className="w-5 h-5 text-red-500 shrink-0 mt-0.5" />
          <div className="flex-1">
            <p className="text-sm font-medium text-red-700 dark:text-red-400">
              {t('settings.data.dangerZone', '危险区域')}
            </p>
            <p className="text-xs text-red-600/70 dark:text-red-400/70 mt-0.5">
              {t('settings.cache.dangerDesc', '这将永久删除你的所有数据，包括学习进度、书签和笔记。')}
            </p>
            <Button variant="danger"
              onClick={() => setShowClearAllConfirm(true)}
              className="mt-3 flex items-center gap-1.5 px-3 py-2 text-xs font-medium text-white bg-red-500 hover:bg-red-600 rounded-lg transition-colors"
            >
              <Trash2 className="w-3.5 h-3.5" />
              {t('settings.cache.clearAllData', '清除所有数据')}
            </Button>
          </div>
        </div>
      </div>

      <ConfirmDialog
        open={showClearAllConfirm}
        onOpenChange={setShowClearAllConfirm}
        title={t('settings.cache.clearAllTitle', '确定清除所有数据？')}
        description={t('settings.cache.clearAllDesc', '此操作无法撤销，你的阅读进度、书签、笔记和设置将被永久删除。')}
        onConfirm={handleClearAll}
        confirmText={t('settings.cache.deleteEverything', '删除全部')}
        variant="danger"
      />
    </div>
  );
}
