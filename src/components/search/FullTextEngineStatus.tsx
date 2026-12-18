import React, { useEffect, useState } from 'react';
import { AlertTriangle, CheckCircle2, Loader2, Search, Timer, X } from 'lucide-react';
import Button from '../ui/Button';
import type { SearchAnalyticsSummary } from '../../services/search/searchAnalytics';
import type {
  FullTextReadyInfo,
  FullTextWorkerProgress,
} from '../../services/search/searchWorkerProtocol';
import { formatElapsed } from './fullTextStatusFormat';

export type FullTextEngineBackend = 'worker' | 'legacy' | null;

export interface FullTextEngineStatusProps {
  darkMode: boolean;
  /** True while the worker (or legacy path) is building the full-text index. */
  building: boolean;
  /** True while a full-text query is being executed. */
  searching: boolean;
  backend: FullTextEngineBackend;
  progress: FullTextWorkerProgress | null;
  /** Epoch ms when the index build started; used for the elapsed readout. */
  startedAt: number | null;
  readyInfo: FullTextReadyInfo | null;
  notice: string;
  hasQuery: boolean;
  hitCount: number;
  visibleCount: number;
  filteredByPhrase: boolean;
  searchDurationMs: number | null;
  stats: SearchAnalyticsSummary | null;
  onCancel: () => void;
}

/**
 * Status strip for the full-text engine. Shows a Chinese progress state while
 * the worker builds the index (stage, progress bar, elapsed time, cancel),
 * then hit counts, timings and the existing search analytics summary.
 */
