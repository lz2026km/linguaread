import React, { useEffect, useMemo, useState } from 'react';
import { useTranslation } from 'react-i18next';
import { CheckCircle2, ChevronLeft, ChevronRight, Eye, RotateCcw, Volume2 } from 'lucide-react';
import Button from '../ui/Button';
import type { TranscriptSegment } from '../../data/listening/listeningLessons';
import { loadLessonProgress, saveDictationResult } from './practiceProgress';

interface DictationModeProps {
  lessonId: string;
  segments: TranscriptSegment[];
  darkMode: boolean;
}

interface DiffResult {
  accuracy: number;
  missing: string[];
  extra: string[];
  matched: number;
  expectedCount: number;
}

function tokenize(text: string): string[] {
  return text
    .toLowerCase()
    .replace(/[^\w\s']/g, ' ')
    .split(/\s+/)
    .filter(Boolean);
}

function diffWords(expectedText: string, actualText: string): DiffResult {
  const expected = tokenize(expectedText);
  const actual = tokenize(actualText);
  const rows = expected.length + 1;
  const cols = actual.length + 1;
  const dp: number[][] = Array.from({ length: rows }, () => new Array(cols).fill(0));

  for (let i = 1; i < rows; i += 1) {
    for (let j = 1; j < cols; j += 1) {
      dp[i][j] =
        expected[i - 1] === actual[j - 1]
          ? dp[i - 1][j - 1] + 1
          : Math.max(dp[i - 1][j], dp[i][j - 1]);
    }
  }

  const matchedExpected = new Set<number>();
  const matchedActual = new Set<number>();
  let i = expected.length;
  let j = actual.length;
  while (i > 0 && j > 0) {
    if (expected[i - 1] === actual[j - 1]) {
      matchedExpected.add(i - 1);
      matchedActual.add(j - 1);
      i -= 1;
      j -= 1;
    } else if (dp[i - 1][j] >= dp[i][j - 1]) {
      i -= 1;
    } else {
      j -= 1;
    }
  }

  const missing = expected.filter((_, index) => !matchedExpected.has(index));
  const extra = actual.filter((_, index) => !matchedActual.has(index));
  const matched = dp[expected.length][actual.length];
  const denominator = Math.max(expected.length, actual.length, 1);
  return {
    accuracy: Math.round((matched / denominator) * 100),
    missing,
    extra,
    matched,
    expectedCount: expected.length,
  };
}

function speak(text: string, rate = 0.85): void {
  if (typeof window === 'undefined' || typeof window.speechSynthesis === 'undefined') return;
  window.speechSynthesis.cancel();
  const utterance = new SpeechSynthesisUtterance(text);
  utterance.lang = 'en-US';
  utterance.rate = rate;
  window.speechSynthesis.speak(utterance);
}

const DictationMode: React.FC<DictationModeProps> = ({ lessonId, segments, darkMode }) => {
  const { t } = useTranslation();
  const [index, setIndex] = useState(0);
  const [input, setInput] = useState('');
  const [result, setResult] = useState<DiffResult | null>(null);
  const [revealed, setRevealed] = useState(false);
  const [progress, setProgress] = useState(() => loadLessonProgress(lessonId));

  const segment = segments[index];

  useEffect(() => {
    setProgress(loadLessonProgress(lessonId));
  }, [lessonId]);

  useEffect(() => {
    setInput('');
    setResult(null);
    setRevealed(false);
  }, [index]);

  const completed = Object.keys(progress.dictation).length;
  const bestAccuracy = useMemo(
    () => Math.max(0, ...Object.values(progress.dictation).map((record) => record.accuracy)),
    [progress.dictation]
  );

  if (!segment) {
    return <p className="text-sm text-text-muted">{t('listening.noSegments', '本课暂无分段内容')}</p>;
  }

  const handleCheck = () => {
    if (!input.trim()) return;
    const diff = diffWords(segment.text, input);
    setResult(diff);
    saveDictationResult(lessonId, segment.id, diff.accuracy);
    setProgress(loadLessonProgress(lessonId));
  };

  const cardBg = darkMode ? 'bg-gray-800 border-gray-700' : 'bg-white border-gray-100';

  return (
    <div className={`${cardBg} rounded-card border shadow-sm p-4 space-y-3`}>
      <div className="flex flex-wrap items-center justify-between gap-2">
        <div>
          <h3 className="text-sm font-semibold text-gray-800 dark:text-gray-100">{t('listening.dictation', '听写练习')}</h3>
          <p className="text-xs text-text-muted">
            {t('listening.dictationHint', '播放本句，听写你听到的内容，系统会标出漏词与多词。')}
          </p>
        </div>
        <span className="text-xs text-text-muted">
          {t('listening.progressSummary', '已完成 {{done}} / {{total}} 段 · 最佳 {{best}}%', {
            done: completed,
            total: segments.length,
            best: bestAccuracy,
          })}
        </span>
      </div>

      <div className="flex items-center justify-between gap-2">
        <Button
          size="sm"
          variant="outline"
          onClick={() => setIndex((value) => Math.max(0, value - 1))}
          disabled={index === 0}
          icon={<ChevronLeft className="w-4 h-4" />}
        >
          {t('common.prev', '上一段')}
        </Button>
        <span className="text-xs text-text-muted">
          {index + 1} / {segments.length}
        </span>
        <Button
          size="sm"
          variant="outline"
          onClick={() => setIndex((value) => Math.min(segments.length - 1, value + 1))}
          disabled={index >= segments.length - 1}
        >
          {t('common.next', '下一段')}
          <ChevronRight className="w-4 h-4 ml-1" />
        </Button>
      </div>

      <div className="flex items-center gap-2">
        <Button variant="soft" size="sm" onClick={() => speak(segment.text)} icon={<Volume2 className="w-4 h-4" />}>
          {t('listening.playSegment', '播放本句')}
        </Button>
        <Button variant="ghost" size="sm" onClick={() => speak(segment.text, 0.65)}>
          {t('listening.playSlow', '慢速')}
        </Button>
        <span className="text-xs text-text-muted ml-auto">
          {segment.startTime.toFixed(0)}s – {segment.endTime.toFixed(0)}s
        </span>
      </div>

      <textarea
        value={input}
        onChange={(event) => setInput(event.target.value)}
        rows={3}
        placeholder={t('listening.dictationPlaceholder', '在这里输入你听到的句子…')}
        aria-label={t('listening.dictationInput', '听写输入')}
        className="w-full p-3 rounded-control border border-gray-200 dark:border-gray-700 bg-gray-50 dark:bg-gray-900/50 text-gray-800 dark:text-gray-100 text-sm resize-none focus:outline-none focus:ring-2 focus:ring-indigo-500"
      />

      <div className="flex flex-wrap items-center gap-2">
        <Button variant="primary" size="sm" onClick={handleCheck} disabled={!input.trim()} icon={<CheckCircle2 className="w-4 h-4" />}>
          {t('listening.checkDictation', '检查听写')}
        </Button>
        <Button variant="ghost" size="sm" onClick={() => setInput('')} icon={<RotateCcw className="w-4 h-4" />}>
          {t('common.clear', '清空')}
        </Button>
        <Button variant="ghost" size="sm" onClick={() => setRevealed((value) => !value)} icon={<Eye className="w-4 h-4" />}>
          {revealed ? t('listening.hideTranscript', '隐藏原文') : t('listening.revealTranscript', '显示原文')}
        </Button>
      </div>

      {result && (
        <div className="space-y-2" aria-live="polite">
          <div className="flex items-center justify-between text-sm">
            <span className="text-gray-700 dark:text-gray-200">{t('listening.accuracy', '准确率')}</span>
            <span className="font-semibold text-indigo-600 dark:text-indigo-300">{result.accuracy}%</span>
          </div>
          <div className="h-2 rounded-full bg-gray-200 dark:bg-gray-700 overflow-hidden">
            <div
              className={`h-full rounded-full ${result.accuracy >= 80 ? 'bg-green-500' : result.accuracy >= 50 ? 'bg-amber-500' : 'bg-red-500'}`}
              style={{ width: `${result.accuracy}%` }}
            />
          </div>
          <p className="text-xs text-text-muted">
            {t('listening.dictationStats', '匹配 {{matched}} / {{count}} 词', {
              matched: result.matched,
              count: result.expectedCount,
            })}
          </p>
          {result.missing.length > 0 && (
            <div className="text-xs">
              <span className="text-red-600 dark:text-red-400 font-medium">{t('listening.missingWords', '漏写')}：</span>
              <span className="text-red-600 dark:text-red-400">{result.missing.join(' · ')}</span>
            </div>
          )}
          {result.extra.length > 0 && (
            <div className="text-xs">
              <span className="text-amber-600 dark:text-amber-400 font-medium">{t('listening.extraWords', '多写')}：</span>
              <span className="text-amber-600 dark:text-amber-400">{result.extra.join(' · ')}</span>
            </div>
          )}
        </div>
      )}

      {revealed && (
        <div className="rounded-control bg-indigo-50 dark:bg-indigo-900/20 border border-indigo-100 dark:border-indigo-800 p-3 text-sm">
          <p className="text-indigo-800 dark:text-indigo-200">{segment.text}</p>
          <p className="text-xs text-indigo-600/80 dark:text-indigo-300/80 mt-1">{segment.textZh}</p>
        </div>
      )}
    </div>
  );
};

export default DictationMode;
