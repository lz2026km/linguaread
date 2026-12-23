import React, { useState, useEffect, useCallback, useMemo, useRef } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import { ArrowLeft, ChevronLeft, ChevronRight, Volume2, Bookmark, BookmarkCheck, Settings, X, Type, AlignLeft, CheckCircle2, XCircle } from 'lucide-react';
import { useLazyCorpus } from '../hooks/useLazyCorpus';
import { loadCourseById } from '../data/courseLoader';
import { CorpusErrorState, CorpusSkeleton } from './_CorpusState';
import {
  saveCourseProgress,
  getCourseProgress,
  addCourseBookmark,
  removeCourseBookmark,
  getCourseBookmarksByUnit,
  saveCourseStudyRecord,
} from '../utils/storage';
import { useSpeechSynthesis } from '../hooks/useSpeechSynthesis';
import { useApp } from '../context/useApp';
import EmptyState from '../components/ui/EmptyState';
import PageContainer from '../components/ui/PageContainer';
import Button from '../components/ui/Button';
import { trackEvent } from '../services/analytics/eventBus';
import { processGoalEvents } from '../services/goals/goalService';

// 可选的英文字体
const fontFamilies = [
  { id: 'serif', name: '衬线体', class: 'font-serif' },
  { id: 'sans', name: '无衬线', class: 'font-sans' },
  { id: 'mono', name: '等宽体', class: 'font-mono' },
];

// ========== 单元练习 ==========

interface UnitExercise {
  id: string;
  prompt: string;
  answer: string;
}

interface UnitExerciseState {
  answers: Record<string, string>;
  /** Checked exercises → whether the answer was judged correct. */
  results: Record<string, boolean>;
  completedAt?: string;
}

const EXERCISE_STORAGE_KEY = 'linguaread_course_exercise_results';
const EMPTY_EXERCISE_STATE: UnitExerciseState = { answers: {}, results: {} };

const exerciseStorageKey = (courseId: string, unitId: string): string => `${courseId}::${unitId}`;

function readExerciseState(courseId: string, unitId: string): UnitExerciseState {
  try {
    const raw = localStorage.getItem(EXERCISE_STORAGE_KEY);
    const parsed = raw ? JSON.parse(raw) : {};
    const saved = parsed?.[exerciseStorageKey(courseId, unitId)];
    if (!saved || typeof saved !== 'object') return { ...EMPTY_EXERCISE_STATE };
    return {
      answers: saved.answers && typeof saved.answers === 'object' ? saved.answers : {},
      results: saved.results && typeof saved.results === 'object' ? saved.results : {},
      completedAt: typeof saved.completedAt === 'string' ? saved.completedAt : undefined,
    };
  } catch {
    return { ...EMPTY_EXERCISE_STATE };
  }
}

function writeExerciseState(courseId: string, unitId: string, state: UnitExerciseState): void {
  try {
    const raw = localStorage.getItem(EXERCISE_STORAGE_KEY);
    const parsed = raw ? JSON.parse(raw) : {};
    parsed[exerciseStorageKey(courseId, unitId)] = state;
    localStorage.setItem(EXERCISE_STORAGE_KEY, JSON.stringify(parsed));
  } catch {
    // Storage unavailable: the in-memory exercise state still works.
  }
}

