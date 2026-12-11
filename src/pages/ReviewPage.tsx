import Button from '../components/ui/Button';
import React, { useState, useEffect, useRef } from 'react';
import { useTranslation } from 'react-i18next';
import { Brain, CheckCircle, XCircle, Volume2, BookOpen, TrendingUp, CalendarClock, RefreshCw } from 'lucide-react';
import Header from '../components/Header';
import PageContainer from '../components/ui/PageContainer';
import PageHeader from '../components/ui/PageHeader';
import EmptyState from '../components/ui/EmptyState';
import { Lightbulb } from 'lucide-react';
import { ReviewRecord, EBBINGHAUS_INTERVALS } from '../types';
import {
  getTodayReviewWords,
  updateReviewRecord,

  getReviewRecordCount,
  getFavoriteWords,
} from '../utils/storage';
import { useSpeechSynthesis } from '../hooks/useSpeechSynthesis';
import { initializeCard, calculateRetrievability, getCardStats } from '../services/srs/fsrs';
import { loadSchedule } from '../services/srs/scheduler';
import UnifiedDeckPanel from '../components/srs/UnifiedDeckPanel';

interface SrsForecastDay {
  label: string;
  count: number;
}

interface SrsOverview {
  dueToday: number;
  total: number;
  retention: number | null;
  forecast: SrsForecastDay[];
  usingFavorites: boolean;
}

const EMPTY_SRS_OVERVIEW: SrsOverview = {
  dueToday: 0,
  total: 0,
  retention: null,
  forecast: [],
  usingFavorites: false,
};

const buildSrsOverview = (): SrsOverview => {
  try {
    let cards = loadSchedule();
    let usingFavorites = false;

    if (cards.length === 0) {
      const favorites = getFavoriteWords();
      if (favorites.length > 0) {
        cards = favorites.slice(0, 50).map((f) =>
          initializeCard(f.word, {
            phonetic: f.phonetic,
            definition: f.definition,
            example: f.exampleSentence,
          })
        );
        usingFavorites = true;
      }
    }

    const stats = getCardStats(cards);

    const reviewedCards = cards.filter((c) => c.state !== 'new' && c.lastReview);
    const retention =
      reviewedCards.length > 0
        ? Math.round(
            (reviewedCards.reduce((sum, c) => sum + calculateRetrievability(c), 0) /
              reviewedCards.length) *
              100
          )
        : null;

    const todayStart = new Date();
    todayStart.setHours(0, 0, 0, 0);

    const forecast = Array.from({ length: 7 }, (_, i) => {
      const dayStart = new Date(todayStart);
      dayStart.setDate(dayStart.getDate() + i);
      const dayEnd = new Date(dayStart);
      dayEnd.setDate(dayEnd.getDate() + 1);
      const dayStartTime = dayStart.getTime();
      const dayEndTime = dayEnd.getTime();

      const count = cards.filter((c) => {
        if (c.state === 'new') return i === 0;
        const dueTime = new Date(c.due).getTime();
        if (Number.isNaN(dueTime)) return false;
        if (i === 0) return dueTime < dayEndTime;
        return dueTime >= dayStartTime && dueTime < dayEndTime;
      }).length;

      const label =
        i === 0 ? '今天' : i === 1 ? '明天' : `${dayStart.getMonth() + 1}/${dayStart.getDate()}`;
      return { label, count };
    });

    return { dueToday: stats.due, total: stats.total, retention, forecast, usingFavorites };
  } catch (error) {
    console.error('Error building SRS overview:', error);
    return EMPTY_SRS_OVERVIEW;
  }
};

