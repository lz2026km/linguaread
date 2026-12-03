import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import {
  BarChart3,
  Clock,
  BookOpen,
  Brain,
  Target,
  Flame,
  TrendingUp,
  Download,
  Zap,
  Sparkles,
  Lightbulb,
  Activity,
  RefreshCw,
} from 'lucide-react';
import { useTranslation } from 'react-i18next';
import PageContainer from '../components/ui/PageContainer';
import PageHeader from '../components/ui/PageHeader';
import Button from '../components/ui/Button';
import EmptyState from '../components/ui/EmptyState';
import ChartSkeleton from '../components/skeletons/ChartSkeleton';
import {
  aggregateReadingData,
  aggregateQuizData,
  aggregateVocabularyData,
  aggregateStudyPatterns,
} from '../services/analytics/aggregator';
import type {
  AggregatedReadingStats,
  AggregatedQuizStats,
  AggregatedVocabularyStats,
  StudyPatternStats,
} from '../services/analytics/aggregator';
import { generateInsights } from '../services/analytics/insights';
import { getEvents, getEventSummary } from '../services/analytics/eventBus';
import type { AnalyticsEvent } from '../services/analytics/eventBus';
import { getMostListenedWords } from '../services/audio/audioAnalytics';
import { getVitalsSummary, getAllMetrics } from '../services/perf/webVitals';
import { getGoals } from '../services/goals/goalService';
import {
  getFavoriteWords,
  getQuizHistory,
  getReadingHistory,
  getNotes,
  getBookmarks,
  getReviewRecords,
  getCheckInRecords,
} from '../utils/storage';
import GoalProgress from '../components/analytics/GoalProgress';
import WeeklyComparisonChart from '../components/analytics/WeeklyComparisonChart';
import StudyStreakWidget from '../components/analytics/StudyStreakWidget';
import StudyHeatmapCard from '../components/analytics/StudyHeatmapCard';
import ReportPdfExport from '../components/analytics/ReportPdfExport';
import HeatmapCalendar from '../components/analytics/HeatmapCalendar';
import RetentionCurve from '../components/analytics/RetentionCurve';
import LearningVelocityChart from '../components/analytics/LearningVelocityChart';
import TimeOfDayChart from '../components/analytics/TimeOfDayChart';
import Header from '../components/Header';

interface AnalyticsPageProps {
  readingTime: number;
  articlesRead: number;
  wordsLearned: number;
  quizzesTaken: number;
  currentStreak: number;
  bestStreak: number;
  streakDays: string[];
  xp: number;
  level: number;
}

const TABS = [
  { id: 'overview', label: 'Overview', icon: BarChart3 },
  { id: 'reading', label: 'Reading', icon: BookOpen },
  { id: 'vocabulary', label: 'Vocabulary', icon: Brain },
  { id: 'streaks', label: 'Streaks', icon: Flame },
  { id: 'insights', label: '智能洞察', icon: Sparkles },
];

interface AggregatedOverview {
  reading: AggregatedReadingStats;
  quiz: AggregatedQuizStats;
  vocabulary: AggregatedVocabularyStats;
  patterns: StudyPatternStats;
  notesCount: number;
  bookmarksCount: number;
}

