import React, { useEffect, useMemo, useState } from 'react';
import { useTranslation } from 'react-i18next';
import { Brain, Download, Eye, Layers3, Pause, Sparkles, Volume2 } from 'lucide-react';
import Button from '../ui/Button';
import EmptyState from '../ui/EmptyState';
import { useSpeechSynthesis } from '../../hooks/useSpeechSynthesis';
import {
  LEECH_THRESHOLD,
  UNIFIED_CARD_TYPE_LABELS,
  getDueCards,
  getStats,
  gradeCard,
  loadUnifiedDeck,
  seedFromSources,
  setDailyLimits,
  suspendCard,
  unsuspendCard,
  type UnifiedCard,
  type UnifiedCardType,
  type UnifiedDeckStats,
} from '../../services/srs/unifiedDeck';
import type { Grade } from '../../services/srs/fsrs';

const TYPE_FILTERS: Array<{ id: 'all' | UnifiedCardType; label: string; labelZh: string }> = [
  { id: 'all', label: 'All', labelZh: '全部' },
  { id: 'vocabulary', label: 'Vocabulary', labelZh: '词汇' },
  { id: 'idiom', label: 'Idiom', labelZh: '习语' },
  { id: 'grammar', label: 'Grammar', labelZh: '语法' },
  { id: 'listening', label: 'Listening', labelZh: '听力' },
  { id: 'writing', label: 'Writing', labelZh: '写作' },
  { id: 'wrong-answer', label: 'Wrong answer', labelZh: '错题' },
];

const GRADES: Array<{ grade: Grade; label: string; labelZh: string; className: string }> = [
  { grade: 1, label: 'Again', labelZh: '忘记', className: 'bg-red-100 text-red-700 hover:bg-red-200 dark:bg-red-900/30 dark:text-red-300' },
  { grade: 2, label: 'Hard', labelZh: '困难', className: 'bg-orange-100 text-orange-700 hover:bg-orange-200 dark:bg-orange-900/30 dark:text-orange-300' },
  { grade: 3, label: 'Good', labelZh: '记得', className: 'bg-green-100 text-green-700 hover:bg-green-200 dark:bg-green-900/30 dark:text-green-300' },
  { grade: 4, label: 'Easy', labelZh: '简单', className: 'bg-indigo-100 text-indigo-700 hover:bg-indigo-200 dark:bg-indigo-900/30 dark:text-indigo-300' },
];

interface UnifiedDeckPanelProps {
  className?: string;
}

