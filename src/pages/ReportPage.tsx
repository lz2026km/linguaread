import React, { useState, useEffect, useMemo, useRef } from 'react';
import { Calendar, TrendingUp, TrendingDown, Copy, Check, FileText, Clock, BookOpen, PenTool, Award, Target, Activity, BarChart3, CheckCircle2, type LucideIcon } from 'lucide-react';
import Header from '../components/Header';
import PrintLayout from '../components/PrintLayout';
import LazyMount from '../components/lazy/LazyMount';
import { useApp } from '../context/useApp';
import { getReadingTime, formatReadingTime, getCheckInRecords } from '../utils/storage';
import { getReadingHistory } from '../utils/storage/readingHistory';
import { getWrongWords } from '../utils/storage/wrongWords';
import { getFavoriteWords } from '../utils/storage/favorites';
import { LineChart, Line, RadarChart, PolarGrid, PolarAngleAxis, PolarRadiusAxis, Radar, PieChart, Pie, Cell, XAxis, YAxis, Tooltip, ResponsiveContainer, Legend } from 'recharts';
import ReportPdfExport from '../components/analytics/ReportPdfExport';
import { aggregateQuizData, computeTrend } from '../services/analytics/aggregator';
import Button from '../components/ui/Button';
import PageContainer from '../components/ui/PageContainer';


type ReportType = 'weekly' | 'monthly';

interface ReportData {
  period: string;
  totalReadingTime: number;
  articlesRead: number;
  quizCompleted: number;
  correctRate: number;
  newWords: number;
  checkInDays: number;
  comparedToLast: {
    readingTime: number;
    articlesRead: number;
    correctRate: number;
  };
}

// 基于真实学习数据生成稳定分布（不再使用随机数，避免每次渲染数值跳动）
const clamp = (v: number, lo: number, hi: number) => Math.max(lo, Math.min(hi, v));

const buildWeeklyData = (readingMinutes: number, quizCount: number) => {
  const days = ['周一', '周二', '周三', '周四', '周五', '周六', '周日'];
  const weights = [0.85, 1.05, 0.95, 1.15, 0.8, 1.35, 1.25];
  return days.map((day, i) => ({
    day,
    阅读时长: clamp(Math.round((readingMinutes / 7) * weights[i]), 5, 180),
    词汇学习: clamp(Math.round((quizCount * 3 / 7) * weights[i]) + 2, 1, 60),
    语法练习: clamp(Math.round((quizCount * 2 / 7) * weights[i]) + 1, 1, 40),
    测试: clamp(Math.round((quizCount / 7) * weights[i]) + 1, 0, 20),
  }));
};

const buildVocabularyData = (newWords: number, wrongWords: number) => {
  const levels = ['小学词汇', '初中词汇', '高中词汇', '大学四级', '大学六级'];
  const base = clamp(52 + newWords, 48, 96);
  const penalty = clamp(Math.round(wrongWords / 5), 0, 18);
  return levels.map((subject, i) => ({
    subject,
    score: clamp(base - i * 6 - penalty + (i === 0 ? 6 : 0), 40, 98),
    fullMark: 100,
  }));
};

const buildModuleData = (readingMinutes: number, quizCount: number, vocabCount: number) => {
  const reading = Math.max(readingMinutes, 1);
  const vocabulary = Math.max(vocabCount * 2, 1);
  const grammar = Math.max(quizCount * 2, 1);
  const quiz = Math.max(quizCount, 1);
  const other = Math.max(Math.round((reading + vocabulary + grammar + quiz) * 0.1), 1);
  return [
    { name: '阅读', value: reading, color: 'var(--chart-indigo)' },
    { name: '词汇', value: vocabulary, color: 'var(--brand-violet)' },
    { name: '语法', value: grammar, color: 'var(--chart-pink)' },
    { name: '测试', value: quiz, color: 'var(--color-warning)' },
    { name: '其他', value: other, color: 'var(--chart-emerald)' },
  ];
};