const normalizeAnswer = (value: string): string =>
  value
    .toLowerCase()
    .replace(/[’‘]/g, "'")
    .replace(/[^a-z0-9'\s]/g, ' ')
    .replace(/\s+/g, ' ')
    .trim();

/**
 * Lenient grading for open-ended drills: exact match, or ≥70% of the
 * significant tokens from the expected answer appear in the response.
 */
function gradeAnswer(input: string, expected: string): boolean {
  const given = normalizeAnswer(input);
  const target = normalizeAnswer(expected);
  if (!given) return false;
  if (given === target) return true;
  const expectedTokens = target.split(' ').filter((token) => token.length > 2);
  if (expectedTokens.length === 0) return given.includes(target);
  const givenTokens = new Set(given.split(' '));
  const hits = expectedTokens.filter((token) => givenTokens.has(token)).length;
  return hits / expectedTokens.length >= 0.7;
}

const CourseReaderPage: React.FC = () => {
  const { courseId, unitId } = useParams<{ courseId: string; unitId: string }>();
  const navigate = useNavigate();
  const contentRef = useRef<HTMLDivElement>(null);
  const { speak, stop, error: ttsError } = useSpeechSynthesis();
  const { darkMode } = useApp();
  const { t } = useTranslation();

  const [showSettings, setShowSettings] = useState(false);
  const [showTranslation, setShowTranslation] = useState(true);
  const [readProgress, setReadProgress] = useState(0);
  const [isBookmarked, setIsBookmarked] = useState(false);
  const [bookmarkId, setBookmarkId] = useState<string | null>(null);
  const [fontSize, setFontSize] = useState(() => {
    const saved = localStorage.getItem('linguaread_font_size');
    return saved ? parseInt(saved) : 18;
  });
  const [fontFamily, setFontFamily] = useState(() => {
    const saved = localStorage.getItem('linguaread_font_family');
    return saved || 'serif';
  });
  const [exerciseState, setExerciseState] = useState<UnitExerciseState>(EMPTY_EXERCISE_STATE);
  // 只加载当前课程所在分片，单元内容、练习与进度逻辑保持不变。
  const { data: loadedCourse, loading: corpusLoading, error: corpusError, retry: retryCorpus } = useLazyCorpus(
    courseId ? `course:${courseId}` : 'course:none',
    () => (courseId ? loadCourseById(courseId) : Promise.resolve(undefined)),
  );
  // 新课程 id 解析期间先忽略上一门课程的数据，避免串课。
  const course = loadedCourse && loadedCourse.id === courseId ? loadedCourse : undefined;
  const isLoadingCourse = corpusLoading || (loadedCourse != null && loadedCourse.id !== courseId);
  const unit = course && unitId ? course.units.find((u) => u.id === unitId) : undefined;

  // Units are typed as CourseUnit, but the enhanced corpus carries exercises.
  const exercises = useMemo<UnitExercise[]>(() => {
    const raw = (unit as unknown as { exercises?: Array<{ id?: string; prompt?: string; answer?: string }> } | undefined)?.exercises;
    if (!Array.isArray(raw)) return [];
    return raw
      .filter((item) => item && typeof item.prompt === 'string' && typeof item.answer === 'string')
      .map((item, index) => ({
        id: item.id ?? `${unit?.id ?? 'unit'}-ex-${index}`,
        prompt: item.prompt as string,
        answer: item.answer as string,
      }));
  }, [unit]);

  const answeredCount = Object.keys(exerciseState.results).length;
  const correctCount = Object.values(exerciseState.results).filter(Boolean).length;
  const correctRate = exercises.length > 0 ? correctCount / exercises.length : 1;
  const exercisesComplete =
    exercises.length === 0 ||
    Boolean(exerciseState.completedAt) ||
    answeredCount >= exercises.length ||
    correctRate >= 0.8;

  // 查找当前单元索引
  const currentUnitIndex = unit ? course?.units.findIndex(u => u.id === unit.id) ?? -1 : -1;
  const prevUnit = currentUnitIndex > 0 ? course?.units[currentUnitIndex - 1] : null;
  const nextUnit = course && currentUnitIndex < course.units.length - 1 ? course.units[currentUnitIndex + 1] : null;

  // 加载进度和书签
  useEffect(() => {
    if (courseId && unitId) {
      // 加载阅读进度
      const progress = getCourseProgress(courseId, unitId);
      if (progress && contentRef.current) {
        const scrollHeight = contentRef.current.scrollHeight - contentRef.current.clientHeight;
        contentRef.current.scrollTop = (progress.progress / 100) * scrollHeight;
      }

      // 加载书签状态
      const bookmarks = getCourseBookmarksByUnit(courseId, unitId);
      if (bookmarks.length > 0) {
        setIsBookmarked(true);
        setBookmarkId(bookmarks[0].id);
      } else {
        setIsBookmarked(false);
        setBookmarkId(null);
      }

      // 更新学习记录
      saveCourseStudyRecord({
        courseId,
        lastUnitId: unitId,
        lastReadAt: new Date().toISOString(),
      });

      // 加载单元练习状态
      setExerciseState(readExerciseState(courseId, unitId));
    }
  }, [courseId, unitId]);

  // 离开页面或切换单元时停止朗读，避免语音在后台继续播放。
  useEffect(() => () => stop(), [stop, courseId, unitId]);

  // 阅读设置浮层：Escape 关闭。
  useEffect(() => {
    if (!showSettings) return;
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') setShowSettings(false);
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [showSettings]);

  // 滚动时更新进度
  const handleScroll = useCallback(() => {
    if (!contentRef.current || !courseId || !unitId) return;

    const { scrollTop, scrollHeight, clientHeight } = contentRef.current;
    const progress = Math.round((scrollTop / (scrollHeight - clientHeight)) * 100);

    setReadProgress(progress);

    // 保存进度
    saveCourseProgress({
      courseId,
      unitId,
      progress,
      lastReadAt: new Date().toISOString(),
      completed: progress >= 90,
    });
  }, [courseId, unitId]);

  // 朗读单词
  const handleSpeakWord = (word: string) => {
    speak(word);
  };

  // 朗读整段：每次 speak() 会先取消上一段，保证同一时间只有一路语音。
  const handleSpeakParagraph = (paragraph: string) => {
    speak(paragraph);
  };

  // 切换书签
  const toggleBookmark = () => {
    if (!courseId || !unitId || !unit) return;

    if (isBookmarked && bookmarkId) {
      removeCourseBookmark(bookmarkId);
      setIsBookmarked(false);
      setBookmarkId(null);
    } else {
      const newBookmark = {
        id: Date.now().toString(),
        courseId,
        unitId,
        unitTitle: unit.title,
        unitTitleZh: unit.titleZh,
        position: readProgress,
        createdAt: new Date().toISOString(),
      };
      addCourseBookmark(newBookmark);
      setIsBookmarked(true);
      setBookmarkId(newBookmark.id);
    }
  };

  // 导航到上一单元/下一单元
  const navigateToUnit = (direction: 'prev' | 'next') => {
    const targetUnit = direction === 'prev' ? prevUnit : nextUnit;
    if (targetUnit && courseId) {
      navigate(`/courses/${courseId}/units/${targetUnit.id}`);
    }
  };

  // ========== 单元练习 ==========

  const persistExerciseState = (next: UnitExerciseState) => {
    if (courseId && unitId) writeExerciseState(courseId, unitId, next);
  };

  const handleExerciseAnswer = (exercise: UnitExercise, value: string) => {
    const results = { ...exerciseState.results };
    // Editing an answer invalidates its previous check result.
    delete results[exercise.id];
    const next: UnitExerciseState = {
      ...exerciseState,
      answers: { ...exerciseState.answers, [exercise.id]: value },
      results,
    };
    setExerciseState(next);
    persistExerciseState(next);
  };

  const handleCheckExercise = (exercise: UnitExercise) => {
    const answer = exerciseState.answers[exercise.id] ?? '';
    if (!answer.trim()) return;
    const isCorrect = gradeAnswer(answer, exercise.answer);
    const results = { ...exerciseState.results, [exercise.id]: isCorrect };
    const answered = Object.keys(results).length;
    const correct = Object.values(results).filter(Boolean).length;
    const complete = exercises.length > 0 && (answered >= exercises.length || correct / exercises.length >= 0.8);
    const next: UnitExerciseState = { ...exerciseState, results };

    if (complete && !exerciseState.completedAt) {
      next.completedAt = new Date().toISOString();
      trackEvent('quiz_complete', {
        source: 'course',
        courseId,
        unitId,
        correct,
        total: exercises.length,
      });
      processGoalEvents();
    }

    setExerciseState(next);
    persistExerciseState(next);
  };

  // 字体设置
  const increaseFontSize = () => {
    if (fontSize < 28) {
      const newSize = fontSize + 2;
      setFontSize(newSize);
      localStorage.setItem('linguaread_font_size', newSize.toString());
    }
  };

  const decreaseFontSize = () => {
    if (fontSize > 14) {
      const newSize = fontSize - 2;
      setFontSize(newSize);
      localStorage.setItem('linguaread_font_size', newSize.toString());
    }
  };

  const cycleFont = () => {
    const currentIndex = fontFamilies.findIndex(f => f.id === fontFamily);
    const nextIndex = (currentIndex + 1) % fontFamilies.length;
    setFontFamily(fontFamilies[nextIndex].id);
  };

  const currentFontClass = fontFamilies.find(f => f.id === fontFamily)?.class || 'font-serif';
  const currentFontName = fontFamilies.find(f => f.id === fontFamily)?.name || '衬线体';

  if (isLoadingCourse || corpusError) {
    return (
      <div className={`min-h-screen dark:bg-gray-900 dark:text-gray-100 ${darkMode ? 'bg-gray-900' : 'bg-gray-50'}`}>
        <PageContainer width="narrow">
          <Button onClick={() => navigate('/courses')} variant="outline" size="sm" icon={<ArrowLeft className="w-4 h-4" />}>
            {t('common.back', '返回')}
          </Button>
          <div className="mt-4">
            {isLoadingCourse ? (
              <CorpusSkeleton label="课程内容" dark={darkMode} />
            ) : (
              <CorpusErrorState error={corpusError} onRetry={retryCorpus} label="课程内容" dark={darkMode} />
            )}
          </div>
        </PageContainer>
      </div>
    );
  }

  if (!course || !unit) {
    return (
      <div className={`min-h-screen dark:bg-gray-900 dark:text-gray-100 ${darkMode ? 'bg-gray-900' : 'bg-gray-50'}`}>
        <PageContainer width="narrow">
          <Button onClick={() => navigate('/courses')} variant="outline" size="sm" icon={<ArrowLeft className="w-4 h-4" />}>
            {t('common.back', '返回')}
          </Button>
          <EmptyState title={t('reader.notFound', '内容不存在')} description={t('reader.notFoundHint', '请返回课程目录选择其他单元')} />
        </PageContainer>
      </div>
    );
  }

  return (
    <div className={`min-h-screen flex flex-col dark:bg-gray-900 dark:text-gray-100 ${darkMode ? 'bg-gray-900' : 'bg-gray-50'}`}>
      {/* 顶部导航 */}
      <div className={`fixed top-0 left-0 right-0 z-40 border-b ${darkMode ? 'bg-gray-800 border-gray-700' : 'bg-white border-gray-200'}`}>
        <div className="pt-10 px-4 pb-3 flex items-center justify-between">
          <Button onClick={() => navigate(`/courses/${courseId}`)} variant="ghost" size="sm" className="!px-2" aria-label={t('reader.backToCourse', '返回课程目录')}>
            <ArrowLeft className="w-5 h-5" />
          </Button>
          <div className="flex-1 text-center mx-4">
            <span className={`block text-sm font-medium truncate ${darkMode ? 'text-white' : 'text-gray-800'}`}>{unit.titleZh}</span>
            <span className={`block text-xs truncate ${darkMode ? 'text-text-muted' : 'text-text-muted'}`}>{unit.title}</span>
          </div>
          <Button onClick={() => setShowSettings(true)} variant="ghost" size="sm" className="!px-2" aria-label={t('reader.settings', '阅读设置')}>
            <Settings className="w-5 h-5" />
          </Button>
        </div>

        {/* 进度条 */}
        <div className="px-4 pb-3">
          <div className={`flex items-center justify-between text-xs ${darkMode ? 'text-text-muted' : 'text-text-muted'} mb-1`}>
            <span>{t('reader.progress', '阅读进度')}</span>
            <span>{readProgress}%</span>
          </div>
          <div className={`h-1.5 rounded-full overflow-hidden ${darkMode ? 'bg-gray-700' : 'bg-gray-100'}`}>
            <div
              className={`h-full bg-gradient-to-r ${course.coverColor} rounded-full transition-all duration-300`}
              style={{ width: `${readProgress}%` }}
            />
          </div>
        </div>
      </div>

      {/* 主内容区 */}
      <div
        ref={contentRef}
        onScroll={handleScroll}
        className="flex-1 overflow-y-auto"
      >
        <PageContainer width="narrow" className="!pt-28 !pb-24">
          {/* 标题 */}
          <div className="mb-6">
            <h1 className={`text-2xl font-bold xl:text-3xl mb-2 ${darkMode ? 'text-white' : 'text-gray-800'}`}>{unit.titleZh}</h1>
            <p className={`text-lg ${darkMode ? 'text-text-muted' : 'text-gray-600'}`}>{unit.title}</p>
            {ttsError && (
              <p role="status" className="mt-2 text-sm text-amber-600">{ttsError}</p>
            )}
          </div>

          {/* 英文内容 */}
          <div className="mb-6">
            <div className="flex items-center justify-between mb-3">
              <span className={`text-sm font-medium ${darkMode ? 'text-text-muted' : 'text-text-muted'}`}>English</span>
              <Button
                onClick={() => speak(unit.contentEn)}
                variant="ghost"
                size="sm"
                className="!px-2"
                aria-label={t('reader.readAloud', '朗读全文')}
              >
                <Volume2 className="w-4 h-4" />
              </Button>
            </div>
            <div className="prose prose-lg max-w-none">
              {unit.contentEn.split('\n\n').map((paragraph, pIndex) => {
                const readLabel = t('reader.readParagraph', '朗读第 {{index}} 段', { index: pIndex + 1 });
                return (
                  <div key={pIndex} className="flex items-start gap-2">
                    <button
                      type="button"
                      onClick={() => handleSpeakParagraph(paragraph)}
                      aria-label={readLabel}
                      title={readLabel}
                      className={`mt-1 flex h-11 w-11 flex-shrink-0 items-center justify-center rounded-lg border border-transparent text-indigo-500 transition-colors hover:bg-indigo-50 hover:text-indigo-600 focus:outline-none focus-visible:ring-2 focus-visible:ring-indigo-500 focus-visible:ring-offset-2 dark:text-indigo-400 dark:hover:bg-gray-700 dark:focus-visible:ring-offset-gray-800`}
                    >
                      <Volume2 className="h-4 w-4" aria-hidden="true" />
                    </button>
                    <p className={`mb-4 flex-1 leading-relaxed ${currentFontClass}`} style={{ fontSize: `${fontSize}px`, color: darkMode ? 'var(--border-default)' : undefined }}>
                      {paragraph.split(' ').map((word, wIndex) => (
                        <span
                          key={wIndex}
                          onClick={() => handleSpeakWord(word.replace(/[.,!?;:]/g, ''))}
                          className={`cursor-pointer rounded px-0.5 transition-colors ${
                            darkMode
                              ? 'hover:bg-gray-700 hover:text-yellow-300'
                              : 'hover:text-indigo-600 hover:bg-indigo-50'
                          }`}
                        >
                          {word}{' '}
                        </span>
                      ))}
                    </p>
                  </div>
                );
              })}
            </div>
          </div>

          {/* 中文翻译 */}
          {showTranslation && (
            <div className={`mb-6 pt-6 border-t ${darkMode ? 'border-gray-700' : 'border-gray-200'}`}>
              <span className={`text-sm font-medium mb-3 block ${darkMode ? 'text-text-muted' : 'text-text-muted'}`}>{t('reader.translation', '中文译文')}</span>
              <div className="prose prose-lg max-w-none">
                {unit.contentZh.split('\n\n').map((paragraph, pIndex) => (
                  <p key={pIndex} className={`mb-4 leading-relaxed ${darkMode ? 'text-text-muted' : 'text-gray-600'}`}>
                    {paragraph}
                  </p>
                ))}
              </div>
            </div>
          )}

          {/* 单元练习 */}
          {exercises.length > 0 && (
            <section
              aria-labelledby="unit-exercises-title"
              className={`mb-6 rounded-card border p-4 xl:p-5 ${darkMode ? 'border-gray-700 bg-gray-800' : 'border-gray-200 bg-white'}`}
            >
              <div className="mb-3 flex flex-wrap items-center justify-between gap-2">
                <h2 id="unit-exercises-title" className={`text-base font-semibold ${darkMode ? 'text-white' : 'text-gray-800'}`}>
                  {t('reader.exercises', '练习巩固')}
                </h2>
                <span className={`rounded-full px-2 py-0.5 text-xs ${darkMode ? 'bg-gray-700 text-gray-300' : 'bg-gray-100 text-gray-600'}`}>
                  {t('reader.exerciseProgress', '已答 {{answered}}/{{total}} · 正确 {{correct}}', { answered: answeredCount, total: exercises.length, correct: correctCount })}
                </span>
              </div>
              <p className={`mb-4 text-xs ${darkMode ? 'text-gray-400' : 'text-gray-500'}`}>
                {t('reader.exerciseHint', '完成全部练习或正确率达到 80% 后即可进入下一单元。')}
              </p>
              <ol className="space-y-3">
                {exercises.map((exercise, index) => {
                  const result = exerciseState.results[exercise.id];
                  const checked = result !== undefined;
                  return (
                    <li key={exercise.id} className={`rounded-control border p-3 ${darkMode ? 'border-gray-700' : 'border-gray-100'}`}>
                      <label htmlFor={`exercise-${index}`} className={`mb-2 block text-sm font-medium ${darkMode ? 'text-gray-100' : 'text-gray-700'}`}>
                        {index + 1}. {exercise.prompt}
                      </label>
                      <div className="flex flex-col gap-2 sm:flex-row">
                        <input
                          id={`exercise-${index}`}
                          type="text"
                          value={exerciseState.answers[exercise.id] ?? ''}
                          onChange={(event) => handleExerciseAnswer(exercise, event.target.value)}
                          onKeyDown={(event) => {
                            if (event.key === 'Enter') {
                              event.preventDefault();
                              handleCheckExercise(exercise);
                            }
                          }}
                          placeholder={t('reader.exercisePlaceholder', '输入你的答案…')}
                          className={`min-w-0 flex-1 rounded-control border px-3 py-2 text-sm focus:outline-none focus:border-indigo-500 ${
                            darkMode
                              ? 'border-gray-600 bg-gray-900 text-gray-100 placeholder-gray-500'
                              : 'border-gray-200 bg-white text-gray-800 placeholder-gray-400'
                          }`}
                        />
                        <Button
                          onClick={() => handleCheckExercise(exercise)}
                          disabled={!(exerciseState.answers[exercise.id] ?? '').trim()}
                          variant="soft"
                          size="sm"
                          className="!h-10 flex-shrink-0"
                        >
                          {t('reader.checkAnswer', '检查答案')}
                        </Button>
                      </div>
                      {checked && (
                        <p
                          role="status"
                          className={`mt-2 flex items-start gap-1.5 text-xs ${result ? 'text-emerald-600 dark:text-emerald-400' : 'text-amber-600 dark:text-amber-400'}`}
                        >
                          {result ? (
                            <>
                              <CheckCircle2 className="mt-0.5 h-3.5 w-3.5 flex-shrink-0" aria-hidden />
                              {t('reader.answerCorrect', '回答正确！')}
                            </>
                          ) : (
                            <>
                              <XCircle className="mt-0.5 h-3.5 w-3.5 flex-shrink-0" aria-hidden />
                              {t('reader.answerHint', '参考答案：{{answer}}', { answer: exercise.answer })}
                            </>
                          )}
                        </p>
                      )}
                    </li>
                  );
                })}
              </ol>
            </section>
          )}

          {/* 单元导航 */}
          <div className={`flex items-center justify-between pt-6 mt-6 border-t ${darkMode ? 'border-gray-700' : 'border-gray-200'}`}>
            <Button onClick={() => navigateToUnit('prev')} disabled={!prevUnit} variant="outline" size="sm" icon={<ChevronLeft className="w-4 h-4" />}>
              {t('reader.prevUnit', '上一单元')}
            </Button>
            <Button
              onClick={() => navigateToUnit('next')}
              disabled={!nextUnit || !exercisesComplete}
              variant="soft"
              size="sm"
              iconRight={<ChevronRight className="w-4 h-4" />}
              title={!exercisesComplete ? t('reader.completeExercisesFirst', '完成练习或正确率达到 80% 后可进入下一单元') : undefined}
            >
              {t('reader.nextUnit', '下一单元')}
            </Button>
          </div>
        </PageContainer>
      </div>

      {/* 底部工具栏 */}
      <div className={`fixed bottom-0 left-0 right-0 border-t px-4 py-3 ${darkMode ? 'bg-gray-800 border-gray-700' : 'bg-white border-gray-200'}`}>
        <div className="max-w-2xl xl:max-w-4xl mx-auto flex items-center justify-between">
          {/* 字体设置 */}
          <div className="flex items-center gap-1">
            <Button onClick={cycleFont} variant="ghost" size="sm" className="!px-2" aria-label={t('reader.fontFamily', '字体: ' + currentFontName)} title={t('reader.fontFamily', '字体: ' + currentFontName)}>
              <AlignLeft className="w-4 h-4" />
            </Button>
            <Button onClick={decreaseFontSize} variant="ghost" size="sm" className="!px-2" aria-label={t('reader.shrinkText', '减小字体')} title={t('reader.shrinkText', '减小字体')}>
              <Type className="w-4 h-4" />
            </Button>
            <span className="text-xs text-text-muted px-1">{fontSize}px</span>
            <Button onClick={increaseFontSize} variant="ghost" size="sm" className="!px-2" aria-label={t('reader.enlargeText', '增大字体')} title={t('reader.enlargeText', '增大字体')}>
              <Type className="w-5 h-5" />
            </Button>
          </div>

          <Button onClick={() => setShowTranslation(!showTranslation)} variant="ghost" size="sm">
            {showTranslation ? t('reader.hideTranslation', '隐藏译文') : t('reader.showTranslation', '显示译文')}
          </Button>
          <Button aria-label="收藏课程"
            onClick={toggleBookmark}
            variant={isBookmarked ? 'soft' : 'ghost'}
            size="sm"
            icon={isBookmarked ? <BookmarkCheck className="w-4 h-4" /> : <Bookmark className="w-4 h-4" />}
          >
            {isBookmarked ? t('reader.bookmarked', '已书签') : t('reader.bookmark', '书签')}
          </Button>
          <Button onClick={() => speak(unit.contentEn)} variant="ghost" size="sm" icon={<Volume2 className="w-4 h-4" />}>
            {t('reader.readAloudShort', '朗读')}
          </Button>
        </div>
      </div>

      {/* 设置浮层 */}
      {showSettings && (
        <div className="fixed inset-0 z-50 bg-black/50 flex items-end">
          <div
            role="dialog"
            aria-modal="true"
            aria-labelledby="reader-settings-title"
            className={`rounded-t-2xl w-full p-4 max-w-2xl xl:max-w-4xl mx-auto ${darkMode ? 'bg-gray-800' : 'bg-white'}`}
          >
            <div className="flex items-center justify-between mb-4">
              <h3 id="reader-settings-title" className={`text-lg font-semibold ${darkMode ? 'text-white' : 'text-gray-800'}`}>{t('reader.settings', '阅读设置')}</h3>
              <Button onClick={() => setShowSettings(false)} variant="ghost" size="sm" className="!px-2" aria-label={t('common.close', '关闭')}>
                <X className="w-5 h-5" />
              </Button>
            </div>
            <div className="space-y-4">
              <div className="flex items-center justify-between">
                <span className={darkMode ? 'text-text-muted' : 'text-gray-600'}>{t('reader.showTranslation', '显示译文')}</span>
                <Button
                  onClick={() => setShowTranslation(!showTranslation)}
                  variant={showTranslation ? 'primary' : 'secondary'}
                  size="sm"
                  className="!rounded-full !h-6 !w-11 !px-0"
                  aria-label={t('reader.toggleTranslation', '切换中文译文')}
                  aria-pressed={showTranslation}
                />
              </div>
              <div className="pt-4 border-t border-gray-700">
                <Button
                  onClick={() => {
                    navigate(`/courses/${courseId}`);
                    setShowSettings(false);
                  }}
                  variant="soft"
                  fullWidth
                >
                  {t('reader.backToCourse', '返回课程目录')}
                </Button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default CourseReaderPage;
