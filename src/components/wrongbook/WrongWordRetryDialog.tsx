import React, { useEffect, useId, useMemo, useRef, useState } from 'react';
import { useTranslation } from 'react-i18next';
import {
  ArrowRight,
  Check,
  CheckCircle2,
  Eye,
  RotateCcw,
  Sparkles,
  X,
  XCircle,
} from 'lucide-react';
import Button from '../ui/Button';
import { useDialogFocus } from '../../hooks/useDialogFocus';
import type { WrongType, WrongWord } from '../../types';
import {
  buildRetryQuestions,
  normalizeRetryAnswer,
  type RetryQuestion,
} from './retryEngine';

const AUTO_MASTER_STORAGE_KEY = 'linguaread_wrongbook_retry_auto_master';

function loadAutoMasterPreference(): boolean {
  try {
    const stored = localStorage.getItem(AUTO_MASTER_STORAGE_KEY);
    return stored === null ? true : stored !== '0';
  } catch {
    return true;
  }
}

function saveAutoMasterPreference(value: boolean): void {
  try {
    localStorage.setItem(AUTO_MASTER_STORAGE_KEY, value ? '1' : '0');
  } catch {
    // Storage unavailable (private mode): keep the in-memory toggle only.
  }
}

export interface WrongWordRetryDialogProps {
  /** Unmastered wrong items to ask in this session (snapshot taken when retry starts). */
  items: WrongWord[];
  /** Pool used to draw distractor options; defaults to `items`. */
  pool?: WrongWord[];
  /** Called once per answered question. `markMastered` is true when it should be mastered now. */
  onAnswer: (item: WrongWord, correct: boolean, markMastered: boolean) => void;
  /** Called when the user manually marks an item as mastered after a correct answer. */
  onMarkMastered: (itemId: string) => void;
  /** Called when the dialog should close (finished or confirmed exit). */
  onClose: () => void;
}

interface AnswerRecord {
  item: WrongWord;
  question: RetryQuestion;
  correct: boolean;
  given: string;
}

interface FeedbackState {
  correct: boolean;
  given: string;
  selfMarked?: boolean;
}

const TYPE_META: Record<WrongType, { key: string; fallback: string }> = {
  meaning: { key: 'wrongBook.retry.typeMeaning', fallback: '词义' },
  spelling: { key: 'wrongBook.retry.typeSpelling', fallback: '拼写' },
  pronunciation: { key: 'wrongBook.retry.typePronunciation', fallback: '发音' },
  grammar: { key: 'wrongBook.retry.typeGrammar', fallback: '语法' },
};

/**
 * Focused in-page retry quiz for unmastered wrong-book items.
 * Render conditionally (mount = open) so every retry session starts clean.
 */
