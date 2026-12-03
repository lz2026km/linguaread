import React, { useState, useEffect, useMemo } from 'react';
import { motion } from 'framer-motion';
import {
  BarChart3,
  TrendingUp,
  Search,
  SearchX,
  MousePointerClick,
  Hash,
  Clock,
  RefreshCw,
} from 'lucide-react';
import {
  getSearchAnalyticsSummary,
  type SearchAnalyticsSummary,
} from '../../services/search/searchAnalytics';
import { getTrendingStats } from '../../services/search/trendingSearches';
import {
  getUserInterests,
  getSuggestedTopics,
  getPersonalizationStats,
} from '../../services/search/searchPersonalization';

interface SearchInsightsPageProps {
  isZh?: boolean;
}

function MiniBarChart({
  data,
  maxVal,
  color = 'bg-indigo-500',
}: {
  data: Array<{ label: string; value: number }>;
  maxVal?: number;
  color?: string;
}) {
  const max = maxVal || Math.max(...data.map(d => d.value), 1);

  return (
    <div className="flex items-end gap-1 h-20">
      {data.map((d, i) => (
        <div key={d.label} className="flex-1 flex flex-col items-center gap-1">
          <motion.div
            initial={{ height: 0 }}
            animate={{ height: `${(d.value / max) * 100}%` }}
            transition={{ delay: i * 0.05, duration: 0.3 }}
            className={`w-full min-h-[2px] ${color} rounded-t opacity-80 hover:opacity-100 transition-opacity`}
            title={`${d.label}: ${d.value}`}
          />
        </div>
      ))}
    </div>
  );
}

function StatCard({
  icon: Icon,
  label,
  value,
  sublabel,
  color,
  delay = 0,
}: {
  icon: React.ElementType;
  label: string;
  value: string | number;
  sublabel?: string;
  color: string;
  delay?: number;
}) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay }}
      className="bg-white dark:bg-gray-800 rounded-xl p-4 border border-gray-200 dark:border-gray-700"
    >
      <div className="flex items-center gap-3">
        <div className={`p-2 rounded-lg ${color}`}>
          <Icon className="h-4 w-4 text-white" />
        </div>
        <div>
          <p className="text-xs text-gray-500 dark:text-gray-300">{label}</p>
          <p className="text-lg font-semibold text-gray-900 dark:text-gray-100">{value}</p>
          {sublabel && (
            <p className="text-[10px] text-gray-600 dark:text-gray-300 dark:text-gray-500">{sublabel}</p>
          )}
        </div>
      </div>
    </motion.div>
  );
}

