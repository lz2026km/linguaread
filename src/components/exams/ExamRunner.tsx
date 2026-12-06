import React, { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { useTranslation } from 'react-i18next';
import {
  AlertTriangle,
  ArrowLeft,
  CheckCircle2,
  ChevronLeft,
  ChevronRight,
  Clock,
  Flag,
  Grid3X3,
  ListChecks,
  RotateCcw,
  Send,
  Trophy,
  XCircle,
} from 'lucide-react';
import type { ExamPaper } from '../../data/exams';
import Button from '../ui/Button';
import { addCard } from '../../services/srs/unifiedDeck';
import {
  createAttempt,
  estimateBand,
  EXAM_FAMILY_LABELS,
  formatCountdown,
  getInProgressAttemptForPaper,
  saveAttempt,
  scoreAttempt,
  type ExamAttempt,
} from '../../services/exams/examSession';

interface ExamRunnerProps {
  paper: ExamPaper;
  /** Resume an in-progress attempt instead of starting a new one. */
  initialAttempt?: ExamAttempt | null;
  onExit: () => void;
  onSubmitted?: (attempt: ExamAttempt) => void;
}

const ExamRunner: React.FC<ExamRunnerProps> = ({ paper, initialAttempt, onExit, onSubmitted }) => {
  const { t } = useTranslation();
  const [attempt, setAttempt] = useState<ExamAttempt>(() => {
    if (initialAttempt && !initialAttempt.submitted && initialAttempt.paperId === paper.id) {
      return initialAttempt;
    }
    // Reuse a saved in-progress attempt when the parent did not pass one
    // (also keeps StrictMode's double render from creating duplicates).
    const existing = getInProgressAttemptForPaper(paper.id);
    if (existing) return existing;
    const fresh = createAttempt(paper);
    saveAttempt(fresh);
    return fresh;
  });
  const [now, setNow] = useState(() => Date.now());
  const [showSubmitConfirm, setShowSubmitConfirm] = useState(false);
  const [showAnswerSheet, setShowAnswerSheet] = useState(false);
  const [reviewFilter, setReviewFilter] = useState<'all' | 'wrong'>('wrong');

  const attemptRef = useRef(attempt);
  attemptRef.current = attempt;
  const deadlineRef = useRef(Date.now() + attempt.remainingSeconds * 1000);
  const remainingRef = useRef(attempt.remainingSeconds);
  const submittingRef = useRef(false);
  const submittedRef = useRef(attempt.submitted);

  const remainingSeconds = attempt.submitted
    ? attempt.remainingSeconds
    : Math.max(0, Math.ceil((deadlineRef.current - now) / 1000));
  remainingRef.current = remainingSeconds;

  // 1 Hz clock for the countdown.
  useEffect(() => {
    if (attempt.submitted) return;
    const timer = setInterval(() => setNow(Date.now()), 1000);
    return () => clearInterval(timer);
  }, [attempt.submitted]);

  // Persist the remaining time periodically so a refresh can resume precisely.
  useEffect(() => {
    if (attempt.submitted) return;
    const timer = setInterval(() => {
      if (submittedRef.current) return;
      saveAttempt({ ...attemptRef.current, remainingSeconds: remainingRef.current, updatedAt: new Date().toISOString() });
    }, 10000);
    return () => clearInterval(timer);
  }, [attempt.submitted]);

  // Persist on unmount (navigating away keeps the attempt resumable).
  useEffect(() => {
    return () => {
      if (submittedRef.current) return;
      saveAttempt({ ...attemptRef.current, remainingSeconds: remainingRef.current, updatedAt: new Date().toISOString() });
    };
  }, []);

  const commit = useCallback((updater: (current: ExamAttempt) => ExamAttempt) => {
    setAttempt((current) => {
      const next = updater({
        ...current,
        remainingSeconds: remainingRef.current,
        updatedAt: new Date().toISOString(),
      });
      saveAttempt(next);
      return next;
    });
  }, []);

  const handleSubmit = useCallback(() => {
    if (submittingRef.current || submittedRef.current) return;
    submittingRef.current = true;
    const scored = scoreAttempt(paper, {
      ...attemptRef.current,
      remainingSeconds: remainingRef.current,
    });
    // Feed wrong answers into the unified SRS deck so errors drive review.
    paper.questions.forEach((question, index) => {
      const selected = scored.answers[String(index)];
      if (selected === undefined || selected === null || selected === question.correctAnswer) return;
      addCard({
        type: 'wrong-answer',
        front: question.questionZh || question.question,
        back: `正确答案：${question.options[question.correctAnswer] ?? ''}${
          question.explanationZh ? `｜${question.explanationZh}` : ''
        }`,
        source: paper.titleZh,
      });
    });
    saveAttempt(scored);
    submittedRef.current = true;
    setAttempt(scored);
    setShowSubmitConfirm(false);
    onSubmitted?.(scored);
  }, [paper, onSubmitted]);

  // Time is up: auto-submit.
  useEffect(() => {
    if (!attempt.submitted && remainingSeconds <= 0 && !submittedRef.current) {
      handleSubmit();
    }
  }, [remainingSeconds, attempt.submitted, handleSubmit]);

  const currentIndex = Math.min(attempt.currentIndex, Math.max(0, paper.questions.length - 1));
  const currentQuestion = paper.questions[currentIndex];
  const selectedOption = attempt.answers[String(currentIndex)];
  const isMarked = attempt.markedForReview.includes(String(currentIndex));
  const answeredCount = useMemo(
    () => paper.questions.filter((_, index) => attempt.answers[String(index)] !== null && attempt.answers[String(index)] !== undefined).length,
    [attempt.answers, paper.questions]
  );
  const markedCount = attempt.markedForReview.length;
  const progress = paper.questions.length > 0 ? Math.round((answeredCount / paper.questions.length) * 100) : 0;

  const selectAnswer = (optionIndex: number) => {
    if (attempt.submitted) return;
    commit((current) => ({
      ...current,
      answers: { ...current.answers, [String(currentIndex)]: optionIndex },
    }));
  };

  const goTo = (index: number) => {
    if (index < 0 || index >= paper.questions.length) return;
    commit((current) => ({ ...current, currentIndex: index }));
    setShowAnswerSheet(false);
  };

  const toggleMark = () => {
    if (attempt.submitted) return;
    commit((current) => {
      const key = String(currentIndex);
      const marked = current.markedForReview.includes(key)
        ? current.markedForReview.filter((item) => item !== key)
        : [...current.markedForReview, key];
      return { ...current, markedForReview: marked };
    });
  };

  const handleRetry = () => {
    const fresh = createAttempt(paper);
    saveAttempt(fresh);
    deadlineRef.current = Date.now() + fresh.remainingSeconds * 1000;
    submittingRef.current = false;
    submittedRef.current = false;
    setAttempt(fresh);
    setNow(Date.now());
    setReviewFilter('wrong');
  };

  if (paper.questions.length === 0) {
    return (
      <div className="bg-white dark:bg-gray-800 rounded-card border border-gray-100 dark:border-gray-700 p-6 text-center">
        <ListChecks className="w-10 h-10 mx-auto mb-3 text-indigo-500" />
        <p className="text-gray-700 dark:text-gray-200">{t('examMode.empty', '这套试卷暂无题目')}</p>
        <Button onClick={onExit} variant="outline" className="mt-4">
          {t('examMode.back', '返回试卷列表')}
        </Button>
      </div>
    );
  }

  // ---------------------------------------------------------------------------
  // Result / review view
  // ---------------------------------------------------------------------------
  if (attempt.submitted) {
    const percentage = attempt.percentage ?? 0;
    const band = attempt.bandLabel
      ? { label: attempt.bandLabel }
      : { label: estimateBand(attempt.family, percentage).label };
    const reviewIndexes = paper.questions
      .map((_, index) => index)
      .filter((index) => {
        if (reviewFilter === 'all') return true;
        return attempt.answers[String(index)] !== paper.questions[index].correctAnswer;
      });

    return (
      <div className="space-y-5">
        <div className="bg-white dark:bg-gray-800 rounded-card border border-gray-100 dark:border-gray-700 shadow-e1 p-6 text-center">
          <Trophy className="w-10 h-10 mx-auto mb-2 text-amber-500" aria-hidden="true" />
          <h2 className="text-lg font-semibold text-gray-800 dark:text-gray-100">{t('examMode.result', '考试结果')}</h2>
          <p className="text-sm text-text-muted mt-1">{paper.titleZh}</p>
          <div className="mt-4 flex items-end justify-center gap-2">
            <span
              className={`text-5xl font-bold ${
                percentage >= 80 ? 'text-green-500' : percentage >= 60 ? 'text-amber-500' : 'text-red-500'
              }`}
            >
              {attempt.correctCount ?? 0}
            </span>
            <span className="text-2xl text-text-muted mb-1">/ {attempt.totalQuestions ?? paper.questions.length}</span>
          </div>
          <p className="text-sm text-text-muted mt-1">
            {t('examMode.accuracy', '正确率')} {percentage}% · {(EXAM_FAMILY_LABELS[attempt.family] ?? EXAM_FAMILY_LABELS.general).nameZh}
          </p>
          <div className="mt-3 inline-flex items-center gap-2 px-4 py-2 rounded-full bg-indigo-50 dark:bg-indigo-900/30 text-indigo-700 dark:text-indigo-300 font-semibold">
            <span className="text-sm">{t('examMode.bandEstimate', '分数估算')}</span>
            <span>{band.label}</span>
          </div>
        </div>

        {attempt.sectionScores && attempt.sectionScores.length > 0 && (
          <div className="bg-white dark:bg-gray-800 rounded-card border border-gray-100 dark:border-gray-700 shadow-e1 p-4 sm:p-5">
            <h3 className="font-semibold text-gray-800 dark:text-gray-100 mb-3">{t('examMode.sectionScores', '分项得分')}</h3>
            <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-3">
              {attempt.sectionScores.map((section) => (
                <div key={section.section} className="rounded-control bg-gray-50 dark:bg-gray-900/50 border border-gray-100 dark:border-gray-700 p-3">
                  <div className="flex items-center justify-between text-sm mb-1">
                    <span className="text-gray-700 dark:text-gray-200">{section.sectionZh}</span>
                    <span className="font-semibold text-indigo-600 dark:text-indigo-400">{section.percentage}%</span>
                  </div>
                  <div className="h-2 rounded-full bg-gray-200 dark:bg-gray-700 overflow-hidden" aria-hidden="true">
                    <div className="h-full rounded-full bg-indigo-500" style={{ width: `${section.percentage}%` }} />
                  </div>
                  <p className="text-xs text-text-muted mt-1">
                    {section.correct} / {section.total}
                  </p>
                </div>
              ))}
            </div>
          </div>
        )}

        <div className="bg-white dark:bg-gray-800 rounded-card border border-gray-100 dark:border-gray-700 shadow-e1 p-4 sm:p-5">
          <div className="flex flex-wrap items-center justify-between gap-2 mb-4">
            <h3 className="font-semibold text-gray-800 dark:text-gray-100">{t('examMode.review', '逐题解析')}</h3>
            <div className="flex gap-2">
              <Button
                size="sm"
                variant={reviewFilter === 'wrong' ? 'primary' : 'outline'}
                onClick={() => setReviewFilter('wrong')}
                aria-pressed={reviewFilter === 'wrong'}
              >
                {t('examMode.onlyWrong', '仅错题')}
              </Button>
              <Button
                size="sm"
                variant={reviewFilter === 'all' ? 'primary' : 'outline'}
                onClick={() => setReviewFilter('all')}
                aria-pressed={reviewFilter === 'all'}
              >
                {t('examMode.allQuestions', '全部题目')}
              </Button>
            </div>
          </div>

          {reviewIndexes.length === 0 ? (
            <p className="text-sm text-green-600 dark:text-green-400 text-center py-6">
              {t('examMode.allCorrect', '全部答对，太棒了！')}
            </p>
          ) : (
            <div className="space-y-4">
              {reviewIndexes.map((index) => {
                const question = paper.questions[index];
                const selected = attempt.answers[String(index)];
                const isCorrect = selected === question.correctAnswer;
                const letters = ['A', 'B', 'C', 'D', 'E', 'F'];
                return (
                  <div
                    key={`${question.id}-${index}`}
                    className={`rounded-control border p-4 ${
                      isCorrect
                        ? 'border-green-200 dark:border-green-900/50 bg-green-50/40 dark:bg-green-900/10'
                        : 'border-red-200 dark:border-red-900/50 bg-red-50/40 dark:bg-red-900/10'
                    }`}
                  >
                    <div className="flex items-start gap-2">
                      {isCorrect ? (
                        <CheckCircle2 className="w-5 h-5 text-green-500 flex-shrink-0 mt-0.5" aria-hidden="true" />
                      ) : (
                        <XCircle className="w-5 h-5 text-red-500 flex-shrink-0 mt-0.5" aria-hidden="true" />
                      )}
                      <div className="min-w-0">
                        <p className="font-medium text-gray-800 dark:text-gray-100 whitespace-pre-line">
                          {index + 1}. {question.questionZh || question.question}
                        </p>
                        {question.questionZh && (
                          <p className="text-sm text-text-muted mt-1 whitespace-pre-line">{question.question}</p>
                        )}
                      </div>
                    </div>

                    <div className="mt-3 space-y-1.5 text-sm">
                      <p className={isCorrect ? 'text-green-700 dark:text-green-300' : 'text-red-600 dark:text-red-400'}>
                        {t('examMode.yourAnswer', '你的答案')}：
                        {selected === undefined || selected === null
                          ? t('examMode.notAnswered', '未作答')
                          : `${letters[selected] ?? selected + 1}. ${question.options[selected]}`}
                      </p>
                      <p className="text-green-700 dark:text-green-300">
                        {t('examMode.correctAnswer', '正确答案')}：
                        {`${letters[question.correctAnswer] ?? question.correctAnswer + 1}. ${question.options[question.correctAnswer]}`}
                      </p>
                    </div>

                    {(question.explanation || question.explanationZh) && (
                      <div className="mt-3 p-3 rounded-lg bg-indigo-50 dark:bg-indigo-900/20 text-sm text-indigo-800 dark:text-indigo-200">
                        <p className="font-medium mb-1">{t('examMode.explanation', '解析')}</p>
                        {question.explanationZh && <p className="whitespace-pre-line">{question.explanationZh}</p>}
                        {question.explanation && (
                          <p className="mt-1 text-indigo-700/80 dark:text-indigo-300/80 whitespace-pre-line">{question.explanation}</p>
                        )}
                      </div>
                    )}
                  </div>
                );
              })}
            </div>
          )}
        </div>

        <div className="flex flex-col sm:flex-row gap-3">
          <Button onClick={handleRetry} variant="primary" size="lg" fullWidth icon={<RotateCcw className="w-4 h-4" />}>
            {t('examMode.retry', '再考一次')}
          </Button>
          <Button onClick={onExit} variant="outline" size="lg" fullWidth icon={<ArrowLeft className="w-4 h-4" />}>
            {t('examMode.back', '返回试卷列表')}
          </Button>
        </div>
      </div>
    );
  }

  // ---------------------------------------------------------------------------
  // Running view
  // ---------------------------------------------------------------------------
  const letters = ['A', 'B', 'C', 'D', 'E', 'F'];
  const timeIsLow = remainingSeconds <= 300;
  const markers = paper.questions.map((_, index) => {
    const answered = attempt.answers[String(index)] !== null && attempt.answers[String(index)] !== undefined;
    const marked = attempt.markedForReview.includes(String(index));
    return { index, answered, marked, current: index === currentIndex };
  });

  return (
    <div className="grid grid-cols-1 xl:grid-cols-[minmax(0,1fr)_300px] gap-5">
      {/* Question column */}
      <div className="min-w-0 space-y-4">
        <div className="bg-white dark:bg-gray-800 rounded-card border border-gray-100 dark:border-gray-700 shadow-e1 p-4 sm:p-5">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div>
              <h2 className="font-semibold text-gray-800 dark:text-gray-100 truncate">{paper.titleZh}</h2>
              <p className="text-xs text-text-muted mt-0.5">
                {(EXAM_FAMILY_LABELS[attempt.family] ?? EXAM_FAMILY_LABELS.general).nameZh} · {t('examMode.questionCount', '共 {{count}} 题', { count: paper.questions.length })}
              </p>
            </div>
            <div
              className={`flex items-center gap-2 px-3 py-1.5 rounded-full font-mono font-semibold ${
                timeIsLow
                  ? 'bg-red-100 text-red-700 dark:bg-red-900/40 dark:text-red-300'
                  : 'bg-indigo-50 text-indigo-700 dark:bg-indigo-900/30 dark:text-indigo-300'
              }`}
              role="timer"
              aria-label={t('examMode.timeLeft', '剩余时间')}
            >
              <Clock className="w-4 h-4" aria-hidden="true" />
              {formatCountdown(remainingSeconds)}
            </div>
          </div>

          <div className="mt-3 h-2 rounded-full bg-gray-200 dark:bg-gray-700 overflow-hidden" role="progressbar" aria-valuenow={progress} aria-valuemin={0} aria-valuemax={100} aria-label={t('examMode.progress', '答题进度')}>
            <div className="h-full rounded-full bg-indigo-500 transition-all" style={{ width: `${progress}%` }} />
          </div>
          <div className="flex items-center justify-between text-xs text-text-muted mt-1.5">
            <span>
              {t('examMode.answered', '已答')} {answeredCount}/{paper.questions.length}
            </span>
            <span>
              {t('examMode.marked', '标记')} {markedCount}
            </span>
          </div>
        </div>

        <div className="bg-white dark:bg-gray-800 rounded-card border border-gray-100 dark:border-gray-700 shadow-e1 p-4 sm:p-6">
          <div className="flex items-center justify-between gap-2 mb-4">
            <span className="text-xs font-semibold px-2 py-1 rounded-full bg-indigo-50 dark:bg-indigo-900/30 text-indigo-600 dark:text-indigo-300">
              {currentIndex + 1} / {paper.questions.length}
            </span>
            <Button
              size="sm"
              variant={isMarked ? 'primary' : 'outline'}
              onClick={toggleMark}
              aria-pressed={isMarked}
              icon={<Flag className="w-4 h-4" />}
            >
              {isMarked ? t('examMode.unmark', '取消标记') : t('examMode.mark', '标记待回看')}
            </Button>
          </div>

          <p className="text-lg font-semibold text-gray-800 dark:text-gray-100 whitespace-pre-line">
            {currentQuestion.questionZh || currentQuestion.question}
          </p>
          {currentQuestion.questionZh && (
            <p className="text-sm text-text-muted mt-2 whitespace-pre-line">{currentQuestion.question}</p>
          )}

          <div className="mt-5 space-y-3" role="radiogroup" aria-label={t('examMode.options', '选项')}>
            {currentQuestion.options.map((option, index) => {
              const isSelected = selectedOption === index;
              return (
                <button
                  key={`${option}-${index}`}
                  type="button"
                  role="radio"
                  aria-checked={isSelected}
                  onClick={() => selectAnswer(index)}
                  className={`w-full flex items-start gap-3 p-3.5 rounded-control border-2 text-left transition-colors ${
                    isSelected
                      ? 'border-indigo-500 bg-indigo-50 dark:bg-indigo-900/30 text-indigo-800 dark:text-indigo-200'
                      : 'border-gray-200 dark:border-gray-700 hover:border-indigo-300 dark:hover:border-indigo-700 text-gray-700 dark:text-gray-200'
                  }`}
                >
                  <span
                    className={`w-7 h-7 rounded-full flex items-center justify-center text-xs font-bold flex-shrink-0 ${
                      isSelected ? 'bg-indigo-600 text-white' : 'bg-gray-100 dark:bg-gray-700 text-gray-600 dark:text-gray-300'
                    }`}
                    aria-hidden="true"
                  >
                    {letters[index] ?? index + 1}
                  </span>
                  <span className="text-sm sm:text-base whitespace-pre-line">{option}</span>
                </button>
              );
            })}
          </div>

          <div className="flex items-center justify-between gap-3 mt-6">
            <Button onClick={() => goTo(currentIndex - 1)} disabled={currentIndex === 0} variant="outline" icon={<ChevronLeft className="w-4 h-4" />}>
              {t('examMode.prev', '上一题')}
            </Button>
            {currentIndex < paper.questions.length - 1 ? (
              <Button onClick={() => goTo(currentIndex + 1)} variant="primary" iconRight={<ChevronRight className="w-4 h-4" />}>
                {t('examMode.next', '下一题')}
              </Button>
            ) : (
              <Button onClick={() => setShowSubmitConfirm(true)} variant="success" icon={<Send className="w-4 h-4" />}>
                {t('examMode.submit', '交卷')}
              </Button>
            )}
          </div>
        </div>
      </div>

      {/* Answer sheet column */}
      <aside className="xl:sticky xl:top-24 self-start space-y-4">
        <div className="bg-white dark:bg-gray-800 rounded-card border border-gray-100 dark:border-gray-700 shadow-e1 p-4">
          <div className="flex items-center justify-between gap-2 mb-3">
            <h3 className="font-semibold text-gray-800 dark:text-gray-100 flex items-center gap-1.5">
              <Grid3X3 className="w-4 h-4 text-indigo-500" aria-hidden="true" />
              {t('examMode.answerSheet', '答题卡')}
            </h3>
            <Button
              size="xs"
              variant="ghost"
              className="xl:hidden"
              onClick={() => setShowAnswerSheet((value) => !value)}
              aria-expanded={showAnswerSheet}
            >
              {showAnswerSheet ? t('examMode.hide', '收起') : t('examMode.show', '展开')}
            </Button>
          </div>

          <div className={`${showAnswerSheet ? 'block' : 'hidden'} xl:block`}>
            <div className="grid grid-cols-6 sm:grid-cols-8 xl:grid-cols-5 gap-2">
              {markers.map((marker) => (
                <button
                  key={marker.index}
                  type="button"
                  onClick={() => goTo(marker.index)}
                  aria-label={t('examMode.jumpTo', '跳到第 {{number}} 题', { number: marker.index + 1 })}
                  aria-current={marker.current ? 'true' : undefined}
                  className={`relative h-9 rounded-lg text-xs font-semibold border transition-colors ${
                    marker.answered
                      ? 'bg-indigo-600 border-indigo-600 text-white'
                      : 'bg-gray-50 dark:bg-gray-900/50 border-gray-200 dark:border-gray-700 text-gray-600 dark:text-gray-300 hover:border-indigo-400'
                  } ${marker.current ? 'ring-2 ring-offset-1 ring-indigo-400 dark:ring-offset-gray-800' : ''}`}
                >
                  {marker.index + 1}
                  {marker.marked && (
                    <span className="absolute -top-1 -right-1 w-2.5 h-2.5 rounded-full bg-amber-400" aria-hidden="true" />
                  )}
                </button>
              ))}
            </div>

            <div className="flex flex-wrap gap-3 mt-3 text-[11px] text-text-muted">
              <span className="flex items-center gap-1">
                <span className="w-3 h-3 rounded bg-indigo-600" aria-hidden="true" />
                {t('examMode.legendAnswered', '已答')}
              </span>
              <span className="flex items-center gap-1">
                <span className="w-3 h-3 rounded bg-amber-400" aria-hidden="true" />
                {t('examMode.legendMarked', '标记')}
              </span>
              <span className="flex items-center gap-1">
                <span className="w-3 h-3 rounded border border-gray-300 dark:border-gray-600" aria-hidden="true" />
                {t('examMode.legendUnanswered', '未答')}
              </span>
            </div>
          </div>

          <Button
            onClick={() => setShowSubmitConfirm(true)}
            variant="success"
            fullWidth
            className="mt-4"
            icon={<Send className="w-4 h-4" />}
          >
            {t('examMode.submit', '交卷')}
          </Button>
          <Button onClick={onExit} variant="ghost" fullWidth className="mt-2" icon={<ArrowLeft className="w-4 h-4" />}>
            {t('examMode.saveExit', '保存并退出')}
          </Button>
        </div>

        <div className="rounded-card border border-amber-200 dark:border-amber-900/50 bg-amber-50 dark:bg-amber-900/20 p-3 text-xs text-amber-800 dark:text-amber-200">
          <p className="flex items-start gap-1.5">
            <AlertTriangle className="w-4 h-4 flex-shrink-0 mt-0.5" aria-hidden="true" />
            {t('examMode.tip', '考试模式不显示对错提示；交卷后可查看分项得分与逐题解析。离开页面会自动保存，可稍后继续。')}
          </p>
        </div>
      </aside>

      {/* Submit confirmation */}
      {showSubmitConfirm && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 backdrop-blur-sm p-4" role="dialog" aria-modal="true" aria-label={t('examMode.confirmSubmit', '确认交卷')}>
          <div className="w-full max-w-sm rounded-card bg-white dark:bg-gray-800 p-6 shadow-xl">
            <h3 className="text-lg font-semibold text-gray-800 dark:text-gray-100 mb-2">{t('examMode.confirmSubmit', '确认交卷')}</h3>
            <p className="text-sm text-gray-600 dark:text-gray-300">
              {t('examMode.submitSummary', '已答 {{answered}} 题，未答 {{unanswered}} 题，标记 {{marked}} 题。交卷后将不能修改答案。', {
                answered: answeredCount,
                unanswered: paper.questions.length - answeredCount,
                marked: markedCount,
              })}
            </p>
            <div className="flex gap-3 mt-5">
              <Button variant="outline" fullWidth onClick={() => setShowSubmitConfirm(false)}>
                {t('common.cancel', '取消')}
              </Button>
              <Button variant="success" fullWidth onClick={handleSubmit} icon={<Send className="w-4 h-4" />}>
                {t('examMode.confirm', '确认交卷')}
              </Button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default ExamRunner;