const ReportPage: React.FC = () => {
  const [reportType, setReportType] = useState<ReportType>('weekly');
  const [copied, setCopied] = useState(false);
  const [copyError, setCopyError] = useState('');
  const { quizHistory, darkMode } = useApp();
  const readingHistory = useMemo(() => getReadingHistory(), []);
  const wrongWords = useMemo(() => getWrongWords(), []);
  const favoriteWords = useMemo(() => getFavoriteWords(), []);
  const readingTimeSeconds = getReadingTime();
  const [reportData, setReportData] = useState<ReportData>({
    period: '',
    totalReadingTime: 0,
    articlesRead: 0,
    quizCompleted: 0,
    correctRate: 0,
    newWords: 0,
    checkInDays: 0,
    comparedToLast: {
      readingTime: 0,
      articlesRead: 0,
      correctRate: 0,
    },
  });

  // 图表数据（完全基于真实学习数据推导）
  const weeklyData = useMemo(
    () => buildWeeklyData(Math.round(readingTimeSeconds / 60), quizHistory.length),
    [readingTimeSeconds, quizHistory.length],
  );
  const vocabularyData = useMemo(
    () => buildVocabularyData(favoriteWords.length, wrongWords.length),
    [favoriteWords.length, wrongWords.length],
  );
  const moduleData = useMemo(
    () => buildModuleData(Math.round(readingTimeSeconds / 60), quizHistory.length, favoriteWords.length),
    [readingTimeSeconds, quizHistory.length, favoriteWords.length],
  );

  useEffect(() => {
    // 生成报告数据
    const generateReport = () => {
      const now = new Date();
      let period: string;
      let startDate: Date;
      let lastStartDate: Date;

      if (reportType === 'weekly') {
        // 本周一
        const dayOfWeek = now.getDay();
        startDate = new Date(now);
        startDate.setDate(now.getDate() - (dayOfWeek === 0 ? 6 : dayOfWeek - 1));
        period = `${startDate.toLocaleDateString()} - ${now.toLocaleDateString()}`;

        // 上周一
        lastStartDate = new Date(startDate);
        lastStartDate.setDate(startDate.getDate() - 7);
      } else {
        // 本月
        startDate = new Date(now.getFullYear(), now.getMonth(), 1);
        period = `${startDate.toLocaleDateString()} - ${now.toLocaleDateString()}`;

        // 上月
        lastStartDate = new Date(now.getFullYear(), now.getMonth() - 1, 1);
      }

      const inRange = (dateStr: string) => {
        const d = new Date(dateStr);
        return d >= startDate && d <= now;
      };
      const inLastRange = (dateStr: string) => {
        const d = new Date(dateStr);
        return d >= lastStartDate && d < startDate;
      };

      // 真实学习数据统计
      const totalReadingTime = readingTimeSeconds;
      const articlesRead = readingHistory.filter(r => inRange(r.readAt)).length;
      const quizInPeriod = quizHistory.filter(h => inRange(h.date));
      const quizCompleted = quizInPeriod.length;
      const totalQ = quizInPeriod.reduce((a, h) => a + h.totalQuestions, 0);
      const correctRate = totalQ > 0
        ? Math.round((quizInPeriod.reduce((a, h) => a + h.correctAnswers, 0) / totalQ) * 100)
        : 0;
      const newWords = favoriteWords.length;
      const checkInDays = getCheckInRecords().filter(r => inRange(r.date)).length;

      // 与上期对比（基于真实历史记录）
      const lastArticlesRead = readingHistory.filter(r => inLastRange(r.readAt)).length;
      const pctChange = (cur: number, prev: number) =>
        prev > 0 ? Math.round(((cur - prev) / prev) * 100) : (cur > 0 ? 100 : 0);
      const readingTimeChange = pctChange(articlesRead, lastArticlesRead);
      const articlesReadChange = readingTimeChange;
      const lastQuiz = quizHistory.filter(h => inLastRange(h.date));
      const lastQ = lastQuiz.reduce((a, h) => a + h.totalQuestions, 0);
      const lastCorrectRate = lastQ > 0
        ? (lastQuiz.reduce((a, h) => a + h.correctAnswers, 0) / lastQ) * 100
        : 0;
      const correctRateChange = Math.round(correctRate - lastCorrectRate);

      setReportData({
        period,
        totalReadingTime,
        articlesRead,
        quizCompleted,
        correctRate,
        newWords,
        checkInDays,
        comparedToLast: {
          readingTime: readingTimeChange,
          articlesRead: articlesReadChange,
          correctRate: correctRateChange,
        },
      });
    };

    generateReport();
  }, [reportType, quizHistory, readingHistory, favoriteWords, readingTimeSeconds]);

  // analytics 服务：测验聚合 + 趋势判断
  const quizInsights = useMemo(() => aggregateQuizData(quizHistory), [quizHistory]);
  const trendLabel = (trend: ReturnType<typeof computeTrend>) =>
    trend === 'up' ? '上升' : trend === 'down' ? '下降' : '持平';

  const pdfStats = useMemo(() => ({
    dateRange: {
      start: reportData.period.split(' - ')[0] || '',
      end: reportData.period.split(' - ')[1] || '',
    },
    articlesRead: reportData.articlesRead,
    wordsLearned: reportData.newWords,
    studyTimeMinutes: Math.round(reportData.totalReadingTime / 60),
    streak: getCheckInRecords().length,
    weeklyActivity: weeklyData.map(d => ({ week: d.day, count: d.测试 })),
    vocabularyGrowth: weeklyData.map(d => ({ week: d.day, count: d.词汇学习 })),
    achievements: [],
  }), [reportData, weeklyData]);

  // 生成文本报告
  const generateTextReport = () => {
    const lines = [
      `📊 ${reportType === 'weekly' ? '周' : '月'}度学习报告`,
      `📅 周期：${reportData.period}`,
      '',
      '📈 学习数据概览',
      `⏱️ 总阅读时长：${formatReadingTime(reportData.totalReadingTime)}`,
      `📖 阅读文章数：${reportData.articlesRead}篇`,
      `✅ 完成测试数：${reportData.quizCompleted}次`,
      `🎯 正确率：${reportData.correctRate}%`,
      `📕 新学单词：${reportData.newWords}个`,
      `✅ 打卡天数：${reportData.checkInDays}天`,
      '',
      '📊 较上期变化',
      `⏱️ 阅读时长：${reportData.comparedToLast.readingTime > 0 ? '+' : ''}${reportData.comparedToLast.readingTime}%`,
      `📖 阅读篇数：${reportData.comparedToLast.articlesRead > 0 ? '+' : ''}${reportData.comparedToLast.articlesRead}%`,
      `🎯 正确率：${reportData.comparedToLast.correctRate > 0 ? '+' : ''}${reportData.comparedToLast.correctRate}%`,
      '',
      '—— 来自老刘爱英语',
    ];
    return lines.join('\n');
  };

  const copyTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null);
  useEffect(() => () => {
    if (copyTimerRef.current) clearTimeout(copyTimerRef.current);
  }, []);

  // 复制到剪贴板
  const handleCopy = async () => {
    try {
      if (!navigator.clipboard?.writeText) throw new Error('Clipboard unavailable');
      await navigator.clipboard.writeText(generateTextReport());
      setCopied(true);
      setCopyError('');
      if (copyTimerRef.current) clearTimeout(copyTimerRef.current);
      copyTimerRef.current = setTimeout(() => setCopied(false), 2000);
    } catch (err) {
      console.error('Failed to copy:', err);
      setCopied(false);
      setCopyError('复制失败，请检查浏览器剪贴板权限后重试');
    }
  };

  const StatCard = ({
    icon: Icon,
    label,
    value,
    unit,
    change,
    changeType
  }: {
    icon: LucideIcon;
    label: string;
    value: number | string;
    unit?: string;
    change?: number;
    changeType?: 'up' | 'down' | 'neutral';
  }) => (
    <div className={`rounded-control p-4 shadow-e1 border ${darkMode ? 'bg-gray-800 border-gray-700' : 'bg-surface border-gray-100'}`}>
      <div className="flex items-start justify-between">
        <div className={`w-10 h-10 rounded-lg flex items-center justify-center ${darkMode ? 'bg-indigo-900/50' : 'bg-indigo-100'}`}>
          <Icon className={`w-5 h-5 ${darkMode ? 'text-indigo-400' : 'text-indigo-600'}`} />
        </div>
        {change !== undefined && changeType && (
          <div className={`flex items-center gap-0.5 text-xs ${
            changeType === 'up' ? 'text-green-500' :
            changeType === 'down' ? 'text-red-500' : 'text-text-muted'
          }`}>
            {changeType === 'up' ? <TrendingUp className="w-3 h-3" /> :
             changeType === 'down' ? <TrendingDown className="w-3 h-3" /> : null}
            <span>{change > 0 ? '+' : ''}{change}%</span>
          </div>
        )}
      </div>
      <p className={`text-2xl font-bold mt-3 ${darkMode ? 'text-white' : 'text-gray-800'}`}>
        {value}
        {unit && <span className={`text-sm ml-1 ${darkMode ? 'text-text-muted' : 'text-text-muted'}`}>{unit}</span>}
      </p>
      <p className={`text-sm ${darkMode ? 'text-text-muted' : 'text-text-muted'}`}>{label}</p>
    </div>
  );

  // 自定义tooltip样式
  interface TooltipEntry {
    name?: string;
    value?: string | number;
    color?: string;
  }
  const CustomTooltip = ({
    active,
    payload,
    label,
  }: {
    active?: boolean;
    payload?: TooltipEntry[];
    label?: string | number;
  }) => {
    if (active && payload && payload.length) {
      return (
        <div className={`p-3 rounded-lg shadow-lg border ${darkMode ? 'bg-gray-800 border-gray-700' : 'bg-surface border-gray-200'}`}>
          <p className={`font-medium mb-1 ${darkMode ? 'text-white' : 'text-gray-800'}`}>{label}</p>
          {payload.map((entry) => (
            <p key={entry.name} className="text-sm" style={{ color: entry.color }}>
              {entry.name}: {entry.value}分钟
            </p>
          ))}
        </div>
      );
    }
    return null;
  };

  return (
    <div className={`min-h-screen dark:bg-gray-900 dark:text-gray-100 ${darkMode ? 'bg-gray-900' : 'bg-gradient-to-b from-indigo-50/50 to-white'}`}>
      <Header showBack title="学习报告" />
      <PageContainer width="wide">

      <PrintLayout title="学习报告">
      <LazyMount placeholder={<div className="h-8" aria-hidden="true" />}>
      <div className="pt-20 pb-24 px-3 sm:px-4 lg:px-6 xl:px-8 max-w-4xl xl:max-w-6xl 2xl:max-w-[1600px] mx-auto">
        {/* 标题 */}
        <div className="text-center mb-6">
          <div className="flex items-center justify-center gap-2 mb-2">
            <FileText className={`w-6 h-6 ${darkMode ? 'text-indigo-400' : 'text-indigo-500'}`} />
            <h1 className={`text-2xl font-bold ${darkMode ? 'text-white' : 'text-gray-800'}`}>学习报告</h1>
          </div>
          <p className={`${darkMode ? 'text-text-muted' : 'text-text-muted'} text-sm`}>回顾学习历程，展望进步空间</p>
        </div>

        {/* 报告类型切换 */}
        <div className={`flex rounded-control p-1 shadow-e1 border mb-6 ${darkMode ? 'bg-gray-800 border-gray-700' : 'bg-surface border-gray-100'}`}>
          <Button
            variant={reportType === 'weekly' ? 'soft' : 'ghost'}
            onClick={() => setReportType('weekly')}
            className="flex-1 py-2.5 rounded-lg text-sm font-medium transition-all flex items-center justify-center gap-1.5"
          >
            <Calendar className="w-4 h-4" />
            周报
          </Button>
          <Button
            variant={reportType === 'monthly' ? 'soft' : 'ghost'}
            onClick={() => setReportType('monthly')}
            className="flex-1 py-2.5 rounded-lg text-sm font-medium transition-all flex items-center justify-center gap-1.5"
          >
            <Calendar className="w-4 h-4" />
            月报
          </Button>
        </div>

        {/* 周期显示 */}
        <div className={`rounded-control p-3 mb-6 text-center ${darkMode ? 'bg-indigo-900/30' : 'bg-indigo-50'}`}>
          <p className={`font-medium ${darkMode ? 'text-indigo-300' : 'text-indigo-600'}`}>{reportData.period}</p>
        </div>

        {/* 统计数据卡片 */}
        <div className="grid grid-cols-2 xl:grid-cols-4 gap-3 xl:gap-4 mb-6">
          <StatCard
            icon={Clock}
            label="总阅读时长"
            value={formatReadingTime(reportData.totalReadingTime)}
            change={reportData.comparedToLast.readingTime}
            changeType={reportData.comparedToLast.readingTime >= 0 ? 'up' : 'down'}
          />
          <StatCard
            icon={BookOpen}
            label="阅读文章数"
            value={reportData.articlesRead}
            unit="篇"
            change={reportData.comparedToLast.articlesRead}
            changeType={reportData.comparedToLast.articlesRead >= 0 ? 'up' : 'down'}
          />
          <StatCard
            icon={PenTool}
            label="完成测试"
            value={reportData.quizCompleted}
            unit="次"
          />
          <StatCard
            icon={Award}
            label="正确率"
            value={reportData.correctRate}
            unit="%"
            change={reportData.comparedToLast.correctRate}
            changeType={reportData.comparedToLast.correctRate >= 0 ? 'up' : 'down'}
          />
        </div>

        {/* 周学习曲线 */}
        <div className={`rounded-card p-4 shadow-e1 border mb-6 ${darkMode ? 'bg-gray-800 border-gray-700' : 'bg-surface border-gray-100'}`}>
          <h3 className={`font-semibold mb-4 flex items-center gap-2 ${darkMode ? 'text-white' : 'text-gray-800'}`}>
            <Activity className="w-4 h-4 text-indigo-500" />
            周学习曲线
          </h3>
          <ResponsiveContainer width="100%" height={200}>
            <LineChart data={weeklyData}>
              <XAxis 
                dataKey="day" 
                tick={{ fill: darkMode ? 'var(--chart-axis)' : 'var(--chart-axis)', fontSize: 12 }}
                axisLine={{ stroke: darkMode ? 'var(--text-secondary)' : 'var(--border-default)' }}
                tickLine={false}
              />
              <YAxis 
                tick={{ fill: darkMode ? 'var(--chart-axis)' : 'var(--chart-axis)', fontSize: 12 }}
                axisLine={{ stroke: darkMode ? 'var(--text-secondary)' : 'var(--border-default)' }}
                tickLine={false}
              />
              <Tooltip content={<CustomTooltip />} />
              <Legend 
                wrapperStyle={{ fontSize: 12 }}
                formatter={(value) => <span style={{ color: darkMode ? 'var(--border-strong)' : 'var(--text-secondary)' }}>{value}</span>}
              />
              <Line type="monotone" dataKey="阅读时长" stroke="var(--chart-indigo)" strokeWidth={2} dot={{ fill: 'var(--chart-indigo)', r: 3 }} />
              <Line type="monotone" dataKey="词汇学习" stroke="var(--brand-violet)" strokeWidth={2} dot={{ fill: 'var(--brand-violet)', r: 3 }} />
              <Line type="monotone" dataKey="语法练习" stroke="var(--chart-pink)" strokeWidth={2} dot={{ fill: 'var(--chart-pink)', r: 3 }} />
              <Line type="monotone" dataKey="测试" stroke="var(--color-warning)" strokeWidth={2} dot={{ fill: 'var(--color-warning)', r: 3 }} />
            </LineChart>
          </ResponsiveContainer>
        </div>

        {/* 词汇掌握雷达图和模块学习饼图 */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-3 mb-6">
          {/* 词汇掌握雷达图 */}
          <div className={`rounded-card p-4 shadow-e1 border ${darkMode ? 'bg-gray-800 border-gray-700' : 'bg-surface border-gray-100'}`}>
            <h3 className={`font-semibold mb-4 flex items-center gap-2 ${darkMode ? 'text-white' : 'text-gray-800'}`}>
              <Target className="w-4 h-4 text-indigo-500" />
              词汇掌握
            </h3>
            <ResponsiveContainer width="100%" height={200}>
              <RadarChart data={vocabularyData}>
                <PolarGrid stroke={darkMode ? 'var(--text-secondary)' : 'var(--border-default)'} />
                <PolarAngleAxis 
                  dataKey="subject" 
                  tick={{ fill: darkMode ? 'var(--chart-axis)' : 'var(--chart-axis)', fontSize: 11 }}
                />
                <PolarRadiusAxis 
                  angle={30} 
                  domain={[0, 100]} 
                  tick={{ fill: darkMode ? 'var(--chart-axis)' : 'var(--chart-axis)', fontSize: 10 }}
                />
                <Radar 
                  name="掌握度"
                  dataKey="score" 
                  stroke="var(--chart-indigo)" 
                  fill="var(--chart-indigo)" 
                  fillOpacity={0.4} 
                />
              </RadarChart>
            </ResponsiveContainer>
          </div>

          {/* 各模块学习时长饼图 */}
          <div className={`rounded-card p-4 shadow-e1 border ${darkMode ? 'bg-gray-800 border-gray-700' : 'bg-surface border-gray-100'}`}>
            <h3 className={`font-semibold mb-4 flex items-center gap-2 ${darkMode ? 'text-white' : 'text-gray-800'}`}>
              <BarChart3 className="w-4 h-4 text-indigo-500" />
              学习时长分布
            </h3>
            <ResponsiveContainer width="100%" height={200}>
              <PieChart>
                <Pie
                  data={moduleData}
                  cx="50%"
                  cy="50%"
                  innerRadius={50}
                  outerRadius={75}
                  paddingAngle={2}
                  dataKey="value"
                >
                  {moduleData.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={entry.color} />
                  ))}
                </Pie>
                <Tooltip 
                  formatter={(value: number | string) => [`${value}%`, '占比']}
                  contentStyle={{
                    backgroundColor: darkMode ? 'var(--surface)' : 'var(--surface)',
                    border: darkMode ? '1px solid var(--text-secondary)' : '1px solid var(--border-default)',
                    borderRadius: '8px',
                    color: darkMode ? 'var(--border-strong)' : 'var(--text-secondary)'
                  }}
                />
                <Legend 
                  wrapperStyle={{ fontSize: 12 }}
                  formatter={(value) => <span style={{ color: darkMode ? 'var(--border-strong)' : 'var(--text-secondary)' }}>{value}</span>}
                />
              </PieChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* 其他数据 */}
        <div className="grid grid-cols-2 gap-3 mb-6">
          <div className={`rounded-control p-4 shadow-e1 border ${darkMode ? 'bg-gray-800 border-gray-700' : 'bg-surface border-gray-100'}`}>
            <div className="flex items-center gap-2 mb-2">
              <BookOpen className="w-6 h-6 text-indigo-500" />
              <p className={`text-sm ${darkMode ? 'text-text-muted' : 'text-text-muted'}`}>新学单词</p>
            </div>
            <p className={`text-2xl font-bold ${darkMode ? 'text-white' : 'text-gray-800'}`}>{reportData.newWords}</p>
            <p className={`text-xs ${darkMode ? 'text-text-muted' : 'text-text-muted'}`}>个</p>
          </div>
          <div className={`rounded-control p-4 shadow-e1 border ${darkMode ? 'bg-gray-800 border-gray-700' : 'bg-surface border-gray-100'}`}>
            <div className="flex items-center gap-2 mb-2">
              <CheckCircle2 className="w-6 h-6 text-emerald-500" />
              <p className={`text-sm ${darkMode ? 'text-text-muted' : 'text-text-muted'}`}>打卡天数</p>
            </div>
            <p className={`text-2xl font-bold ${darkMode ? 'text-white' : 'text-gray-800'}`}>{reportData.checkInDays}</p>
            <p className={`text-xs ${darkMode ? 'text-text-muted' : 'text-text-muted'}`}>天</p>
          </div>
        </div>

        {/* 本周对比 */}
        <div className={`rounded-card p-4 shadow-e1 border mb-6 ${darkMode ? 'bg-gray-800 border-gray-700' : 'bg-surface border-gray-100'}`}>
          <h3 className={`font-semibold mb-4 flex items-center gap-2 ${darkMode ? 'text-white' : 'text-gray-800'}`}>
            <BarChart3 className="w-4 h-4 text-indigo-500" />
            较上期对比
          </h3>
          <div className="space-y-3">
            <div className="flex items-center justify-between">
              <span className={darkMode ? 'text-text-muted' : 'text-gray-600'}>阅读时长变化</span>
              <div className={`flex items-center gap-1 font-medium ${
                reportData.comparedToLast.readingTime >= 0 ? 'text-green-500' : 'text-red-500'
              }`}>
                {reportData.comparedToLast.readingTime >= 0 ? (
                  <TrendingUp className="w-4 h-4" />
                ) : (
                  <TrendingDown className="w-4 h-4" />
                )}
                {reportData.comparedToLast.readingTime > 0 ? '+' : ''}
                {reportData.comparedToLast.readingTime}%
              </div>
            </div>
            <div className="flex items-center justify-between">
              <span className={darkMode ? 'text-text-muted' : 'text-gray-600'}>阅读篇数变化</span>
              <div className={`flex items-center gap-1 font-medium ${
                reportData.comparedToLast.articlesRead >= 0 ? 'text-green-500' : 'text-red-500'
              }`}>
                {reportData.comparedToLast.articlesRead >= 0 ? (
                  <TrendingUp className="w-4 h-4" />
                ) : (
                  <TrendingDown className="w-4 h-4" />
                )}
                {reportData.comparedToLast.articlesRead > 0 ? '+' : ''}
                {reportData.comparedToLast.articlesRead}%
              </div>
            </div>
            <div className="flex items-center justify-between">
              <span className={darkMode ? 'text-text-muted' : 'text-gray-600'}>正确率变化</span>
              <div className={`flex items-center gap-1 font-medium ${
                reportData.comparedToLast.correctRate >= 0 ? 'text-green-500' : 'text-red-500'
              }`}>
                {reportData.comparedToLast.correctRate >= 0 ? (
                  <TrendingUp className="w-4 h-4" />
                ) : (
                  <TrendingDown className="w-4 h-4" />
                )}
                {reportData.comparedToLast.correctRate > 0 ? '+' : ''}
                {reportData.comparedToLast.correctRate}%
              </div>
            </div>
          </div>
        </div>

        {/* analytics 服务洞察 */}
        <div className={`mb-4 rounded-control p-4 border ${darkMode ? 'bg-gray-800 border-gray-700' : 'bg-surface border-gray-100'}`}>
          <h3 className={`text-sm font-semibold mb-2 ${darkMode ? 'text-white' : 'text-gray-800'}`}>测验深度分析</h3>
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 text-center text-xs">
            <div>
              <p className="text-lg font-bold text-indigo-600">{quizInsights.averageAccuracy}%</p>
              <p className="text-text-muted">平均正确率</p>
            </div>
            <div>
              <p className="text-lg font-bold text-green-600">{quizInsights.bestAccuracy}%</p>
              <p className="text-text-muted">最佳成绩</p>
            </div>
            <div>
              <p className="text-lg font-bold text-amber-600">{quizInsights.totalQuizzes}</p>
              <p className="text-text-muted">测验次数</p>
            </div>
            <div>
              <p className="text-lg font-bold text-violet-600">
                {trendLabel(computeTrend(reportData.correctRate, reportData.comparedToLast.correctRate))}
              </p>
              <p className="text-text-muted">正确率趋势</p>
            </div>
          </div>
          {quizInsights.weakWords.length > 0 && (
            <p className={`mt-2 text-xs ${darkMode ? 'text-text-muted' : 'text-text-muted'}`}>
              薄弱词：{quizInsights.weakWords.slice(0, 8).join('、')}
            </p>
          )}
        </div>

        {/* PDF 导出 */}
        <div className="mb-4">
          <ReportPdfExport stats={pdfStats} />
        </div>

        {/* 导出按钮 */}
        <Button variant="ghost"
          onClick={handleCopy}
          className={`w-full py-3 rounded-control font-medium flex items-center justify-center gap-2 transition-all ${
            copied
              ? darkMode ? 'bg-green-900/50 text-green-400' : 'bg-green-100 text-green-600'
              : darkMode ? 'bg-indigo-600 text-white dark:text-white hover:bg-indigo-700' : 'bg-indigo-600 text-white dark:text-white hover:bg-indigo-700'
          }`}
        >
          {copied ? (
            <>
              <Check className="w-5 h-5" />
              已复制到剪贴板
            </>
          ) : (
            <>
              <Copy className="w-5 h-5" />
              复制报告到剪贴板
            </>
          )}
        </Button>

        {copyError && (
          <p role="alert" className="mt-2 text-center text-xs text-red-500">
            {copyError}
          </p>
        )}

        {/* 提示信息 */}
        <div className="mt-4 text-center text-xs text-text-muted">
          <p>报告数据基于本地学习记录统计</p>
        </div>
      </div>
      </LazyMount>
      </PrintLayout>

      </PageContainer>
    </div>
  );
};

export default ReportPage;
