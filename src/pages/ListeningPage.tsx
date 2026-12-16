import React, { useState, useCallback, useMemo, useRef, useEffect } from 'react';
import { motion } from 'framer-motion';
import { useTranslation } from 'react-i18next';
import { Headphones, Clock, BookOpen, ChevronRight, CheckCircle, ArrowLeft, Mic2 } from 'lucide-react';
import Header from '../components/Header';
import PageContainer from '../components/ui/PageContainer';
import PageHeader from '../components/ui/PageHeader';
import Button from '../components/ui/Button';
import EmptyState from '../components/ui/EmptyState';
import AudioPlayer from '../components/listening/AudioPlayer';
import TranscriptViewer from '../components/listening/TranscriptViewer';
import ComprehensionQuestions from '../components/listening/ComprehensionQuestions';
import DictationMode from '../components/listening/DictationMode';
import ShadowingMode from '../components/listening/ShadowingMode';
import type { ListeningLesson } from '../data/listening/listeningLessons';
import {
  listeningIndex,
  LISTENING_LEVELS,
  LISTENING_CATEGORIES,
  type ListeningIndexEntry,
} from '../data/generated/listeningIndex';
import { useApp } from '../context/useApp';
import { clearCorpusCache, preloadCorpus } from '../hooks/useLazyCorpus';

