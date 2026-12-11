import { useId, useMemo } from 'react';
import { useTranslation } from 'react-i18next';
import '../../i18n';
import {
  AreaChart,
  Area,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  ReferenceLine,
} from 'recharts';

interface LearningVelocityChartProps {
  data: Array<{ week: string; wordsPerWeek: number }>;
}

type Translate = (key: string, options?: Record<string, string | number>) => string;

function CustomTooltip({
  active,
  payload,
  label,
  t,
}: {
  active?: boolean;
  payload?: Array<{ value: number }>;
  label?: string;
  t: Translate;
}) {
  if (!active || !payload?.length) return null;

  return (
    <div className="rounded-lg border border-gray-200 bg-white px-3 py-2 shadow-lg dark:border-gray-600 dark:bg-gray-800">
      <p className="text-xs text-text-muted">{label}</p>
      <p className="text-sm font-bold text-indigo-600 dark:text-indigo-400">
        {payload[0].value.toLocaleString()}{t('analysis.perWeek')}
      </p>
    </div>
  );
}

export default function LearningVelocityChart({ data }: LearningVelocityChartProps) {
  const { t } = useTranslation();
  // Static gradient ids collide when several charts are mounted at once.
  const idPrefix = useId().replace(/:/g, '');
  const velocityGradientId = `${idPrefix}-velocity-gradient`;
  const trendGradientId = `${idPrefix}-trend-gradient`;

  const trendData = useMemo(() => {
    if (data.length < 2) return data;
    const windowSize = Math.min(3, data.length);
    return data.map((point, i) => {
      const windowStart = Math.max(0, i - windowSize + 1);
      const windowSlice = data.slice(windowStart, i + 1);
      const avg = windowSlice.reduce((s, d) => s + d.wordsPerWeek, 0) / windowSlice.length;
      return { ...point, trend: Math.round(avg) };
    });
  }, [data]);

  const stats = useMemo(() => {
    if (data.length === 0) return { avg: 0, max: 0, total: 0, trend: 'stable' as const };
    const total = data.reduce((s, d) => s + d.wordsPerWeek, 0);
    const avg = Math.round(total / data.length);
    const max = Math.max(...data.map((d) => d.wordsPerWeek));
    let trend: 'up' | 'down' | 'stable' = 'stable';
    if (data.length >= 2) {
      const recent = data.slice(-3);
      const earlier = data.slice(0, Math.min(3, data.length));
      const recentAvg = recent.reduce((s, d) => s + d.wordsPerWeek, 0) / recent.length;
      const earlierAvg = earlier.reduce((s, d) => s + d.wordsPerWeek, 0) / earlier.length;
      if (recentAvg > earlierAvg * 1.1) trend = 'up';
      else if (recentAvg < earlierAvg * 0.9) trend = 'down';
    }
    return { avg, max, total, trend };
  }, [data]);

  const domainMax = useMemo(() => {
    const max = Math.max(...data.map((d) => d.wordsPerWeek), stats.avg);
    return Math.ceil(max / 10) * 10 + 10;
  }, [data, stats]);

  const trendArrow = stats.trend === 'up' ? '\u2191' : stats.trend === 'down' ? '\u2193' : '\u2192';
  const trendLabel = stats.trend === 'up'
    ? t('analysis.trendUp')
    : stats.trend === 'down'
      ? t('analysis.trendDown')
      : t('analysis.trendStable');
  const trendColor = stats.trend === 'up' ? 'text-green-600 dark:text-green-400' : stats.trend === 'down' ? 'text-red-500 dark:text-red-400' : 'text-text-muted';

  return (
    <div className="rounded-control border border-gray-200 bg-white p-4 dark:border-gray-700 dark:bg-gray-800">
      <div className="mb-3 flex items-center justify-between">
        <h3 className="text-sm font-semibold text-gray-900 dark:text-white">
          {t('analysis.velocity')}
        </h3>
        <div className="flex items-center gap-3 text-xs text-text-muted">
          <span>{t('analysis.avgShort')}: <strong className="text-gray-900 dark:text-white">{stats.avg}</strong>{t('analysis.perWeek')}</span>
          <span>{t('analysis.total')}: <strong className="text-gray-900 dark:text-white">{stats.total.toLocaleString()}</strong></span>
          <span className={trendColor}>{trendArrow} {trendLabel}</span>
        </div>
      </div>

      <div className="h-56">
        <ResponsiveContainer width="100%" height="100%">
          <AreaChart
            data={trendData}
            margin={{ top: 8, right: 8, bottom: 0, left: -8 }}
          >
            <defs>
              <linearGradient id={velocityGradientId} x1="0" y1="0" x2="0" y2="1">
                <stop offset="5%" stopColor="var(--brand-indigo)" stopOpacity={0.3} />
                <stop offset="95%" stopColor="var(--brand-indigo)" stopOpacity={0.02} />
              </linearGradient>
              <linearGradient id={trendGradientId} x1="0" y1="0" x2="0" y2="1">
                <stop offset="5%" stopColor="var(--color-warning)" stopOpacity={0.15} />
                <stop offset="95%" stopColor="var(--color-warning)" stopOpacity={0.02} />
              </linearGradient>
            </defs>
            <CartesianGrid
              strokeDasharray="3 3"
              stroke="var(--chart-grid)"
              className="dark:stroke-gray-700"
            />
            <XAxis
              dataKey="week"
              tick={{ fontSize: 10, fill: 'var(--chart-axis)' }}
              axisLine={{ stroke: 'var(--border-default)' }}
              tickLine={false}
            />
            <YAxis
              domain={[0, domainMax]}
              tick={{ fontSize: 10, fill: 'var(--chart-axis)' }}
              axisLine={false}
              tickLine={false}
            />
            <Tooltip content={<CustomTooltip t={t} />} />
            <ReferenceLine
              y={stats.avg}
              stroke="var(--border-strong)"
              strokeDasharray="4 4"
              strokeWidth={1}
              label={{
                value: t('analysis.avgReference', { value: stats.avg }),
                position: 'right',
                fontSize: 9,
                fill: 'var(--chart-axis)',
              }}
            />
            {data.length >= 2 && (
              <Area
                type="monotone"
                dataKey="trend"
                stroke="var(--color-warning)"
                strokeWidth={1.5}
                fill={`url(#${trendGradientId})`}
                dot={false}
              />
            )}
            <Area
              type="monotone"
              dataKey="wordsPerWeek"
              stroke="var(--brand-indigo)"
              strokeWidth={2}
              fill={`url(#${velocityGradientId})`}
              dot={{ r: 3, fill: 'var(--brand-indigo)', stroke: 'var(--surface)', strokeWidth: 1.5 }}
              activeDot={{ r: 5, fill: 'var(--brand-indigo)', stroke: 'var(--surface)', strokeWidth: 2 }}
            />
          </AreaChart>
        </ResponsiveContainer>
      </div>

      <div className="mt-2 flex items-center justify-center gap-4 text-2xs text-text-muted">
        <span className="flex items-center gap-1">
          <span className="inline-block h-0.5 w-3 bg-indigo-500" />
          {t('analysis.wordsPerWeek')}
        </span>
        <span className="flex items-center gap-1">
          <span className="inline-block h-0.5 w-3 bg-amber-500" />
          {t('analysis.trend')}
        </span>
      </div>
    </div>
  );
}
