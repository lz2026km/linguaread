import React, { useState, useMemo, useCallback, useEffect } from 'react';
import { motion } from 'framer-motion';
import { useNavigate } from 'react-router-dom';
import {
  BookOpen, Clock, CheckCircle, ChevronRight, ArrowLeft, Trophy, RotateCcw,
  Lightbulb, Pause, Play, Link2, Sparkles, Download, Gauge,
} from 'lucide-react';
import { analyzeText } from '../services/ai/correctionEngine';
import Header from '../components/Header';
import EmptyState from '../components/ui/EmptyState';
import SessionSummary from '../components/reader/SessionSummary';
import { useTranslation } from 'react-i18next';
// Precomputed (build-time) index + levels: identical metadata, but the full
// passage bodies stay behind a dynamic import so the list view never parses
// the ~28 MB corpus up front.
import { readingIndex, READING_LEVELS } from 'virtual:linguaread-reading-index';
import type { ReadingIndexEntry } from '../plugins/readingCorpusPlugin';
import type { ReadingComprehension } from '../data/reading/readingComprehensions';
import type { Article } from '../types';
import { useApp } from '../context/useApp';
import Button from '../components/ui/Button';
import PageContainer from '../components/ui/PageContainer';
import VirtualizedList from '../components/perf/VirtualizedList';
import { shouldVirtualize } from '../components/perf/VirtualizedList';

const COMPREHENSION_PROGRESS_KEY = 'linguaread_reading_comprehension_progress';

interface ScoreEntry {
  score: number;
  date: string;
  mcq?: number;
  fill?: number;
  match?: number;
}

interface WrongEntry {
  passageId: string;
  questionId: string;
  dueAt: string;
  times: number;
}

interface ComprehensionProgress {
  fillScore?: number;
  matchScore?: number;
  mcqScore?: number;
  /** Weighted score across every exercise type the learner attempted. */
  overallScore?: number;
  /** Estimated CEFR level based on the passage level and score. */
  cefr?: string;
  history?: ScoreEntry[];
  completedAt: string;
}

const WRONG_QUEUE_KEY = 'linguaread_reading_comp_wrong_queue';

type LinkedArticle = Pick<Article, 'id' | 'title' | 'titleZh'>;

/**
 * The full article corpus is ~15 MB of data. The list view does not need it —
 * only the optional "read original" link on an opened passage does. Keep it
 * behind a dynamic import and share one promise across all passages so a cold
 * visit to /reading-comp never downloads or parses that corpus up front.
 */
let articleIndexPromise: Promise<LinkedArticle[]> | null = null;
function loadArticleIndex(): Promise<LinkedArticle[]> {
  if (!articleIndexPromise) {
    articleIndexPromise = import('../data/articles')
      .then(({ articles }) => articles.map(({ id, title, titleZh }) => ({ id, title, titleZh })))
      .catch(() => []);
  }
  return articleIndexPromise;
}

/**
 * The full reading corpus is ~28 MB of data. The list only needs the index
 * metadata, so the corpus is fetched on the first opened passage and the same
 * promise is shared afterwards.
 */
let readingCorpusPromise: Promise<ReadingComprehension[]> | null = null;
function loadReadingCorpus(): Promise<ReadingComprehension[]> {
  if (!readingCorpusPromise) {
    readingCorpusPromise = import('virtual:linguaread-reading-corpus').then(({ readingCorpus }) => readingCorpus);
  }
  return readingCorpusPromise;
}

// Storage failures are reported to the page so they are visible instead of
// silently degrading to empty progress data.
let pendingStorageError = '';
let storageErrorListeners: ((message: string) => void)[] = [];
function reportStorageError(context: string, error: unknown): void {
  console.error(`[ReadingCompPage] ${context}:`, error);
  const message = '本地存储不可用，本次进度可能无法保存';
  pendingStorageError = message;
  storageErrorListeners.forEach((listener) => listener(message));
}

function loadAllProgress(): Record<string, ComprehensionProgress> {
  try {
    const raw = localStorage.getItem(COMPREHENSION_PROGRESS_KEY);
    return raw ? (JSON.parse(raw) as Record<string, ComprehensionProgress>) : {};
  } catch (error) {
    reportStorageError('Could not load progress', error);
    return {};
  }
}

function loadWrongQueue(): WrongEntry[] {
  try {
    const raw = localStorage.getItem(WRONG_QUEUE_KEY);
    return raw ? (JSON.parse(raw) as WrongEntry[]) : [];
  } catch (error) {
    reportStorageError('Could not load wrong-answer queue', error);
    return [];
  }
}

function scheduleWrongQuestion(passageId: string, questionId: string): void {
  try {
    const queue = loadWrongQueue();
    const existing = queue.find((entry) => entry.passageId === passageId && entry.questionId === questionId);
    if (existing) {
      existing.times += 1;
      existing.dueAt = new Date(Date.now() + existing.times * 24 * 3600_000).toISOString();
    } else {
      queue.push({
        passageId,
        questionId,
        dueAt: new Date(Date.now() + 24 * 3600_000).toISOString(),
        times: 1,
      });
    }
    localStorage.setItem(WRONG_QUEUE_KEY, JSON.stringify(queue));
  } catch (error) {
    reportStorageError('Could not schedule wrong question', error);
  }
}

/** Deterministic per-question option shuffle so the order stays stable. */
function shuffledIndices(seed: string, length: number): number[] {
  const indices = Array.from({ length }, (_, index) => index);
  let hash = 2166136261;
  for (let i = 0; i < seed.length; i += 1) {
    hash ^= seed.charCodeAt(i);
    hash = Math.imul(hash, 16777619);
  }
  // Fisher-Yates with a seeded LCG
  for (let i = indices.length - 1; i > 0; i -= 1) {
    hash = (Math.imul(hash, 1664525) + 1013904223) >>> 0;
    const j = hash % (i + 1);
    [indices[i], indices[j]] = [indices[j], indices[i]];
  }
  return indices;
}

function loadComprehensionProgress(passageId: string): ComprehensionProgress | null {
  try {
    const raw = localStorage.getItem(COMPREHENSION_PROGRESS_KEY);
    if (!raw) return null;
    const all = JSON.parse(raw) as Record<string, ComprehensionProgress>;
    return all[passageId] ?? null;
  } catch (error) {
    reportStorageError('Could not load passage progress', error);
    return null;
  }
}

function saveComprehensionProgress(passageId: string, entry: Partial<ComprehensionProgress>) {
  try {
    const raw = localStorage.getItem(COMPREHENSION_PROGRESS_KEY);
    const all = raw ? (JSON.parse(raw) as Record<string, ComprehensionProgress>) : {};
    const previous = all[passageId];
    const history = [...(previous?.history ?? [])];
    const score = entry.overallScore ?? entry.mcqScore ?? previous?.mcqScore;
    if (typeof score === 'number') {
      history.push({
        score,
        date: new Date().toISOString(),
        mcq: entry.mcqScore ?? previous?.mcqScore,
        fill: entry.fillScore ?? previous?.fillScore,
        match: entry.matchScore ?? previous?.matchScore,
      });
    }
    all[passageId] = {
      ...previous,
      ...entry,
      history: history.slice(-20),
      completedAt: new Date().toISOString(),
    };
    localStorage.setItem(COMPREHENSION_PROGRESS_KEY, JSON.stringify(all));
  } catch (error) {
    reportStorageError('Could not save passage progress', error);
  }
}