const ListeningPage: React.FC = () => {
  const { t } = useTranslation();
  const { darkMode } = useApp();
  const [selectedLevel, setSelectedLevel] = useState('beginner');
  const [selectedCategory, setSelectedCategory] = useState('all');
  const [activeLesson, setActiveLesson] = useState<ListeningLesson | null>(null);
  // 列表来自构建期生成的紧凑索引（约 0.2 MB）；完整课程语料（约 11 MB）
  // 只在用户点开某一课时按需加载，不再阻塞列表首屏。
  const [loadingLessonId, setLoadingLessonId] = useState<string | null>(null);
  const [lessonError, setLessonError] = useState<Error | null>(null);
  const [practiceMode, setPracticeMode] = useState<'transcript' | 'dictation' | 'shadowing'>('transcript');
  const [currentTime, setCurrentTime] = useState(0);
  const [playbackSpeed, setPlaybackSpeed] = useState(1);
  const [abLoop, setAbLoop] = useState<{ start: number | null; end: number | null }>({ start: null, end: null });
  const [showTranslation] = useState(true);
  const [showQuestions, setShowQuestions] = useState(false);
  const [score, setScore] = useState<number | null>(null);
  const [completedLessons, setCompletedLessons] = useState<Set<string>>(new Set());
  const practiceModeRef = useRef(practiceMode);
  practiceModeRef.current = practiceMode;
  const lessonRequestRef = useRef(0);
  const lastClickedRef = useRef<ListeningIndexEntry | null>(null);
  const prefetchTimerRef = useRef<number | null>(null);

  const filteredLessons = useMemo(() => {
    let lessons = listeningIndex.filter((lesson) => lesson.level === selectedLevel);
    if (selectedCategory !== 'all') {
      lessons = lessons.filter((lesson) => lesson.category === selectedCategory);
    }
    return lessons;
  }, [selectedLevel, selectedCategory]);

  const clearPrefetchTimer = useCallback(() => {
    if (prefetchTimerRef.current !== null) {
      window.clearTimeout(prefetchTimerRef.current);
      prefetchTimerRef.current = null;
    }
  }, []);

  // 悬停 / 聚焦课程卡片时预取完整语料（仅用户表达意向后触发，不阻塞首屏）。
  const scheduleLessonPrefetch = useCallback(() => {
    if (prefetchTimerRef.current !== null) return;
    prefetchTimerRef.current = window.setTimeout(() => {
      prefetchTimerRef.current = null;
      void preloadCorpus('listeningLessons', () => import('../data/listening/listeningLessons')).catch(() => {
        clearCorpusCache('listeningLessons');
      });
    }, 300);
  }, []);

  useEffect(() => clearPrefetchTimer, [clearPrefetchTimer]);

  const handleLessonClick = useCallback((lesson: ListeningIndexEntry) => {
    lastClickedRef.current = lesson;
    setLessonError(null);
    setLoadingLessonId(lesson.id);
    const requestId = lessonRequestRef.current + 1;
    lessonRequestRef.current = requestId;
    preloadCorpus('listeningLessons', () => import('../data/listening/listeningLessons'))
      .then((corpus) => {
        if (lessonRequestRef.current !== requestId) return;
        const fullLesson = corpus.getListeningLessonById(lesson.id);
        if (!fullLesson) {
          setLessonError(new Error('未找到对应的听力课程'));
          return;
        }
        setActiveLesson(fullLesson);
        setPracticeMode('transcript');
        setCurrentTime(0);
        setPlaybackSpeed(1);
        setAbLoop({ start: null, end: null });
        setShowQuestions(false);
        setScore(null);
      })
      .catch((error) => {
        if (lessonRequestRef.current !== requestId) return;
        clearCorpusCache('listeningLessons');
        setLessonError(error instanceof Error ? error : new Error(String(error)));
      })
      .finally(() => {
        if (lessonRequestRef.current === requestId) setLoadingLessonId(null);
      });
  }, []);

  const handleTimeUpdate = useCallback((time: number) => {
    setCurrentTime(time);
  }, []);

  const handleAudioEnded = useCallback(() => {
    // Keep dictation/shadowing practice open; only the transcript flow jumps
    // straight into the comprehension quiz.
    if (practiceModeRef.current === 'transcript') setShowQuestions(true);
  }, []);

  const handleQuizComplete = useCallback((quizScore: number) => {
    setScore(quizScore);
    if (activeLesson) {
      setCompletedLessons(prev => new Set(prev).add(activeLesson.id));
    }
  }, [activeLesson]);

  const handleBack = () => {
    if (showQuestions || score !== null) {
      setShowQuestions(false);
      setScore(null);
    } else if (activeLesson) {
      setActiveLesson(null);
    }
  };

  const bgClass = darkMode ? 'bg-gray-900' : 'bg-gray-50';
  const cardBg = darkMode ? 'bg-gray-800 border-gray-700' : 'bg-white border-gray-100';
  const textPrimary = darkMode ? 'text-gray-100' : 'text-gray-800';
  const textSecondary = darkMode ? 'text-gray-600 dark:text-gray-300' : 'text-gray-500';

  if (activeLesson) {
    return (
      <div className={`min-h-screen ${bgClass}`}>
        <Header title={activeLesson.titleZh} />
        <PageContainer width="default" className="space-y-4">
          <PageHeader
            title={activeLesson.title}
            subtitle={activeLesson.titleZh}
            icon={<Headphones className="w-5 h-5" />}
            actions={
              <Button aria-label="返回" variant="ghost" size="sm" onClick={handleBack} icon={<ArrowLeft className="w-4 h-4" />}>
                {t('common.back', '返回')}
              </Button>
            }
          />

          <div className={`${cardBg} rounded-card p-3 border shadow-sm`}>
            <div className="flex items-center gap-3 mb-2">
              <span className="px-2 py-0.5 text-xs font-medium bg-indigo-100 dark:bg-indigo-900 text-indigo-700 dark:text-indigo-300 rounded">
                {activeLesson.categoryZh}
              </span>
              <span className={`px-2 py-0.5 text-xs font-medium rounded ${
                activeLesson.level === 'beginner' ? 'bg-green-100 text-green-700' :
                activeLesson.level === 'intermediate' ? 'bg-indigo-100 text-indigo-700' :
                'bg-violet-100 text-violet-700'
              }`}>
                {LISTENING_LEVELS.find(l => l.id === activeLesson.level)?.nameZh}
              </span>
            </div>
            <h2 className={`text-lg font-bold ${textPrimary}`}>{activeLesson.title}</h2>
            <p className={`text-sm ${textSecondary}`}>{activeLesson.titleZh}</p>
          </div>

          <AudioPlayer
            src={activeLesson.audioUrl}
            duration={activeLesson.duration}
            onTimeUpdate={handleTimeUpdate}
            onEnded={handleAudioEnded}
            speed={playbackSpeed}
            onSpeedChange={setPlaybackSpeed}
            abLoop={abLoop}
            onAbLoopChange={setAbLoop}
            darkMode={darkMode}
          />

          {!showQuestions && score === null && (
            <div className="flex flex-wrap gap-2" role="tablist" aria-label={t('listening.modeLabel', '练习模式')}>
              {([
                { id: 'transcript' as const, label: t('listening.modeTranscript', '原文') },
                { id: 'dictation' as const, label: t('listening.modeDictation', '听写') },
                { id: 'shadowing' as const, label: t('listening.modeShadowing', '跟读') },
              ]).map((mode) => (
                <Button
                  key={mode.id}
                  role="tab"
                  aria-selected={practiceMode === mode.id}
                  size="sm"
                  variant={practiceMode === mode.id ? 'primary' : 'outline'}
                  onClick={() => setPracticeMode(mode.id)}
                  className="!rounded-full"
                >
                  {mode.label}
                </Button>
              ))}
              <Button
                size="sm"
                variant="soft"
                onClick={() => setShowQuestions(true)}
                className="!rounded-full"
                icon={<BookOpen className="w-3.5 h-3.5" />}
              >
                {t('listening.comprehension', '理解题')}
              </Button>
            </div>
          )}

          {!showQuestions && score === null && practiceMode === 'transcript' && (
            <TranscriptViewer
              segments={activeLesson.segments}
              currentTime={currentTime}
              showTranslation={showTranslation}
              darkMode={darkMode}
            />
          )}

          {!showQuestions && score === null && practiceMode === 'dictation' && (
            <DictationMode
              lessonId={activeLesson.id}
              segments={activeLesson.segments}
              darkMode={darkMode}
            />
          )}

          {!showQuestions && score === null && practiceMode === 'shadowing' && (
            <ShadowingMode
              lessonId={activeLesson.id}
              segments={activeLesson.segments}
              darkMode={darkMode}
            />
          )}

          {activeLesson.vocabulary.length > 0 && !showQuestions && score === null && practiceMode === 'transcript' && (
            <div className={`${cardBg} rounded-xl p-4 border`}>
              <h3 className={`text-sm font-semibold ${textPrimary} mb-2`}>{t('listening.keyVocabulary', '重点词汇')}</h3>
              <div className="flex flex-wrap gap-2">
                {activeLesson.vocabulary.map((v, i) => (
                  <span
                    key={i}
                    className="px-2 py-1 text-xs bg-amber-50 dark:bg-amber-900/20 text-amber-700 dark:text-amber-300 rounded-lg"
                  >
                    {v.word}: {v.meaning}
                  </span>
                ))}
              </div>
            </div>
          )}

          {(showQuestions || score !== null) && (
            <ComprehensionQuestions
              questions={activeLesson.questions}
              onComplete={handleQuizComplete}
              darkMode={darkMode}
            />
          )}

          {score !== null && (
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              className={`${cardBg} rounded-card p-4 border shadow-sm text-center`}
            >
              <CheckCircle className="w-10 h-10 mx-auto mb-2 text-green-500" />
              <p className={`text-lg font-bold ${textPrimary}`} aria-live="polite">{t('listening.score', '得分')}：{score}%</p>
              <p className={`text-sm ${textSecondary}`}>
                {score >= 80 ? t('listening.greatJob', '太棒了！') : score >= 60 ? t('listening.goodEffort', '继续加油！') : t('listening.keepPracticing', '坚持练习！')}
              </p>
            </motion.div>
          )}
        </PageContainer>
      </div>
    );
  }

  return (
    <div className={`min-h-screen ${bgClass}`}>
      <Header title={t('listening.title', '听力训练')} />
      <PageContainer width="wide" className="space-y-4">
        <PageHeader
          title={t('listening.titleEn', 'Listening Practice')}
          subtitle={t('listening.subtitle', '听力练习 · {{count}} 课', { count: listeningIndex.length })}
          icon={<Mic2 className="w-5 h-5" />}
        />

        {loadingLessonId && (
          <div
            role="status"
            aria-busy="true"
            className={`${cardBg} rounded-card border px-4 py-3 text-sm ${textSecondary}`}
          >
            正在加载听力课程…
          </div>
        )}

        {lessonError && (
          <div
            role="alert"
            className={`rounded-card border px-4 py-3 text-sm ${
              darkMode ? 'border-red-900 bg-red-900/20 text-red-200' : 'border-red-200 bg-red-50 text-red-700'
            }`}
          >
            <span>听力课程加载失败：{lessonError.message || '本地数据暂时不可用'}</span>
            {lastClickedRef.current && (
              <Button
                variant="ghost"
                size="sm"
                className="ml-2"
                onClick={() => {
                  const last = lastClickedRef.current;
                  if (last) handleLessonClick(last);
                }}
              >
                重试
              </Button>
            )}
          </div>
        )}

        {/* Level filter */}
        <div className="flex gap-2 overflow-x-auto pb-2 scrollbar-hide" role="group" aria-label={t('listening.levelLabel', '难度筛选')}>
          {LISTENING_LEVELS.map(level => (
            <Button
              key={level.id}
              onClick={() => setSelectedLevel(level.id)}
              variant={selectedLevel === level.id ? 'primary' : 'outline'}
              size="sm"
              aria-pressed={selectedLevel === level.id}
              className="whitespace-nowrap rounded-full"
            >
              {level.nameZh}
            </Button>
          ))}
        </div>

        {/* Category filter */}
        <div className="flex gap-2 overflow-x-auto pb-2 scrollbar-hide" role="group" aria-label={t('listening.categoryLabel', '分类筛选')}>
          {LISTENING_CATEGORIES.map(cat => (
            <Button
              key={cat.id}
              onClick={() => setSelectedCategory(cat.id)}
              variant={selectedCategory === cat.id ? 'soft' : 'ghost'}
              size="sm"
              aria-pressed={selectedCategory === cat.id}
              className="whitespace-nowrap rounded-full"
            >
              {cat.nameZh}
            </Button>
          ))}
        </div>

        {/* Lesson list */}
        <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 2xl:grid-cols-4 gap-3 xl:gap-4">
          {filteredLessons.map((lesson, i) => (
            <motion.button
              key={lesson.id}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.05 }}
              onClick={() => handleLessonClick(lesson)}
              onMouseEnter={scheduleLessonPrefetch}
              onMouseLeave={clearPrefetchTimer}
              onFocus={scheduleLessonPrefetch}
              onBlur={clearPrefetchTimer}
              aria-busy={loadingLessonId === lesson.id}
              className={`w-full text-left ${cardBg} rounded-card p-4 border shadow-sm hover:shadow-md transition-all`}
            >
              <div className="flex items-start justify-between">
                <div className="flex-1">
                  <div className="flex items-center gap-2 mb-1">
                    <span className={`px-2 py-0.5 text-xs font-medium rounded ${
                      lesson.level === 'beginner' ? 'bg-green-100 text-green-700' :
                      lesson.level === 'intermediate' ? 'bg-indigo-100 text-indigo-700' :
                      'bg-violet-100 text-violet-700'
                    }`}>
                      {LISTENING_LEVELS.find(l => l.id === lesson.level)?.nameZh}
                    </span>
                    <span className="text-xs text-gray-500 dark:text-gray-300">{lesson.categoryZh}</span>
                  </div>
                  <h3 className={`font-semibold ${textPrimary}`}>{lesson.title}</h3>
                  <p className={`text-sm ${textSecondary}`}>{lesson.titleZh}</p>
                  <div className="flex items-center gap-3 mt-2">
                    <span className="flex items-center gap-1 text-xs text-gray-500 dark:text-gray-300">
                      <Clock className="w-3 h-3" /> {Math.floor(lesson.duration / 60)}:{(lesson.duration % 60).toString().padStart(2, '0')}
                    </span>
                    <span className="flex items-center gap-1 text-xs text-gray-500 dark:text-gray-300">
                      <BookOpen className="w-3 h-3" /> {lesson.questionCount} {t('listening.questionsUnit', '题')}
                    </span>
                  </div>
                </div>
                <div className="flex items-center gap-2">
                  {completedLessons.has(lesson.id) && (
                    <CheckCircle className="w-5 h-5 text-green-500" />
                  )}
                  <ChevronRight className="w-5 h-5 text-gray-500 dark:text-gray-300" />
                </div>
              </div>
            </motion.button>
          ))}
        </div>

        {filteredLessons.length === 0 && (
          <EmptyState
            icon={<Headphones className="w-12 h-12" />}
            title={t('listening.emptyTitle', '暂无听力课程')}
            description={t('listening.emptyDesc', '当前筛选条件下没有课程，试试切换难度或分类')}
            action={{ label: t('listening.resetFilter', '重置筛选'), onClick: () => { setSelectedLevel('beginner'); setSelectedCategory('all'); } }}
          />
        )}
      </PageContainer>
    </div>
  );
};

export default ListeningPage;