const UnifiedDeckPanel: React.FC<UnifiedDeckPanelProps> = ({ className = '' }) => {
  const { t } = useTranslation();
  const { speak } = useSpeechSynthesis();
  const [queue, setQueue] = useState<UnifiedCard[]>([]);
  const [stats, setStats] = useState<UnifiedDeckStats | null>(null);
  const [revealed, setRevealed] = useState(false);
  const [typeFilter, setTypeFilter] = useState<'all' | UnifiedCardType>('all');
  const [message, setMessage] = useState('');
  const [newLimit, setNewLimit] = useState(20);
  const [reviewLimit, setReviewLimit] = useState(100);

  const refresh = (keepQueue = false) => {
    const nextStats = getStats();
    setStats(nextStats);
    setNewLimit(nextStats.limits.newCards);
    setReviewLimit(nextStats.limits.reviews);
    if (!keepQueue) {
      setQueue(getDueCards());
      setRevealed(false);
    }
  };

  useEffect(() => {
    const seeded = seedFromSources();
    if (seeded.added > 0) {
      setMessage(t('srs.seeded', '已从生词本 / 错题本导入 {{count}} 张卡片', { count: seeded.added }));
    }
    refresh();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const visibleQueue = useMemo(
    () => (typeFilter === 'all' ? queue : queue.filter((card) => card.type === typeFilter)),
    [queue, typeFilter]
  );
  const current = visibleQueue[0];

  const handleGrade = (grade: Grade) => {
    if (!current) return;
    const updated = gradeCard(current.id, grade);
    setQueue((prev) => prev.filter((card) => card.id !== current.id));
    setRevealed(false);
    if (updated?.suspended) {
      setMessage(
        t('srs.leech', '该卡片已遗忘 {{count}} 次，已自动暂停。可在统计中恢复。', {
          count: LEECH_THRESHOLD,
        })
      );
    } else {
      setMessage('');
    }
    refresh(true);
  };

  const handleSuspend = () => {
    if (!current) return;
    suspendCard(current.id);
    setQueue((prev) => prev.filter((card) => card.id !== current.id));
    setRevealed(false);
    setMessage(t('srs.suspended', '卡片已暂停，可在统计中恢复'));
    refresh(true);
  };

  const handleSeed = () => {
    const result = seedFromSources();
    setMessage(
      result.added > 0
        ? t('srs.seeded', '已从生词本 / 错题本导入 {{count}} 张卡片', { count: result.added })
        : t('srs.seedEmpty', '没有可导入的新内容')
    );
    refresh();
  };

  const handleSaveLimits = () => {
    setDailyLimits({ newCards: Math.max(0, newLimit), reviews: Math.max(0, reviewLimit) });
    setMessage(t('srs.limitsSaved', '每日上限已更新'));
    refresh();
  };

  const resumeLeeches = () => {
    const suspended = loadUnifiedDeck().filter((card) => card.suspended);
    if (suspended.length === 0) {
      setMessage(t('srs.noSuspendedInQueue', '当前队列里没有暂停的卡片'));
      return;
    }
    suspended.forEach((card) => unsuspendCard(card.id));
    setMessage(t('srs.resumed', '已恢复暂停的卡片'));
    refresh();
  };

  return (
    <section className={`space-y-4 ${className}`} aria-label={t('srs.unifiedTitle', '统一复习')}>
      <div className="bg-white dark:bg-gray-800 rounded-card border border-gray-100 dark:border-gray-700 shadow-e1 p-4">
        <div className="flex flex-wrap items-center justify-between gap-2 mb-3">
          <div className="flex items-center gap-2">
            <div className="w-9 h-9 rounded-control bg-indigo-50 dark:bg-indigo-900/30 text-indigo-600 dark:text-indigo-300 flex items-center justify-center">
              <Layers3 className="w-5 h-5" aria-hidden="true" />
            </div>
            <div>
              <h2 className="font-semibold text-gray-800 dark:text-gray-100">{t('srs.unifiedTitle', '统一复习')}</h2>
              <p className="text-xs text-text-muted">
                {t('srs.unifiedSubtitle', '词汇 · 习语 · 语法 · 听力 · 写作 · 错题 共用一套 FSRS 调度')}
              </p>
            </div>
          </div>
          <Button size="sm" variant="outline" onClick={handleSeed} icon={<Download className="w-4 h-4" />}>
            {t('srs.importSources', '从错题 / 生词本导入')}
          </Button>
        </div>

        {stats && (
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
            <div className="rounded-control bg-indigo-50 dark:bg-indigo-900/20 p-2.5 text-center">
              <p className="text-xl font-bold text-indigo-600 dark:text-indigo-300">{stats.due}</p>
              <p className="text-[11px] text-text-muted">{t('srs.due', '到期')}</p>
            </div>
            <div className="rounded-control bg-gray-50 dark:bg-gray-900/50 p-2.5 text-center">
              <p className="text-xl font-bold text-gray-700 dark:text-gray-200">
                {stats.todayNew}/{stats.limits.newCards}
              </p>
              <p className="text-[11px] text-text-muted">{t('srs.todayNew', '今日新卡')}</p>
            </div>
            <div className="rounded-control bg-gray-50 dark:bg-gray-900/50 p-2.5 text-center">
              <p className="text-xl font-bold text-gray-700 dark:text-gray-200">
                {stats.todayReviews}/{stats.limits.reviews}
              </p>
              <p className="text-[11px] text-text-muted">{t('srs.todayReviews', '今日复习')}</p>
            </div>
            <div className="rounded-control bg-amber-50 dark:bg-amber-900/20 p-2.5 text-center">
              <p className="text-xl font-bold text-amber-600 dark:text-amber-300">{stats.suspended}</p>
              <p className="text-[11px] text-text-muted">{t('srs.suspendedCount', '已暂停')}</p>
            </div>
          </div>
        )}

        <div className="mt-3 flex flex-wrap items-end gap-2">
          <label className="text-xs text-text-muted">
            {t('srs.newLimit', '每日新卡')}
            <input
              type="number"
              min={0}
              max={500}
              value={newLimit}
              onChange={(event) => setNewLimit(Number(event.target.value))}
              className="ml-1 w-16 px-2 py-1 rounded-lg border border-gray-200 dark:border-gray-700 bg-white dark:bg-gray-900 text-gray-800 dark:text-gray-100 text-sm"
              aria-label={t('srs.newLimit', '每日新卡')}
            />
          </label>
          <label className="text-xs text-text-muted">
            {t('srs.reviewLimit', '每日复习')}
            <input
              type="number"
              min={0}
              max={2000}
              value={reviewLimit}
              onChange={(event) => setReviewLimit(Number(event.target.value))}
              className="ml-1 w-20 px-2 py-1 rounded-lg border border-gray-200 dark:border-gray-700 bg-white dark:bg-gray-900 text-gray-800 dark:text-gray-100 text-sm"
              aria-label={t('srs.reviewLimit', '每日复习')}
            />
          </label>
          <Button size="sm" variant="soft" onClick={handleSaveLimits}>
            {t('common.save', '保存')}
          </Button>
          {stats && stats.suspended > 0 && (
            <Button size="sm" variant="ghost" onClick={resumeLeeches} icon={<Sparkles className="w-3.5 h-3.5" />}>
              {t('srs.resumeSuspended', '恢复暂停卡片')}
            </Button>
          )}
        </div>
      </div>

      <div className="flex flex-wrap gap-1.5" role="group" aria-label={t('srs.typeFilter', '卡片类型筛选')}>
        {TYPE_FILTERS.map((filter) => (
          <Button
            key={filter.id}
            size="xs"
            variant={typeFilter === filter.id ? 'primary' : 'outline'}
            aria-pressed={typeFilter === filter.id}
            onClick={() => {
              setTypeFilter(filter.id);
              setRevealed(false);
            }}
            className="!rounded-full"
          >
            {t(`srs.type.${filter.id}`, filter.labelZh)}
            {filter.id !== 'all' && stats ? ` ${stats.byType[filter.id]}` : ''}
          </Button>
        ))}
      </div>

      {message && (
        <p className="text-xs text-indigo-600 dark:text-indigo-300" role="status" aria-live="polite">
          {message}
        </p>
      )}

      {current ? (
        <div className="bg-white dark:bg-gray-800 rounded-card border border-gray-100 dark:border-gray-700 shadow-e2 p-5">
          <div className="flex flex-wrap items-center justify-between gap-2 mb-3">
            <span className={`text-xs px-2 py-0.5 rounded-full font-medium ${UNIFIED_CARD_TYPE_LABELS[current.type].badge}`}>
              {UNIFIED_CARD_TYPE_LABELS[current.type].labelZh}
            </span>
            <div className="flex items-center gap-2">
              <span className="text-[11px] text-text-muted">
                {t('srs.remaining', '队列剩余 {{count}}', { count: visibleQueue.length })}
              </span>
              {current.fsrsState.lapses >= LEECH_THRESHOLD - 2 && (
                <span className="text-[11px] text-amber-600 dark:text-amber-400">
                  {t('srs.leechWarning', '遗忘 {{count}} 次', { count: current.fsrsState.lapses })}
                </span>
              )}
            </div>
          </div>

          <div className="text-center py-4">
            <p className="text-2xl font-bold text-gray-800 dark:text-gray-100 break-words">{current.front}</p>
            <p className="text-xs text-text-muted mt-1">{current.source}</p>
            <Button
              variant="ghost"
              size="sm"
              className="mt-2 !rounded-full"
              onClick={() => speak(current.front)}
              aria-label={t('srs.speak', '朗读')}
              icon={<Volume2 className="w-4 h-4" />}
            />
          </div>

          {revealed ? (
            <div className="space-y-3">
              <div className="rounded-control bg-gray-50 dark:bg-gray-900/50 border border-gray-100 dark:border-gray-700 p-4">
                <p className="text-xs text-text-muted mb-1">{t('srs.answer', '答案')}</p>
                <p className="text-gray-800 dark:text-gray-100 whitespace-pre-line">{current.back}</p>
              </div>
              <div className="grid grid-cols-4 gap-2">
                {GRADES.map(({ grade, label, labelZh, className }) => (
                  <Button
                    key={grade}
                    onClick={() => handleGrade(grade)}
                    variant="soft"
                    className={`!h-auto !py-2.5 !rounded-control !text-xs sm:!text-sm ${className}`}
                    aria-label={t('srs.grade', '评分 {{label}}', { label: t(`srs.grade.${label.toLowerCase()}`, labelZh) })}
                  >
                    {t(`srs.grade.${label.toLowerCase()}`, labelZh)}
                  </Button>
                ))}
              </div>
              <div className="flex justify-center">
                <Button size="sm" variant="ghost" onClick={handleSuspend} icon={<Pause className="w-3.5 h-3.5" />}>
                  {t('srs.suspend', '暂停这张卡')}
                </Button>
              </div>
            </div>
          ) : (
            <Button
              variant="primary"
              fullWidth
              onClick={() => setRevealed(true)}
              icon={<Eye className="w-4 h-4" />}
            >
              {t('srs.reveal', '显示答案')}
            </Button>
          )}
        </div>
      ) : (
        <EmptyState
          size="sm"
          icon={<Brain />}
          title={t('srs.emptyTitle', '今日统一复习已完成')}
          description={t('srs.emptyDesc', '新的卡片会在明天到期；你也可以从错题本或生词本导入更多内容。')}
          action={{ label: t('srs.importSources', '从错题 / 生词本导入'), onClick: handleSeed }}
        />
      )}
    </section>
  );
};

export default UnifiedDeckPanel;
