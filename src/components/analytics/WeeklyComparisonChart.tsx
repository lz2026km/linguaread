import React, { useMemo } from 'react';
import { useTranslation } from 'react-i18next';
import '../../i18n';
import { motion } from 'framer-motion';
import { BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer, Legend } from 'recharts';
import { ArrowUp, ArrowDown, Minus, BarChart3 } from 'lucide-react';

interface WeekData {
  readingTime: number;
  wordsLearned: number;
  quizzesTaken: number;
}

interface WeeklyComparisonChartProps {
  thisWeek: WeekData;
  lastWeek: WeekData;
}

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
      <div className="bg-gray-900 dark:bg-gray-100 text-white dark:text-gray-900 px-3 py-2 rounded-lg text-xs shadow-lg">
        <p className="font-medium mb-1">{label}</p>
        {payload.map((entry, i) => (
          <p key={i} style={{ color: entry.color }}>
            {entry.name}: {entry.value}
          </p>
        ))}
      </div>
    );
  }
  return null;
};

function getChangeIndicator(current: number, previous: number) {
  if (previous === 0) return <Minus className="w-3 h-3 text-text-muted" />;
  const pct = Math.round(((current - previous) / previous) * 100);
  if (pct > 0)
    return (
      <span className="flex items-center gap-0.5 text-green-600 dark:text-green-400">
        <ArrowUp className="w-3 h-3" />
        {pct}%
      </span>
    );
  if (pct < 0)
    return (
      <span className="flex items-center gap-0.5 text-red-500 dark:text-red-400">
        <ArrowDown className="w-3 h-3" />
        {Math.abs(pct)}%
      </span>
    );
  return <Minus className="w-3 h-3 text-text-muted" />;
}

export default function WeeklyComparisonChart({ thisWeek, lastWeek }: WeeklyComparisonChartProps) {
  const { t } = useTranslation();
  const chartData = useMemo(
    () => [
      { name: t('analysis.readingMinutes'), thisWeek: thisWeek.readingTime, lastWeek: lastWeek.readingTime },
      { name: t('analysis.words'), thisWeek: thisWeek.wordsLearned, lastWeek: lastWeek.wordsLearned },
      { name: t('analysis.quizzes'), thisWeek: thisWeek.quizzesTaken, lastWeek: lastWeek.quizzesTaken },
    ],
    [thisWeek, lastWeek, t]
  );

  return (
    <motion.div
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      className="rounded-control border border-gray-200 bg-white p-4 dark:border-gray-700 dark:bg-gray-800"
    >
      <div className="flex items-center gap-2 mb-4">
        <BarChart3 className="w-4 h-4 text-indigo-500" />
        <h3 className="text-sm font-semibold text-gray-900 dark:text-white">
          {t('analysis.weeklyComparison')}
        </h3>
      </div>

      {/* Summary Cards */}
      <div className="grid grid-cols-3 gap-3 mb-4">
        <div className="p-2.5 rounded-lg bg-indigo-50 dark:bg-indigo-900/20">
          <p className="text-2xs font-medium text-indigo-600 dark:text-indigo-400 mb-1">
            {t('analysis.readingTime')}
          </p>
          <p className="text-sm font-bold text-indigo-700 dark:text-indigo-300">
            {thisWeek.readingTime}m
          </p>
          <div className="mt-1">{getChangeIndicator(thisWeek.readingTime, lastWeek.readingTime)}</div>
        </div>
        <div className="p-2.5 rounded-lg bg-green-50 dark:bg-green-900/20">
          <p className="text-2xs font-medium text-green-600 dark:text-green-400 mb-1">
            {t('analysis.wordsLearned')}
          </p>
          <p className="text-sm font-bold text-green-700 dark:text-green-300">
            {thisWeek.wordsLearned}
          </p>
          <div className="mt-1">{getChangeIndicator(thisWeek.wordsLearned, lastWeek.wordsLearned)}</div>
        </div>
        <div className="p-2.5 rounded-lg bg-violet-50 dark:bg-violet-900/20">
          <p className="text-2xs font-medium text-violet-600 dark:text-violet-400 mb-1">
            {t('analysis.quizzes')}
          </p>
          <p className="text-sm font-bold text-violet-700 dark:text-violet-300">
            {thisWeek.quizzesTaken}
          </p>
          <div className="mt-1">{getChangeIndicator(thisWeek.quizzesTaken, lastWeek.quizzesTaken)}</div>
        </div>
      </div>

      {/* Chart */}
      <div className="h-48">
        <ResponsiveContainer width="100%" height="100%">
          <BarChart data={chartData} margin={{ top: 5, right: 5, left: -20, bottom: 5 }}>
            <XAxis
              dataKey="name"
              tick={{ fontSize: 10, fill: 'var(--chart-axis)' }}
              tickLine={false}
              axisLine={false}
            />
            <YAxis
              tick={{ fontSize: 10, fill: 'var(--chart-axis)' }}
              tickLine={false}
              axisLine={false}
            />
            <Tooltip content={<CustomTooltip />} />
            <Legend
              wrapperStyle={{ fontSize: 11 }}
              iconType="circle"
              iconSize={8}
            />
            <Bar
              dataKey="lastWeek"
              name={t('analysis.lastWeek')}
              fill="var(--border-strong)"
              radius={[4, 4, 0, 0]}
              maxBarSize={24}
            />
            <Bar
              dataKey="thisWeek"
              name={t('analysis.thisWeek')}
              fill="var(--chart-indigo)"
              radius={[4, 4, 0, 0]}
              maxBarSize={24}
            />
          </BarChart>
        </ResponsiveContainer>
      </div>
    </motion.div>
  );
}