const WrongWordRetryDialog: React.FC<WrongWordRetryDialogProps> = ({
  items,
  pool,
  onAnswer,
  onMarkMastered,
  onClose,
}) => {
  const { t } = useTranslation();
  const titleId = useId();
  const exitTitleId = useId();
  const exitDescId = useId();
  const promptId = useId();
  const answerInputId = useId();
  const selfAnswerId = useId();

  const [poolSnapshot] = useState<WrongWord[]>(() =>
    pool && pool.length > 0 ? [...pool] : [...items],
  );
  const [questions, setQuestions] = useState<RetryQuestion[]>(() =>
    buildRetryQuestions(items, poolSnapshot),
  );
  const [questionIndex, setQuestionIndex] = useState(0);
  const [records, setRecords] = useState<AnswerRecord[]>([]);
  const [phase, setPhase] = useState<'quiz' | 'summary'>('quiz');
  const [autoMaster, setAutoMaster] = useState(loadAutoMasterPreference);
  const [selectedOption, setSelectedOption] = useState<string | null>(null);
  const [typedAnswer, setTypedAnswer] = useState('');
  const [revealed, setRevealed] = useState(false);
  const [feedback, setFeedback] = useState<FeedbackState | null>(null);
  const [masteredIds, setMasteredIds] = useState<Set<string>>(() => new Set());
  const [showExitConfirm, setShowExitConfirm] = useState(false);

  const firstOptionRef = useRef<HTMLButtonElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);
  const nextBtnRef = useRef<HTMLButtonElement>(null);
  const selfCorrectRef = useRef<HTMLButtonElement>(null);
  const summaryPrimaryRef = useRef<HTMLButtonElement>(null);
  const confirmCancelRef = useRef<HTMLButtonElement>(null);
  const focusBeforeConfirmRef = useRef<HTMLElement | null>(null);
  const prevConfirmRef = useRef(false);

  const isSummary = phase === 'summary' || questions.length === 0;
  const question = !isSummary ? questions[questionIndex] : undefined;
  const isAnswered = feedback !== null;

  const handleEscape = () => {
    if (showExitConfirm) {
      setShowExitConfirm(false);
      return;
    }
    if (isSummary) {
      onClose();
      return;
    }
    setShowExitConfirm(true);
  };

  const { ref: dialogRef, dialogProps } = useDialogFocus<HTMLDivElement>(true, handleEscape, {
    labelledBy: titleId,
    autoFocus: false,
  });

  const resetQuestionState = () => {
    setSelectedOption(null);
    setTypedAnswer('');
    setRevealed(false);
    setFeedback(null);
  };

  const recordResult = (current: RetryQuestion, correct: boolean) => {
    const mark = correct && autoMaster;
    onAnswer(current.item, correct, mark);
    if (mark) {
      setMasteredIds((prev) => {
        const next = new Set(prev);
        next.add(current.item.id);
        return next;
      });
    }
  };

  const handleChooseOption = (option: string) => {
    if (!question || question.kind !== 'choice' || feedback) return;
    const correct = normalizeRetryAnswer(option) === normalizeRetryAnswer(question.correctAnswer);
    setSelectedOption(option);
    setFeedback({ correct, given: option });
    recordResult(question, correct);
  };

  const handleSubmitInput = (event?: React.FormEvent) => {
    event?.preventDefault();
    if (!question || question.kind !== 'input' || feedback) return;
    const given = typedAnswer.trim();
    if (!given) return;
    const correct = normalizeRetryAnswer(given) === normalizeRetryAnswer(question.correctAnswer);
    setFeedback({ correct, given });
    recordResult(question, correct);
  };

  const handleReveal = (event?: React.FormEvent) => {
    event?.preventDefault();
    if (!question || question.kind !== 'self-check' || revealed || feedback) return;
    setRevealed(true);
  };

  const handleSelfMark = (correct: boolean) => {
    if (!question || question.kind !== 'self-check' || !revealed || feedback) return;
    const given = typedAnswer.trim();
    setFeedback({ correct, given, selfMarked: true });
    recordResult(question, correct);
  };

  const handleNext = () => {
    if (!question || !feedback) return;
    const nextRecords: AnswerRecord[] = [
      ...records,
      { item: question.item, question, correct: feedback.correct, given: feedback.given },
    ];
    setRecords(nextRecords);
    resetQuestionState();
    if (questionIndex + 1 >= questions.length) {
      setPhase('summary');
    } else {
      setQuestionIndex(questionIndex + 1);
    }
  };

  const handleMarkMastered = () => {
    if (!question || masteredIds.has(question.item.id)) return;
    onMarkMastered(question.item.id);
    setMasteredIds((prev) => {
      const next = new Set(prev);
      next.add(question.item.id);
      return next;
    });
  };

  const handleRetryMissed = () => {
    const missed = records.filter((record) => !record.correct).map((record) => record.item);
    if (missed.length === 0) return;
    // Re-dedupe missed items by id in case storage contained repeated entries.
    const seen = new Set<string>();
    const uniqueMissed = missed.filter((entry) => {
      if (seen.has(entry.id)) return false;
      seen.add(entry.id);
      return true;
    });
    setQuestions(buildRetryQuestions(uniqueMissed, poolSnapshot));
    setQuestionIndex(0);
    setRecords([]);
    resetQuestionState();
    setPhase('quiz');
  };

  const handleCloseRequest = () => {
    if (isSummary) {
      onClose();
    } else {
      setShowExitConfirm(true);
    }
  };

  // Keep keyboard focus on the next meaningful control as the quiz advances.
  useEffect(() => {
    if (showExitConfirm) return;
    if (isSummary) {
      summaryPrimaryRef.current?.focus();
      return;
    }
    if (!question) return;
    if (feedback) {
      nextBtnRef.current?.focus();
      return;
    }
    if (question.kind === 'choice') {
      firstOptionRef.current?.focus();
    } else if (question.kind === 'self-check' && revealed) {
      selfCorrectRef.current?.focus();
    } else {
      inputRef.current?.focus();
    }
  }, [isSummary, questionIndex, feedback, revealed, showExitConfirm, question, questions]);

  // Focus handling for the exit confirmation (runs after the question focus effect).
  useEffect(() => {
    if (showExitConfirm) {
      const active = document.activeElement;
      focusBeforeConfirmRef.current =
        active instanceof HTMLElement && active !== document.body ? active : null;
      confirmCancelRef.current?.focus();
    } else if (prevConfirmRef.current) {
      const previous = focusBeforeConfirmRef.current;
      focusBeforeConfirmRef.current = null;
      if (previous && document.contains(previous)) {
        previous.focus();
      }
    }
    prevConfirmRef.current = showExitConfirm;
  }, [showExitConfirm]);

  const summary = useMemo(() => {
    const correctCount = records.filter((record) => record.correct).length;
    const totalCount = records.length;
    const accuracy = totalCount > 0 ? Math.round((correctCount / totalCount) * 100) : 0;
    const missed = records.filter((record) => !record.correct);
    return { correctCount, totalCount, accuracy, missed };
  }, [records]);

  const displayAnswer = (value: string) =>
    value.trim() || t('wrongBook.retry.emptyAnswer', '（未提供）');

  const typeMeta = question ? TYPE_META[question.item.wrongType] : null;
  const progressPercent =
    questions.length > 0
      ? Math.round(((questionIndex + (isAnswered ? 1 : 0)) / questions.length) * 100)
      : 0;
  const isLastQuestion = questionIndex + 1 >= questions.length;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-3 sm:p-4"
      onMouseDown={(event) => {
        if (event.target === event.currentTarget) handleCloseRequest();
      }}
    >
      <div
        ref={dialogRef}
        {...dialogProps}
        className="relative flex max-h-[92vh] w-full max-w-lg min-w-0 flex-col overflow-hidden rounded-card bg-white shadow-e3 outline-none dark:bg-gray-800"
      >
        {/* Header */}
        <div className="flex items-start justify-between gap-2 border-b border-gray-100 px-4 py-3 sm:px-6 dark:border-gray-700">
          <div className="min-w-0">
            <h2
              id={titleId}
              className="truncate text-base font-bold text-gray-900 sm:text-lg dark:text-gray-100"
            >
              {t('wrongBook.retry.dialogTitle', '错题重练')}
            </h2>
            {!isSummary && question && typeMeta && (
              <p className="mt-0.5 flex flex-wrap items-center gap-x-1.5 text-xs text-text-muted">
                <span data-testid="retry-progress">
                  {t('wrongBook.retry.progress', {
                    current: questionIndex + 1,
                    total: questions.length,
                    defaultValue: '第 {{current}} / 共 {{total}} 题',
                  })}
                </span>
                <span aria-hidden="true">·</span>
                <span className="rounded-full bg-indigo-50 px-2 py-0.5 font-medium text-indigo-700 dark:bg-indigo-950/50 dark:text-indigo-300">
                  {t(typeMeta.key, typeMeta.fallback)}
                </span>
              </p>
            )}
          </div>
          <button
            type="button"
            onClick={handleCloseRequest}
            aria-label={t('wrongBook.retry.close', '关闭重练')}
            className="-mr-2 inline-flex min-h-touch min-w-touch flex-shrink-0 items-center justify-center rounded-full text-text-muted transition-colors hover:bg-gray-100 hover:text-gray-700 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-indigo-500 dark:hover:bg-gray-700 dark:hover:text-gray-200"
          >
            <X className="h-5 w-5" aria-hidden="true" />
          </button>
        </div>

        {/* Progress bar */}
        <div className="h-1.5 w-full flex-shrink-0 bg-indigo-50 dark:bg-indigo-950/40" aria-hidden="true">
          <div
            className="h-full rounded-r-full bg-gradient-to-r from-indigo-600 to-violet-500 transition-all duration-base"
            style={{ width: `${isSummary ? 100 : progressPercent}%` }}
          />
        </div>

        {/* Body */}
        <div className="min-h-0 flex-1 overflow-y-auto px-4 py-4 sm:px-6 sm:py-5">
          {!isSummary && question ? (
            <div className="min-w-0">
              <label className="mb-4 flex min-h-touch cursor-pointer items-center gap-2.5 rounded-control bg-indigo-50/70 px-3 py-2 text-sm text-gray-700 dark:bg-indigo-950/30 dark:text-gray-200">
                <input
                  type="checkbox"
                  checked={autoMaster}
                  onChange={(event) => {
                    setAutoMaster(event.target.checked);
                    saveAutoMasterPreference(event.target.checked);
                  }}
                  className="h-4 w-4 flex-shrink-0 rounded border-gray-300 text-indigo-600 focus:ring-indigo-500"
                />
                <span className="min-w-0">
                  {t('wrongBook.retry.autoMaster', '答对后自动标记为已掌握')}
                </span>
              </label>

              {/* Prompt card */}
              <div className="rounded-control border border-indigo-100 bg-indigo-50/40 p-4 dark:border-indigo-900/40 dark:bg-indigo-950/20">
                <p
                  id={promptId}
                  className="break-words text-base font-semibold leading-zh text-gray-900 [overflow-wrap:anywhere] sm:text-lg dark:text-gray-100"
                >
                  {question.prompt}
                </p>
                {question.hint && (
                  <p className="mt-2 whitespace-pre-line break-words text-sm leading-zh text-gray-600 [overflow-wrap:anywhere] dark:text-gray-300">
                    {question.hint}
                  </p>
                )}
              </div>

              {/* Choice question */}
              {question.kind === 'choice' && (
                <div role="group" aria-labelledby={promptId} className="mt-4 space-y-2.5">
                  {question.options.map((option, index) => {
                    const isCorrectOption =
                      normalizeRetryAnswer(option) === normalizeRetryAnswer(question.correctAnswer);
                    const isSelected = selectedOption === option;
                    let tone =
                      'border-gray-200 bg-white hover:border-indigo-400 hover:bg-indigo-50/60 dark:border-gray-600 dark:bg-gray-800 dark:hover:border-indigo-500 dark:hover:bg-indigo-950/30';
                    if (feedback) {
                      if (isCorrectOption) {
                        tone =
                          'border-green-500 bg-green-50 text-green-800 dark:border-green-600 dark:bg-green-950/30 dark:text-green-300';
                      } else if (isSelected) {
                        tone =
                          'border-red-500 bg-red-50 text-red-700 dark:border-red-600 dark:bg-red-950/30 dark:text-red-300';
                      } else {
                        tone = 'border-gray-200 bg-white opacity-60 dark:border-gray-700 dark:bg-gray-800';
                      }
                    }
                    return (
                      <button
                        key={option}
                        ref={index === 0 ? firstOptionRef : undefined}
                        type="button"
                        onClick={() => handleChooseOption(option)}
                        disabled={Boolean(feedback)}
                        className={`flex min-h-touch w-full min-w-0 items-center justify-between gap-3 rounded-control border px-4 py-2.5 text-left text-sm transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-indigo-500 focus-visible:ring-offset-2 disabled:cursor-default sm:text-base dark:focus-visible:ring-offset-gray-800 ${tone}`}
                      >
                        <span className="min-w-0 break-words [overflow-wrap:anywhere]">{option}</span>
                        {feedback && isCorrectOption && (
                          <CheckCircle2
                            className="h-5 w-5 flex-shrink-0 text-green-600"
                            aria-hidden="true"
                          />
                        )}
                        {feedback && !isCorrectOption && isSelected && (
                          <XCircle
                            className="h-5 w-5 flex-shrink-0 text-red-600"
                            aria-hidden="true"
                          />
                        )}
                      </button>
                    );
                  })}
                </div>
              )}

              {/* Exact input question (spelling fallback) */}
              {question.kind === 'input' && (
                <form onSubmit={handleSubmitInput} className="mt-4 space-y-3">
                  <label htmlFor={answerInputId} className="sr-only">
                    {question.prompt}
                  </label>
                  <input
                    id={answerInputId}
                    ref={inputRef}
                    type="text"
                    value={typedAnswer}
                    onChange={(event) => setTypedAnswer(event.target.value)}
                    disabled={Boolean(feedback)}
                    placeholder={t('wrongBook.retry.inputPlaceholder', question.placeholder)}
                    autoComplete="off"
                    autoCapitalize="off"
                    spellCheck={false}
                    className="min-h-touch w-full min-w-0 rounded-control border border-gray-300 bg-white px-3.5 py-2.5 text-base text-gray-900 placeholder:text-text-muted focus:border-indigo-500 focus:outline-none focus:ring-2 focus:ring-indigo-500/40 disabled:bg-gray-50 dark:border-gray-600 dark:bg-gray-900 dark:text-gray-100 dark:disabled:bg-gray-800"
                  />
                  {!feedback && (
                    <Button
                      type="submit"
                      variant="primary"
                      size="lg"
                      fullWidth
                      disabled={!typedAnswer.trim()}
                      className="min-h-touch"
                    >
                      {t('wrongBook.retry.submitAnswer', '提交答案')}
                    </Button>
                  )}
                </form>
              )}

              {/* Self-check question (pronunciation / grammar / low-data fallback) */}
              {question.kind === 'self-check' && (
                <form onSubmit={handleReveal} className="mt-4 space-y-3">
                  {!revealed ? (
                    <>
                      <p className="text-xs leading-zh text-text-muted">
                        {t(
                          'wrongBook.retry.selfCheckNote',
                          '本题为自评题：查看答案后请如实选择「我答对了」或「我答错了」。',
                        )}
                      </p>
                      <label htmlFor={answerInputId} className="sr-only">
                        {question.prompt}
                      </label>
                      <input
                        id={answerInputId}
                        ref={inputRef}
                        type="text"
                        value={typedAnswer}
                        onChange={(event) => setTypedAnswer(event.target.value)}
                        placeholder={t(
                          'wrongBook.retry.selfCheckPlaceholder',
                          '写下你的答案（可选），然后查看答案',
                        )}
                        autoComplete="off"
                        autoCapitalize="off"
                        spellCheck={false}
                        className="min-h-touch w-full min-w-0 rounded-control border border-gray-300 bg-white px-3.5 py-2.5 text-base text-gray-900 placeholder:text-text-muted focus:border-indigo-500 focus:outline-none focus:ring-2 focus:ring-indigo-500/40 dark:border-gray-600 dark:bg-gray-900 dark:text-gray-100"
                      />
                      <Button
                        type="submit"
                        variant="primary"
                        size="lg"
                        fullWidth
                        icon={<Eye className="h-4 w-4" aria-hidden="true" />}
                        className="min-h-touch"
                      >
                        {t('wrongBook.retry.viewAnswer', '查看答案')}
                      </Button>
                    </>
                  ) : (
                    !feedback && (
                      <>
                        <div
                          id={selfAnswerId}
                          className="rounded-control border border-indigo-100 bg-indigo-50/60 p-4 dark:border-indigo-900/40 dark:bg-indigo-950/30"
                        >
                          <p className="text-xs text-text-muted">
                            {t('wrongBook.retry.correctAnswerLabel', '正确答案')}
                          </p>
                          <p className="mt-1 break-words text-lg font-bold text-indigo-700 [overflow-wrap:anywhere] dark:text-indigo-300">
                            {displayAnswer(question.correctAnswer)}
                          </p>
                          {question.explanation && (
                            <p className="mt-2 whitespace-pre-line break-words text-sm leading-zh text-gray-600 [overflow-wrap:anywhere] dark:text-gray-300">
                              {t('wrongBook.retry.explanationLabel', '解析')}：
                              {question.explanation}
                            </p>
                          )}
                        </div>
                        <div className="grid grid-cols-1 gap-2.5 sm:grid-cols-2">
                          <Button
                            ref={selfCorrectRef}
                            type="button"
                            variant="success"
                            size="lg"
                            fullWidth
                            aria-describedby={selfAnswerId}
                            onClick={() => handleSelfMark(true)}
                            icon={<CheckCircle2 className="h-4 w-4" aria-hidden="true" />}
                            className="min-h-touch"
                          >
                            {t('wrongBook.retry.selfCorrect', '我答对了')}
                          </Button>
                          <Button
                            type="button"
                            variant="outline"
                            size="lg"
                            fullWidth
                            aria-describedby={selfAnswerId}
                            onClick={() => handleSelfMark(false)}
                            icon={<XCircle className="h-4 w-4" aria-hidden="true" />}
                            className="min-h-touch"
                          >
                            {t('wrongBook.retry.selfIncorrect', '我答错了')}
                          </Button>
                        </div>
                      </>
                    )
                  )}
                </form>
              )}

              {/* Feedback (persistent polite live region) */}
              <div role="status" aria-live="polite" className="mt-4">
                {feedback && (
                  <div
                    className={`rounded-control border p-3.5 sm:p-4 ${
                      feedback.correct
                        ? 'border-green-200 bg-green-50 dark:border-green-900/50 dark:bg-green-950/30'
                        : 'border-red-200 bg-red-50 dark:border-red-900/50 dark:bg-red-950/30'
                    }`}
                  >
                    <div className="flex items-start gap-2">
                      {feedback.correct ? (
                        <CheckCircle2
                          className="mt-0.5 h-5 w-5 flex-shrink-0 text-green-600"
                          aria-hidden="true"
                        />
                      ) : (
                        <XCircle
                          className="mt-0.5 h-5 w-5 flex-shrink-0 text-red-600"
                          aria-hidden="true"
                        />
                      )}
                      <div className="min-w-0 flex-1">
                        <p
                          className={`text-sm font-semibold ${
                            feedback.correct
                              ? 'text-green-800 dark:text-green-300'
                              : 'text-red-700 dark:text-red-300'
                          }`}
                        >
                          {feedback.correct
                            ? t('wrongBook.retry.correct', '回答正确！')
                            : t('wrongBook.retry.incorrect', '回答错误')}
                        </p>
                        {!feedback.correct && feedback.given && (
                          <p className="mt-1 break-words text-sm text-gray-700 [overflow-wrap:anywhere] dark:text-gray-200">
                            <span className="text-text-muted">
                              {t('wrongBook.retry.yourAnswerLabel', '你的答案')}：
                            </span>
                            <span className="font-medium text-red-700 dark:text-red-300">
                              {feedback.given}
                            </span>
                          </p>
                        )}
                        <p className="mt-1 break-words text-sm text-gray-700 [overflow-wrap:anywhere] dark:text-gray-200">
                          <span className="text-text-muted">
                            {t('wrongBook.retry.correctAnswerLabel', '正确答案')}：
                          </span>
                          <span className="font-semibold text-green-700 dark:text-green-300">
                            {displayAnswer(question.correctAnswer)}
                          </span>
                        </p>
                        {question.explanation && (
                          <p className="mt-1 whitespace-pre-line break-words text-xs leading-zh text-gray-600 [overflow-wrap:anywhere] dark:text-gray-300">
                            {t('wrongBook.retry.explanationLabel', '解析')}：{question.explanation}
                          </p>
                        )}
                        {feedback.correct && (
                          <div className="mt-2">
                            {masteredIds.has(question.item.id) ? (
                              <p className="flex items-center gap-1 text-xs font-medium text-green-700 dark:text-green-300">
                                <Check className="h-4 w-4 flex-shrink-0" aria-hidden="true" />
                                {autoMaster
                                  ? t(
                                      'wrongBook.retry.autoMarkedMastered',
                                      '已自动标记为已掌握',
                                    )
                                  : t('wrongBook.retry.markedMastered', '已标记为已掌握')}
                              </p>
                            ) : (
                              <Button
                                type="button"
                                variant="outline"
                                size="sm"
                                onClick={handleMarkMastered}
                                icon={<Check className="h-4 w-4" aria-hidden="true" />}
                                className="min-h-touch"
                              >
                                {t('wrongBook.retry.markMastered', '标记为已掌握')}
                              </Button>
                            )}
                          </div>
                        )}
                        {!feedback.correct && (
                          <p className="mt-1.5 text-xs text-text-muted">
                            {t(
                              'wrongBook.retry.keepUnmastered',
                              '已保留在错题本，稍后可以再次重练',
                            )}
                          </p>
                        )}
                      </div>
                    </div>
                  </div>
                )}
              </div>

              {feedback && (
                <div className="mt-4 flex justify-end">
                  <Button
                    ref={nextBtnRef}
                    type="button"
                    variant="primary"
                    size="lg"
                    onClick={handleNext}
                    iconRight={<ArrowRight className="h-4 w-4" aria-hidden="true" />}
                    className="min-h-touch w-full sm:w-auto"
                  >
                    {isLastQuestion
                      ? t('wrongBook.retry.viewSummary', '查看结果')
                      : t('wrongBook.retry.nextQuestion', '下一题')}
                  </Button>
                </div>
              )}
            </div>
          ) : (
            /* Summary */
            <div className="min-w-0">
              <div className="text-center">
                <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-full bg-gradient-to-br from-indigo-500 to-violet-600 text-white shadow-glow">
                  <Sparkles className="h-7 w-7" aria-hidden="true" />
                </div>
                <h3 className="mt-3 text-lg font-bold text-gray-900 dark:text-gray-100">
                  {t('wrongBook.retry.summaryTitle', '重练完成')}
                </h3>
                <div role="status" aria-live="polite" className="mt-2">
                  {summary.totalCount > 0 ? (
                    <>
                      <p className="text-2xl font-bold text-indigo-600 dark:text-indigo-300">
                        {t('wrongBook.retry.summaryScore', {
                          correct: summary.correctCount,
                          total: summary.totalCount,
                          defaultValue: '答对 {{correct}} / {{total}} 题',
                        })}
                      </p>
                      <p
                        className="mt-1 text-sm text-gray-600 dark:text-gray-300"
                        data-testid="retry-accuracy"
                      >
                        {t('wrongBook.retry.summaryAccuracy', {
                          percent: summary.accuracy,
                          defaultValue: '正确率 {{percent}}%',
                        })}
                      </p>
                    </>
                  ) : (
                    <p className="text-sm text-text-muted">
                      {t('wrongBook.startRetryDisabledHint', '暂无待复习的错题')}
                    </p>
                  )}
                </div>
              </div>

              {summary.totalCount > 0 && (
                <div className="mt-5">
                  {summary.missed.length > 0 ? (
                    <>
                      <h4 className="text-sm font-semibold text-gray-700 dark:text-gray-200">
                        {t('wrongBook.retry.summaryMissedTitle', '本次答错的题目')}
                      </h4>
                      <ul className="mt-2 space-y-2">
                        {summary.missed.map((record) => (
                          <li
                            key={record.item.id}
                            className="rounded-control border border-red-100 bg-red-50/60 p-3 dark:border-red-900/40 dark:bg-red-950/20"
                          >
                            <p className="break-words text-sm font-semibold text-gray-900 [overflow-wrap:anywhere] dark:text-gray-100">
                              {record.item.word || record.question.prompt}
                            </p>
                            <p className="mt-1 break-words text-xs leading-zh text-gray-600 [overflow-wrap:anywhere] dark:text-gray-300">
                              {t('wrongBook.retry.yourAnswerLabel', '你的答案')}：
                              {record.given || t('wrongBook.retry.notAnswered', '未作答')}
                            </p>
                            <p className="break-words text-xs leading-zh text-green-700 [overflow-wrap:anywhere] dark:text-green-300">
                              {t('wrongBook.retry.correctAnswerLabel', '正确答案')}：
                              {displayAnswer(record.question.correctAnswer)}
                            </p>
                            {record.question.explanation && (
                              <p className="mt-1 whitespace-pre-line break-words text-xs leading-zh text-gray-600 [overflow-wrap:anywhere] dark:text-gray-300">
                                {t('wrongBook.retry.explanationLabel', '解析')}：
                                {record.question.explanation}
                              </p>
                            )}
                          </li>
                        ))}
                      </ul>
                    </>
                  ) : (
                    <p className="rounded-control bg-green-50 p-3 text-center text-sm font-medium text-green-700 dark:bg-green-950/30 dark:text-green-300">
                      {t('wrongBook.retry.summaryAllCorrect', '全部答对，太棒了！')}
                    </p>
                  )}
                </div>
              )}

              <div className="mt-5 flex flex-col-reverse gap-2.5 sm:flex-row sm:justify-end">
                {summary.missed.length > 0 && (
                  <Button
                    ref={summaryPrimaryRef}
                    type="button"
                    variant="primary"
                    size="lg"
                    onClick={handleRetryMissed}
                    icon={<RotateCcw className="h-4 w-4" aria-hidden="true" />}
                    className="min-h-touch w-full sm:w-auto"
                  >
                    {t('wrongBook.retry.retryMissed', '重练错题')}
                  </Button>
                )}
                <Button
                  ref={summary.missed.length === 0 ? summaryPrimaryRef : undefined}
                  type="button"
                  variant={summary.missed.length > 0 ? 'outline' : 'primary'}
                  size="lg"
                  onClick={onClose}
                  className="min-h-touch w-full sm:w-auto"
                >
                  {t('wrongBook.retry.finish', '完成')}
                </Button>
              </div>
            </div>
          )}
        </div>

        {/* Exit confirmation */}
        {showExitConfirm && (
          <div
            className="absolute inset-0 z-10 flex items-center justify-center rounded-card bg-black/50 p-4"
            onMouseDown={(event) => {
              if (event.target === event.currentTarget) setShowExitConfirm(false);
            }}
          >
            <div
              role="alertdialog"
              aria-modal="true"
              aria-labelledby={exitTitleId}
              aria-describedby={exitDescId}
              className="w-full max-w-xs rounded-card bg-white p-5 shadow-e3 dark:bg-gray-800"
            >
              <h3
                id={exitTitleId}
                className="text-base font-semibold text-gray-900 dark:text-gray-100"
              >
                {t('wrongBook.retry.exitTitle', '退出重练？')}
              </h3>
              <p
                id={exitDescId}
                className="mt-2 text-sm leading-zh text-gray-600 dark:text-gray-300"
              >
                {t(
                  'wrongBook.retry.exitDesc',
                  '当前答题进度不会保存，已标记为已掌握的错题会保留。',
                )}
              </p>
              <div className="mt-4 flex flex-col-reverse gap-2 sm:flex-row sm:justify-end">
                <Button
                  ref={confirmCancelRef}
                  type="button"
                  variant="primary"
                  size="md"
                  onClick={() => setShowExitConfirm(false)}
                  className="min-h-touch w-full sm:w-auto"
                >
                  {t('wrongBook.retry.continueRetry', '继续重练')}
                </Button>
                <Button
                  type="button"
                  variant="danger"
                  size="md"
                  onClick={onClose}
                  className="min-h-touch w-full sm:w-auto"
                >
                  {t('wrongBook.retry.confirmExit', '退出重练')}
                </Button>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default WrongWordRetryDialog;