const ReviewPage: React.FC = () => {
  const { t } = useTranslation();
  const [reviewWords, setReviewWords] = useState<ReviewRecord[]>([]);
  const [currentIndex, setCurrentIndex] = useState(0);
  const [showAnswer, setShowAnswer] = useState(false);
  const [isAnimating, setIsAnimating] = useState(false);
  const [animationDirection, setAnimationDirection] = useState<'left' | 'right' | null>(null);
  const [srsOverview, setSrsOverview] = useState<SrsOverview>(EMPTY_SRS_OVERVIEW);
  const touchStartX = useRef(0);
  const touchEndX = useRef(0);
  const swipeTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null);
  const { speak, error: ttsError } = useSpeechSynthesis();

  useEffect(() => () => {
    if (swipeTimerRef.current) clearTimeout(swipeTimerRef.current);
  }, []);

  useEffect(() => {
    loadReviewWords();
    setSrsOverview(buildSrsOverview());
  }, []);

  const handleRefreshSrs = () => {
    loadReviewWords();
    setSrsOverview(buildSrsOverview());
  };

  const loadReviewWords = () => {
    const words = getTodayReviewWords();
    setReviewWords(words);
    setCurrentIndex(0);
    setShowAnswer(false);
  };

  const totalCount = getReviewRecordCount();
  const currentWord = reviewWords[currentIndex];
  const remainingCount = reviewWords.length - currentIndex;

  const handleSwipe = (direction: 'left' | 'right') => {
    if (isAnimating || !currentWord) return;

    setIsAnimating(true);
    setAnimationDirection(direction);

    if (swipeTimerRef.current) clearTimeout(swipeTimerRef.current);
    swipeTimerRef.current = setTimeout(() => {
      swipeTimerRef.current = null;
      if (direction === 'right') {
        // 记住了 - 右滑
        updateReviewRecord(currentWord.id, true);
      } else {
        // 没记住 - 左滑
        updateReviewRecord(currentWord.id, false);
      }

      setIsAnimating(false);
      setAnimationDirection(null);

      if (currentIndex >= reviewWords.length - 1) {
        // 复习完成
        setReviewWords([]);
        setCurrentIndex(0);
      } else {
        setCurrentIndex(prev => prev + 1);
        setShowAnswer(false);
      }
    }, 300);
  };

  const handleTouchStart = (e: React.TouchEvent) => {
    touchStartX.current = e.touches[0].clientX;
  };

  const handleTouchMove = (e: React.TouchEvent) => {
    touchEndX.current = e.touches[0].clientX;
  };

  const handleTouchEnd = () => {
    const diff = touchStartX.current - touchEndX.current;
    const threshold = 80;

    if (Math.abs(diff) > threshold) {
      if (diff > 0) {
        // 左滑 - 再记一次
        handleSwipe('left');
      } else {
        // 右滑 - 记住了
        handleSwipe('right');
      }
    }
  };

  const handleSpeak = (word: string) => {
    speak(word);
  };

  const getNextReviewText = (stage: number): string => {
    if (stage >= 5) return '已掌握';
    const days = EBBINGHAUS_INTERVALS[stage];
    return `${days}天后`;
  };

  return (
    <div className="min-h-screen bg-gradient-to-b from-indigo-50 to-white dark:from-gray-900 dark:to-gray-800">
      <Header title={t('review.title', '艾宾浩斯复习')} />

      <PageContainer width="wide">
        <PageHeader
          title={t('review.title', '艾宾浩斯复习')}
          subtitle={t('review.subtitle', '遵循记忆曲线，科学安排每一次复习')}
          icon={<Brain className="w-5 h-5" />}
        />

        {/* 统一复习队列（词汇 / 习语 / 语法 / 听力 / 写作 / 错题） */}
        <UnifiedDeckPanel className="mb-8" />

        <div className="flex items-center gap-2 mb-3">
          <CalendarClock className="w-4 h-4 text-indigo-500" aria-hidden="true" />
          <h2 className="text-sm font-semibold text-gray-700 dark:text-gray-200">
            {t('review.ebbinghausSection', '艾宾浩斯单词复习')}
          </h2>
        </div>
        {/* 进度卡片 */}
        <div className="bg-white dark:bg-gray-800 rounded-card p-4 shadow-e1 border border-indigo-100 dark:border-indigo-900/40 mb-6 transition-shadow hover:shadow-md">
          <div className="flex items-center justify-between mb-3">
            <div className="flex items-center space-x-3">
              <div className="w-10 h-10 bg-indigo-100 rounded-xl flex items-center justify-center">
                <Brain className="w-5 h-5 text-indigo-600" />
              </div>
              <div>
                <p className="text-sm text-gray-500">今日待复习</p>
                <p className="text-2xl font-bold text-indigo-600">
                  {currentWord ? remainingCount : 0}
                  <span className="text-sm text-gray-600 dark:text-gray-300 font-normal ml-1">/ {totalCount}</span>
                </p>
              </div>
            </div>
            {currentWord && (
              <div className="text-right">
                <p className="text-xs text-gray-500">下次复习</p>
                <p className="text-sm font-medium text-indigo-600">
                  {getNextReviewText(currentWord.reviewStage)}
                </p>
              </div>
            )}
          </div>
          {reviewWords.length > 0 && (
            <div className="w-full bg-gray-100 rounded-full h-1.5">
              <div
                className="bg-indigo-600 h-1.5 rounded-full transition-all duration-300"
                style={{ width: `${((currentIndex) / reviewWords.length) * 100}%` }}
              />
            </div>
          )}
        </div>

        {/* 艾宾浩斯说明 */}
        <div className="bg-indigo-50 dark:bg-indigo-900/20 rounded-xl p-3 mb-6 border border-indigo-100 dark:border-indigo-900/40">
          <p className="text-xs text-indigo-700 dark:text-indigo-300 flex items-center gap-1.5">
            <Lightbulb className="w-4 h-4 shrink-0" />{t('review.tip', '艾宾浩斯记忆法：分别在1、2、4、7、15天后复习，科学对抗遗忘曲线')}
          </p>
        </div>

        {/* 记忆曲线面板 */}
        <div className="bg-white dark:bg-gray-800 rounded-card p-4 shadow-sm border border-indigo-100 dark:border-gray-700 mb-6 transition-shadow hover:shadow-md">
          <div className="flex items-center justify-between mb-4">
            <div className="flex items-center space-x-2">
              <TrendingUp className="w-5 h-5 text-indigo-600 dark:text-indigo-400" />
              <h3 className="font-semibold text-gray-800 dark:text-gray-100">记忆曲线</h3>
            </div>
            <Button
              onClick={handleRefreshSrs}
              variant="ghost"
              className="p-1.5 rounded-lg hover:text-indigo-600 dark:hover:text-indigo-400 hover:bg-indigo-50 dark:hover:bg-indigo-900/30 transition-colors"
              title="刷新数据"
            >
              <RefreshCw className="w-4 h-4" />
            </Button>
          </div>

          <div className="grid grid-cols-3 gap-3 mb-5">
            <div className="bg-indigo-50 dark:bg-gray-700/60 rounded-xl p-3 text-center">
              <CalendarClock className="w-4 h-4 mx-auto mb-1 text-indigo-500 dark:text-indigo-400" />
              <p className="text-xl font-bold text-indigo-600 dark:text-indigo-400">
                {srsOverview.dueToday}
              </p>
              <p className="text-[11px] text-gray-500 dark:text-gray-300">今日到期</p>
            </div>
            <div className="bg-indigo-50 dark:bg-gray-700/60 rounded-xl p-3 text-center">
              <TrendingUp className="w-4 h-4 mx-auto mb-1 text-green-500 dark:text-green-400" />
              <p className="text-xl font-bold text-green-600 dark:text-green-400">
                {srsOverview.retention === null ? '--' : `${srsOverview.retention}%`}
              </p>
              <p className="text-[11px] text-gray-500 dark:text-gray-300">记忆保持率</p>
            </div>
            <div className="bg-indigo-50 dark:bg-gray-700/60 rounded-xl p-3 text-center">
              <Brain className="w-4 h-4 mx-auto mb-1 text-indigo-500 dark:text-indigo-400" />
              <p className="text-xl font-bold text-indigo-600 dark:text-indigo-400">
                {srsOverview.total}
              </p>
              <p className="text-[11px] text-gray-500 dark:text-gray-300">计划总词数</p>
            </div>
          </div>

          <p className="text-xs font-medium text-gray-500 dark:text-gray-300 mb-2">
            未来7天复习预测
          </p>
          {srsOverview.forecast.length > 0 ? (
            <div className="flex items-end gap-1 h-28">
              {srsOverview.forecast.map((day) => {
                const maxCount = Math.max(...srsOverview.forecast.map((d) => d.count), 1);
                const heightPct = (day.count / maxCount) * 100;
                return (
                  <div key={day.label} className="flex-1 flex flex-col items-center h-full">
                    <span className="text-[10px] text-gray-500 dark:text-gray-300 mb-1">
                      {day.count}
                    </span>
                    <div className="w-full flex-1 flex items-end justify-center">
                      <div
                        className={`w-full max-w-[22px] rounded-t-md ${
                          day.count > 0
                            ? 'bg-indigo-500 dark:bg-indigo-400'
                            : 'bg-gray-200 dark:bg-gray-600'
                        }`}
                        style={{ height: `${day.count > 0 ? Math.max(heightPct, 6) : 4}%` }}
                      />
                    </div>
                    <span className="text-[10px] text-gray-600 dark:text-gray-300 dark:text-gray-500 mt-1 whitespace-nowrap">
                      {day.label}
                    </span>
                  </div>
                );
              })}
            </div>
          ) : (
            <EmptyState
              size="sm"
              icon={<TrendingUp className="w-9 h-9" />}
              title={t('review.noData', '暂无复习数据')}
              description={t('review.noDataDesc', '收藏单词后即可生成记忆曲线')}
            />
          )}

          {srsOverview.usingFavorites && (
            <p className="mt-3 text-[11px] text-amber-600 dark:text-amber-400">
              提示：暂无 FSRS 记忆计划，以上数据基于生词本估算
            </p>
          )}
        </div>

        {currentWord ? (
          <div className="max-w-xl mx-auto xl:max-w-5xl 2xl:max-w-[1400px]">
            {/* 单词卡片 */}
            <div
              className={`relative transition-all duration-300 ${
                isAnimating
                  ? animationDirection === 'right'
                    ? 'translate-x-full opacity-0'
                    : '-translate-x-full opacity-0'
                  : 'translate-x-0 opacity-100'
              }`}
              onTouchStart={handleTouchStart}
              onTouchMove={handleTouchMove}
              onTouchEnd={handleTouchEnd}
            >
              <div className="bg-white dark:bg-gray-800 rounded-card p-6 shadow-e2 border border-gray-100 dark:border-gray-700 transition-shadow hover:shadow-md">
                {/* 单词 */}
                <div className="text-center mb-6">
                  <div className="flex items-center justify-center space-x-3 mb-2">
                    <h2 className="text-3xl font-bold text-gray-800">{currentWord.word}</h2>
                    <Button variant="soft"
                      onClick={() => handleSpeak(currentWord.word)}
                      className="p-2 rounded-full hover:bg-indigo-50 text-indigo-600 transition-colors"
                    >
                      <Volume2 className="w-6 h-6" />
                    </Button>
                  </div>
                  {currentWord.phonetic && (
                    <p className="text-gray-500">{currentWord.phonetic}</p>
                  )}
                  {ttsError && (
                    <p role="status" className="mt-1 text-xs text-amber-600">{ttsError}</p>
                  )}
                </div>

                {/* 提示文字 */}
                <p className="text-center text-gray-600 dark:text-gray-300 text-sm mb-4">
                  👆 左右滑动进行选择
                </p>

                {/* 释义区域 */}
                {!showAnswer ? (
                  <div className="flex flex-col items-center justify-center py-8">
                    <div className="w-16 h-16 bg-indigo-100 rounded-full flex items-center justify-center mb-4">
                      <BookOpen className="w-8 h-8 text-indigo-400" />
                    </div>
                    <Button variant="ghost"
                      onClick={() => setShowAnswer(true)}
                      className="px-6 py-3 bg-indigo-600 text-white rounded-xl font-medium hover:bg-indigo-700 transition-colors"
                    >
                      显示释义
                    </Button>
                  </div>
                ) : (
                  <div className="space-y-4 animate-fade-in">
                    <div className="bg-gray-50 rounded-xl p-4">
                      <p className="text-xs text-gray-500 mb-1">词性</p>
                      <p className="text-indigo-600 font-medium">{currentWord.partOfSpeech}</p>
                    </div>
                    <div className="bg-gray-50 rounded-xl p-4">
                      <p className="text-xs text-gray-500 mb-1">释义</p>
                      <p className="text-gray-800">{currentWord.definition}</p>
                    </div>
                    {currentWord.exampleSentence && (
                      <div className="bg-gray-50 rounded-xl p-4">
                        <p className="text-xs text-gray-500 mb-1">例句</p>
                        <p className="text-gray-700 italic">{currentWord.exampleSentence}</p>
                      </div>
                    )}
                    <div className="bg-gray-50 rounded-xl p-4">
                      <p className="text-xs text-gray-500 mb-1">来源</p>
                      <p className="text-gray-600 text-sm">{currentWord.articleTitle}</p>
                    </div>
                  </div>
                )}
              </div>

              {/* 左右滑动提示 */}
              <div className="absolute top-1/2 -left-4 transform -translate-y-1/2">
                <div className={`flex items-center justify-center w-12 h-12 rounded-full transition-opacity ${
                  showAnswer ? 'opacity-100' : 'opacity-0'
                }`}>
                  <XCircle className="w-8 h-8 text-red-500" />
                </div>
              </div>
              <div className="absolute top-1/2 -right-4 transform -translate-y-1/2">
                <div className={`flex items-center justify-center w-12 h-12 rounded-full transition-opacity ${
                  showAnswer ? 'opacity-100' : 'opacity-0'
                }`}>
                  <CheckCircle className="w-8 h-8 text-green-500" />
                </div>
              </div>
            </div>

            {/* 操作按钮 */}
            {showAnswer && (
              <div className="flex justify-center space-x-6 mt-6 animate-fade-in">
                <Button variant="ghost"
                  onClick={() => handleSwipe('left')}
                  className="flex flex-col items-center space-y-1 group"
                >
                  <div className="w-14 h-14 bg-red-100 rounded-full flex items-center justify-center group-hover:bg-red-200 transition-colors">
                    <XCircle className="w-7 h-7 text-red-600" />
                  </div>
                  <span className="text-xs text-red-600 font-medium">再记一次</span>
                </Button>
                <Button variant="ghost"
                  onClick={() => handleSwipe('right')}
                  className="flex flex-col items-center space-y-1 group"
                >
                  <div className="w-14 h-14 bg-green-100 rounded-full flex items-center justify-center group-hover:bg-green-200 transition-colors">
                    <CheckCircle className="w-7 h-7 text-green-600" />
                  </div>
                  <span className="text-xs text-green-600 font-medium">记住了</span>
                </Button>
              </div>
            )}

            {/* 进度指示器 */}
            <div className="flex justify-center space-x-2 mt-6">
              {reviewWords.slice(0, Math.min(10, reviewWords.length)).map((_, index) => (
                <div
                  key={index}
                  className={`w-2 h-2 rounded-full transition-colors ${
                    index === currentIndex
                      ? 'bg-indigo-600'
                      : index < currentIndex
                        ? 'bg-indigo-300'
                        : 'bg-gray-300'
                  }`}
                />
              ))}
              {reviewWords.length > 10 && (
                <span className="text-xs text-gray-600 dark:text-gray-300 ml-1">...</span>
              )}
            </div>
          </div>
        ) : (
          /* 复习完成或无可复习内容 */
          <div className="flex flex-col items-center justify-center py-16">
            <div className="w-20 h-20 bg-green-100 rounded-full flex items-center justify-center mb-4">
              <CheckCircle className="w-10 h-10 text-green-600" />
            </div>
            <h3 className="text-xl font-semibold text-gray-800 mb-2">
              {totalCount === 0 ? '暂无复习计划' : '今日复习完成！'}
            </h3>
            <p className="text-gray-500 text-sm text-center mb-6">
              {totalCount === 0
                ? '在生词本中添加单词即可开始艾宾浩斯复习'
                : '太棒了！所有待复习单词都已完成，记得明天继续复习哦~'}
            </p>
            {totalCount > 0 && (
              <div className="bg-white dark:bg-gray-800 rounded-card p-4 shadow-e1 border border-gray-100 dark:border-gray-700 w-full max-w-xs transition-shadow hover:shadow-md">
                <div className="flex items-center justify-between">
                  <span className="text-sm text-gray-600">复习计划总单词数</span>
                  <span className="text-lg font-bold text-indigo-600">{totalCount}</span>
                </div>
              </div>
            )}
          </div>
        )}

        {/* 操作提示 */}
        {currentWord && showAnswer && (
          <div className="mt-6 text-center">
            <p className="text-xs text-gray-600 dark:text-gray-300">
              ← 左滑：没记住，继续当前阶段 &nbsp;&nbsp;|&nbsp;&nbsp; 右滑：记住了，进入下一阶段 →
            </p>
          </div>
        )}
      </PageContainer>

      <style>{`
        @keyframes fade-in {
          from { opacity: 0; transform: translateY(10px); }
          to { opacity: 1; transform: translateY(0); }
        }
        .animate-fade-in {
          animation: fade-in 0.3s ease-out forwards;
        }
      `}</style>
    </div>
  );
};

export default ReviewPage;