const CEFR_ORDER = ['A1', 'A2', 'B1', 'B2', 'C1', 'C2'];

/** Estimate CEFR from the passage level and the achieved score. */
function estimateCefr(level: string, score: number): string {
  const base: Record<string, number> = { elementary: 0, junior: 1, senior: 2, university: 3 };
  let index = base[level] ?? 1;
  if (score >= 90) index += 1;
  else if (score < 50) index -= 1;
  return CEFR_ORDER[Math.max(0, Math.min(CEFR_ORDER.length - 1, index))];
}

const ReadingCompPage: React.FC = () => {
  const { t } = useTranslation();
  const { darkMode } = useApp();
  const navigate = useNavigate();
  const [selectedLevel, setSelectedLevel] = useState('elementary');
  const [activePassage, setActivePassage] = useState<ReadingComprehension | null>(null);
  const [loadingPassageId, setLoadingPassageId] = useState<string | null>(null);
  const [currentQuestionIndex, setCurrentQuestionIndex] = useState(0);
  const [selectedAnswer, setSelectedAnswer] = useState<number | null>(null);
  const [showResult, setShowResult] = useState(false);
  const [showReference, setShowReference] = useState(false);
  const [answers, setAnswers] = useState<(number | null)[]>([]);
  const [isComplete, setIsComplete] = useState(false);
  const [showTranslation, setShowTranslation] = useState(false);
  const [timerActive, setTimerActive] = useState(false);
  const [elapsedTime, setElapsedTime] = useState(0);
  const [activeTab, setActiveTab] = useState<'mcq' | 'fill' | 'match'>('mcq');
  const [savedProgress, setSavedProgress] = useState<ComprehensionProgress | null>(null);
  // 填空题作答与批改
  const [fillAnswers, setFillAnswers] = useState<Record<string, string>>({});
  const [fillChecked, setFillChecked] = useState(false);
  // 配对题作答与批改
  const [matchAssignments, setMatchAssignments] = useState<Record<string, string>>({});
  const [selectedLeft, setSelectedLeft] = useState<string | null>(null);
  const [matchChecked, setMatchChecked] = useState(false);
  const [showChinese, setShowChinese] = useState(false);
  const [showHint, setShowHint] = useState(false);
  const [questionElapsed, setQuestionElapsed] = useState(0);
  const [quizPaused, setQuizPaused] = useState(false);
  const [reviewOnly, setReviewOnly] = useState(false);
  const [allProgress, setAllProgress] = useState<Record<string, ComprehensionProgress>>(() => loadAllProgress());
  const [wrongQueue, setWrongQueue] = useState<WrongEntry[]>(() => loadWrongQueue());
  const [showLineReference, setShowLineReference] = useState(false);
  const [storageWarning, setStorageWarning] = useState(pendingStorageError);
  const [openAnswers, setOpenAnswers] = useState<Record<string, string>>({});
  const [openFeedback, setOpenFeedback] = useState<Record<string, { score: number; summary: string }>>({});
  const [showSummary, setShowSummary] = useState(false);
  const [linkedArticle, setLinkedArticle] = useState<LinkedArticle | null>(null);

  useEffect(() => {
    if (pendingStorageError) {
      setStorageWarning(pendingStorageError);
      pendingStorageError = '';
    }
    const listener = (message: string) => setStorageWarning(message);
    storageErrorListeners.push(listener);
    return () => {
      storageErrorListeners = storageErrorListeners.filter((item) => item !== listener);
    };
  }, []);

  // Resolve the "read original" link only after a passage is open, and only
  // once the article corpus finishes loading in the background. Deferring to
  // idle keeps the passage UI responsive while the large module is parsed.
  useEffect(() => {
    if (!activePassage) {
      setLinkedArticle(null);
      return;
    }
    let cancelled = false;
    const { title, titleZh } = activePassage;
    const resolve = () => {
      void loadArticleIndex().then((list) => {
        if (cancelled) return;
        setLinkedArticle(
          list.find((article) => article.titleZh === titleZh || article.title === title) ?? null
        );
      });
    };
    if (typeof requestIdleCallback === 'function') {
      const handle = requestIdleCallback(resolve);
      return () => { cancelled = true; cancelIdleCallback(handle); };
    }
    const handle = window.setTimeout(resolve, 0);
    return () => { cancelled = true; window.clearTimeout(handle); };
  }, [activePassage]);

  const basePassages = useMemo(
    () => readingIndex.filter((passage) => passage.level === selectedLevel),
    [selectedLevel]
  );

  const filteredPassages = useMemo(() => {
    if (!reviewOnly) return basePassages;
    const dueIds = new Set(wrongQueue.filter((entry) => new Date(entry.dueAt) <= new Date()).map((e) => e.passageId));
    const due = basePassages.filter((passage) => dueIds.has(passage.id));
    const fresh = basePassages.filter((passage) => !dueIds.has(passage.id) && !allProgress[passage.id]);
    return [...due, ...fresh];
  }, [basePassages, reviewOnly, wrongQueue, allProgress]);

  const bgClass = darkMode ? 'bg-gray-900' : 'bg-gray-50';
  const cardBg = darkMode ? 'bg-gray-800 border-gray-700' : 'bg-white border-gray-100';
  const textPrimary = darkMode ? 'text-gray-100' : 'text-gray-800';
  const textSecondary = darkMode ? 'text-text-muted' : 'text-text-muted';

  const startPassage = (passage: ReadingComprehension) => {
    setActivePassage(passage);
    setCurrentQuestionIndex(0);
    setSelectedAnswer(null);
    setShowResult(false);
    setShowReference(false);
    setAnswers(new Array(passage.questions.length).fill(null));
    setIsComplete(false);
    setElapsedTime(0);
    setTimerActive(true);
    setActiveTab('mcq');
    setFillAnswers({});
    setFillChecked(false);
    setMatchAssignments({});
    setSelectedLeft(null);
    setMatchChecked(false);
    setShowHint(false);
    setQuestionElapsed(0);
    setQuizPaused(false);
    setShowLineReference(false);
    setOpenAnswers({});
    setOpenFeedback({});
    setShowSummary(false);
    setLinkedArticle(null);
    setSavedProgress(loadComprehensionProgress(passage.id));
    setAllProgress(loadAllProgress());
  };

  // The list only knows index metadata; resolve the full passage from the
  // lazily imported corpus before starting it.
  const openPassage = (entry: ReadingIndexEntry) => {
    if (loadingPassageId) return;
    setLoadingPassageId(entry.id);
    void loadReadingCorpus()
      .then((corpus) => {
        const passage = corpus.find((item) => item.id === entry.id);
        if (passage) startPassage(passage);
      })
      .finally(() => setLoadingPassageId(null));
  };

  const handleAnswer = (index: number) => {
    if (showResult) return;
    setSelectedAnswer(index);
    setShowResult(true);
    const newAnswers = [...answers];
    newAnswers[currentQuestionIndex] = index;
    setAnswers(newAnswers);
    const question = activePassage?.questions[currentQuestionIndex];
    if (activePassage && question && index !== question.correctAnswer) {
      scheduleWrongQuestion(activePassage.id, question.id);
      setWrongQueue(loadWrongQueue());
    }
  };

  const retryQuestion = () => {
    setShowResult(false);
    setShowReference(false);
    setSelectedAnswer(null);
    setShowHint(false);
    setQuestionElapsed(0);
  };

  const handleBack = () => {
    if (isComplete || showResult || currentQuestionIndex > 0) {
      setIsComplete(false);
      setActivePassage(null);
    } else {
      setActivePassage(null);
    }
  };

  const formatTime = (seconds: number): string => {
    const m = Math.floor(seconds / 60);
    const s = seconds % 60;
    return `${m}:${s.toString().padStart(2, '0')}`;
  };

  React.useEffect(() => {
    let interval: ReturnType<typeof setInterval> | null = null;
    if (timerActive && !isComplete && !quizPaused) {
      interval = setInterval(() => {
        setElapsedTime((e) => e + 1);
        setQuestionElapsed((e) => e + 1);
      }, 1000);
    }
    return () => { if (interval) clearInterval(interval); };
  }, [timerActive, isComplete, quizPaused]);

  // Pause the quiz timer whenever the tab is hidden so background time is not
  // counted as reading time.
  useEffect(() => {
    if (typeof document === 'undefined') return;
    const handleVisibility = () => {
      if (document.visibilityState === 'hidden') setQuizPaused(true);
    };
    document.addEventListener('visibilitychange', handleVisibility);
    return () => document.removeEventListener('visibilitychange', handleVisibility);
  }, []);

  const handleNext = useCallback(() => {
    if (activePassage && currentQuestionIndex < activePassage.questions.length - 1) {
      setCurrentQuestionIndex(currentQuestionIndex + 1);
      setSelectedAnswer(null);
      setShowResult(false);
      setShowReference(false);
      setShowHint(false);
      setQuestionElapsed(0);
      setShowLineReference(false);
    } else {
      setTimerActive(false);
      setIsComplete(true);
      if (activePassage) {
        const gradable = activePassage.questions.filter((q) => q.options.length > 0);
        const correct = activePassage.questions.filter(
          (q, i) => q.options.length > 0 && answers[i] === q.correctAnswer
        ).length;

        // Fill-in-blank score (counted when the learner attempted the section).
        const normalize = (value: string) => value.trim().toLowerCase();
        const fillTotal = activePassage.fillInBlanks.length;
        const attemptedFill = Object.values(fillAnswers).some((value) => value.trim() !== '');
        const fillCorrect = activePassage.fillInBlanks.filter(
          (fb) => normalize(fillAnswers[fb.id] ?? '') === normalize(fb.correctAnswer)
        ).length;

        // Matching score (counted when at least one pair was assigned).
        const matchTotal = activePassage.matchPairs.length;
        const attemptedMatch = Object.keys(matchAssignments).length > 0;
        const matchCorrect = activePassage.matchPairs.filter(
          (pair) => matchAssignments[pair.id] === pair.id
        ).length;

        // Open-response rubric scores, when the learner submitted an answer.
        const openScores = activePassage.questions
          .filter((q) => q.options.length === 0 && openFeedback[q.id])
          .map((q) => openFeedback[q.id].score);

        const parts: Array<{ correct: number; total: number }> = [];
        if (gradable.length > 0) parts.push({ correct, total: gradable.length });
        if (fillTotal > 0 && attemptedFill) parts.push({ correct: fillCorrect, total: fillTotal });
        if (matchTotal > 0 && attemptedMatch) parts.push({ correct: matchCorrect, total: matchTotal });
        openScores.forEach((value) => parts.push({ correct: value, total: 100 }));

        const totalCorrect = parts.reduce((sum, part) => sum + part.correct, 0);
        const totalWeight = parts.reduce((sum, part) => sum + part.total, 0);
        const overallScore = totalWeight > 0 ? Math.round((totalCorrect / totalWeight) * 100) : 0;
        const mcqScore = gradable.length > 0 ? Math.round((correct / gradable.length) * 100) : 0;

        saveComprehensionProgress(activePassage.id, {
          mcqScore,
          fillScore: fillTotal > 0 ? Math.round((fillCorrect / fillTotal) * 100) : undefined,
          matchScore: matchTotal > 0 ? Math.round((matchCorrect / matchTotal) * 100) : undefined,
          overallScore,
          cefr: estimateCefr(activePassage.level, overallScore),
        });
        setSavedProgress(loadComprehensionProgress(activePassage.id));
        setAllProgress(loadAllProgress());
      }
    }
  }, [activePassage, currentQuestionIndex, answers, fillAnswers, matchAssignments, openFeedback]);

  if (activePassage) {
    const questions = activePassage.questions;
    // 只有带选项的选择题才计入得分，开放式问答题（options 为空）不参与评分
    const gradableQuestions = questions.filter((q) => q.options.length > 0);
    const correctCount = questions.filter(
      (q, i) => q.options.length > 0 && answers[i] === q.correctAnswer
    ).length;

    // 填空题得分
    const fillTotal = activePassage.fillInBlanks.length;
    const normalize = (value: string) => value.trim().toLowerCase();
    const fillCorrect = activePassage.fillInBlanks.filter(
      (fb) => normalize(fillAnswers[fb.id] ?? '') === normalize(fb.correctAnswer)
    ).length;
    const fillScore = fillTotal > 0 ? Math.round((fillCorrect / fillTotal) * 100) : 0;

    // 配对题得分：每个左侧项的正确右侧项与其 id 相同
    const matchTotal = activePassage.matchPairs.length;
    const matchCorrect = activePassage.matchPairs.filter(
      (pair) => matchAssignments[pair.id] === pair.id
    ).length;
    const matchScore = matchTotal > 0 ? Math.round((matchCorrect / matchTotal) * 100) : 0;

    // Weighted overall score used in the results panel and saved history.
    const openScores = questions
      .filter((q) => q.options.length === 0 && openFeedback[q.id])
      .map((q) => openFeedback[q.id].score);
    const gradeParts: Array<{ correct: number; total: number }> = [];
    if (gradableQuestions.length > 0) gradeParts.push({ correct: correctCount, total: gradableQuestions.length });
    if (fillTotal > 0 && Object.keys(fillAnswers).length > 0) gradeParts.push({ correct: fillCorrect, total: fillTotal });
    if (matchTotal > 0 && Object.keys(matchAssignments).length > 0) gradeParts.push({ correct: matchCorrect, total: matchTotal });
    openScores.forEach((value) => gradeParts.push({ correct: value, total: 100 }));
    const gradeTotal = gradeParts.reduce((sum, part) => sum + part.total, 0);
    const overallScore = gradeTotal > 0
      ? Math.round((gradeParts.reduce((sum, part) => sum + part.correct, 0) / gradeTotal) * 100)
      : 0;
    const estimatedCefr = estimateCefr(activePassage.level, overallScore);

    // 右侧选项打乱展示（按内容排序，避免与左侧一一对齐）
    const rightOptions = [...activePassage.matchPairs].sort((a, b) =>
      a.right.localeCompare(b.right, 'en')
    );

    const handleCheckFill = () => {
      setFillChecked(true);
      saveComprehensionProgress(activePassage.id, {
        fillScore: fillTotal > 0 ? Math.round((fillCorrect / fillTotal) * 100) : 0,
      });
      setSavedProgress(loadComprehensionProgress(activePassage.id));
    };

    const handleSelectLeft = (leftId: string) => {
      if (matchChecked) return;
      setSelectedLeft((prev) => (prev === leftId ? null : leftId));
    };

    const handleSelectRight = (rightId: string) => {
      if (matchChecked || !selectedLeft) return;
      setMatchAssignments((prev) => ({ ...prev, [selectedLeft]: rightId }));
      setSelectedLeft(null);
    };

    const handleCheckMatch = () => {
      setMatchChecked(true);
      saveComprehensionProgress(activePassage.id, {
        matchScore: matchTotal > 0 ? Math.round((matchCorrect / matchTotal) * 100) : 0,
      });
      setSavedProgress(loadComprehensionProgress(activePassage.id));
      setAllProgress(loadAllProgress());
    };

    const currentQuestion = questions[currentQuestionIndex];
    const optionOrder = currentQuestion
      ? shuffledIndices(`${activePassage.id}-${currentQuestion.id}`, currentQuestion.options.length)
      : [];
    const lineReference = (() => {
      if (!currentQuestion) return '';
      const keyword = currentQuestion.options[currentQuestion.correctAnswer] ?? '';
      const word = keyword.split(/\s+/).find((token) => token.length > 4) ?? '';
      const sentences = activePassage.passage.split(/(?<=[.!?])\s+/);
      return sentences.find((sentence) => word && sentence.toLowerCase().includes(word.toLowerCase())) ?? sentences[0] ?? '';
    })();
    const scoreHistory = savedProgress?.history ?? [];

    const handleEvaluateOpen = (question: (typeof questions)[number]) => {
      const response = (openAnswers[question.id] ?? '').trim();
      if (!response) return;
      const referenceWords = new Set(
        (question.referenceAnswer ?? '')
          .toLowerCase()
          .match(/[a-z]{4,}/g) ?? []
      );
      const responseWords = response.toLowerCase().match(/[a-z]{4,}/g) ?? [];
      const overlap = referenceWords.size > 0
        ? responseWords.filter((word) => referenceWords.has(word)).length / referenceWords.size
        : 0.5;
      const analysis = analyzeText(response);
      const lengthScore = Math.min(1, responseWords.length / 20);
      // Rubric: relevance 50%, grammar 30%, completeness 20%.
      const score = Math.round(
        Math.min(1, overlap) * 50 + (analysis.score / 100) * 30 + lengthScore * 20
      );
      setOpenFeedback((prev) => ({
        ...prev,
        [question.id]: {
          score,
          summary: `相关性 ${Math.round(Math.min(1, overlap) * 100)}% · 语法 ${analysis.score} · 已写 ${responseWords.length} 词`,
        },
      }));
      saveComprehensionProgress(activePassage.id, {
        overallScore: Math.max(savedProgress?.overallScore ?? 0, score),
        cefr: estimateCefr(activePassage.level, score),
      });
      setSavedProgress(loadComprehensionProgress(activePassage.id));
    };

    const handleExportTrend = () => {
      const rows = [
        ['passageId', 'date', 'overall', 'mcq', 'fill', 'match'],
        ...Object.entries(allProgress).flatMap(([passageId, progress]) =>
          (progress.history ?? []).map((entry) => [
            passageId,
            entry.date,
            String(entry.score),
            String(entry.mcq ?? ''),
            String(entry.fill ?? ''),
            String(entry.match ?? ''),
          ])
        ),
      ];
      const csv = rows.map((row) => row.join(',')).join('\n');
      const blob = new Blob([csv], { type: 'text/csv;charset=utf-8' });
      const url = URL.createObjectURL(blob);
      const link = document.createElement('a');
      link.href = url;
      link.download = 'linguaread-reading-scores.csv';
      link.click();
      URL.revokeObjectURL(url);
    };

    return (
      <div className={`min-h-screen ${bgClass}`}>
        <Header title={activePassage.titleZh} />
      <PageContainer width="default">
        <div className="pt-20 pb-24 px-3 sm:px-4 xl:px-8 max-w-3xl mx-auto space-y-4">
          {storageWarning && (
            <p role="alert" className="rounded-lg bg-amber-50 dark:bg-amber-500/10 p-3 text-xs text-amber-700 dark:text-amber-300">
              {storageWarning}
            </p>
          )}
          <div className="flex items-center justify-between">
            <Button variant="ghost" onClick={handleBack} className="flex items-center gap-2 text-sm text-indigo-500">
              <ArrowLeft className="w-4 h-4" /> Back
            </Button>
            <div className="flex items-center gap-2">
              <span className="text-xs text-text-muted">本题 {formatTime(questionElapsed)}</span>
              <span className="flex items-center gap-1 text-sm text-text-muted">
                <Clock className="h-4 w-4" /> {formatTime(elapsedTime)}
              </span>
              <Button
                variant="ghost"
                size="xs"
                icon={quizPaused ? <Play className="h-3.5 w-3.5" /> : <Pause className="h-3.5 w-3.5" />}
                onClick={() => setQuizPaused((prev) => !prev)}
                aria-label={quizPaused ? '继续答题' : '暂停答题'}
              >
                {quizPaused ? '继续' : '暂停'}
              </Button>
              <Button
                variant={showChinese ? 'primary' : 'ghost'}
                size="xs"
                onClick={() => setShowChinese((prev) => !prev)}
                aria-label="切换中文题目"
              >
                中/EN
              </Button>
            </div>
          </div>

          {/* Passage */}
          <div className={`${cardBg} rounded-control p-4 border`}>
            <div className="mb-3 flex items-start justify-between gap-2">
              <h2 className={`text-lg font-bold ${textPrimary}`}>{activePassage.title}</h2>
              {linkedArticle && (
                <Button
                  variant="soft"
                  size="xs"
                  icon={<Link2 className="h-3.5 w-3.5" />}
                  onClick={() => navigate(`/articles/${linkedArticle.id}`)}
                  aria-label="在阅读器中打开原文"
                >
                  阅读原文
                </Button>
              )}
            </div>
            {scoreHistory.length >= 2 && (
              <div className="mb-2 flex items-center gap-2">
                <span className="text-2xs text-text-muted">成绩趋势</span>
                <svg viewBox="0 0 100 24" className="h-6 w-28" role="img" aria-label="成绩趋势图">
                  <polyline
                    fill="none"
                    stroke="var(--chart-indigo)"
                    strokeWidth="2"
                    points={scoreHistory
                      .map((entry, index) => `${(index / Math.max(1, scoreHistory.length - 1)) * 100},${24 - entry.score * 0.22}`)
                      .join(' ')}
                  />
                </svg>
              </div>
            )}
            {savedProgress && (
              <p className={`text-xs mb-2 ${textSecondary}`}>
                已保存：{savedProgress.mcqScore !== undefined ? `选择 ${savedProgress.mcqScore}% · ` : ''}
                {savedProgress.fillScore !== undefined ? `填空 ${savedProgress.fillScore}% · ` : ''}
                {savedProgress.matchScore !== undefined ? `配对 ${savedProgress.matchScore}%` : ''}
              </p>
            )}
            <div className={`text-sm leading-relaxed ${textSecondary} whitespace-pre-line`}>
              {activePassage.passage}
            </div>
            {showTranslation && (
              <div className="mt-3 pt-3 border-t border-gray-200 dark:border-gray-700">
                <p className="text-sm text-text-muted whitespace-pre-line">
                  {activePassage.passageZh}
                </p>
              </div>
            )}
            <Button variant="ghost"
              onClick={() => setShowTranslation(!showTranslation)}
              className="mt-3 text-xs text-indigo-500 hover:text-indigo-600"
            >
              {showTranslation ? 'Hide' : 'Show'} Translation
            </Button>
            {activePassage.vocabulary && activePassage.vocabulary.length > 0 && (
              <div className="mt-4 pt-3 border-t border-gray-200 dark:border-gray-700">
                <h3 className={`text-sm font-semibold ${textPrimary} mb-2`}>核心词汇</h3>
                <div className="space-y-1.5">
                  {activePassage.vocabulary.map((v, i) => (
                    <div key={i} className="text-sm">
                      <span className="font-medium text-indigo-600 dark:text-indigo-400">{v.word}</span>
                      <span className={` ${textSecondary}`}> — {v.meaningZh}（{v.meaning}）</span>
                    </div>
                  ))}
                </div>
              </div>
            )}
          </div>

          {/* Tabs */}
          <div className="flex gap-1 bg-gray-100 dark:bg-gray-800 p-1 rounded-control">
            {[
              { id: 'mcq' as const, label: 'Multiple Choice' },
              { id: 'fill' as const, label: 'Fill in Blank' },
              { id: 'match' as const, label: 'Matching' },
            ].map(tab => (
              <Button variant="ghost"
                key={tab.id}
                onClick={() => setActiveTab(tab.id)}
                className={`flex-1 py-2 text-xs font-medium rounded-lg transition-colors ${
                  activeTab === tab.id
                    ? 'bg-white dark:bg-gray-700 text-gray-900 dark:text-white shadow'
                    : 'text-text-muted hover:text-gray-700'
                }`}
              >
                {tab.label}
              </Button>
            ))}
          </div>

          {/* MCQ */}
          {activeTab === 'mcq' && !isComplete && (
            <div className={`${cardBg} rounded-control p-4 border`}>
              <div className="flex items-center justify-between mb-3">
                <span className="text-sm font-medium text-gray-700 dark:text-text-muted">
                  Q{currentQuestionIndex + 1} / {questions.length}
                </span>
                <div className="flex gap-1">
                  {questions.map((q, i) => (
                    <div
                      key={i}
                      className={`w-2 h-2 rounded-full ${
                        q.options.length === 0
                          ? i === currentQuestionIndex ? 'bg-indigo-500' : 'bg-gray-200 dark:bg-gray-600'
                          : i < currentQuestionIndex
                            ? answers[i] === q.correctAnswer ? 'bg-green-500' : 'bg-red-500'
                            : i === currentQuestionIndex ? 'bg-indigo-500' : 'bg-gray-200 dark:bg-gray-600'
                      }`}
                    />
                  ))}
                </div>
              </div>
              <div className={`mb-4 flex items-start justify-between gap-2 ${showChinese ? 'flex-row-reverse' : ''}`}>
                <p className={`text-sm font-medium ${textPrimary}`}>
                  {showChinese && currentQuestion.questionZh ? currentQuestion.questionZh : currentQuestion.question}
                </p>
                {!showResult && currentQuestion.explanation && (
                  <Button
                    variant="soft"
                    size="xs"
                    icon={<Lightbulb className="h-3.5 w-3.5" />}
                    onClick={() => setShowHint((prev) => !prev)}
                    aria-label="显示提示"
                  >
                    {showHint ? '隐藏提示' : '提示'}
                  </Button>
                )}
              </div>
              {showHint && !showResult && (
                <p className="mb-3 rounded-lg bg-amber-50 px-3 py-2 text-xs text-amber-700 dark:bg-amber-900/20 dark:text-amber-300">
                  💡 {(showChinese && currentQuestion.explanationZh ? currentQuestion.explanationZh : currentQuestion.explanation).split(/[。.]/)[0]}…
                </p>
              )}
              {currentQuestion.options.length > 0 ? (
                <>
                  <div className="space-y-2">
                    {optionOrder.map((originalIndex, displayIndex) => {
                      const opt = currentQuestion.options[originalIndex];
                      const optZh = currentQuestion.optionsZh?.[originalIndex];
                      const isSelected = selectedAnswer === originalIndex;
                      const isCorrect = originalIndex === currentQuestion.correctAnswer;
                      let style = '';
                      if (showResult) {
                        if (isCorrect) style = 'border-green-500 bg-green-50 dark:bg-green-900/20';
                        else if (isSelected) style = 'border-red-500 bg-red-50 dark:bg-red-900/20';
                        else style = 'opacity-50';
                      } else {
                        style = isSelected ? 'border-indigo-500 bg-indigo-50 dark:bg-indigo-900/20' : 'hover:border-gray-300';
                      }
                      return (
                        <Button variant="outline"
                          key={originalIndex}
                          onClick={() => handleAnswer(originalIndex)}
                          disabled={showResult}
                          className={`w-full rounded-control border border-gray-200 p-3 text-left text-sm transition-all dark:border-gray-700 ${style}`}
                        >
                          <span className="mr-2 font-medium">{String.fromCharCode(65 + displayIndex)}.</span>
                          {showChinese && optZh ? optZh : opt}
                          {showResult && isCorrect && <CheckCircle className="ml-2 inline h-4 w-4 text-green-500" />}
                        </Button>
                      );
                    })}
                  </div>
                  {showResult && (
                    <div className="mt-3 rounded-control bg-gray-50 p-3 dark:bg-gray-700/50">
                      <p className="text-xs text-gray-600 dark:text-text-muted">
                        {showChinese && currentQuestion.explanationZh
                          ? currentQuestion.explanationZh
                          : currentQuestion.explanation}
                      </p>
                      {lineReference && (
                        <>
                          <Button variant="ghost"
                            onClick={() => setShowLineReference((prev) => !prev)}
                            className="mt-2 text-2xs font-medium text-indigo-500"
                            aria-label="查看原文依据"
                          >
                            {showLineReference ? '收起原文依据' : '查看原文依据（定位到文章句子）'}
                          </Button>
                          {showLineReference && (
                            <p className="mt-1 border-l-2 border-indigo-400 pl-2 text-xs italic text-text-muted">
                              “{lineReference}”
                            </p>
                          )}
                        </>
                      )}
                    </div>
                  )}
                  {showResult && (
                    <div className="mt-3 flex gap-2">
                      <Button variant="outline" size="sm" icon={<RotateCcw className="h-3.5 w-3.5" />} onClick={retryQuestion}>
                        重做本题
                      </Button>
                      <Button variant="primary" size="sm" fullWidth onClick={handleNext}>
                        {currentQuestionIndex < questions.length - 1 ? '下一题' : '查看结果'}
                      </Button>
                    </div>
                  )}
                </>
              ) : (
                <>
                  <div className="p-3 rounded-control bg-amber-50 dark:bg-amber-900/20 border border-amber-200 dark:border-amber-800">
                    <p className="text-xs text-amber-700 dark:text-amber-300">
                      开放性问题：请根据原文自行组织答案，本题不计入选择题得分。
                    </p>
                  </div>
                  <Button variant="ghost"
                    onClick={() => setShowReference((prev) => !prev)}
                    className="mt-3 w-full py-2.5 border border-indigo-500 text-indigo-600 dark:text-indigo-400 rounded-control hover:bg-indigo-50 dark:hover:bg-indigo-900/20 text-sm font-medium"
                  >
                    {showReference ? '隐藏答案' : '查看参考答案'}
                  </Button>
                  {showReference && (
                    <div className="mt-3 p-3 rounded-control bg-gray-50 dark:bg-gray-700/50">
                      <p className="text-sm text-gray-700 dark:text-text-muted whitespace-pre-line">
                        {questions[currentQuestionIndex].referenceAnswer
                          || '本题为开放式问答题，没有唯一答案。请结合文章内容，用自己的话作答。'}
                      </p>
                    </div>
                  )}
                  <div className="mt-3">
                    <label className="mb-1 block text-xs font-medium text-text-muted" htmlFor={`open-answer-${currentQuestion.id}`}>
                      用英文写下你的答案（AI 评分参考）
                    </label>
                    <textarea
                      id={`open-answer-${currentQuestion.id}`}
                      value={openAnswers[currentQuestion.id] ?? ''}
                      onChange={(e) =>
                        setOpenAnswers((prev) => ({ ...prev, [currentQuestion.id]: e.target.value }))
                      }
                      rows={3}
                      className="w-full rounded-control border border-gray-200 bg-white p-2 text-sm text-gray-900 focus:outline-none focus:ring-2 focus:ring-indigo-500 dark:border-gray-600 dark:bg-gray-800 dark:text-gray-100"
                      placeholder={t('readingComp.openAnswerPlaceholder', 'Use the passage to support your answer...')}
                    />
                    <div className="mt-2 flex items-center gap-2">
                      <Button
                        variant="outline"
                        size="sm"
                        icon={<Gauge className="h-3.5 w-3.5" />}
                        onClick={() => handleEvaluateOpen(currentQuestion)}
                        disabled={!(openAnswers[currentQuestion.id] ?? '').trim()}
                      >
                        评估答案
                      </Button>
                      {openFeedback[currentQuestion.id] && (
                        <span className="text-xs text-indigo-600 dark:text-indigo-300" role="status">
                          评分 {openFeedback[currentQuestion.id].score} · {openFeedback[currentQuestion.id].summary}
                        </span>
                      )}
                    </div>
                  </div>
                  <Button variant="ghost"
                    onClick={handleNext}
                    className="mt-4 w-full py-2.5 bg-indigo-500 text-white dark:text-white rounded-control hover:bg-indigo-600 text-sm font-medium"
                  >
                    {currentQuestionIndex < questions.length - 1 ? 'Next Question' : 'See Results'}
                  </Button>
                </>
              )}
            </div>
          )}

          {/* Fill in blank */}
          {activeTab === 'fill' && (
            <div className={`${cardBg} rounded-control p-4 border`}>
              <div className="flex items-center justify-between mb-3">
                <h3 className={`text-sm font-semibold ${textPrimary}`}>{t('readingComp.fillInBlanks', 'Fill in the Blanks')}</h3>
                {fillTotal > 0 && fillChecked && (
                  <span className="text-xs font-medium text-indigo-500">
                    {fillCorrect}/{fillTotal} · {fillScore}%
                  </span>
                )}
              </div>
              {fillTotal === 0 ? (
                <p className={`text-sm ${textSecondary}`}>本篇暂无填空题。</p>
              ) : (
                <>
                  <div className="space-y-3">
                    {activePassage.fillInBlanks.map((fb) => {
                      const value = fillAnswers[fb.id] ?? '';
                      const isCorrect = normalize(value) === normalize(fb.correctAnswer);
                      return (
                        <div key={fb.id} className="p-3 rounded-control bg-gray-50 dark:bg-gray-700/50">
                          <p className="text-sm text-gray-700 dark:text-text-muted mb-2">{fb.sentence}</p>
                          {showChinese && fb.sentenceZh && (
                            <p className="text-xs text-text-muted mb-2">{fb.sentenceZh}</p>
                          )}
                          <input
                            type="text"
                            value={value}
                            disabled={fillChecked}
                            onChange={(e) =>
                              setFillAnswers((prev) => ({ ...prev, [fb.id]: e.target.value }))
                            }
                            placeholder="输入答案"
                            className={`w-full px-3 py-2 text-sm rounded-lg border bg-white dark:bg-gray-800 text-gray-900 dark:text-gray-100 focus:outline-none focus:ring-2 ${
                              fillChecked
                                ? isCorrect
                                  ? 'border-green-500 focus:ring-green-500'
                                  : 'border-red-500 focus:ring-red-500'
                                : 'border-gray-200 dark:border-gray-600 focus:ring-indigo-500'
                            }`}
                          />
                          {!fillChecked && fb.options.length > 0 && (
                            <div className="flex flex-wrap gap-2 mt-2">
                              {fb.options.map((opt, j) => (
                                <Button variant="ghost"
                                  key={j}
                                  type="button"
                                  onClick={() =>
                                    setFillAnswers((prev) => ({ ...prev, [fb.id]: opt }))
                                  }
                                  className="px-3 py-1 text-xs bg-indigo-100 dark:bg-indigo-900 text-indigo-700 dark:text-indigo-300 rounded-full"
                                >
                                  {opt}
                                  {showChinese && fb.optionsZh?.[j] && (
                                    <span className="ml-1 opacity-70">（{fb.optionsZh[j]}）</span>
                                  )}
                                </Button>
                              ))}
                            </div>
                          )}
                          {fillChecked && (
                            <div className="mt-2 text-xs">
                              <p className={isCorrect ? 'text-green-600' : 'text-red-500'}>
                                {isCorrect ? 'Correct' : `Answer: ${fb.correctAnswer}`}
                              </p>
                              <p className="mt-1 text-text-muted">
                                {showChinese && fb.explanationZh ? fb.explanationZh : fb.explanation}
                              </p>
                            </div>
                          )}
                        </div>
                      );
                    })}
                  </div>
                  <Button variant="ghost"
                    onClick={fillChecked ? () => setFillChecked(false) : handleCheckFill}
                    className={`mt-4 w-full py-2.5 rounded-control text-sm font-medium ${
                      fillChecked
                        ? 'border border-indigo-500 text-indigo-600 dark:text-indigo-400'
                        : 'bg-indigo-500 text-white dark:text-white hover:bg-indigo-600'
                    }`}
                  >
                    {fillChecked ? '重做' : 'Check Answers'}
                  </Button>
                </>
              )}
            </div>
          )}

          {/* Match pairs */}
          {activeTab === 'match' && (
            <div className={`${cardBg} rounded-control p-4 border`}>
              <div className="flex items-center justify-between mb-3">
                <h3 className={`text-sm font-semibold ${textPrimary}`}>{t('readingComp.matchPairs', 'Match the Pairs')}</h3>
                {matchTotal > 0 && matchChecked && (
                  <span className="text-xs font-medium text-indigo-500">
                    {matchCorrect}/{matchTotal} · {matchScore}%
                  </span>
                )}
              </div>
              {matchTotal === 0 ? (
                <p className={`text-sm ${textSecondary}`}>本篇暂无配对题。</p>
              ) : (
                <>
                  <p className={`text-xs ${textSecondary} mb-3`}>先点左侧，再点右侧完成配对</p>
                  <div className="grid grid-cols-2 xl:grid-cols-3 gap-3">
                    <div className="space-y-2">
                      {activePassage.matchPairs.map((pair) => {
                        const assigned = matchAssignments[pair.id];
                        const correct = assigned === pair.id;
                        const selected = selectedLeft === pair.id;
                        const assignedRight = assigned
                          ? activePassage.matchPairs.find((p) => p.id === assigned)?.right ?? ''
                          : '';
                        return (
                          <Button variant="primary"
                            key={pair.id}
                            type="button"
                            onClick={() => handleSelectLeft(pair.id)}
                            disabled={matchChecked}
                            className={`w-full p-2 rounded-lg text-sm text-center transition-all ${
                              matchChecked
                                ? correct
                                  ? 'bg-green-100 dark:bg-green-900/30 text-green-700 dark:text-green-300'
                                  : 'bg-red-100 dark:bg-red-900/30 text-red-600 dark:text-red-300'
                                : selected
                                  ? 'bg-indigo-500 text-white'
                                  : 'bg-indigo-50 dark:bg-indigo-900/20 text-indigo-700 dark:text-indigo-300'
                            }`}
                          >
                            <span className="block">{pair.left}</span>
                            {assigned && !matchChecked && (
                              <span className="block text-2xs opacity-70">→ {assignedRight}</span>
                            )}
                          </Button>
                        );
                      })}
                    </div>
                    <div className="space-y-2">
                      {rightOptions.map((pair) => {
                        const used = Object.values(matchAssignments).includes(pair.id);
                        const highlight = !used && !matchChecked && selectedLeft;
                        return (
                          <Button variant="ghost"
                            key={pair.id}
                            type="button"
                            onClick={() => handleSelectRight(pair.id)}
                            disabled={matchChecked || used}
                            className={`w-full p-2 rounded-lg text-sm text-center transition-all ${
                              used
                                ? 'bg-gray-200 dark:bg-gray-600 text-text-muted cursor-not-allowed'
                                : 'bg-amber-50 dark:bg-amber-900/20 text-amber-700 dark:text-amber-300 hover:bg-amber-100'
                            } ${highlight ? 'ring-2 ring-indigo-400' : ''}`}
                          >
                            {pair.right}
                          </Button>
                        );
                      })}
                    </div>
                  </div>
                  <Button variant="ghost"
                    onClick={matchChecked ? () => setMatchChecked(false) : handleCheckMatch}
                    className={`mt-4 w-full py-2.5 rounded-control text-sm font-medium ${
                      matchChecked
                        ? 'border border-indigo-500 text-indigo-600 dark:text-indigo-400'
                        : 'bg-indigo-500 text-white dark:text-white hover:bg-indigo-600'
                    }`}
                  >
                    {matchChecked ? '重做' : 'Check Answers'}
                  </Button>
                  {matchChecked && (
                    <div className="mt-4 space-y-2 border-t border-gray-200 dark:border-gray-700 pt-3">
                      <p className={`text-xs font-semibold ${textSecondary}`}>配对解析</p>
                      {activePassage.matchPairs.map((pair) => {
                        const assigned = matchAssignments[pair.id];
                        const correct = assigned === pair.id;
                        return (
                          <div key={pair.id} className="text-xs leading-relaxed">
                            <p className={correct ? 'text-green-600 dark:text-green-400' : 'text-red-500'}>
                              {pair.left} → {pair.right}{correct ? ' ✓' : assigned ? ' ✗' : ''}
                            </p>
                            {(showChinese ? pair.explanationZh : pair.explanation) && (
                              <p className="mt-0.5 text-text-muted">
                                {showChinese && pair.explanationZh ? pair.explanationZh : pair.explanation}
                              </p>
                            )}
                          </div>
                        );
                      })}
                    </div>
                  )}
                </>
              )}
            </div>
          )}

          {/* Results */}
          {isComplete && (
            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              className={`${cardBg} rounded-control p-6 border text-center`}
            >
              <Trophy className="w-12 h-12 mx-auto mb-3 text-amber-500" />
              <h3 className={`text-lg font-bold ${textPrimary} mb-1`}>{t('readingComp.readingComplete', 'Reading Complete!')}</h3>
              {gradableQuestions.length > 0 ? (
                <>
                  <div className="text-4xl font-bold text-indigo-500 mb-2">{overallScore}%</div>
                  <p className={`text-sm ${textSecondary} mb-1`}>综合得分 · 选择题 {correctCount} / {gradableQuestions.length} 正确</p>
                  <p className={`text-xs ${textSecondary} mb-1`}>CEFR 估计：{estimatedCefr}</p>
                </>
              ) : (
                <p className={`text-sm ${textSecondary} mb-1`}>本篇为开放式问答题，已完成全部阅读与作答。</p>
              )}
              {fillTotal > 0 && fillChecked && (
                <p className={`text-sm ${textSecondary} mb-1`}>填空：{fillCorrect} / {fillTotal}（{fillScore}%）</p>
              )}
              {matchTotal > 0 && matchChecked && (
                <p className={`text-sm ${textSecondary} mb-1`}>配对：{matchCorrect} / {matchTotal}（{matchScore}%）</p>
              )}
              <p className={`text-xs ${textSecondary} mb-4`}>Time: {formatTime(elapsedTime)}</p>
              {(() => {
                const history = savedProgress?.history ?? [];
                if (history.length === 0) return null;
                return (
                  <div className="mb-4 text-left">
                    <div className="mb-1 flex items-center justify-between">
                      <span className="text-2xs font-medium uppercase tracking-wider text-text-muted">
                        历次成绩
                      </span>
                      <Button
                        variant="ghost"
                        size="xs"
                        icon={<Download className="h-3 w-3" />}
                        onClick={handleExportTrend}
                        aria-label="导出成绩趋势"
                      >
                        导出
                      </Button>
                    </div>
                    <ul className="max-h-28 space-y-1 overflow-y-auto text-xs">
                      {history.slice().reverse().map((entry, index) => (
                        <li key={`${entry.date}-${index}`} className="flex items-center justify-between text-text-muted">
                          <span>{new Date(entry.date).toLocaleString()}</span>
                          <span className="font-medium text-indigo-500">{entry.score}%</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                );
              })()}
              <Button variant="outline"
                onClick={handleBack}
                className="px-6 py-2 text-sm font-medium"
              >
                Back to List
              </Button>
              <Button
                variant="outline"
                size="sm"
                className="ml-2"
                onClick={() => setShowSummary(true)}
              >
                查看学习总结
              </Button>
              <SessionSummary
                open={showSummary}
                title={activePassage.titleZh}
                words={activePassage.passage.trim().split(/\s+/).length}
                seconds={Math.max(1, elapsedTime)}
                progress={1}
                accuracy={overallScore}
                darkMode={darkMode}
                onClose={() => setShowSummary(false)}
                onReopen={() => {
                  setShowSummary(false);
                  startPassage(activePassage);
                }}
              />
            </motion.div>
          )}
        </div>
      
      </PageContainer>
    </div>
    );
  }

  // 大学级可达 150+ 篇章：只挂载视口内的行，并限制入场动画延迟。
  const virtualizePassages = shouldVirtualize(filteredPassages.length, 128, 640);
  const renderPassage = (passage: ReadingIndexEntry, i: number) => (
    <motion.button
      key={passage.id}
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.3, delay: Math.min(i * 0.05, 0.25) }}
      onClick={() => openPassage(passage)}
      disabled={loadingPassageId !== null}
      aria-busy={loadingPassageId === passage.id}
      className={`w-full text-left ${cardBg} rounded-control p-4 border hover:shadow-md transition-all disabled:opacity-70`}
    >
      <div className="flex items-start justify-between">
        <div className="flex-1">
          <div className="flex items-center gap-2 mb-1">
            <span className={`px-2 py-0.5 text-xs font-medium rounded ${
              passage.level === 'elementary' ? 'bg-green-100 text-green-700' :
              passage.level === 'junior' ? 'bg-indigo-100 text-indigo-700' :
              passage.level === 'senior' ? 'bg-violet-100 text-violet-700' :
              'bg-amber-100 text-amber-700'
            }`}>
              {READING_LEVELS.find(l => l.id === passage.level)?.nameZh}
            </span>
            <span className="text-xs text-text-muted">{passage.categoryZh}</span>
          </div>
          <h3 className={`font-semibold ${textPrimary}`}>{passage.title}</h3>
          <p className={`text-sm ${textSecondary}`}>{passage.titleZh}</p>
          <div className="flex items-center gap-3 mt-2">
            <span className="flex items-center gap-1 text-xs text-text-muted">
              <Clock className="w-3 h-3" /> ~{passage.estimatedMinutes} min
            </span>
            <span className="text-xs text-text-muted">{passage.wordCount} words</span>
            <span className="text-xs text-text-muted">{passage.questionCount} questions</span>
            {loadingPassageId === passage.id && (
              <span className="flex items-center gap-1 text-xs font-medium text-indigo-500">
                <Sparkles className="h-3 w-3 animate-pulse" /> 加载中…
              </span>
            )}
            {allProgress[passage.id] && (
              <span className="flex items-center gap-1 rounded-full bg-emerald-100 px-2 py-0.5 text-2xs font-medium text-emerald-700 dark:bg-emerald-900/30 dark:text-emerald-300">
                <CheckCircle className="h-3 w-3" />
                已完成 {allProgress[passage.id].mcqScore ?? 0}%
              </span>
            )}
            {wrongQueue.some((entry) => entry.passageId === passage.id && new Date(entry.dueAt) <= new Date()) && (
              <span className="rounded-full bg-amber-100 px-2 py-0.5 text-2xs font-medium text-amber-700 dark:bg-amber-900/30 dark:text-amber-300">
                待复习
              </span>
            )}
          </div>
        </div>
        <ChevronRight className="w-5 h-5 text-text-muted mt-1" />
      </div>
    </motion.button>
  );

  return (
    <div className={`min-h-screen ${bgClass}`}>
      <Header title="阅读理解" />
      <div className="pt-20 pb-24 px-3 sm:px-4 xl:px-8 max-w-4xl mx-auto space-y-4">
        {storageWarning && (
          <p role="alert" className="rounded-lg bg-amber-50 dark:bg-amber-500/10 p-3 text-xs text-amber-700 dark:text-amber-300">
            {storageWarning}
          </p>
        )}
        <div className="flex items-center gap-3 mb-2">
          <div className="p-2 bg-indigo-100 dark:bg-indigo-900 rounded-control">
            <BookOpen className="w-5 h-5 text-indigo-600 dark:text-indigo-400" />
          </div>
          <div>
            <h1 className={`text-xl font-bold ${textPrimary}`}>{t('readingComp.title', 'Reading Comprehension')}</h1>
            <p className={`text-sm ${textSecondary}`}>阅读理解 · {readingIndex.length} 篇</p>
          </div>
        </div>

        <div className="flex gap-2 overflow-x-auto pb-2 scrollbar-hide">
          {READING_LEVELS.map(level => (
            <Button variant="ghost"
              key={level.id}
              onClick={() => setSelectedLevel(level.id)}
              className={`px-4 py-2 rounded-full text-sm font-medium whitespace-nowrap transition-all ${
                selectedLevel === level.id
                  ? 'bg-indigo-500 text-white dark:text-white shadow-md'
                  : `${cardBg} border ${textSecondary}`
              }`}
            >
              {level.nameZh}
            </Button>
          ))}
        </div>

        <div className="flex items-center gap-2">
          <Button
            variant={reviewOnly ? 'primary' : 'outline'}
            size="sm"
            icon={<RotateCcw className="h-3.5 w-3.5" />}
            onClick={() => setReviewOnly((prev) => !prev)}
            aria-label="切换错题复习模式"
          >
            错题复习（{wrongQueue.filter((entry) => new Date(entry.dueAt) <= new Date()).length}）
          </Button>
          {reviewOnly && (
            <span className="text-xs text-text-muted">已混合到期错题与未练习的新篇章</span>
          )}
        </div>

        {filteredPassages.length === 0 && (
          <EmptyState
            icon={<Sparkles className="h-8 w-8" />}
            title="暂无符合条件的篇章"
            description="关闭错题复习或切换其他级别试试。"
            size="sm"
          />
        )}

        {virtualizePassages ? (
          <VirtualizedList
            items={filteredPassages}
            itemHeight={128}
            containerHeight={640}
            getKey={(passage) => passage.id}
            renderItem={renderPassage}
          />
        ) : (
          <div className="space-y-3">
            {filteredPassages.map(renderPassage)}
          </div>
        )}
      </div>
    </div>
  );
};

export default ReadingCompPage;

