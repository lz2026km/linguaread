import PageHeader from '../components/ui/PageHeader';
import PageContainer from '../components/ui/PageContainer';
import Button from '../components/ui/Button';
import React, { useState, useEffect, useCallback, useRef } from 'react';
import { motion } from 'framer-motion';
import {
  Database, Download, Upload, Cloud, Trash2, RefreshCw, HardDrive,
  FileJson, FileSpreadsheet, FileText, CheckCircle, AlertCircle, Clock,
  BookOpen, Heart, Bookmark, StickyNote, Brain, History
} from 'lucide-react';
import Header from '../components/Header';
import {
  getFavoriteWords, getFavoriteArticles, getBookmarks, getNotes,
  getQuizHistory, getReadingHistory, addFavoriteWord,
} from '../utils/storage';
import { triggerExport, importData, type ImportResult } from '../services/dataExport';
import {
  parseImportFile, detectFormat, validateImportWords, deduplicateWords,
  importFromFile, readFileAsText, getSupportedFormats,
} from '../services/backup/importService';
import {
  initCloudBackup, createBackup, restoreBackup, listBackups, deleteBackup,
  getBackupStatus, onBackupStatusChange,
} from '../services/backup/cloudBackup';
import { exportToCSV, exportToAnki, exportToTSV } from '../services/backup/exportFormats';
import { performIncrementalSync, getSyncStatus, clearSyncData } from '../services/sync/syncEngine';

type BackupItem = ReturnType<typeof listBackups>[number];
type BackupStatusType = ReturnType<typeof getBackupStatus>;
type ParsedWord = ReturnType<typeof parseImportFile>[number];
type WordImportResult = Awaited<ReturnType<typeof importFromFile>>;

const formatBytes = (bytes: number): string => {
  if (bytes < 1024) return bytes + ' B';
  if (bytes < 1024 * 1024) return (bytes / 1024).toFixed(1) + ' KB';
  return (bytes / 1024 / 1024).toFixed(2) + ' MB';
};

const formatDate = (iso: string): string => {
  try {
    const d = new Date(iso);
    return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')} ${String(d.getHours()).padStart(2, '0')}:${String(d.getMinutes()).padStart(2, '0')}`;
  } catch (error) {
    console.error('[DataManagement] Invalid date:', error);
    return iso;
  }
};

