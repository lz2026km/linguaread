import React, { useState, useEffect, useMemo } from 'react';
import { useTranslation } from 'react-i18next';
import { motion } from 'framer-motion';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, LineChart, Line, PieChart, Pie, Cell } from 'recharts';
import { TrendingUp, Search, MousePointer, Clock, AlertCircle } from 'lucide-react';
import { getSearchAnalyticsSummary, type SearchAnalyticsSummary } from '../../services/search/searchAnalytics';

const COLORS = [
  'var(--chart-indigo)',
  'var(--chart-emerald)',
  'var(--chart-yellow)',
  'var(--chart-red-strong)',
  'var(--brand-violet)',
  'var(--chart-pink)',
  'var(--chart-cyan)',
  'var(--chart-orange)',
];

const SearchAnalyticsDashboard: React.FC = () => {
  const { i18n } = useTranslation();
  const isZh = i18n.language.startsWith('zh');
  const [analytics, setAnalytics] = useState<SearchAnalyticsSummary | null>(null);

  useEffect(() => {
    setAnalytics(getSearchAnalyticsSummary());
  }, []);

  const stats = useMemo(() => {
    if (!analytics) return [];
    return [
      { label: isZh ? '总搜索量' : 'Total Searches', value: analytics.totalSearches, icon: Search, color: 'blue' },
      { label: isZh ? '独立查询' : 'Unique Queries', value: analytics.uniqueQueries, icon: TrendingUp, color: 'green' },
      { label: isZh ? '点击率' : 'Click Rate', value: `${(analytics.ctr * 100).toFixed(1)}%`, icon: MousePointer, color: 'purple' },
      { label: isZh ? '平均位置' : 'Avg Position', value: analytics.averageClickPosition.toFixed(1), icon: Clock, color: 'orange' },
    ];
  }, [analytics, isZh]);

  const barChartData = useMemo(() => {
    if (!analytics) return [];
    return analytics.topQueries.slice(0, 8).map(q => ({
      name: q.query.length > 12 ? q.query.slice(0, 12) + '...' : q.query,
      count: q.count,
    }));
  }, [analytics]);

  const trendData = useMemo(() => {
    if (!analytics) return [];
    return analytics.trends.slice(-14);
  }, [analytics]);

  const pieData = useMemo(() => {
    if (!analytics) return [];
    const queries = analytics.topQueries.slice(0, 6);
    const total = queries.reduce((s, q) => s + q.count, 0);
    return queries.map(q => ({
      name: q.query,
      value: q.count,
      percentage: total > 0 ? ((q.count / total) * 100).toFixed(1) : '0',
    }));
  }, [analytics]);

  if (!analytics) {
    return (
      <div className="min-h-screen bg-gray-50 dark:bg-gray-900 flex items-center justify-center">
        <div className="text-gray-500 dark:text-gray-300">
          {isZh ? '加载中...' : 'Loading...'}
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-900 p-6">
      <div className="max-w-6xl mx-auto">
        <h1 className="text-2xl font-bold text-gray-900 dark:text-gray-100 mb-6">
          {isZh ? '搜索分析' : 'Search Analytics'}
        </h1>

        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
          {stats.map((stat, i) => (
            <motion.div
              key={stat.label}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.1 }}
              className="bg-white dark:bg-gray-800 rounded-xl p-5 border border-gray-200 dark:border-gray-700"
            >
              <div className="flex items-center gap-3 mb-2">
                <stat.icon className={`h-5 w-5 text-${stat.color}-500`} />
                <span className="text-sm text-gray-500 dark:text-gray-300">{stat.label}</span>
              </div>
              <p className="text-2xl font-bold text-gray-900 dark:text-gray-100">{stat.value}</p>
            </motion.div>
          ))}
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3 }}
            className="bg-white dark:bg-gray-800 rounded-xl p-5 border border-gray-200 dark:border-gray-700"
          >
            <h3 className="text-lg font-semibold text-gray-900 dark:text-gray-100 mb-4">
              {isZh ? '热门查询' : 'Top Queries'}
            </h3>
            <ResponsiveContainer width="100%" height={300}>
              <BarChart data={barChartData}>
                <CartesianGrid strokeDasharray="3 3" stroke="var(--chart-grid)" />
                <XAxis dataKey="name" tick={{ fontSize: 12 }} />
                <YAxis tick={{ fontSize: 12 }} />
                <Tooltip
                  contentStyle={{ backgroundColor: 'var(--surface)', border: 'none', borderRadius: '8px' }}
                  labelStyle={{ color: 'var(--text-primary)' }}
                  itemStyle={{ color: 'var(--chart-indigo-soft)' }}
                />
                <Bar dataKey="count" fill="var(--chart-indigo)" radius={[4, 4, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.4 }}
            className="bg-white dark:bg-gray-800 rounded-xl p-5 border border-gray-200 dark:border-gray-700"
          >
            <h3 className="text-lg font-semibold text-gray-900 dark:text-gray-100 mb-4">
              {isZh ? '搜索趋势' : 'Search Trends'}
            </h3>
            <ResponsiveContainer width="100%" height={300}>
              <LineChart data={trendData}>
                <CartesianGrid strokeDasharray="3 3" stroke="var(--chart-grid)" />
                <XAxis dataKey="date" tick={{ fontSize: 10 }} tickFormatter={v => v.slice(5)} />
                <YAxis tick={{ fontSize: 12 }} />
                <Tooltip
                  contentStyle={{ backgroundColor: 'var(--surface)', border: 'none', borderRadius: '8px' }}
                  labelStyle={{ color: 'var(--text-primary)' }}
                />
                <Line type="monotone" dataKey="count" stroke="var(--chart-emerald)" strokeWidth={2} dot={false} />
              </LineChart>
            </ResponsiveContainer>
          </motion.div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.5 }}
            className="bg-white dark:bg-gray-800 rounded-xl p-5 border border-gray-200 dark:border-gray-700"
          >
            <h3 className="text-lg font-semibold text-gray-900 dark:text-gray-100 mb-4">
              {isZh ? '查询分布' : 'Query Distribution'}
            </h3>
            <ResponsiveContainer width="100%" height={300}>
              <PieChart>
                <Pie
                  data={pieData}
                  cx="50%"
                  cy="50%"
                  innerRadius={60}
                  outerRadius={100}
                  paddingAngle={3}
                  dataKey="value"
                >
                  {pieData.map((entry, index) => (
                    <Cell key={entry.name ?? index} fill={COLORS[index % COLORS.length]} />
                  ))}
                </Pie>
                <Tooltip
                  contentStyle={{ backgroundColor: 'var(--surface)', border: 'none', borderRadius: '8px' }}
                  labelStyle={{ color: 'var(--text-primary)' }}
                />
              </PieChart>
            </ResponsiveContainer>
            <div className="flex flex-wrap gap-2 mt-2 justify-center">
              {pieData.map((item, index) => (
                <div key={item.name ?? index} className="flex items-center gap-1 text-xs text-gray-600 dark:text-gray-300">
                  <span className="w-2 h-2 rounded-full" style={{ backgroundColor: COLORS[index % COLORS.length] }} />
                  {item.name}
                </div>
              ))}
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.6 }}
            className="bg-white dark:bg-gray-800 rounded-xl p-5 border border-gray-200 dark:border-gray-700"
          >
            <h3 className="text-lg font-semibold text-gray-900 dark:text-gray-100 mb-4 flex items-center gap-2">
              <AlertCircle className="h-5 w-5 text-yellow-500" />
              {isZh ? '无结果查询' : 'No Result Queries'}
            </h3>
            {analytics.noResultQueries.length === 0 ? (
              <p className="text-gray-500 dark:text-gray-300 text-center py-8">
                {isZh ? '暂无无结果查询' : 'No queries without results'}
              </p>
            ) : (
              <div className="space-y-2">
                {analytics.noResultQueries.map((query, index) => (
                  <div
                    key={`${query}-${index}`}
                    className="flex items-center gap-3 px-3 py-2 bg-gray-50 dark:bg-gray-700/50 rounded-lg"
                  >
                    <AlertCircle className="h-4 w-4 text-yellow-500 flex-shrink-0" />
                    <span className="text-gray-700 dark:text-gray-300 truncate">{query}</span>
                  </div>
                ))}
              </div>
            )}
          </motion.div>
        </div>
      </div>
    </div>
  );
};

export default SearchAnalyticsDashboard;