const FullTextEngineStatus: React.FC<FullTextEngineStatusProps> = ({
  darkMode,
  building,
  searching,
  backend,
  progress,
  startedAt,
  readyInfo,
  notice,
  hasQuery,
  hitCount,
  visibleCount,
  filteredByPhrase,
  searchDurationMs,
  stats,
  onCancel,
}) => {
  const activeBuild = building;
  const [now, setNow] = useState(() => Date.now());

  useEffect(() => {
    if (!activeBuild) return;
    setNow(Date.now());
    const timer = window.setInterval(() => setNow(Date.now()), 200);
    return () => window.clearInterval(timer);
  }, [activeBuild, startedAt]);

  const panelClass = darkMode ? 'bg-gray-800 border-gray-700' : 'bg-surface border-gray-100';
  const textClass = darkMode ? 'text-gray-100' : 'text-gray-800';
  const subTextClass = darkMode ? 'text-gray-600 dark:text-gray-300' : 'text-gray-500';
  const trackClass = darkMode ? 'bg-gray-700' : 'bg-indigo-100';
  const noticeClass = darkMode ? 'text-amber-300' : 'text-amber-700';

  const elapsedMs = startedAt ? Math.max(0, now - startedAt) : 0;
  const rawPercent =
    progress && typeof progress.progress === 'number' && Number.isFinite(progress.progress)
      ? Math.round(Math.min(1, Math.max(0, progress.progress)) * 100)
      : null;
  const progressMessage =
    progress?.message || (activeBuild ? '正在准备全文语料…' : '');
  const docsTotal = progress?.documentsTotal ?? 0;
  const docsDone = progress?.documentsDone ?? 0;

  const stateLabel = building
    ? '正在构建全文索引…'
    : searching
      ? '索引检索中…'
      : backend === 'worker' || backend === 'legacy'
        ? '索引已就绪'
        : '等待就绪';

  return (
    <section
      data-testid="full-text-engine-status"
      aria-label="全文引擎状态"
      className={`mb-4 rounded-xl border px-3 py-2.5 flex flex-col gap-2 text-xs ${panelClass}`}
    >
      <div className="flex flex-wrap items-center gap-x-3 gap-y-1.5">
        <span className={`font-semibold flex items-center ${textClass}`}>
          <Search className="w-3.5 h-3.5 mr-1" aria-hidden="true" />
          全文引擎
        </span>

        <span
          role="status"
          aria-live="polite"
          className={`inline-flex items-center gap-1.5 font-medium ${
            building || searching
              ? darkMode
                ? 'text-indigo-300'
                : 'text-indigo-700'
              : darkMode
                ? 'text-emerald-300'
                : 'text-emerald-700'
          }`}
        >
          {building || searching ? (
            <Loader2 className="w-3.5 h-3.5 animate-spin" aria-hidden="true" />
          ) : (
            <CheckCircle2 className="w-3.5 h-3.5" aria-hidden="true" />
          )}
          {stateLabel}
        </span>

        {!building && hasQuery && (
          <span className={subTextClass}>
            命中 {hitCount} 条
            {filteredByPhrase && (
              <> · 高级语法筛选后 {visibleCount} 条</>
            )}
          </span>
        )}

        {!building && backend === 'worker' && readyInfo && (
          <span className={`inline-flex items-center gap-1 ${subTextClass}`}>
            <CheckCircle2 className="w-3.5 h-3.5" aria-hidden="true" />
            索引就绪 · {readyInfo.totalDocuments.toLocaleString('zh-CN')} 篇文档 · 构建耗时{' '}
            {(readyInfo.durationMs / 1000).toFixed(1)} 秒
          </span>
        )}

        {!building && backend === 'worker' && searchDurationMs !== null && !searching && (
          <span className={subTextClass}>检索耗时 {searchDurationMs} ms</span>
        )}

        {!building && stats && (
          <>
            <span className={subTextClass}>累计检索 {stats.totalSearches} 次</span>
            <span className={subTextClass}>平均结果 {stats.averageResultsPerQuery.toFixed(1)} 条</span>
            <span className={subTextClass}>点击率 {(stats.ctr * 100).toFixed(0)}%</span>
          </>
        )}

        {building && (
          <span className={`inline-flex items-center gap-1 ${subTextClass}`} aria-hidden="true">
            <Timer className="w-3.5 h-3.5" aria-hidden="true" />
            已用时 {formatElapsed(elapsedMs)}
          </span>
        )}

        {building && (
          <Button
            variant="outline"
            size="xs"
            onClick={onCancel}
            aria-label="取消构建全文索引"
            className={`ml-auto ${
              darkMode
                ? 'bg-gray-800 border-gray-600 text-gray-200 hover:bg-gray-700'
                : 'bg-surface border-gray-200 text-gray-700 hover:bg-gray-100'
            }`}
          >
            <X className="w-3.5 h-3.5" aria-hidden="true" />
            取消
          </Button>
        )}
      </div>

      {building && (
        <div className="space-y-1.5">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <span className={subTextClass} data-testid="full-text-progress-message">
              {progressMessage}
              {docsTotal > 0 && (
                <> · {docsDone.toLocaleString('zh-CN')} / {docsTotal.toLocaleString('zh-CN')} 篇文档</>
              )}
              {rawPercent !== null && <> · {rawPercent}%</>}
            </span>
          </div>
          <div
            role="progressbar"
            aria-label="全文索引构建进度"
            aria-valuemin={0}
            aria-valuemax={100}
            aria-valuenow={rawPercent ?? undefined}
            aria-valuetext={rawPercent !== null ? `${rawPercent}%` : '正在构建'}
            className={`h-1.5 w-full overflow-hidden rounded-full ${trackClass}`}
          >
            <div
              data-testid="full-text-progress-bar"
              className={`h-full rounded-full bg-gradient-to-r from-indigo-500 to-violet-500 ${
                rawPercent !== null ? 'transition-[width] duration-200' : 'w-1/3 animate-pulse'
              }`}
              style={rawPercent !== null ? { width: `${Math.max(4, rawPercent)}%` } : undefined}
            />
          </div>
        </div>
      )}

      {notice && (
        <p className={`flex items-start gap-1.5 ${noticeClass}`} role="note">
          <AlertTriangle className="w-3.5 h-3.5 mt-0.5 shrink-0" aria-hidden="true" />
          <span>{notice}</span>
        </p>
      )}

      {!building && !searching && hasQuery && hitCount === 0 && (
        <p className={subTextClass}>引擎无命中，已回退至快速搜索</p>
      )}
    </section>
  );
};

export default FullTextEngineStatus;
