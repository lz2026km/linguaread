import { useMemo } from 'react';
import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ReferenceLine,
  ResponsiveContainer,
  DotProps,
} from 'recharts';

interface RetentionCurveProps {
  data: Array<{ day: number; retentionRate: number }>;
}

const RETENTION_TARGET = 80;

function CustomDot(props: DotProps & { payload?: { day: number; retentionRate: number } }) {
  const { cx, cy, payload } = props;
  if (!cx || !cy || !payload) return null;
  const isAboveTarget = payload.retentionRate >= RETENTION_TARGET;

  return (
    <g>
      <circle
        cx={cx}
        cy={cy}
        r={5}
        fill={isAboveTarget ? 'var(--chart-green-strong)' : 'var(--color-warning)'}
        stroke="var(--surface)"
        strokeWidth={2}
      />
      <text
        x={cx}
        y={cy - 10}
        textAnchor="middle"
        className="fill-gray-600 dark:fill-gray-300"
        fontSize={10}
        fontWeight={600}
      >
        {payload.retentionRate}%
      </text>
    </g>
  );
}

function CustomTooltip({ active, payload }: { active?: boolean; payload?: Array<{ payload: { day: number; retentionRate: number } }> }) {
  if (!active || !payload?.length) return null;
  const { day, retentionRate } = payload[0].payload;
  const isAbove = retentionRate >= RETENTION_TARGET;

  return (
    <div className="rounded-lg border border-gray-200 bg-white px-3 py-2 shadow-lg dark:border-gray-600 dark:bg-gray-800">
      <p className="text-xs text-text-muted">
        Day {day}
      </p>
      <p className={`text-sm font-bold ${isAbove ? 'text-green-600 dark:text-green-400' : 'text-amber-600 dark:text-amber-400'}`}>
        {retentionRate}% retained
      </p>
    </div>
  );
}

export default function RetentionCurve({ data }: RetentionCurveProps) {
  const sortedData = useMemo(
    () => [...data].sort((a, b) => a.day - b.day),
    [data]
  );

  const averageRetention = useMemo(() => {
    if (sortedData.length === 0) return 0;
    const sum = sortedData.reduce((s, d) => s + d.retentionRate, 0);
    return Math.round(sum / sortedData.length);
  }, [sortedData]);

  const pointsAboveTarget = useMemo(
    () => sortedData.filter((d) => d.retentionRate >= RETENTION_TARGET).length,
    [sortedData]
  );

  const domainMax = useMemo(() => {
    const max = Math.max(...sortedData.map((d) => d.retentionRate), RETENTION_TARGET);
    return Math.min(100, Math.ceil(max / 10) * 10 + 5);
  }, [sortedData]);

  return (
    <div className="rounded-control border border-gray-200 bg-white p-4 dark:border-gray-700 dark:bg-gray-800">
      <div className="mb-3 flex items-center justify-between">
        <h3 className="text-sm font-semibold text-gray-900 dark:text-white">
          Word Retention Curve
        </h3>
        <div className="flex items-center gap-3">
          <span className="flex items-center gap-1 text-xs text-text-muted">
            <span className="inline-block h-2 w-2 rounded-full bg-amber-500" />
            Below target
          </span>
          <span className="flex items-center gap-1 text-xs text-text-muted">
            <span className="inline-block h-2 w-2 rounded-full bg-green-500" />
            Above target
          </span>
        </div>
      </div>

      <div className="mb-2 flex items-center gap-4 text-xs text-text-muted">
        <span>Avg: <strong className="text-gray-900 dark:text-white">{averageRetention}%</strong></span>
        <span>{pointsAboveTarget}/{sortedData.length} above {RETENTION_TARGET}%</span>
      </div>

      <div className="h-64">
        <ResponsiveContainer width="100%" height="100%">
          <LineChart
            data={sortedData}
            margin={{ top: 20, right: 16, bottom: 0, left: -8 }}
          >
            <CartesianGrid
              strokeDasharray="3 3"
              stroke="var(--chart-grid)"
              className="dark:stroke-gray-700"
            />
            <XAxis
              dataKey="day"
              tickFormatter={(d: number) => `D${d}`}
              tick={{ fontSize: 10, fill: 'var(--chart-axis)' }}
              axisLine={{ stroke: 'var(--border-default)' }}
              tickLine={false}
              label={{
                value: 'Days since first encounter',
                position: 'insideBottom',
                offset: -4,
                fontSize: 10,
                fill: 'var(--chart-axis)',
              }}
            />
            <YAxis
              domain={[0, domainMax]}
              tickFormatter={(v: number) => `${v}%`}
              tick={{ fontSize: 10, fill: 'var(--chart-axis)' }}
              axisLine={false}
              tickLine={false}
            />
            <Tooltip content={<CustomTooltip />} />
            <ReferenceLine
              y={RETENTION_TARGET}
              stroke="var(--color-danger)"
              strokeDasharray="6 4"
              strokeWidth={1.5}
              label={{
                value: `${RETENTION_TARGET}% Target`,
                position: 'right',
                fontSize: 10,
                fill: 'var(--color-danger)',
              }}
            />
            <Line
              type="monotone"
              dataKey="retentionRate"
              stroke="var(--chart-green-strong)"
              strokeWidth={2.5}
              dot={<CustomDot />}
              activeDot={{ r: 7, fill: 'var(--chart-green-strong)', stroke: 'var(--surface)', strokeWidth: 2 }}
            />
          </LineChart>
        </ResponsiveContainer>
      </div>
    </div>
  );
}
