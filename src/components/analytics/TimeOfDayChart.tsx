import { useMemo, useCallback } from 'react';
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  Cell,
} from 'recharts';

interface TimeOfDayChartProps {
  data: Array<{ hour: number; minutes: number }>;
}

const HOUR_LABELS = Array.from({ length: 24 }, (_, i) => {
  if (i === 0) return '12a';
  if (i < 12) return `${i}a`;
  if (i === 12) return '12p';
  return `${i - 12}p`;
});

function getBarColor(minutes: number, maxMinutes: number): string {
  if (minutes === 0) return 'var(--border-default)';
  const ratio = minutes / maxMinutes;
  if (ratio > 0.75) return 'var(--chart-green-strong)';
  if (ratio > 0.5) return 'var(--color-success)';
  if (ratio > 0.25) return 'var(--color-success)';
  return 'var(--chart-emerald)';
}

function CustomTooltip({ active, payload }: { active?: boolean; payload?: Array<{ payload: { hour: number; minutes: number } }> }) {
  if (!active || !payload?.length) return null;
  const { hour, minutes } = payload[0].payload;
  const label = HOUR_LABELS[hour] ?? `${hour}:00`;

  return (
    <div className="rounded-lg border border-gray-200 bg-white px-3 py-2 shadow-lg dark:border-gray-600 dark:bg-gray-800">
      <p className="text-xs font-medium text-gray-900 dark:text-white">
        {label}
      </p>
      <p className="text-sm font-bold text-green-600 dark:text-green-400">
        {minutes} min{minutes !== 1 ? 's' : ''}
      </p>
    </div>
  );
}

export default function TimeOfDayChart({ data }: TimeOfDayChartProps) {
  const chartData = useMemo(() => {
    const hoursMap = new Map<number, number>();
    for (let h = 0; h < 24; h++) hoursMap.set(h, 0);
    for (const item of data) {
      if (item.hour >= 0 && item.hour < 24) {
        hoursMap.set(item.hour, (hoursMap.get(item.hour) ?? 0) + item.minutes);
      }
    }
    return Array.from(hoursMap.entries()).map(([hour, minutes]) => ({ hour, minutes }));
  }, [data]);

  const maxMinutes = useMemo(
    () => Math.max(...chartData.map((d) => d.minutes), 1),
    [chartData]
  );

  const peakHour = useMemo(() => {
    let max = 0;
    let hour = 0;
    for (const d of chartData) {
      if (d.minutes > max) {
        max = d.minutes;
        hour = d.hour;
      }
    }
    return { hour, minutes: max };
  }, [chartData]);

  const formatYAxis = useCallback((value: number) => {
    if (value >= 60) return `${Math.floor(value / 60)}h`;
    return `${value}m`;
  }, []);

  return (
    <div className="rounded-control border border-gray-200 bg-white p-4 dark:border-gray-700 dark:bg-gray-800">
      <div className="mb-3 flex items-center justify-between">
        <h3 className="text-sm font-semibold text-gray-900 dark:text-white">
          Study Time by Hour
        </h3>
        {peakHour.minutes > 0 && (
          <span className="text-xs text-text-muted">
            Peak: {HOUR_LABELS[peakHour.hour]} ({peakHour.minutes} min)
          </span>
        )}
      </div>

      <div className="h-64">
        <ResponsiveContainer width="100%" height="100%">
          <BarChart
            data={chartData}
            margin={{ top: 8, right: 8, bottom: 0, left: -8 }}
          >
            <CartesianGrid
              strokeDasharray="3 3"
              stroke="var(--chart-grid)"
              className="dark:stroke-gray-700"
            />
            <XAxis
              dataKey="hour"
              tickFormatter={(h: number) => HOUR_LABELS[h]}
              tick={{ fontSize: 10, fill: 'var(--chart-axis)' }}
              axisLine={{ stroke: 'var(--border-default)' }}
              tickLine={false}
            />
            <YAxis
              tickFormatter={formatYAxis}
              tick={{ fontSize: 10, fill: 'var(--chart-axis)' }}
              axisLine={false}
              tickLine={false}
            />
            <Tooltip content={<CustomTooltip />} cursor={{ fill: 'rgba(0,0,0,0.04)' }} />
            <Bar
              dataKey="minutes"
              radius={[3, 3, 0, 0]}
              maxBarSize={24}
            >
              {chartData.map((entry) => (
                <Cell
                  key={entry.hour}
                  fill={getBarColor(entry.minutes, maxMinutes)}
                />
              ))}
            </Bar>
          </BarChart>
        </ResponsiveContainer>
      </div>
    </div>
  );
}
