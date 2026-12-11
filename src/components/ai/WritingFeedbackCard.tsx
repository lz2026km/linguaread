import { useEffect, useMemo, useRef, useState } from 'react';
import { ArrowRight, Check, ClipboardCopy, Download, ListChecks } from 'lucide-react';
import Button from '../ui/Button';
import {
  buildBeforeAfter,
  buildChecklist,
  CRITERION_LABELS_ZH,
  formatWritingFeedback,
  getLevelLabelZh,
  type GrammarReportLike,
  type WritingScoreLike,
} from '../../services/ai/writingFeedback';

export interface WritingFeedbackCardProps {
  text: string;
  report: GrammarReportLike | null;
  score: WritingScoreLike | null;
  /** Page-owned suggestions (e.g. `getSuggestions(text)`), kept optional. */
  extraSuggestions?: string[];
  className?: string;
}

/**
 * Turns local rule-check output into a readable, checkable review: rubric
 * breakdown, concrete before → after sentences and an actionable checklist
 * with copy / export. The "本地规则批改" label is intentionally always shown.
 */
export default function WritingFeedbackCard({
  text,
  report,
  score,
  extraSuggestions = [],
  className = '',
}: WritingFeedbackCardProps) {
  const [checked, setChecked] = useState<Set<string>>(() => new Set());
  const [copied, setCopied] = useState(false);
  const copyTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  useEffect(() => () => {
    if (copyTimerRef.current) clearTimeout(copyTimerRef.current);
  }, []);

  const beforeAfter = useMemo(() => buildBeforeAfter(text, report), [text, report]);
  const checklist = useMemo(
    () => buildChecklist(text, report, score, extraSuggestions),
    [text, report, score, extraSuggestions]
  );
  const feedbackText = useMemo(
    () => formatWritingFeedback(text, report, score, extraSuggestions),
    [text, report, score, extraSuggestions]
  );

  if (!report && !score) return null;

  const handleCopy = async (): Promise<void> => {
    if (!navigator.clipboard) return;
    try {
      await navigator.clipboard.writeText(feedbackText);
      setCopied(true);
      if (copyTimerRef.current) clearTimeout(copyTimerRef.current);
      copyTimerRef.current = setTimeout(() => setCopied(false), 2000);
    } catch {
      setCopied(false);
    }
  };

  const handleExport = (): void => {
    const blob = new Blob([feedbackText], { type: 'text/plain;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = '本地规则批改反馈.txt';
    document.body.appendChild(link);
    link.click();
    link.remove();
    URL.revokeObjectURL(url);
  };

  const toggle = (id: string): void => {
    setChecked(previous => {
      const next = new Set(previous);
      if (next.has(id)) next.delete(id);
      else next.add(id);
      return next;
    });
  };

  return (
    <section
      aria-label="可操作的本地批改反馈"
      className={`rounded-xl border border-indigo-200 bg-white p-4 shadow-sm dark:border-indigo-900/60 dark:bg-gray-800 ${className}`}
    >
      <div className="mb-3 flex flex-wrap items-center gap-2">
        <span className="rounded-full bg-amber-100 px-3 py-0.5 text-xs font-medium text-amber-700 dark:bg-amber-900/30 dark:text-amber-300">
          本地规则批改
        </span>
        <h3 className="text-sm font-semibold text-gray-800 dark:text-gray-100">可操作反馈</h3>
        {score && (
          <span className="ml-auto text-xs text-gray-500 dark:text-gray-300">
            综合 {score.overall}/100 · {getLevelLabelZh(score.overall)}
          </span>
        )}
      </div>

      {score && (
        <div className="mb-4">
          <p className="mb-2 text-xs font-medium text-gray-600 dark:text-gray-300">评分维度（规则计算，不是教师评分）</p>
          <div className="space-y-2">
            {CRITERION_LABELS_ZH.map(({ key, label }) => {
              const criterion = score[key];
              return (
                <div key={key}>
                  <div className="mb-1 flex justify-between text-xs">
                    <span className="text-gray-600 dark:text-gray-300">{label}</span>
                    <span className="font-medium text-gray-800 dark:text-gray-100">
                      {criterion.score}/{criterion.maxScore}
                    </span>
                  </div>
                  <div className="h-1.5 overflow-hidden rounded-full bg-gray-100 dark:bg-gray-700">
                    <div
                      className="h-full rounded-full bg-indigo-500"
                      style={{ width: `${Math.max(0, Math.min(100, criterion.percentage))}%` }}
                    />
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      )}

      {beforeAfter.length > 0 && (
        <div className="mb-4">
          <p className="mb-2 text-xs font-medium text-gray-600 dark:text-gray-300">改前 → 改后（本地规则建议）</p>
          <ul className="space-y-2">
            {beforeAfter.map(item => (
              <li
                key={item.id}
                className="rounded-lg border border-gray-100 bg-gray-50 p-2.5 text-xs dark:border-gray-700 dark:bg-gray-900/40"
              >
                <div className="flex flex-wrap items-center gap-1.5">
                  <span className="rounded-full bg-red-100 px-2 py-0.5 text-[10px] text-red-600 dark:bg-red-900/40 dark:text-red-300">
                    改前
                  </span>
                  <span className="break-words text-gray-700 dark:text-gray-200">{item.before}</span>
                  <ArrowRight className="h-3.5 w-3.5 shrink-0 text-indigo-500" aria-hidden="true" />
                  <span className="rounded-full bg-emerald-100 px-2 py-0.5 text-[10px] text-emerald-700 dark:bg-emerald-900/40 dark:text-emerald-300">
                    改后
                  </span>
                  <span className="break-words font-medium text-gray-800 dark:text-gray-100">{item.after}</span>
                </div>
                <p className="mt-1 text-[11px] text-gray-500 dark:text-gray-400">
                  {item.label} · {item.note}
                </p>
              </li>
            ))}
          </ul>
        </div>
      )}

      <div>
        <p className="mb-2 flex items-center gap-1.5 text-xs font-medium text-gray-600 dark:text-gray-300">
          <ListChecks className="h-4 w-4 text-indigo-500" aria-hidden="true" /> 行动清单（点一下表示已完成）
        </p>
        <ul className="space-y-1.5">
          {checklist.map(item => (
            <li key={item.id}>
              <button
                type="button"
                onClick={() => toggle(item.id)}
                aria-pressed={checked.has(item.id)}
                className={`flex w-full items-start gap-2 rounded-lg px-2 py-1.5 text-left text-xs transition hover:bg-gray-50 dark:hover:bg-gray-700/40 ${
                  checked.has(item.id) ? 'text-gray-400 line-through dark:text-gray-500' : 'text-gray-700 dark:text-gray-200'
                }`}
              >
                <span
                  className={`mt-0.5 flex h-4 w-4 shrink-0 items-center justify-center rounded border ${
                    checked.has(item.id)
                      ? 'border-indigo-500 bg-indigo-500 text-white'
                      : 'border-gray-300 dark:border-gray-600'
                  }`}
                  aria-hidden="true"
                >
                  {checked.has(item.id) && <Check className="h-3 w-3" />}
                </span>
                <span>
                  <span className="font-medium">{item.label}</span>
                  <span className="ml-1 text-gray-500 dark:text-gray-400">— {item.hint}</span>
                </span>
              </button>
            </li>
          ))}
        </ul>
        <div className="mt-3 flex flex-wrap gap-2">
          <Button
            size="sm"
            variant="outline"
            onClick={() => void handleCopy()}
            icon={copied ? <Check className="h-3.5 w-3.5" /> : <ClipboardCopy className="h-3.5 w-3.5" />}
            aria-label="复制本地批改反馈"
          >
            {copied ? '已复制' : '复制反馈'}
          </Button>
          <Button
            size="sm"
            variant="ghost"
            onClick={handleExport}
            icon={<Download className="h-3.5 w-3.5" />}
            aria-label="导出本地批改反馈为文本文件"
          >
            导出反馈
          </Button>
        </div>
      </div>
      <p className="mt-3 text-[11px] leading-4 text-gray-500 dark:text-gray-400">
        反馈由浏览器内固定规则生成，不代表教师或考官评分；未识别的问题请自行核对课本或词典。
      </p>
    </section>
  );
}
