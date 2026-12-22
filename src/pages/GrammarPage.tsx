import React, { useCallback, useEffect, useLayoutEffect, useMemo, useRef, useState } from 'react';
import { Filter, BookOpen, ChevronDown, ChevronUp, Volume2, CheckCircle2, XCircle, RotateCcw } from 'lucide-react';
import { motion } from 'framer-motion';
import { useTranslation } from 'react-i18next';
import { useSearchParams } from 'react-router-dom';
import Header from '../components/Header';
import PageContainer from '../components/ui/PageContainer';
import PageHeader from '../components/ui/PageHeader';
import EmptyState from '../components/ui/EmptyState';
import { GRAMMAR_CATEGORIES } from '../types';
import type { GrammarItem } from '../types';
import { useSpeechSynthesis } from '../hooks/useSpeechSynthesis';
import { useLazyCorpus } from '../hooks/useLazyCorpus';
import { CorpusErrorState, CorpusSkeleton } from './_CorpusState';
import Button from '../components/ui/Button';
import { addWrongWord, getWrongWords, markWrongWordMastered } from '../utils/storage';
import { trackEvent } from '../services/analytics/eventBus';
import { processGoalEvents } from '../services/goals/goalService';
import VirtualGrid from '../components/perf/VirtualGrid';
import { shouldVirtualize } from '../components/perf/VirtualizedList';

// ========== 练习 ==========

interface GrammarExercise {
  id: string;
  prompt: string;
  promptZh?: string;
  /** Missing for open-ended practice prompts without an answer key. */
  answer?: string;
  answerZh?: string;
}

type ExerciseStatus = 'correct' | 'incorrect' | 'done';

interface GrammarPracticeState {
  answers: Record<string, string>;
  results: Record<string, ExerciseStatus>;
  completedAt?: string;
}

const GRAMMAR_PRACTICE_KEY = 'linguaread_grammar_practice';
const EMPTY_PRACTICE: GrammarPracticeState = { answers: {}, results: {} };

function readPractice(): Record<string, GrammarPracticeState> {
  try {
    const raw = localStorage.getItem(GRAMMAR_PRACTICE_KEY);
    const parsed = raw ? JSON.parse(raw) : {};
    return parsed && typeof parsed === 'object' && !Array.isArray(parsed) ? parsed : {};
  } catch {
    return {};
  }
}

function writePractice(practice: Record<string, GrammarPracticeState>): void {
  try {
    localStorage.setItem(GRAMMAR_PRACTICE_KEY, JSON.stringify(practice));
  } catch {
    // Storage unavailable: practice still works in memory.
  }
}

/** The corpus mixes `{ prompt, answer }` drills with plain practice strings. */
function normalizeExercises(item: GrammarItem): GrammarExercise[] {
  const raw = (item as GrammarItem & { exercises?: unknown }).exercises;
  if (!Array.isArray(raw)) return [];
  const exercises: GrammarExercise[] = [];
  raw.forEach((exercise, index) => {
    const id = `${item.id}-ex-${index}`;
    if (typeof exercise === 'string') {
      exercises.push({ id, prompt: exercise });
      return;
    }
    if (exercise && typeof exercise === 'object') {
      const value = exercise as { prompt?: unknown; promptZh?: unknown; question?: unknown; answer?: unknown; answerZh?: unknown };
      const prompt =
        typeof value.prompt === 'string'
          ? value.prompt
          : typeof value.question === 'string'
            ? value.question
            : '';
      if (!prompt) return;
      exercises.push({
        id,
        prompt,
        promptZh: typeof value.promptZh === 'string' ? value.promptZh : undefined,
        answer: typeof value.answer === 'string' ? value.answer : undefined,
        answerZh: typeof value.answerZh === 'string' ? value.answerZh : undefined,
      });
    }
  });
  return exercises;
}

