import React, { useState, useCallback, useEffect } from 'react';
import { motion } from 'framer-motion';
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
  const [cacheSize, setCacheSize] = useState('Calculating...');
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
          Cache Management
        </h3>
      </div>

      {/* Cache Size */}
      <div className="p-4 bg-white dark:bg-gray-800 rounded-control border border-gray-200 dark:border-gray-700">
        <div className="flex items-center gap-3">
          <div className="p-2 rounded-lg bg-indigo-50 dark:bg-indigo-900/20">
            <HardDrive className="w-4 h-4 text-indigo-500" />
          </div>
          <div>
            <p className="text-sm font-medium text-gray-900 dark:text-white">Cache Size</p>
            <p className="text-xs text-text-muted">
              Estimated storage used: {cacheSize}
            </p>
          </div>
        </div>
      </div>

      {/* Clear Article Cache */}
      <div className="p-4 bg-white dark:bg-gray-800 rounded-control border border-gray-200 dark:border-gray-700">
        <div className="flex items-center justify-between">
          <div>
            <p className="text-sm font-medium text-gray-900 dark:text-white">
              Article Cache
            </p>
            <p className="text-xs text-text-muted">
              Clear cached article data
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
                <Check className="w-3 h-3" /> Cleared
              </span>
            ) : (
              'Clear'
            )}
          </Button>
        </div>
      </div>

      {/* Clear Audio Cache */}
      <div className="p-4 bg-white dark:bg-gray-800 rounded-control border border-gray-200 dark:border-gray-700">
        <div className="flex items-center justify-between">
          <div>
            <p className="text-sm font-medium text-gray-900 dark:text-white">Audio Cache</p>
            <p className="text-xs text-text-muted">
              Clear cached audio files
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
                <Check className="w-3 h-3" /> Cleared
              </span>
            ) : (
              'Clear'
            )}
          </Button>
        </div>
      </div>

      {/* Export / Import */}
      <div className="p-4 bg-white dark:bg-gray-800 rounded-control border border-gray-200 dark:border-gray-700 space-y-3">
        <p className="text-sm font-medium text-gray-900 dark:text-white">Data Management</p>
        <div className="flex gap-3">
          <Button variant="ghost"
            onClick={handleExport}
            className="flex-1 flex items-center justify-center gap-1.5 px-3 py-2.5 text-xs font-medium text-gray-600 dark:text-text-muted bg-gray-100 dark:bg-gray-700 rounded-lg hover:bg-gray-200 dark:hover:bg-gray-600 transition-colors"
          >
            <Download className="w-3.5 h-3.5" />
            Export Data
          </Button>
          <Button variant="ghost"
            onClick={handleImport}
            className="flex-1 flex items-center justify-center gap-1.5 px-3 py-2.5 text-xs font-medium text-gray-600 dark:text-text-muted bg-gray-100 dark:bg-gray-700 rounded-lg hover:bg-gray-200 dark:hover:bg-gray-600 transition-colors"
          >
            <Upload className="w-3.5 h-3.5" />
            Import Data
          </Button>
        </div>
      </div>

      {/* Clear All */}
      <div className="p-4 bg-red-50 dark:bg-red-900/10 rounded-control border border-red-200 dark:border-red-800/30">
        <div className="flex items-start gap-3">
          <AlertTriangle className="w-5 h-5 text-red-500 shrink-0 mt-0.5" />
          <div className="flex-1">
            <p className="text-sm font-medium text-red-700 dark:text-red-400">
              Danger Zone
            </p>
            <p className="text-xs text-red-600/70 dark:text-red-400/70 mt-0.5">
              This will permanently delete all your data including progress, bookmarks, and notes.
            </p>
            <Button variant="danger"
              onClick={() => setShowClearAllConfirm(true)}
              className="mt-3 flex items-center gap-1.5 px-3 py-2 text-xs font-medium text-white bg-red-500 hover:bg-red-600 rounded-lg transition-colors"
            >
              <Trash2 className="w-3.5 h-3.5" />
              Clear All Data
            </Button>
          </div>
        </div>
      </div>

      <ConfirmDialog
        open={showClearAllConfirm}
        onOpenChange={setShowClearAllConfirm}
        title="Clear All Data?"
        description="This action cannot be undone. All your reading progress, bookmarks, notes, and settings will be permanently deleted."
        onConfirm={handleClearAll}
        confirmText="Delete Everything"
        variant="destructive"
      />
    </div>
  );
}