const SearchInsightsPage: React.FC<SearchInsightsPageProps> = ({ isZh = false }) => {
  const [summary, setSummary] = useState<SearchAnalyticsSummary | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    setLoading(true);
    setTimeout(() => {
      setSummary(getSearchAnalyticsSummary());
      setLoading(false);
    }, 300);
  }, []);

  const trendData = useMemo(() => {
    if (!summary) return [];
    return summary.trends.map(t => ({
      label: t.date.slice(5),
      value: t.count,
    }));
  }, [summary]);

  const trendingStats = useMemo(() => getTrendingStats(), []);

  if (loading || !summary) {
    return (
      <div className="flex items-center justify-center py-20">
        <RefreshCw className="h-6 w-6 text-indigo-500 animate-spin" />
      </div>
    );
  }

  const noResultRate = summary.totalSearches > 0
    ? ((summary.noResultQueries.length / summary.uniqueQueries) * 100).toFixed(1)
    : '0';

  const peakHourLabel = `${summary.peakHour}:00`;

  const wordCloudTerms = summary.topQueries.slice(0, 15).map(q => ({
    text: q.query,
    size: Math.max(12, Math.min(28, 12 + q.count * 2)),
    weight: q.count,
  }));

  return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-900">
      <div className="max-w-6xl mx-auto px-4 py-6">
        <div className="flex items-center justify-between mb-6">
          <div>
            <h1 className="text-2xl font-bold text-gray-900 dark:text-gray-100">
              {isZh ? '搜索洞察' : 'Search Insights'}
            </h1>
            <p className="text-sm text-gray-500 dark:text-gray-300 mt-1">
              {isZh ? '搜索数据分析与趋势' : 'Search analytics and trends'}
            </p>
          </div>
        </div>

        <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 mb-6">
          <StatCard
            icon={Search}
            label={isZh ? '总搜索量' : 'Total Searches'}
            value={summary.totalSearches}
            sublabel={`${summary.uniqueQueries} ${isZh ? '个唯一查询' : 'unique queries'}`}
            color="bg-indigo-500"
            delay={0}
          />
          <StatCard
            icon={MousePointerClick}
            label={isZh ? '点击率' : 'Click-through Rate'}
            value={`${(summary.ctr * 100).toFixed(1)}%`}
            sublabel={`${isZh ? '平均位置' : 'Avg position'}: ${summary.averageClickPosition.toFixed(1)}`}
            color="bg-green-500"
            delay={0.05}
          />
          <StatCard
            icon={Hash}
            label={isZh ? '平均结果数' : 'Avg Results/Query'}
            value={summary.averageResultsPerQuery.toFixed(1)}
            color="bg-violet-500"
            delay={0.1}
          />
          <StatCard
            icon={Clock}
            label={isZh ? '高峰时段' : 'Peak Hour'}
            value={peakHourLabel}
            color="bg-orange-500"
            delay={0.15}
          />
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-4 mb-6">
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            className="bg-white dark:bg-gray-800 rounded-xl p-5 border border-gray-200 dark:border-gray-700"
          >
            <div className="flex items-center gap-2 mb-4">
              <TrendingUp className="h-4 w-4 text-indigo-500" />
              <h3 className="text-sm font-medium text-gray-700 dark:text-gray-300">
                {isZh ? '搜索量趋势（30天）' : 'Search Volume (30 days)'}
              </h3>
            </div>
            {trendData.length > 0 ? (
              <MiniBarChart data={trendData} color="bg-indigo-500" />
            ) : (
              <div className="h-20 flex items-center justify-center text-xs text-gray-600 dark:text-gray-300">
                {isZh ? '暂无数据' : 'No data available'}
              </div>
            )}
            <div className="flex justify-between mt-2 text-[10px] text-gray-600 dark:text-gray-300 dark:text-gray-500">
              <span>{trendData[0]?.label || ''}</span>
              <span>{trendData[trendData.length - 1]?.label || ''}</span>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.25 }}
            className="bg-white dark:bg-gray-800 rounded-xl p-5 border border-gray-200 dark:border-gray-700"
          >
            <div className="flex items-center gap-2 mb-4">
              <BarChart3 className="h-4 w-4 text-violet-500" />
              <h3 className="text-sm font-medium text-gray-700 dark:text-gray-300">
                {isZh ? '热门查询' : 'Top Queries'}
              </h3>
            </div>
            <div className="space-y-2">
              {summary.topQueries.slice(0, 5).map((q, i) => (
                <div key={q.query} className="flex items-center gap-2">
                  <span className="text-[10px] text-gray-600 dark:text-gray-300 w-4 text-right">{i + 1}</span>
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center gap-2">
                      <span className="text-sm text-gray-700 dark:text-gray-300 truncate">
                        {q.query}
                      </span>
                      <span className="text-[10px] text-gray-600 dark:text-gray-300 tabular-nums">
                        {q.count}x
                      </span>
                    </div>
                    <div className="w-full h-1 bg-gray-100 dark:bg-gray-700 rounded-full mt-1">
                      <div
                        className="h-full bg-violet-500 rounded-full"
                        style={{
                          width: `${(q.count / (summary.topQueries[0]?.count || 1)) * 100}%`,
                        }}
                      />
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </motion.div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-4 mb-6">
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3 }}
            className="bg-white dark:bg-gray-800 rounded-xl p-5 border border-gray-200 dark:border-gray-700"
          >
            <div className="flex items-center gap-2 mb-3">
              <SearchX className="h-4 w-4 text-red-500" />
              <h3 className="text-sm font-medium text-gray-700 dark:text-gray-300">
                {isZh ? '无结果率' : 'No-Results Rate'}
              </h3>
            </div>
            <div className="text-center">
              <span className="text-3xl font-bold text-red-500">{noResultRate}%</span>
              <p className="text-xs text-gray-600 dark:text-gray-300 mt-1">
                {summary.noResultQueries.length} {isZh ? '个查询无结果' : 'queries with no results'}
              </p>
            </div>
            {summary.noResultQueries.length > 0 && (
              <div className="mt-3 space-y-1">
                {summary.noResultQueries.slice(0, 3).map((q) => (
                  <div
                    key={q}
                    className="text-xs text-gray-500 dark:text-gray-300 truncate px-2 py-1 bg-red-50 dark:bg-red-900/20 rounded"
                  >
                    "{q}"
                  </div>
                ))}
              </div>
            )}
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.35 }}
            className="bg-white dark:bg-gray-800 rounded-xl p-5 border border-gray-200 dark:border-gray-700"
          >
            <div className="flex items-center gap-2 mb-3">
              <TrendingUp className="h-4 w-4 text-green-500" />
              <h3 className="text-sm font-medium text-gray-700 dark:text-gray-300">
                {isZh ? '搜索统计' : 'Search Stats'}
              </h3>
            </div>
            <div className="space-y-3">
              <div className="flex justify-between items-center">
                <span className="text-xs text-gray-500 dark:text-gray-300">
                  {isZh ? '唯一查询数' : 'Unique Queries'}
                </span>
                <span className="text-sm font-medium text-gray-900 dark:text-gray-100">
                  {summary.uniqueQueries}
                </span>
              </div>
              <div className="flex justify-between items-center">
                <span className="text-xs text-gray-500 dark:text-gray-300">
                  {isZh ? '趋势查询数' : 'Trending Queries'}
                </span>
                <span className="text-sm font-medium text-gray-900 dark:text-gray-100">
                  {trendingStats.uniqueQueries}
                </span>
              </div>
              <div className="flex justify-between items-center">
                <span className="text-xs text-gray-500 dark:text-gray-300">
                  {isZh ? '高峰时段' : 'Peak Hour'}
                </span>
                <span className="text-sm font-medium text-gray-900 dark:text-gray-100">
                  {peakHourLabel}
                </span>
              </div>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.4 }}
            className="bg-white dark:bg-gray-800 rounded-xl p-5 border border-gray-200 dark:border-gray-700"
          >
            <div className="flex items-center gap-2 mb-3">
              <BarChart3 className="h-4 w-4 text-orange-500" />
              <h3 className="text-sm font-medium text-gray-700 dark:text-gray-300">
                {isZh ? '搜索词云' : 'Search Word Cloud'}
              </h3>
            </div>
            <div className="flex flex-wrap gap-2 items-center justify-center min-h-[80px]">
              {wordCloudTerms.map((term, i) => (
                <motion.span
                  key={term.text}
                  initial={{ opacity: 0, scale: 0.5 }}
                  animate={{ opacity: 1, scale: 1 }}
                  transition={{ delay: 0.4 + i * 0.03 }}
                  className="cursor-default hover:opacity-80 transition-opacity"
                  style={{
                    fontSize: `${term.size}px`,
                    color: `hsl(${210 + i * 10}, ${50 + term.weight * 5}%, ${40 + term.weight * 3}%)`,
                  }}
                  title={`${term.text}: ${term.weight}`}
                >
                  {term.text}
                </motion.span>
              ))}
              {wordCloudTerms.length === 0 && (
                <span className="text-xs text-gray-600 dark:text-gray-300">
                  {isZh ? '暂无数据' : 'No data'}
                </span>
              )}
            </div>
          </motion.div>
        </div>

        {/* 个性化洞察面板（searchPersonalization） */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.5 }}
          className="mt-6 rounded-2xl border border-gray-100 dark:border-gray-700 bg-white dark:bg-gray-800 p-4"
        >
          <h3 className="text-sm font-semibold text-gray-800 dark:text-white mb-3 flex items-center gap-2">
            <Hash className="w-4 h-4 text-violet-500" />
            {isZh ? '个性化洞察' : 'Personalization Insights'}
          </h3>
          <div className="grid sm:grid-cols-3 gap-3 text-xs">
            <div>
              <p className="font-medium text-gray-700 dark:text-gray-200">{isZh ? '兴趣标签' : 'Interests'}</p>
              <p className="text-gray-500 mt-1">{getUserInterests().slice(0, 8).join(' · ') || (isZh ? '暂无' : 'None')}</p>
            </div>
            <div>
              <p className="font-medium text-gray-700 dark:text-gray-200">{isZh ? '推荐主题' : 'Suggested topics'}</p>
              <p className="text-gray-500 mt-1">{getSuggestedTopics().slice(0, 8).join(' · ') || (isZh ? '暂无' : 'None')}</p>
            </div>
            <div>
              <p className="font-medium text-gray-700 dark:text-gray-200">{isZh ? '画像统计' : 'Profile stats'}</p>
              <p className="text-gray-500 mt-1">{JSON.stringify(getPersonalizationStats()).slice(0, 140)}</p>
            </div>
          </div>
        </motion.div>
      </div>
    </div>
  );
};

export default SearchInsightsPage;