const normalizeText = (value: string): string =>
  value
    .toLowerCase()
    .replace(/[’‘]/g, "'")
    .replace(/[^a-z0-9'\s]/g, ' ')
    .replace(/\s+/g, ' ')
    .trim();

/** Exact match for single-word keys; token overlap for phrase answers. */
function isAnswerCorrect(input: string, expected: string): boolean {
  const given = normalizeText(input);
  const target = normalizeText(expected);
  if (!given || !target) return false;
  if (given === target) return true;
  if (!target.includes(' ')) return false;
  const expectedTokens = target.split(' ').filter((token) => token.length > 2);
  if (expectedTokens.length === 0) return given.includes(target);
  const givenTokens = new Set(given.split(' '));
  const hits = expectedTokens.filter((token) => givenTokens.has(token)).length;
  return hits / expectedTokens.length >= 0.8;
}

const weakTokensFromWrongBook = (): Set<string> => {
  const tokens = new Set<string>();
  for (const entry of getWrongWords()) {
    if (entry.wrongType !== 'grammar' || entry.mastered) continue;
    for (const part of [entry.word, entry.correctAnswer]) {
      normalizeText(String(part ?? ''))
        .split(' ')
        .filter((token) => token.length > 3)
        .forEach((token) => tokens.add(token));
    }
  }
  return tokens;
};

const exerciseMatchesWeakTokens = (exercise: GrammarExercise, tokens: Set<string>): boolean => {
  if (tokens.size === 0) return false;
  const haystack = new Set(normalizeText(`${exercise.prompt} ${exercise.answer ?? ''}`).split(' '));
  for (const token of tokens) {
    if (haystack.has(token)) return true;
  }
  return false;
};

interface GrammarExercisePanelProps {
  item: GrammarItem;
  state: GrammarPracticeState;
  onlyWeak: boolean;
  weakTokens: Set<string>;
  onToggleOnlyWeak: () => void;
  onAnswer: (exercise: GrammarExercise, value: string) => void;
  onCheck: (exercise: GrammarExercise) => void;
  onMarkDone: (exercise: GrammarExercise) => void;
  onReset: () => void;
}

const GrammarExercisePanel: React.FC<GrammarExercisePanelProps> = ({
  item,
  state,
  onlyWeak,
  weakTokens,
  onToggleOnlyWeak,
  onAnswer,
  onCheck,
  onMarkDone,
  onReset,
}) => {
  const { t } = useTranslation();
  const exercises = useMemo(() => normalizeExercises(item), [item]);
  if (exercises.length === 0) return null;

  const visible = onlyWeak ? exercises.filter((exercise) => exerciseMatchesWeakTokens(exercise, weakTokens)) : exercises;
  const keyed = exercises.filter((exercise) => exercise.answer);
  const answered = Object.keys(state.results).length;
  const correct = Object.values(state.results).filter((status) => status === 'correct').length;

  return (
    <section
      aria-label={t('grammar.exercises', '练习')}
      className="mt-4 border-t border-gray-100 pt-4 dark:border-gray-700"
    >
      <div className="mb-3 flex flex-wrap items-center justify-between gap-2">
        <h4 className="text-sm font-semibold text-gray-700 dark:text-gray-200">
          {t('grammar.exercises', '练习')}
          <span className="ml-2 text-xs font-normal text-text-muted">
            {t('grammar.exerciseProgress', '已完成 {{answered}}/{{total}} · 正确 {{correct}}/{{keyed}}', {
              answered,
              total: exercises.length,
              correct,
              keyed: keyed.length,
            })}
          </span>
        </h4>
        <div className="flex items-center gap-1.5">
          <Button
            onClick={onToggleOnlyWeak}
            variant={onlyWeak ? 'primary' : 'outline'}
            size="xs"
            aria-pressed={onlyWeak}
            disabled={weakTokens.size === 0}
            title={weakTokens.size === 0 ? t('grammar.noWeakHint', '错题本中暂无语法错题') : undefined}
          >
            {t('grammar.onlyWeak', '只练不会的')}
            {weakTokens.size > 0 ? ` (${weakTokens.size})` : ''}
          </Button>
          {answered > 0 && (
            <Button onClick={onReset} variant="ghost" size="xs" aria-label={t('grammar.resetPractice', '重置本题练习')}>
              <RotateCcw className="h-3.5 w-3.5" />
            </Button>
          )}
        </div>
      </div>

      {onlyWeak && visible.length === 0 ? (
        <p className="rounded-control bg-gray-50 p-3 text-xs text-text-muted dark:bg-gray-900/40">
          {t('grammar.noWeakMatch', '错题本中没有与本题匹配的练习，关闭「只练不会的」练习全部题目。')}
        </p>
      ) : (
        <ol className="space-y-3">
          {visible.map((exercise, index) => {
            const status = state.results[exercise.id];
            const answer = state.answers[exercise.id] ?? '';
            const inputId = `${exercise.id}-input`;
            return (
              <li key={exercise.id} className="rounded-control border border-gray-100 p-3 dark:border-gray-700">
                <label htmlFor={inputId} className="mb-2 block text-sm text-gray-700 dark:text-gray-200">
                  {index + 1}. {exercise.prompt}
                  {exercise.promptZh && (
                    <span className="mt-0.5 block text-xs font-normal text-text-muted">{exercise.promptZh}</span>
                  )}
                </label>
                {exercise.answer ? (
                  <div className="flex flex-col gap-2 sm:flex-row">
                    <input
                      id={inputId}
                      type="text"
                      value={answer}
                      onChange={(event) => onAnswer(exercise, event.target.value)}
                      onKeyDown={(event) => {
                        if (event.key === 'Enter') {
                          event.preventDefault();
                          onCheck(exercise);
                        }
                      }}
                      placeholder={t('grammar.answerPlaceholder', '输入你的答案…')}
                      className="min-w-0 flex-1 rounded-control border border-gray-200 bg-white px-3 py-1.5 text-sm text-gray-800 placeholder-gray-400 focus:border-indigo-500 focus:outline-none dark:border-gray-600 dark:bg-gray-900 dark:text-gray-100 dark:placeholder-gray-500"
                    />
                    <Button onClick={() => onCheck(exercise)} disabled={!answer.trim()} variant="soft" size="sm" className="!h-9 flex-shrink-0">
                      {t('grammar.checkAnswer', '检查答案')}
                    </Button>
                  </div>
                ) : (
                  <div className="space-y-2">
                    <textarea
                      id={inputId}
                      value={answer}
                      onChange={(event) => onAnswer(exercise, event.target.value)}
                      placeholder={t('grammar.openPlaceholder', '写下你的练习答案…')}
                      rows={2}
                      className="w-full rounded-control border border-gray-200 bg-white px-3 py-1.5 text-sm text-gray-800 placeholder-gray-400 focus:border-indigo-500 focus:outline-none dark:border-gray-600 dark:bg-gray-900 dark:text-gray-100 dark:placeholder-gray-500"
                    />
                    <Button onClick={() => onMarkDone(exercise)} disabled={!answer.trim() || status === 'done'} variant="outline" size="xs">
                      {status === 'done' ? t('grammar.openDone', '已完成') : t('grammar.markDone', '标记完成')}
                    </Button>
                  </div>
                )}
                {status && (
                  <p
                    role="status"
                    className={`mt-2 flex items-start gap-1.5 text-xs ${
                      status === 'incorrect'
                        ? 'text-amber-600 dark:text-amber-400'
                        : 'text-emerald-600 dark:text-emerald-400'
                    }`}
                  >
                    {status === 'incorrect' ? (
                      <>
                        <XCircle className="mt-0.5 h-3.5 w-3.5 flex-shrink-0" aria-hidden />
                        <span>
                          {t('grammar.answerReveal', '参考答案：{{answer}}', { answer: exercise.answer })}
                          {exercise.answerZh && <span className="mt-0.5 block text-text-muted">{exercise.answerZh}</span>}
                        </span>
                      </>
                    ) : (
                      <>
                        <CheckCircle2 className="mt-0.5 h-3.5 w-3.5 flex-shrink-0" aria-hidden />
                        {status === 'done' ? t('grammar.openRecorded', '练习已记录') : t('grammar.answerCorrect', '回答正确！')}
                      </>
                    )}
                  </p>
                )}
              </li>
            );
          })}
        </ol>
      )}

      {answered > 0 && (
        <details className="mt-3 rounded-control bg-gray-50 p-3 text-xs text-gray-600 dark:bg-gray-900/40 dark:text-gray-300">
          <summary className="cursor-pointer font-medium">{t('grammar.explanation', '查看解析')}</summary>
          <p className="mt-2 whitespace-pre-line">{item.contentZh || item.content}</p>
        </details>
      )}
    </section>
  );
};

/** Reports its content height so a virtualized row can grow when expanded. */
const MeasuredBlock: React.FC<{ onHeight: (height: number) => void; children: React.ReactNode }> = ({
  onHeight,
  children,
}) => {
  const ref = useRef<HTMLDivElement>(null);
  useLayoutEffect(() => {
    const node = ref.current;
    if (!node) return;
    const report = () => onHeight(node.getBoundingClientRect().height);
    report();
    if (typeof ResizeObserver === 'undefined') return;
    const observer = new ResizeObserver(report);
    observer.observe(node);
    return () => observer.disconnect();
  }, [onHeight]);
  return <div ref={ref}>{children}</div>;
};

const GrammarPage: React.FC = () => {
  const [selectedLevel, setSelectedLevel] = useState('elementary');
  const [selectedCategory, setSelectedCategory] = useState('all');
  const [expandedId, setExpandedId] = useState<string | null>(null);
  const [expandedSectionHeight, setExpandedSectionHeight] = useState(0);
  // Load the ~2.5 MB grammar corpus on demand; wrappers keep the existing
  // filter/deep-link behaviour unchanged once it is available.
  const { data: grammarModule, loading: isLoading, error, retry } = useLazyCorpus(
    'grammar',
    () => import('../data/grammar'),
  );
  const getGrammarByCategory = useCallback(
    (level: string, category: string) =>
      grammarModule ? grammarModule.getGrammarByCategory(level, category) : [],
    [grammarModule],
  );
  const getGrammarById = useCallback(
    (id: string) => (grammarModule ? grammarModule.getGrammarById(id) : undefined),
    [grammarModule],
  );
  const { speak, stop } = useSpeechSynthesis();
  const { t } = useTranslation();
  const [searchParams] = useSearchParams();
  // Deep links from search use /grammar?id=<contentId>; corpus entries prefix
  // grammar ids with "grammar-", so strip that prefix before looking up.
  const sourceId = searchParams.get('id');
  const grammarId = sourceId?.startsWith('grammar-') ? sourceId.slice('grammar-'.length) : sourceId;
  const linkedGrammar = useMemo(
    () => (grammarId ? getGrammarById(grammarId) : undefined),
    [grammarId, getGrammarById],
  );

  const [practice, setPractice] = useState<Record<string, GrammarPracticeState>>(readPractice);
  const [onlyWeak, setOnlyWeak] = useState(false);
  // Re-read the wrong book whenever practice creates/master a wrong entry.
  const [weakTokens, setWeakTokens] = useState<Set<string>>(() => weakTokensFromWrongBook());

  const saveLessonPractice = (lessonId: string, next: GrammarPracticeState) => {
    const updated = { ...practice, [lessonId]: next };
    setPractice(updated);
    writePractice(updated);
  };

  const handlePracticeAnswer = (item: GrammarItem, exercise: GrammarExercise, value: string) => {
    const state = practice[item.id] ?? EMPTY_PRACTICE;
    const results = { ...state.results };
    // Editing an answer invalidates its previous check.
    delete results[exercise.id];
    saveLessonPractice(item.id, {
      ...state,
      answers: { ...state.answers, [exercise.id]: value },
      results,
    });
  };

  const handleCheckExercise = (item: GrammarItem, exercise: GrammarExercise) => {
    if (!exercise.answer) return;
    const state = practice[item.id] ?? EMPTY_PRACTICE;
    const answer = state.answers[exercise.id] ?? '';
    if (!answer.trim()) return;

    const correct = isAnswerCorrect(answer, exercise.answer);
    const results = {
      ...state.results,
      [exercise.id]: (correct ? 'correct' : 'incorrect') as ExerciseStatus,
    };
    const next: GrammarPracticeState = { ...state, results };

    const keyed = normalizeExercises(item).filter((entry) => entry.answer);
    const checked = keyed.filter((entry) => results[entry.id] === 'correct' || results[entry.id] === 'incorrect').length;
    const correctCount = keyed.filter((entry) => results[entry.id] === 'correct').length;
    if (keyed.length > 0 && checked >= keyed.length && !state.completedAt) {
      next.completedAt = new Date().toISOString();
      trackEvent('quiz_complete', {
        source: 'grammar',
        grammarId: item.id,
        category: 'grammar',
        correct: correctCount,
        total: keyed.length,
      });
      processGoalEvents();
    }

    saveLessonPractice(item.id, next);

    if (correct) {
      const mastered = getWrongWords().filter(
        (entry) => entry.wrongType === 'grammar' && !entry.mastered && (entry.word === exercise.answer || entry.correctAnswer === exercise.answer),
      );
      mastered.forEach((entry) => markWrongWordMastered(entry.id));
      if (mastered.length > 0) setWeakTokens(weakTokensFromWrongBook());
    } else {
      addWrongWord({
        word: exercise.answer.slice(0, 80),
        wrongType: 'grammar',
        wrongAnswer: answer,
        correctAnswer: exercise.answer,
        mastered: false,
      });
      trackEvent('words_added', { count: 1, source: 'grammar' });
      setWeakTokens(weakTokensFromWrongBook());
    }
  };

  const handleMarkOpenExerciseDone = (item: GrammarItem, exercise: GrammarExercise) => {
    const state = practice[item.id] ?? EMPTY_PRACTICE;
    if (!(state.answers[exercise.id] ?? '').trim()) return;
    saveLessonPractice(item.id, {
      ...state,
      results: { ...state.results, [exercise.id]: 'done' },
    });
  };

  const handleResetPractice = (itemId: string) => {
    const updated = { ...practice };
    delete updated[itemId];
    setPractice(updated);
    writePractice(updated);
  };

  useEffect(() => {
    if (!linkedGrammar) return;
    setSelectedLevel(linkedGrammar.level);
    setSelectedCategory(GRAMMAR_CATEGORIES.some(c => c.id === linkedGrammar.category) ? linkedGrammar.category : 'all');
    setExpandedId(linkedGrammar.id);
  }, [linkedGrammar]);

  const grammarItems = useMemo(() => {
    return getGrammarByCategory(selectedLevel, selectedCategory);
  }, [selectedLevel, selectedCategory, getGrammarByCategory]);

  const levels = [
    { id: 'elementary', name: '小学', color: 'bg-green-500' },
    { id: 'junior', name: '初中', color: 'bg-indigo-500' },
    { id: 'senior', name: '高中', color: 'bg-violet-500' },
    { id: 'university', name: '大学', color: 'bg-amber-500' },
  ];

  const getLevelColor = (level: string): string => {
    switch (level) {
      case 'elementary': return 'bg-green-100 text-green-700';
      case 'junior': return 'bg-indigo-100 text-indigo-700';
      case 'senior': return 'bg-violet-100 text-violet-700';
      case 'university': return 'bg-amber-100 text-amber-700';
      default: return 'bg-gray-100 text-gray-700';
    }
  };

  const playExample = (example: string) => {
    stop();
    speak(example);
  };

  const toggleExpand = (id: string) => {
    setExpandedId(expandedId === id ? null : id);
  };

  // 展开的条目高度不定：由内容实际测量后反馈给虚拟列表的行高。
  useEffect(() => {
    setExpandedSectionHeight(0);
  }, [expandedId, selectedLevel, selectedCategory]);

  const handleExpandedHeight = useCallback((height: number) => {
    const next = Math.ceil(height);
    setExpandedSectionHeight((prev) => (Math.abs(prev - next) < 2 ? prev : next));
  }, []);

  const grammarRowHeight = useCallback(
    (_rowIndex: number, row: GrammarItem[]) =>
      row.some((item) => item.id === expandedId) ? 128 + expandedSectionHeight : 122,
    [expandedId, expandedSectionHeight]
  );

  const virtualizeGrammar = shouldVirtualize(grammarItems.length, 122, 640);
  const linkedGrammarIndex = useMemo(
    () => (linkedGrammar ? grammarItems.findIndex((item) => item.id === linkedGrammar.id) : -1),
    [linkedGrammar, grammarItems]
  );

  const renderGrammarCard = (item: GrammarItem) => (
    <motion.div
      key={item.id}
      initial={{ opacity: 0, y: 8 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.25 }}
      className="h-full overflow-hidden bg-white dark:bg-gray-800 rounded-card shadow-e1 border border-gray-100 dark:border-gray-700 transition-shadow hover:shadow-md"
    >
      <Button
        onClick={() => toggleExpand(item.id)}
        variant="ghost"
        className="!w-full !h-auto !p-4 !rounded-none flex items-center justify-between text-left"
        aria-expanded={expandedId === item.id}
        aria-label={t('grammar.toggleDetail', '展开或收起语法详情')}
      >
        <div className="flex-1 pr-4">
          <div className="flex items-center space-x-2 mb-1">
            <span className={`px-2 py-0.5 rounded text-xs font-medium ${getLevelColor(item.level)}`}>
              {item.level === 'elementary' ? '小学' : item.level === 'junior' ? '初中' : item.level === 'senior' ? '高中' : '大学'}
            </span>
            <span className="text-xs text-text-muted">
              {GRAMMAR_CATEGORIES.find(c => c.id === item.category)?.name}
            </span>
          </div>
          <h3 className="text-base font-semibold text-gray-800 dark:text-gray-100">{item.titleZh}</h3>
          <p className="text-sm text-text-muted">{item.title}</p>
        </div>
        <div className="text-text-muted">
          {expandedId === item.id ? (
            <ChevronUp className="w-5 h-5" />
          ) : (
            <ChevronDown className="w-5 h-5" />
          )}
        </div>
      </Button>

      {expandedId === item.id && (
        <MeasuredBlock onHeight={handleExpandedHeight}>
          <div className="px-4 pb-4 border-t border-gray-100 dark:border-gray-700 animate-fadeIn">
            <div className="pt-4">
              <div className="prose prose-sm max-w-none text-gray-600 dark:text-gray-300 whitespace-pre-line mb-4">
                {item.content}
              </div>
              {item.contentZh && (
                <div className="text-sm text-text-muted whitespace-pre-line bg-gray-50 dark:bg-gray-900/40 rounded-lg p-3 mb-4">
                  {item.contentZh}
                </div>
              )}
              {item.examples && item.examples.length > 0 && (
                <div>
                  <h4 className="text-sm font-semibold text-gray-700 dark:text-gray-200 mb-2">{t('grammar.examples', '例句')}：</h4>
                  <ul className="space-y-2">
                    {item.examples.map((example, exampleIndex) => (
                      <li key={example} className="flex items-center justify-between text-sm text-gray-600 dark:text-gray-300 pl-3 border-l-2 border-indigo-200 py-1">
                        <span className="min-w-0">
                          <span className="block">{example}</span>
                          {item.examplesZh?.[exampleIndex] && (
                            <span className="mt-0.5 block text-xs text-text-muted">{item.examplesZh[exampleIndex]}</span>
                          )}
                        </span>
                        <Button
                          onClick={() => playExample(example)}
                          variant="soft"
                          size="xs"
                          className="ml-2 !rounded-full !px-1.5"
                          aria-label={t('grammar.playAudio', '播放读音')}
                          title={t('grammar.playAudio', '播放读音')}
                        >
                          <Volume2 className="w-4 h-4" />
                        </Button>
                      </li>
                    ))}
                  </ul>
                </div>
              )}

              <GrammarExercisePanel
                item={item}
                state={practice[item.id] ?? EMPTY_PRACTICE}
                onlyWeak={onlyWeak}
                weakTokens={weakTokens}
                onToggleOnlyWeak={() => setOnlyWeak((value) => !value)}
                onAnswer={(exercise, value) => handlePracticeAnswer(item, exercise, value)}
                onCheck={(exercise) => handleCheckExercise(item, exercise)}
                onMarkDone={(exercise) => handleMarkOpenExerciseDone(item, exercise)}
                onReset={() => handleResetPractice(item.id)}
              />
            </div>
          </div>
        </MeasuredBlock>
      )}
    </motion.div>
  );

  if (error) {
    return (
      <div className="min-h-screen bg-gray-50 text-gray-900 dark:bg-gray-900 dark:text-gray-100">
        <Header title={t('grammar.title', '语法学习')} />
        <PageContainer width="wide">
          <PageHeader
            title={t('grammar.title', '语法学习')}
            subtitle={t('grammar.subtitle', '系统掌握各阶段语法要点')}
            icon={<BookOpen />}
          />
          <CorpusErrorState error={error} onRetry={retry} label="语法词库" />
        </PageContainer>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50 text-gray-900 dark:bg-gray-900 dark:text-gray-100">
      <Header title="语法学习" />

      <PageContainer width="wide">
        <PageHeader
          title={t('grammar.title', '语法学习')}
          subtitle={t('grammar.subtitle', '系统掌握各阶段语法要点')}
          icon={<BookOpen />}
          count={t('grammar.count', '共 ' + grammarItems.length + ' 条')}
          className="mb-4 sm:mb-6"
        />
        {sourceId && (
          <p role="status" className="mb-4 rounded-lg bg-indigo-50 p-3 text-xs text-indigo-700 dark:bg-indigo-500/10 dark:text-indigo-300">
            {linkedGrammar
              ? t('grammar.sourceNote', '来源：{{id}}（已定位到「{{title}}」，可继续切换筛选条件）', { id: sourceId, title: linkedGrammar.titleZh || linkedGrammar.title })
              : t('grammar.sourceMissingNote', '来源：{{id}}（未找到对应语法条目，以下为默认列表）', { id: sourceId })}
          </p>
        )}
        {/* 等级选择 */}
        <div className="mb-4 sm:mb-6">
          <div className="flex items-center space-x-2 mb-3">
            <Filter className="w-4 h-4 text-text-muted" />
            <span className="text-sm text-text-muted">选择年级</span>
          </div>
          <div className="flex gap-2 overflow-x-auto pb-2 scrollbar-hide">
            {levels.map((level) => (
              <Button
                key={level.id}
                onClick={() => setSelectedLevel(level.id)}
                variant={selectedLevel === level.id ? 'primary' : 'outline'}
                size="sm"
                className="!rounded-full !h-auto !py-2 !px-4 whitespace-nowrap flex-shrink-0"
              >
                {level.id === 'elementary' ? t('level.elementary', '小学') : level.id === 'junior' ? t('level.junior', '初中') : level.id === 'senior' ? t('level.senior', '高中') : t('level.university', '大学')}
              </Button>
            ))}
          </div>
        </div>

        {/* 分类筛选 */}
        <div className="mb-4 sm:mb-6">
          <div className="flex gap-2 overflow-x-auto pb-2 scrollbar-hide">
            {GRAMMAR_CATEGORIES.map((category) => (
              <Button
                key={category.id}
                onClick={() => setSelectedCategory(category.id)}
                variant={selectedCategory === category.id ? 'primary' : 'outline'}
                size="xs"
                className="!rounded-full !h-auto !py-1.5 !px-3 whitespace-nowrap flex-shrink-0"
              >
                {category.name}
              </Button>
            ))}
            <span className="mx-1 w-px flex-shrink-0 bg-gray-200 dark:bg-gray-700" aria-hidden="true" />
            <Button
              onClick={() => setOnlyWeak((value) => !value)}
              variant={onlyWeak ? 'primary' : 'outline'}
              size="xs"
              aria-pressed={onlyWeak}
              disabled={weakTokens.size === 0}
              className="!rounded-full !h-auto !py-1.5 !px-3 whitespace-nowrap flex-shrink-0"
              title={weakTokens.size === 0 ? t('grammar.noWeakHint', '错题本中暂无语法错题') : undefined}
            >
              {t('grammar.onlyWeak', '只练不会的')}{weakTokens.size > 0 ? ` (${weakTokens.size})` : ''}
            </Button>
          </div>
        </div>

        {/* 语法列表 */}
        <div aria-busy={isLoading}>
          {isLoading ? (
            <CorpusSkeleton label="语法词库" dark={false} />
          ) : grammarItems.length > 0 ? (
            virtualizeGrammar ? (
              <VirtualGrid
                items={grammarItems}
                getKey={(item) => item.id}
                renderItem={renderGrammarCard}
                minColumnWidth={280}
                rowHeight={grammarRowHeight}
                scrollToIndex={linkedGrammarIndex >= 0 ? linkedGrammarIndex : undefined}
              />
            ) : (
              <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 2xl:grid-cols-4 gap-3 xl:gap-4">
                {grammarItems.map((item) => renderGrammarCard(item))}
              </div>
            )
          ) : (
            <EmptyState
              icon={<BookOpen />}
              title={t('grammar.empty', '暂无语法内容')}
              description={t('grammar.emptyHint', '该分类下还没有语法内容，试试切换条件')}
              action={{ label: t('grammar.reset', '重置筛选'), onClick: () => { setSelectedLevel('elementary'); setSelectedCategory('all'); } }}
            />
          )}
        </div>
      </PageContainer>

    </div>
  );
};

export default GrammarPage;