export default function AnalyticsPage({
  readingTime = 0,
  articlesRead = 0,
  wordsLearned = 0,
  quizzesTaken = 0,
  currentStreak = 0,
  bestStreak = 0,
  streakDays = [],
  xp = 0,
  level = 1,
}: Partial<AnalyticsPageProps>) {
  const { t } = useTranslation();
  const [activeTab, setActiveTab] = useState('overview');
  const [refreshKey, setRefreshKey] = useState(0);
  const [aggregated, setAggregated] = useState<AggregatedOverview | null>(null);
  const [generatedInsights, setGeneratedInsights] = useState<string[]>([]);
  const [recentEvents, setRecentEvents] = useState<AnalyticsEvent[]>([]);
  const [eventTotal, setEventTotal] = useState(0);
  const [insightsFailed, setInsightsFailed] = useState(false);

  useEffect(() => {
    let cancelled = false;

    try {
      const readingHistory = getReadingHistory();
      const quizHistory = getQuizHistory();
      const favorites = getFavoriteWords();
      const reviewRecords = getReviewRecords();
      const checkInDates = getCheckInRecords().map((record) => record.date);

      const readingEntries = readingHistory
        .filter((item) => !Number.isNaN(new Date(item.readAt).getTime()))
        .map((item) => ({
          articleId: item.articleId,
          date: item.readAt,
          durationMinutes: Math.max(1, Math.round(((item as { wordCount?: number }).wordCount || 0) / 200)),
          completed: true,
        }));

      const reading = aggregateReadingData(readingEntries);
      const quiz = aggregateQuizData(quizHistory);
      const vocabulary = aggregateVocabularyData(favorites, reviewRecords);
      const patterns = aggregateStudyPatterns(
        checkInDates.filter((date) => !Number.isNaN(new Date(date).getTime()))
      );

      const countInWeek = (dates: string[], weekOffset: number) => {
        const start = new Date();
        start.setHours(0, 0, 0, 0);
        start.setDate(start.getDate() - start.getDay() + weekOffset * 7);
        const end = new Date(start);
        end.setDate(end.getDate() + 7);
        return dates.filter((date) => {
          const time = new Date(date).getTime();
          return !Number.isNaN(time) && time >= start.getTime() && time < end.getTime();
        }).length;
      };

      const readingDates = readingEntries.map((entry) => entry.date);
      const wordDates = favorites.map((word) => word.createdAt);

      const insights = generateInsights(
        {
          reading,
          quiz,
          vocabulary,
          patterns,
          weeklyRead: countInWeek(readingDates, 0),
          previousWeeklyRead: countInWeek(readingDates, -1),
          weeklyWords: countInWeek(wordDates, 0),
          previousWeeklyWords: countInWeek(wordDates, -1),
        },
        t
      );

      const events = getEvents();
      const summary = getEventSummary();

      if (!cancelled) {
        setAggregated({
          reading,
          quiz,
          vocabulary,
          patterns,
          notesCount: getNotes().length,
          bookmarksCount: getBookmarks().length,
        });
        setGeneratedInsights(insights);
        setRecentEvents(events.slice(-10).reverse());
        setEventTotal(summary.total);
        setInsightsFailed(false);
      }
    } catch (error) {
      console.error('Failed to load analytics insights:', error);
      if (!cancelled) {
        setInsightsFailed(true);
      }
    }

    return () => {
      cancelled = true;
    };
  }, [t, refreshKey]);

  const formatEventTime = (timestamp: string) => {
    const date = new Date(timestamp);
    if (Number.isNaN(date.getTime())) return timestamp;
    return date.toLocaleString('zh-CN', {
      month: '2-digit',
      day: '2-digit',
      hour: '2-digit',
      minute: '2-digit',
    });
  };

  const formatTime = (seconds: number) => {
    const hrs = Math.floor(seconds / 3600);
    const mins = Math.floor((seconds % 3600) / 60);
    if (hrs > 0) return `${hrs}h ${mins}m`;
    return `${mins}m`;
  };

  const statsCards = [
    {
      label: 'Reading Time',
      value: formatTime(readingTime),
      icon: Clock,
      color: 'from-indigo-500 to-cyan-500',
      bgColor: 'bg-indigo-50 dark:bg-indigo-900/20',
      change: '+12%',
    },
    {
      label: 'Articles Read',
      value: articlesRead.toString(),
      icon: BookOpen,
      color: 'from-violet-500 to-indigo-500',
      bgColor: 'bg-violet-50 dark:bg-violet-900/20',
      change: '+8%',
    },
    {
      label: 'Words Learned',
      value: wordsLearned.toString(),
      icon: Brain,
      color: 'from-green-500 to-emerald-500',
      bgColor: 'bg-green-50 dark:bg-green-900/20',
      change: '+15%',
    },
    {
      label: 'Quizzes Taken',
      value: quizzesTaken.toString(),
      icon: Target,
      color: 'from-amber-500 to-orange-500',
      bgColor: 'bg-amber-50 dark:bg-amber-900/20',
      change: '+5%',
    },
  ];

  // 目标来自 goalService（localStorage），而不是页面内硬编码。
  const goals = (() => {
    try {
      return getGoals().map(goal => ({
        id: goal.id,
        label: goal.title,
        icon: goal.category,
        current: goal.current,
        target: goal.target,
        unit: goal.unit,
      }));
    } catch (error) {
      console.warn('[AnalyticsPage] Goals unavailable:', error);
      return [];
    }
  })();

  const insights = [
    { text: 'You read 20% more this week than last week', type: 'positive' },
    { text: 'Your vocabulary retention rate is 85%', type: 'neutral' },
    { text: 'Best reading time: 8-10 AM', type: 'info' },
    { text: 'Keep up your streak for 3 more days to earn a badge!', type: 'positive' },
  ];

  // 音频听力统计（audioAnalytics）与运行时性能（webVitals）——只读摘要
  let audioSummary: { word: string; count: number }[] = [];
  try {
    audioSummary = getMostListenedWords()
      .slice(0, 5)
      .map(item => ({ word: item.word, count: item.count }));
  } catch (error) {
    console.warn('[AnalyticsPage] Audio analytics unavailable:', error);
  }

  let vitalsSummary: ReturnType<typeof getVitalsSummary> | null = null;
  let metricCount = 0;
  try {
    vitalsSummary = getVitalsSummary();
    metricCount = getAllMetrics().length;
  } catch (error) {
    console.warn('[AnalyticsPage] Web vitals unavailable:', error);
  }

  return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-900">
      <Header showBack title={t('analytics.title', '学习分析')} />
      <PageContainer width="wide" className="!pt-6 !pb-10 space-y-6">
        {/* Header */}
        <PageHeader
          title={t('analytics.heading', '学习分析')}
          subtitle={t('analytics.subtitle', '跟踪你的学习进度')}
          icon={<BarChart3 />}
          actions={
            <Button
              onClick={() => window.print()}
              variant="outline"
              size="sm"
              icon={<Download className="w-4 h-4" />}
            >
              {t('analytics.export', '导出')}
            </Button>
          }
        />

        {/* Tabs */}
        <div className="flex gap-1 bg-gray-100 dark:bg-gray-800 rounded-xl p-1 overflow-x-auto">
          {TABS.map((tab) => (
            <Button
              key={tab.id}
              onClick={() => setActiveTab(tab.id)}
              variant={activeTab === tab.id ? 'soft' : 'ghost'}
              size="sm"
              className="!rounded-lg whitespace-nowrap"
              icon={<tab.icon className="w-4 h-4" />}
            >
              {tab.label}
            </Button>
          ))}
        </div>

        {/* Overview Tab */}
        {activeTab === 'overview' && (
          <div className="space-y-6">
            {/* Stats Cards */}
            <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-4 xl:grid-cols-6 2xl:grid-cols-8 gap-4">
              {statsCards.map((stat, i) => (
                <motion.div
                  key={stat.label}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: i * 0.1 }}
                  className={`p-4 rounded-2xl shadow-sm ${stat.bgColor} border border-gray-100 dark:border-gray-700/50`}
                >
                  <div className="flex items-center justify-between mb-3">
                    <div className={`p-2 rounded-lg bg-gradient-to-br ${stat.color}`}>
                      <stat.icon className="w-4 h-4 text-white" />
                    </div>
                    <span className="text-[11px] font-medium text-green-600 dark:text-green-400">
                      {stat.change}
                    </span>
                  </div>
                  <p className="text-2xl font-bold text-gray-900 dark:text-white">{stat.value}</p>
                  <p className="text-xs text-gray-500 dark:text-gray-300 mt-1">{stat.label}</p>
                </motion.div>
              ))}
            </div>

            {/* XP & Level */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 2xl:grid-cols-5 gap-4">
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.4 }}
                className="lg:col-span-1 p-4 rounded-xl bg-gradient-to-br from-indigo-500 to-violet-500 text-white"
              >
                <div className="flex items-center gap-2 mb-2">
                  <Zap className="w-5 h-5" />
                  <span className="text-sm font-medium opacity-90">Level {level}</span>
                </div>
                <p className="text-3xl font-bold">{xp.toLocaleString()} XP</p>
                <p className="text-sm opacity-75 mt-1">
                  {500 - (xp % 500)} XP to next level
                </p>
                <div className="mt-3 h-2 bg-white/20 rounded-full overflow-hidden">
                  <div
                    className="h-full bg-white rounded-full"
                    style={{ width: `${(xp % 500) / 5}%` }}
                  />
                </div>
              </motion.div>

              <div className="lg:col-span-2">
                <GoalProgress goals={goals} />
              </div>
            </div>

            {/* Audio + runtime performance summary */}
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
              <div className="rounded-xl border border-gray-200 bg-white p-4 dark:border-gray-700 dark:bg-gray-800">
                <div className="flex items-center gap-2 mb-3">
                  <Activity className="w-4 h-4 text-emerald-500" />
                  <h3 className="text-sm font-semibold text-gray-900 dark:text-white">
                    {t('analytics.audioTitle', '听力高频词')}
                  </h3>
                </div>
                {audioSummary.length === 0 ? (
                  <p className="text-xs text-gray-500 dark:text-gray-300">{t('analytics.audioEmpty', '暂无音频播放记录')}</p>
                ) : (
                  <ul className="space-y-1.5">
                    {audioSummary.map(item => (
                      <li key={item.word} className="flex items-center justify-between text-xs text-gray-600 dark:text-gray-300">
                        <span className="truncate">{item.word}</span>
                        <span className="font-medium text-emerald-600 dark:text-emerald-400">{t('analytics.audioPlays', '{{n}} 次', { n: item.count })}</span>
                      </li>
                    ))}
                  </ul>
                )}
              </div>
              <div className="rounded-xl border border-gray-200 bg-white p-4 dark:border-gray-700 dark:bg-gray-800">
                <div className="flex items-center gap-2 mb-3">
                  <Zap className="w-4 h-4 text-amber-500" />
                  <h3 className="text-sm font-semibold text-gray-900 dark:text-white">
                    {t('analytics.vitalsTitle', '运行时性能')}
                  </h3>
                </div>
                {vitalsSummary ? (
                  <div className="grid grid-cols-2 gap-2 text-xs text-gray-600 dark:text-gray-300">
                    <span>{t('analytics.vitalsMetrics', '指标数 {{n}}', { n: metricCount })}</span>
                    <span>LCP {Math.round(vitalsSummary.lcp ?? 0)} ms</span>
                    <span>CLS {(vitalsSummary.cls ?? 0).toFixed(3)}</span>
                    <span>FID {Math.round(vitalsSummary.fid ?? 0)} ms</span>
                  </div>
                ) : (
                  <p className="text-xs text-gray-500 dark:text-gray-300">{t('analytics.vitalsEmpty', '性能指标尚未采集')}</p>
                )}
              </div>
            </div>

            {/* Weekly Comparison */}
            <WeeklyComparisonChart
              thisWeek={{ readingTime: 180, wordsLearned: 45, quizzesTaken: 8 }}
              lastWeek={{ readingTime: 150, wordsLearned: 38, quizzesTaken: 6 }}
            />

            {/* Insights */}
            <div className="rounded-xl border border-gray-200 bg-white p-4 dark:border-gray-700 dark:bg-gray-800">
              <div className="flex items-center gap-2 mb-4">
                <TrendingUp className="w-4 h-4 text-indigo-500" />
                <h3 className="text-sm font-semibold text-gray-900 dark:text-white">
                  Learning Insights
                </h3>
              </div>
              <div className="space-y-2">
                {insights.map((insight, i) => (
                  <motion.div
                    key={`${insight.text}-${i}`}
                    initial={{ opacity: 0, x: -10 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: 0.5 + i * 0.1 }}
                    className="flex items-start gap-3 p-3 rounded-lg bg-gray-50 dark:bg-gray-700/50"
                  >
                    <div
                      className={`w-2 h-2 rounded-full mt-1.5 ${
                        insight.type === 'positive'
                          ? 'bg-green-500'
                          : insight.type === 'neutral'
                            ? 'bg-amber-500'
                            : 'bg-indigo-500'
                      }`}
                    />
                    <p className="text-sm text-gray-600 dark:text-gray-300">{insight.text}</p>
                  </motion.div>
                ))}
              </div>
            </div>
          </div>
        )}

        {/* PDF 学习报告导出 */}
        <div className="mt-6">
          <ReportPdfExport
            stats={{
              dateRange: {
                start: new Date(Date.now() - 30 * 86400000).toISOString().slice(0, 10),
                end: new Date().toISOString().slice(0, 10),
              },
              articlesRead: aggregated?.reading.completedArticles ?? articlesRead,
              wordsLearned: aggregated?.vocabulary.totalWords ?? wordsLearned,
              studyTimeMinutes: aggregated?.reading.totalMinutes ?? Math.round(readingTime / 60),
              streak: currentStreak,
              weeklyActivity: aggregated
                ? Object.entries(aggregated.reading.weeklyStats).map(([week, value]) => ({ week, count: value.articles }))
                : [],
              vocabularyGrowth: aggregated
                ? Object.entries(aggregated.reading.weeklyStats).map(([week, value]) => ({ week, count: value.articles }))
                : [],
              achievements: [],
            }}
          />
        </div>

        {/* Reading Tab */}
        {activeTab === 'reading' && (
          <div className="space-y-6">
            <StudyHeatmapCard studyDays={streakDays} totalStudyDays={currentStreak} />
            <HeatmapCalendar data={{}} />
            <TimeOfDayChart data={[]} />
          </div>
        )}

        {/* Vocabulary Tab */}
        {activeTab === 'vocabulary' && (
          <div className="space-y-6">
            <RetentionCurve data={[]} />
            <LearningVelocityChart data={[]} />
          </div>
        )}

        {/* Streaks Tab */}
        {activeTab === 'streaks' && (
          <div className="space-y-6">
            <StudyStreakWidget
              currentStreak={currentStreak}
              bestStreak={bestStreak}
              last30Days={streakDays}
              streakGoal={30}
            />
          </div>
        )}

        {/* AI Insights Tab */}
        {activeTab === 'insights' && (
          <div className="space-y-6">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2">
                <Sparkles className="w-4 h-4 text-indigo-500" />
                <h3 className="text-sm font-semibold text-gray-900 dark:text-white">智能洞察</h3>
              </div>
              <Button
                onClick={() => setRefreshKey((key) => key + 1)}
                variant="outline"
                size="xs"
                icon={<RefreshCw className="w-3.5 h-3.5" />}
              >
                {t('analytics.refresh', '刷新')}
              </Button>
            </div>

            {insightsFailed && (
              <div className="rounded-2xl border border-amber-200 bg-amber-50 p-3 text-sm text-amber-700 dark:border-amber-900/50 dark:bg-amber-900/20 dark:text-amber-300" role="status" aria-live="polite">
                {t('analytics.partialFailure', '部分洞察数据加载失败，已展示可用的统计数据。')}
              </div>
            )}

            {aggregated ? (
              <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-4 xl:grid-cols-6 2xl:grid-cols-8 gap-4">
                <div className="p-4 rounded-xl bg-indigo-50 dark:bg-indigo-900/20 border border-gray-100 dark:border-gray-700/50">
                  <p className="text-2xl font-bold text-gray-900 dark:text-white">
                    {aggregated.reading.completedArticles}/{aggregated.reading.totalArticles}
                  </p>
                  <p className="text-xs text-gray-500 dark:text-gray-300 mt-1">阅读完成</p>
                </div>
                <div className="p-4 rounded-xl bg-green-50 dark:bg-green-900/20 border border-gray-100 dark:border-gray-700/50">
                  <p className="text-2xl font-bold text-gray-900 dark:text-white">
                    {aggregated.quiz.averageAccuracy}%
                  </p>
                  <p className="text-xs text-gray-500 dark:text-gray-300 mt-1">
                    平均正确率（{aggregated.quiz.totalQuizzes} 次测验）
                  </p>
                </div>
                <div className="p-4 rounded-xl bg-violet-50 dark:bg-violet-900/20 border border-gray-100 dark:border-gray-700/50">
                  <p className="text-2xl font-bold text-gray-900 dark:text-white">
                    {aggregated.vocabulary.masteredWords}/{aggregated.vocabulary.totalWords}
                  </p>
                  <p className="text-xs text-gray-500 dark:text-gray-300 mt-1">已掌握词汇</p>
                </div>
                <div className="p-4 rounded-xl bg-amber-50 dark:bg-amber-900/20 border border-gray-100 dark:border-gray-700/50">
                  <p className="text-2xl font-bold text-gray-900 dark:text-white">
                    {aggregated.patterns.currentStreak} 天
                  </p>
                  <p className="text-xs text-gray-500 dark:text-gray-300 mt-1">当前连续学习</p>
                </div>
              </div>
            ) : (
              <div aria-busy="true"><ChartSkeleton /></div>
            )}

            <div className="rounded-xl border border-gray-200 bg-white p-4 dark:border-gray-700 dark:bg-gray-800">
              <div className="flex items-center gap-2 mb-4">
                <Lightbulb className="w-4 h-4 text-indigo-500" />
                <h3 className="text-sm font-semibold text-gray-900 dark:text-white">学习洞察</h3>
              </div>
              {generatedInsights.length > 0 ? (
                <div className="space-y-2">
                  {generatedInsights.map((insight, i) => (
                    <motion.div
                      key={`${i}-${insight}`}
                      initial={{ opacity: 0, x: -10 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ delay: i * 0.05 }}
                      className="flex items-start gap-3 p-3 rounded-lg bg-gray-50 dark:bg-gray-700/50"
                    >
                      <div className="w-2 h-2 rounded-full mt-1.5 bg-indigo-500" />
                      <p className="text-sm text-gray-600 dark:text-gray-300">{insight}</p>
                    </motion.div>
                  ))}
                </div>
              ) : (
                <EmptyState
                  size="sm"
                  icon={<Lightbulb />}
                  title={t('analytics.noInsights', '暂无洞察')}
                  description={t('analytics.noInsightsHint', '继续阅读和练习即可生成个性化建议。')}
                />
              )}
            </div>

            {aggregated && (
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 2xl:grid-cols-5 gap-4">
                <div className="rounded-xl border border-gray-200 bg-white p-4 dark:border-gray-700 dark:bg-gray-800">
                  <h3 className="text-sm font-semibold text-gray-900 dark:text-white mb-3">阅读数据</h3>
                  <dl className="space-y-2 text-sm">
                    <div className="flex items-center justify-between">
                      <dt className="text-gray-500 dark:text-gray-300">累计阅读时长</dt>
                      <dd className="font-medium text-gray-900 dark:text-white">
                        {aggregated.reading.totalMinutes} 分钟
                      </dd>
                    </div>
                    <div className="flex items-center justify-between">
                      <dt className="text-gray-500 dark:text-gray-300">完成率</dt>
                      <dd className="font-medium text-gray-900 dark:text-white">
                        {aggregated.reading.completionRate}%
                      </dd>
                    </div>
                    <div className="flex items-center justify-between">
                      <dt className="text-gray-500 dark:text-gray-300">篇均时长</dt>
                      <dd className="font-medium text-gray-900 dark:text-white">
                        {aggregated.reading.averageMinutesPerArticle} 分钟
                      </dd>
                    </div>
                  </dl>
                </div>

                <div className="rounded-xl border border-gray-200 bg-white p-4 dark:border-gray-700 dark:bg-gray-800">
                  <h3 className="text-sm font-semibold text-gray-900 dark:text-white mb-3">词汇与复习</h3>
                  <dl className="space-y-2 text-sm">
                    <div className="flex items-center justify-between">
                      <dt className="text-gray-500 dark:text-gray-300">待复习单词</dt>
                      <dd className="font-medium text-gray-900 dark:text-white">
                        {aggregated.vocabulary.reviewDue}
                      </dd>
                    </div>
                    <div className="flex items-center justify-between">
                      <dt className="text-gray-500 dark:text-gray-300">平均难度因子</dt>
                      <dd className="font-medium text-gray-900 dark:text-white">
                        {aggregated.vocabulary.averageEaseFactor}
                      </dd>
                    </div>
                    <div className="flex items-start justify-between gap-3">
                      <dt className="text-gray-500 dark:text-gray-300 whitespace-nowrap">薄弱词汇</dt>
                      <dd className="font-medium text-gray-900 dark:text-white text-right">
                        {aggregated.quiz.weakWords.length > 0
                          ? aggregated.quiz.weakWords.slice(0, 3).join('、')
                          : '暂无'}
                      </dd>
                    </div>
                  </dl>
                </div>

                <div className="rounded-xl border border-gray-200 bg-white p-4 dark:border-gray-700 dark:bg-gray-800">
                  <h3 className="text-sm font-semibold text-gray-900 dark:text-white mb-3">学习模式</h3>
                  <dl className="space-y-2 text-sm">
                    <div className="flex items-center justify-between">
                      <dt className="text-gray-500 dark:text-gray-300">累计学习天数</dt>
                      <dd className="font-medium text-gray-900 dark:text-white">
                        {aggregated.patterns.totalDays} 天
                      </dd>
                    </div>
                    <div className="flex items-center justify-between">
                      <dt className="text-gray-500 dark:text-gray-300">最长连续学习</dt>
                      <dd className="font-medium text-gray-900 dark:text-white">
                        {aggregated.patterns.longestStreak} 天
                      </dd>
                    </div>
                    <div className="flex items-center justify-between">
                      <dt className="text-gray-500 dark:text-gray-300">笔记 / 书签</dt>
                      <dd className="font-medium text-gray-900 dark:text-white">
                        {aggregated.notesCount} / {aggregated.bookmarksCount}
                      </dd>
                    </div>
                  </dl>
                </div>
              </div>
            )}

            <div className="rounded-xl border border-gray-200 bg-white p-4 dark:border-gray-700 dark:bg-gray-800">
              <div className="flex items-center justify-between mb-4">
                <div className="flex items-center gap-2">
                  <Activity className="w-4 h-4 text-indigo-500" />
                  <h3 className="text-sm font-semibold text-gray-900 dark:text-white">事件流</h3>
                </div>
                <span className="text-xs text-gray-500 dark:text-gray-300">
                  共 {eventTotal} 条 · 显示最近 {recentEvents.length} 条
                </span>
              </div>
              {recentEvents.length > 0 ? (
                <div className="space-y-2">
                  {recentEvents.map((event, i) => {
                    const detail = Object.entries(event.properties)
                      .map(([key, value]) => `${key}: ${String(value)}`)
                      .join(' · ');
                    return (
                      <div
                        key={`${event.timestamp}-${i}`}
                        className="flex items-start justify-between gap-3 p-3 rounded-lg bg-gray-50 dark:bg-gray-700/50"
                      >
                        <div className="min-w-0">
                          <p className="text-sm font-medium text-gray-700 dark:text-gray-200">{event.type}</p>
                          <p className="text-xs text-gray-500 dark:text-gray-300 truncate">
                            {detail || '无附加信息'}
                          </p>
                        </div>
                        <span className="text-xs text-gray-500 dark:text-gray-300 whitespace-nowrap">
                          {formatEventTime(event.timestamp)}
                        </span>
                      </div>
                    );
                  })}
                </div>
              ) : (
                <EmptyState
                  size="sm"
                  icon={<Activity />}
                  title={t('analytics.noEvents', '暂无事件记录')}
                  description={t('analytics.noEventsHint', '开始学习后，事件会显示在这里。')}
                />
              )}
            </div>
          </div>
        )}
      </PageContainer>
    </div>
  );
}