const DataManagementPage: React.FC = () => {
  const [favorites, setFavorites] = useState<ReturnType<typeof getFavoriteWords>>([]);
  const [backups, setBackups] = useState<BackupItem[]>([]);
  const [status, setStatus] = useState<BackupStatusType | null>(null);
  const [importResult, setImportResult] = useState<ImportResult | null>(null);
  const [message, setMessage] = useState<{ type: 'ok' | 'err'; text: string } | null>(null);
  // 生词导入状态
  const [wordText, setWordText] = useState('');
  const [wordFormat, setWordFormat] = useState('csv');
  const [wordFile, setWordFile] = useState<File | null>(null);
  const [wordPreview, setWordPreview] = useState<{
    format: string;
    total: number;
    valid: number;
    invalid: string[];
    duplicates: number;
    words: ParsedWord[];
  } | null>(null);
  const [wordPreviewError, setWordPreviewError] = useState('');
  const [wordImporting, setWordImporting] = useState(false);
  const [wordImportResult, setWordImportResult] = useState<WordImportResult | null>(null);
  // 同步引擎状态
  const [syncInfo, setSyncInfo] = useState<{ lastSyncTime: string | null; pendingChanges: number } | null>(null);
  const [syncing, setSyncing] = useState(false);
  const [syncUnavailable, setSyncUnavailable] = useState(false);
  const fileInputRef = useRef<HTMLInputElement>(null);
  const wordFileInputRef = useRef<HTMLInputElement>(null);

  const messageTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null);
  useEffect(() => () => {
    if (messageTimerRef.current) clearTimeout(messageTimerRef.current);
  }, []);

  const showMessage = useCallback((type: 'ok' | 'err', text: string) => {
    setMessage({ type, text });
    if (messageTimerRef.current) clearTimeout(messageTimerRef.current);
    messageTimerRef.current = setTimeout(() => setMessage(null), 3000);
  }, []);

  useEffect(() => {
    try {
      initCloudBackup();
    } catch (error) {
      console.error('[DataManagement] Cloud backup init failed:', error);
      showMessage('err', '云备份服务不可用，本地数据管理仍可使用');
    }
    setFavorites(getFavoriteWords());
    setBackups(listBackups());
    setStatus(getBackupStatus());
    const off = onBackupStatusChange(() => {
      setStatus(getBackupStatus());
      setBackups(listBackups());
    });
    return off;
  }, [showMessage]);

  // 加载同步引擎状态（服务不可用时显示降级提示）
  const loadSyncStatus = useCallback(async () => {
    try {
      const s = await getSyncStatus();
      setSyncInfo({ lastSyncTime: s.lastSyncTime, pendingChanges: s.pendingChanges });
      setSyncUnavailable(false);
    } catch (error) {
      console.error('[DataManagement] Sync status unavailable:', error);
      setSyncUnavailable(true);
    }
  }, []);

  useEffect(() => {
    void loadSyncStatus();
  }, [loadSyncStatus]);

  const stats = [
    { label: '生词', value: favorites.length, icon: Heart, color: 'text-rose-500 bg-rose-50 dark:bg-rose-900/30' },
    { label: '文章收藏', value: getFavoriteArticles().length, icon: BookOpen, color: 'text-indigo-500 bg-indigo-50 dark:bg-indigo-900/30' },
    { label: '书签', value: getBookmarks().length, icon: Bookmark, color: 'text-indigo-500 bg-indigo-50 dark:bg-indigo-900/30' },
    { label: '笔记', value: getNotes().length, icon: StickyNote, color: 'text-amber-500 bg-amber-50 dark:bg-amber-900/30' },
    { label: '测试记录', value: getQuizHistory().length, icon: Brain, color: 'text-violet-500 bg-violet-50 dark:bg-violet-900/30' },
    { label: '阅读历史', value: getReadingHistory().length, icon: History, color: 'text-teal-500 bg-teal-50 dark:bg-teal-900/30' },
  ];

  const storageSize = (() => {
    try {
      let total = 0;
      for (let i = 0; i < localStorage.length; i++) {
        const key = localStorage.key(i);
        if (key) total += (localStorage.getItem(key) || '').length * 2;
      }
      return total;
    } catch (error) {
      console.error('[DataManagement] Could not measure storage:', error);
      return 0;
    }
  })();

  const wordShape = favorites.map(f => ({
    word: f.word,
    definition: f.definition,
    example: f.exampleSentence,
    partOfSpeech: f.partOfSpeech,
  }));

  const handleExportFull = async () => {
    try {
      await triggerExport();
      showMessage('ok', '全量数据导出成功');
    } catch (error) {
      console.error('[DataManagement] Export failed:', error);
      showMessage('err', '导出失败，请重试');
    }
  };

  const handleExport = (fmt: 'csv' | 'anki' | 'tsv') => {
    if (wordShape.length === 0) {
      showMessage('err', '生词本为空，暂无词汇可导出');
      return;
    }
    try {
      if (fmt === 'csv') exportToCSV(wordShape);
      else if (fmt === 'anki') exportToAnki(wordShape);
      else exportToTSV(wordShape);
      showMessage('ok', '导出成功');
    } catch (error) {
      console.error('[DataManagement] Vocabulary export failed:', error);
      showMessage('err', '导出失败');
    }
  };

  const handleImportFile = async (file: File) => {
    try {
      const result = await importData(file);
      setImportResult(result);
      showMessage(result.success ? 'ok' : 'err', result.success ? '导入成功' : '导入失败，请检查文件格式');
    } catch (error) {
      console.error('[DataManagement] Import failed:', error);
      showMessage('err', '导入失败，请检查文件格式');
    }
  };

  // 解析生词内容并生成预览统计
  const runWordPreview = useCallback((content: string, format: string) => {
    try {
      const parsed = parseImportFile(content, format);
      const { valid, invalid } = validateImportWords(parsed);
      const { unique, duplicates } = deduplicateWords(valid);
      setWordPreview({
        format,
        total: parsed.length,
        valid: valid.length,
        invalid,
        duplicates,
        words: unique,
      });
      setWordPreviewError('');
    } catch (e) {
      console.error('[DataManagement] Word preview parse failed:', e);
      setWordPreview(null);
      setWordPreviewError(e instanceof Error ? e.message : '无法解析导入内容');
    }
  }, []);

  const handleWordTextChange = (value: string) => {
    setWordText(value);
    setWordImportResult(null);
    if (!value.trim()) {
      setWordPreview(null);
      setWordPreviewError('');
      return;
    }
    runWordPreview(value, wordFormat);
  };

  const handleWordFormatChange = async (format: string) => {
    setWordFormat(format);
    setWordImportResult(null);
    try {
      if (wordFile) {
        const content = await readFileAsText(wordFile);
        runWordPreview(content, format);
      } else if (wordText.trim()) {
        runWordPreview(wordText, format);
      }
    } catch (error) {
      console.error('[DataManagement] File read failed:', error);
      setWordPreview(null);
      setWordPreviewError('无法读取文件内容');
    }
  };

  const handleWordFileChange = async (file: File) => {
    setWordFile(file);
    setWordImportResult(null);
    try {
      const format = detectFormat(file.name);
      setWordFormat(format);
      const content = await readFileAsText(file);
      runWordPreview(content, format);
    } catch (e) {
      console.error('[DataManagement] Format detection failed:', e);
      setWordPreview(null);
      setWordPreviewError(e instanceof Error ? e.message : '无法检测文件格式');
    }
  };

  // 导入去重后的生词到生词本
  const handleWordImport = async () => {
    if (!wordPreview || wordPreview.words.length === 0) {
      showMessage('err', '暂无可导入的生词，请先选择文件或粘贴内容');
      return;
    }
    setWordImporting(true);
    try {
      const existing = getFavoriteWords();
      const existingSet = new Set(existing.map(w => w.word.toLowerCase()));
      const toImport = wordPreview.words.filter(w => !existingSet.has(w.word.toLowerCase()));

      toImport.forEach((w, i) => {
        addFavoriteWord({
          id: `import_${Date.now()}_${i}`,
          word: w.word,
          definition: w.definition,
          partOfSpeech: w.partOfSpeech ?? '',
          exampleSentence: w.example ?? '',
          articleTitle: '生词导入',
          createdAt: new Date().toISOString(),
        });
      });
      setFavorites(getFavoriteWords());

      if (wordFile) {
        const result = await importFromFile(wordFile, existing);
        setWordImportResult(result);
      } else {
        setWordImportResult({
          success: true,
          imported: toImport.length,
          skipped: 0,
          duplicates: wordPreview.duplicates + (wordPreview.words.length - toImport.length),
          errors: wordPreview.invalid,
        });
      }
      showMessage('ok', `生词导入完成，新增 ${toImport.length} 个`);
    } catch (error) {
      console.error('[DataManagement] Word import failed:', error);
      showMessage('err', '生词导入失败，请检查内容格式');
    } finally {
      setWordImporting(false);
    }
  };

  const handleCreateBackup = async () => {
    const result = await createBackup();
    if (result) {
      showMessage('ok', '云备份创建成功');
      setBackups(listBackups());
    } else {
      showMessage('err', '备份创建失败');
    }
  };

  const handleRestore = async (id: string) => {
    const ok = await restoreBackup(id);
    showMessage(ok ? 'ok' : 'err', ok ? '恢复成功，请刷新页面查看数据' : '恢复失败');
  };

  const handleDelete = (id: string) => {
    deleteBackup(id);
    setBackups(listBackups());
    showMessage('ok', '备份已删除');
  };

  // 立即执行增量同步
  const handleSyncNow = async () => {
    setSyncing(true);
    try {
      const result = await performIncrementalSync();
      if (result.lastError) {
        showMessage('err', `同步失败：${result.lastError}`);
      } else {
        showMessage('ok', `同步完成，更新 ${result.pendingChanges} 项变更`);
      }
      await loadSyncStatus();
      setSyncUnavailable(false);
    } catch (error) {
      console.error('[DataManagement] Sync failed:', error);
      setSyncUnavailable(true);
      showMessage('err', '同步服务暂不可用');
    } finally {
      setSyncing(false);
    }
  };

  // 重置同步数据
  const handleResetSync = async () => {
    if (!window.confirm('确定要重置同步数据吗？本地数据不会受影响。')) return;
    try {
      await clearSyncData();
      setSyncInfo({ lastSyncTime: null, pendingChanges: 0 });
      setSyncUnavailable(false);
      showMessage('ok', '同步数据已重置');
    } catch (error) {
      console.error('[DataManagement] Sync reset failed:', error);
      setSyncUnavailable(true);
      showMessage('err', '同步服务暂不可用');
    }
  };

  return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-900">
      <Header title="数据管理" />

      <PageContainer width="wide">
        <PageHeader title="数据管理" subtitle="本地数据、导出与清理" icon={<Database className="w-5 h-5" />} />
        {/* 消息提示 */}
        {message && (
          <motion.div
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            className={`mb-4 flex items-center gap-2 rounded-xl px-4 py-3 text-sm ${
              message.type === 'ok'
                ? 'bg-green-50 text-green-700 dark:bg-green-900/30 dark:text-green-400'
                : 'bg-red-50 text-red-700 dark:bg-red-900/30 dark:text-red-400'
            }`}
          >
            {message.type === 'ok' ? <CheckCircle className="w-4 h-4" /> : <AlertCircle className="w-4 h-4" />}
            {message.text}
          </motion.div>
        )}

        {/* 数据概览 */}
        <section className="mb-6">
          <div className="flex items-center gap-2 mb-3">
            <Database className="w-5 h-5 text-indigo-600 dark:text-indigo-400" />
            <h2 className="font-bold text-gray-800 dark:text-gray-100">数据概览</h2>
          </div>
          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-3">
            {stats.map(s => {
              const Icon = s.icon;
              return (
                <div key={s.label} className="bg-white dark:bg-gray-800 rounded-xl p-3 border border-gray-100 dark:border-gray-700">
                  <div className={`w-8 h-8 rounded-lg flex items-center justify-center mb-2 ${s.color}`}>
                    <Icon className="w-4 h-4" />
                  </div>
                  <p className="text-xl font-bold text-gray-800 dark:text-gray-100">{s.value}</p>
                  <p className="text-xs text-gray-500 dark:text-gray-300">{s.label}</p>
                </div>
              );
            })}
          </div>
          {/* 存储占用 */}
          <div className="mt-3 bg-white dark:bg-gray-800 rounded-xl p-4 border border-gray-100 dark:border-gray-700">
            <div className="flex items-center justify-between mb-2">
              <span className="flex items-center gap-2 text-sm text-gray-600 dark:text-gray-300">
                <HardDrive className="w-4 h-4" /> 本地存储占用
              </span>
              <span className="text-sm font-medium text-gray-800 dark:text-gray-100">{formatBytes(storageSize)}</span>
            </div>
            <div className="h-2 bg-gray-100 dark:bg-gray-700 rounded-full overflow-hidden">
              <div
                className="h-full bg-gradient-to-r from-indigo-500 to-violet-500 rounded-full"
                style={{ width: Math.min(100, (storageSize / (5 * 1024 * 1024)) * 100) + '%' }}
              />
            </div>
            <p className="text-xs text-gray-500 dark:text-gray-300 mt-1.5">浏览器上限约 5 MB</p>
          </div>
        </section>

        {/* 导出数据 */}
        <section className="mb-6">
          <div className="flex items-center gap-2 mb-3">
            <Download className="w-5 h-5 text-indigo-600 dark:text-indigo-400" />
            <h2 className="font-bold text-gray-800 dark:text-gray-100">导出数据</h2>
          </div>
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-3">
            <Button variant="outline" size="sm"
              onClick={handleExportFull}
              className="bg-white dark:bg-gray-800 rounded-xl p-4 border border-gray-100 dark:border-gray-700 text-left hover:border-indigo-300 dark:hover:border-indigo-600 transition-colors group"
            >
              <FileJson className="w-6 h-6 text-indigo-500 mb-2" />
              <p className="font-medium text-gray-800 dark:text-gray-100 group-hover:text-indigo-600 dark:group-hover:text-indigo-400">完整备份 (JSON)</p>
              <p className="text-xs text-gray-500 dark:text-gray-300 mt-0.5">全部数据一键导出</p>
            </Button>
            <Button variant="outline" size="sm"
              onClick={() => handleExport('csv')}
              className="bg-white dark:bg-gray-800 rounded-xl p-4 border border-gray-100 dark:border-gray-700 text-left hover:border-indigo-300 dark:hover:border-indigo-600 transition-colors group"
            >
              <FileSpreadsheet className="w-6 h-6 text-green-500 mb-2" />
              <p className="font-medium text-gray-800 dark:text-gray-100 group-hover:text-indigo-600 dark:group-hover:text-indigo-400">生词 CSV</p>
              <p className="text-xs text-gray-500 dark:text-gray-300 mt-0.5">Excel 可打开</p>
            </Button>
            <Button variant="outline" size="sm"
              onClick={() => handleExport('anki')}
              className="bg-white dark:bg-gray-800 rounded-xl p-4 border border-gray-100 dark:border-gray-700 text-left hover:border-indigo-300 dark:hover:border-indigo-600 transition-colors group"
            >
              <FileText className="w-6 h-6 text-indigo-500 mb-2" />
              <p className="font-medium text-gray-800 dark:text-gray-100 group-hover:text-indigo-600 dark:group-hover:text-indigo-400">Anki 卡片</p>
              <p className="text-xs text-gray-500 dark:text-gray-300 mt-0.5">导入 Anki 背诵</p>
            </Button>
            <Button variant="outline" size="sm"
              onClick={() => handleExport('tsv')}
              className="bg-white dark:bg-gray-800 rounded-xl p-4 border border-gray-100 dark:border-gray-700 text-left hover:border-indigo-300 dark:hover:border-indigo-600 transition-colors group"
            >
              <FileSpreadsheet className="w-6 h-6 text-amber-500 mb-2" />
              <p className="font-medium text-gray-800 dark:text-gray-100 group-hover:text-indigo-600 dark:group-hover:text-indigo-400">生词 TSV</p>
              <p className="text-xs text-gray-500 dark:text-gray-300 mt-0.5">制表符分隔格式</p>
            </Button>
          </div>
        </section>

        {/* 导入数据 */}
        <section className="mb-6">
          <div className="flex items-center gap-2 mb-3">
            <Upload className="w-5 h-5 text-indigo-600 dark:text-indigo-400" />
            <h2 className="font-bold text-gray-800 dark:text-gray-100">导入数据</h2>
          </div>
          <div
            onClick={() => fileInputRef.current?.click()}
            className="bg-white dark:bg-gray-800 rounded-xl border-2 border-dashed border-gray-200 dark:border-gray-600 p-6 text-center cursor-pointer hover:border-indigo-300 dark:hover:border-indigo-600 transition-colors"
          >
            <Upload className="w-8 h-8 text-gray-600 dark:text-gray-300 dark:text-gray-500 mx-auto mb-2" />
            <p className="text-sm text-gray-600 dark:text-gray-300">点击选择文件导入</p>
            <p className="text-xs text-gray-500 dark:text-gray-300 mt-1">支持 JSON / CSV / TSV 格式</p>
            <input
              ref={fileInputRef}
              type="file"
              accept=".json,.csv,.tsv,.txt"
              className="hidden"
              onChange={e => {
                const f = e.target.files?.[0];
                if (f) handleImportFile(f);
                e.target.value = '';
              }}
            />
          </div>
          {importResult && (
            <div className="mt-3 bg-white dark:bg-gray-800 rounded-xl p-4 border border-gray-100 dark:border-gray-700 text-sm">
              <p className={importResult.success ? 'text-green-600' : 'text-red-500'}>
                {importResult.success ? '导入完成' : '导入失败'}
              </p>
              <p className="text-xs text-gray-500 mt-1">
                已导入 {importResult.importedCategories.length} 类数据
                {importResult.skippedCategories.length > 0 ? ` · 跳过 ${importResult.skippedCategories.length} 类` : ''}
                {importResult.message ? ` · ${importResult.message}` : ''}
              </p>
            </div>
          )}
          {/* 生词导入 */}
          <div className="mt-4 bg-white dark:bg-gray-800 rounded-xl border border-gray-100 dark:border-gray-700 p-4">
            <div className="flex flex-wrap items-center justify-between gap-2 mb-3">
              <div className="flex items-center gap-2">
                <FileSpreadsheet className="w-4 h-4 text-indigo-500" />
                <h3 className="font-medium text-sm text-gray-800 dark:text-gray-100">生词导入</h3>
                <span className="text-xs text-gray-600 dark:text-gray-300 dark:text-gray-500">支持 {getSupportedFormats().join(' / ').toUpperCase()}</span>
              </div>
              <div className="flex items-center gap-2">
                <select
                  value={wordFormat}
                  onChange={e => { void handleWordFormatChange(e.target.value); }}
                  className="rounded-lg border border-gray-200 dark:border-gray-600 bg-gray-50 dark:bg-gray-900 text-xs text-gray-700 dark:text-gray-200 px-2 py-1.5 focus:outline-none focus:ring-2 focus:ring-indigo-500"
                >
                  {getSupportedFormats().map(f => (
                    <option key={f} value={f}>{f.toUpperCase()}</option>
                  ))}
                </select>
                <Button variant="soft" size="sm"
                  onClick={() => wordFileInputRef.current?.click()}
                  className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-medium text-indigo-600 dark:text-indigo-400 bg-indigo-50 dark:bg-indigo-900/30 hover:bg-indigo-100 dark:hover:bg-indigo-900/50 transition-colors"
                >
                  <Upload className="w-3.5 h-3.5" /> 选择文件
                </Button>
                <input
                  ref={wordFileInputRef}
                  type="file"
                  accept=".csv,.tsv,.txt,.json"
                  className="hidden"
                  onChange={e => {
                    const f = e.target.files?.[0];
                    if (f) void handleWordFileChange(f);
                    e.target.value = '';
                  }}
                />
              </div>
            </div>

            <textarea
              value={wordText}
              onChange={e => handleWordTextChange(e.target.value)}
              rows={4}
              className="w-full rounded-lg border border-gray-200 dark:border-gray-600 bg-gray-50 dark:bg-gray-900 text-sm text-gray-800 dark:text-gray-100 p-2.5 focus:outline-none focus:ring-2 focus:ring-indigo-500 resize-none font-mono"
              placeholder={'word,definition,partOfSpeech,example\nabandon,放弃,verb,He abandoned the plan.'}
            />
            {wordFile && (
              <p className="text-xs text-gray-600 dark:text-gray-300 dark:text-gray-500 mt-1.5">已选择文件：{wordFile.name}</p>
            )}
            {wordPreviewError && (
              <p className="text-xs text-red-500 dark:text-red-400 mt-2">{wordPreviewError}</p>
            )}

            {wordPreview && (
              <>
                <div className="grid grid-cols-3 gap-2 mt-3 text-center">
                  <div className="rounded-lg bg-gray-50 dark:bg-gray-900/50 p-2">
                    <p className="text-sm font-bold text-gray-800 dark:text-gray-100">{wordPreview.format.toUpperCase()}</p>
                    <p className="text-xs text-gray-500 dark:text-gray-300 mt-0.5">检测格式</p>
                  </div>
                  <div className="rounded-lg bg-gray-50 dark:bg-gray-900/50 p-2">
                    <p className="text-sm font-bold text-gray-800 dark:text-gray-100">{wordPreview.valid}</p>
                    <p className="text-xs text-gray-500 dark:text-gray-300 mt-0.5">有效词数</p>
                  </div>
                  <div className="rounded-lg bg-gray-50 dark:bg-gray-900/50 p-2">
                    <p className="text-sm font-bold text-gray-800 dark:text-gray-100">{wordPreview.words.length}</p>
                    <p className="text-xs text-gray-500 dark:text-gray-300 mt-0.5">去重后数量</p>
                  </div>
                </div>
                {(wordPreview.invalid.length > 0 || wordPreview.duplicates > 0) && (
                  <p className="text-xs text-amber-500 dark:text-amber-400 mt-2">
                    {wordPreview.invalid.length > 0 ? `无效 ${wordPreview.invalid.length} 条` : ''}
                    {wordPreview.invalid.length > 0 && wordPreview.duplicates > 0 ? ' · ' : ''}
                    {wordPreview.duplicates > 0 ? `内容内重复 ${wordPreview.duplicates} 条` : ''}
                  </p>
                )}
                <div className="flex flex-wrap items-center justify-between gap-2 mt-3">
                  <p className="text-xs text-gray-600 dark:text-gray-300 dark:text-gray-500 truncate">
                    预览：{wordPreview.words.slice(0, 3).map(w => w.word).join(' / ') || '—'}
                  </p>
                  <Button variant="ghost" size="sm"
                    onClick={handleWordImport}
                    disabled={wordImporting || wordPreview.words.length === 0}
                    className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-indigo-600 text-white dark:text-white text-xs font-medium hover:bg-indigo-700 disabled:opacity-50 transition-colors"
                  >
                    <Upload className="w-3.5 h-3.5" />
                    {wordImporting ? '导入中...' : '导入生词'}
                  </Button>
                </div>
              </>
            )}

            {wordImportResult && (
              <div className="mt-3 rounded-lg bg-gray-50 dark:bg-gray-900/50 p-3 text-xs">
                <p className={wordImportResult.success ? 'text-green-600 dark:text-green-400' : 'text-red-500 dark:text-red-400'}>
                  {wordImportResult.success ? '导入完成' : '导入失败'}
                </p>
                <p className="text-gray-500 dark:text-gray-300 mt-1">
                  已导入 {wordImportResult.imported} 个 · 重复 {wordImportResult.duplicates} 个 · 跳过 {wordImportResult.skipped} 个
                </p>
                {wordImportResult.errors.length > 0 && (
                  <div className="mt-1 space-y-0.5">
                    {wordImportResult.errors.slice(0, 3).map((err, i) => (
                      <p key={`${err}-${i}`} className="text-red-500 dark:text-red-400 break-all">• {err}</p>
                    ))}
                  </div>
                )}
              </div>
            )}
          </div>
        </section>

        {/* 云备份 */}
        <section className="mb-6">
          <div className="flex items-center justify-between mb-3">
            <div className="flex items-center gap-2">
              <Cloud className="w-5 h-5 text-indigo-600 dark:text-indigo-400" />
              <h2 className="font-bold text-gray-800 dark:text-gray-100">云备份</h2>
            </div>
            <Button variant="ghost" size="sm"
              onClick={handleCreateBackup}
              disabled={status?.isBackingUp || status?.isRestoring}
              className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-indigo-600 text-white dark:text-white text-sm font-medium hover:bg-indigo-700 disabled:opacity-50 transition-colors"
            >
              <RefreshCw className={`w-3.5 h-3.5 ${status?.isBackingUp ? 'animate-spin' : ''}`} />
              {status?.isBackingUp ? '备份中...' : '创建备份'}
            </Button>
          </div>

          {status?.progress !== undefined && (status?.isBackingUp || status?.isRestoring) && (
            <div className="mb-3 h-1.5 bg-gray-100 dark:bg-gray-700 rounded-full overflow-hidden">
              <div className="h-full bg-indigo-500 transition-all" style={{ width: (status?.progress ?? 0) + '%' }} />
            </div>
          )}

          {backups.length === 0 ? (
            <div className="bg-white dark:bg-gray-800 rounded-xl border border-gray-100 dark:border-gray-700 p-8 text-center">
              <Cloud className="w-8 h-8 text-gray-600 dark:text-gray-300 dark:text-gray-500 mx-auto mb-2" />
              <p className="text-sm text-gray-500 dark:text-gray-300">暂无备份，点击右上角创建</p>
            </div>
          ) : (
            <div className="space-y-2">
              {backups.map(b => (
                <div key={b.id} className="bg-white dark:bg-gray-800 rounded-xl border border-gray-100 dark:border-gray-700 p-4 flex items-center justify-between">
                  <div className="min-w-0">
                    <p className="text-sm font-medium text-gray-800 dark:text-gray-100 flex items-center gap-2">
                      <Clock className="w-3.5 h-3.5 text-gray-600 dark:text-gray-300" />
                      {formatDate(b.timestamp)}
                    </p>
                    <p className="text-xs text-gray-500 dark:text-gray-300 mt-0.5">
                      {formatBytes(b.size)} · v{b.version}
                      {b.dataTypes && b.dataTypes.length > 0 ? ` · ${b.dataTypes.length} 类数据` : ''}
                    </p>
                  </div>
                  <div className="flex items-center gap-1.5 flex-shrink-0">
                    <Button variant="soft" size="sm"
                      onClick={() => handleRestore(b.id)}
                      className="px-2.5 py-1 rounded-lg text-xs font-medium bg-indigo-50 text-indigo-600 hover:bg-indigo-100 dark:bg-indigo-900/30 dark:text-indigo-400 transition-colors"
                    >
                      恢复
                    </Button>
                    <Button variant="ghost" size="sm"
                      onClick={() => handleDelete(b.id)}
                      className="p-1.5 rounded-lg text-gray-600 dark:text-gray-300 hover:text-red-500 hover:bg-red-50 dark:hover:bg-red-900/30 transition-colors"
                      aria-label="删除备份"
                    >
                      <Trash2 className="w-4 h-4" />
                    </Button>
                  </div>
                </div>
              ))}
            </div>
          )}
        </section>

        {/* 同步引擎 */}
        <section className="mb-6">
          <div className="flex flex-wrap items-center justify-between gap-2 mb-3">
            <div className="flex items-center gap-2">
              <RefreshCw className="w-5 h-5 text-indigo-600 dark:text-indigo-400" />
              <h2 className="font-bold text-gray-800 dark:text-gray-100">同步引擎</h2>
            </div>
            <div className="flex items-center gap-2">
              <Button variant="ghost" size="sm"
                onClick={handleResetSync}
                className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-sm font-medium text-red-600 bg-red-50 hover:bg-red-100 dark:text-red-400 dark:bg-red-900/30 dark:hover:bg-red-900/50 transition-colors"
              >
                <Trash2 className="w-3.5 h-3.5" />
                重置同步数据
              </Button>
              <Button variant="ghost" size="sm"
                onClick={handleSyncNow}
                disabled={syncing}
                className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-indigo-600 text-white dark:text-white text-sm font-medium hover:bg-indigo-700 disabled:opacity-50 transition-colors"
              >
                <RefreshCw className={`w-3.5 h-3.5 ${syncing ? 'animate-spin' : ''}`} />
                {syncing ? '同步中...' : '立即同步'}
              </Button>
            </div>
          </div>

          {syncUnavailable ? (
            <div className="bg-white dark:bg-gray-800 rounded-xl border border-gray-100 dark:border-gray-700 p-6 text-center text-sm text-amber-500">
              同步服务暂不可用
            </div>
          ) : (
            <div className="bg-white dark:bg-gray-800 rounded-xl border border-gray-100 dark:border-gray-700 p-4">
              <div className="grid grid-cols-2 gap-3">
                <div>
                  <p className="text-xs text-gray-500 dark:text-gray-300">上次同步时间</p>
                  <p className="mt-0.5 text-sm font-medium text-gray-800 dark:text-gray-100">
                    {syncInfo?.lastSyncTime ? formatDate(syncInfo.lastSyncTime) : '暂无同步记录'}
                  </p>
                </div>
                <div>
                  <p className="text-xs text-gray-500 dark:text-gray-300">待同步变更</p>
                  <p className="mt-0.5 text-sm font-medium text-gray-800 dark:text-gray-100">
                    {syncInfo?.pendingChanges ?? 0} 项
                  </p>
                </div>
              </div>
              <p className="text-xs text-gray-500 dark:text-gray-300 mt-3">
                同步引擎会将本地数据清单与增量备份保存在浏览器 IndexedDB 中，仅用于数据备份，不会上传到服务器。
              </p>
            </div>
          )}
        </section>
      </PageContainer>

    </div>
  );
};

export default DataManagementPage;
