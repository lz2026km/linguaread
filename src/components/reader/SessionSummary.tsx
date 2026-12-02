import React, { useMemo } from 'react';
import { Trophy, Clock, Gauge, BookOpen, X } from 'lucide-react';
import FocusTrap from '../ui/FocusTrap';
import Button from '../ui/Button';

interface SessionSummaryProps {
  open: boolean;
  title: string;
  words: number;
  seconds: number;
  progress: number;
  accuracy?: number | null;
  darkMode?: boolean;
  onClose: () => void;
  onReopen: () => void;
}

function estimateCefr(wpm: number, accuracy: number | null): string {
  const score = wpm + (accuracy ?? 70) * 0.5;
  if (score >= 180) return 'C1';
  if (score >= 130) return 'B2';
  if (score >= 90) return 'B1';
  if (score >= 55) return 'A2';
  return 'A1';
}

/** End-of-article session summary shown when an article is marked finished. */
const SessionSummary: React.FC<SessionSummaryProps> = ({
  open,
  title,
  words,
  seconds,
  progress,
  accuracy = null,
  darkMode = false,
  onClose,
  onReopen,
}) => {
  const wpm = useMemo(() => {
    const minutes = Math.max(seconds, 1) / 60;
    return Math.round((words * Math.max(0, Math.min(1, progress))) / minutes);
  }, [words, seconds, progress]);

  if (!open) return null;

  const stats = [
    { icon: Clock, label: '阅读时长', value: `${Math.max(1, Math.floor(seconds / 60))} 分钟` },
    { icon: Gauge, label: '平均速度', value: `${wpm} 词/分` },
    { icon: BookOpen, label: '文章词数', value: `${words} 词` },
    {
      icon: Trophy,
      label: '理解正确率',
      value: accuracy === null || accuracy === undefined ? '未测评' : `${accuracy}%`,
    },
  ];

  return (
    <div className="fixed inset-0 z-[60] flex items-center justify-center p-4">
      <div className="absolute inset-0 bg-black/50" onClick={onClose} aria-hidden="true" />
      <FocusTrap
        active={open}
        onEscape={onClose}
        className={`relative w-full max-w-md rounded-card p-6 shadow-2xl outline-none ${
          darkMode ? 'bg-gray-800 text-gray-100 ring-1 ring-gray-700' : 'bg-white text-gray-800'
        }`}
      >
        <div className="mb-4 flex items-start justify-between gap-3">
          <div>
            <h2 className="text-lg font-bold">本次阅读完成 🎉</h2>
            <p className={`mt-1 text-sm ${darkMode ? 'text-text-muted' : 'text-text-muted'}`}>
              {title}
            </p>
          </div>
          <Button variant="ghost"
            type="button"
            onClick={onClose}
            className={`rounded-lg p-1.5 ${darkMode ? 'hover:bg-gray-700' : 'hover:bg-gray-100'}`}
            aria-label="关闭阅读总结"
          >
            <X className="h-4 w-4" />
          </Button>
        </div>

        <div className="grid grid-cols-2 gap-3">
          {stats.map((stat) => (
            <div
              key={stat.label}
              className={`rounded-control p-3 ${darkMode ? 'bg-gray-700/60' : 'bg-gray-50'}`}
            >
              <stat.icon className="mb-1 h-4 w-4 text-indigo-500" />
              <p className="text-xs text-text-muted">{stat.label}</p>
              <p className="text-sm font-semibold">{stat.value}</p>
            </div>
          ))}
        </div>

        <div
          className={`mt-4 flex items-center justify-between rounded-control px-4 py-3 ${
            darkMode ? 'bg-indigo-900/30' : 'bg-indigo-50'
          }`}
        >
          <span className="text-sm">预估英语水平</span>
          <span className="text-lg font-bold text-indigo-500">{estimateCefr(wpm, accuracy)}</span>
        </div>

        <div className="mt-5 flex justify-end gap-2">
          <Button variant="outline" size="sm" onClick={onReopen}>
            再读一遍
          </Button>
          <Button variant="primary" size="sm" onClick={onClose}>
            完成
          </Button>
        </div>
      </FocusTrap>
    </div>
  );
};

export default SessionSummary;
