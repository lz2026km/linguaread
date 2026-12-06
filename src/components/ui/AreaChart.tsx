import React, { useId } from 'react';
import { AreaChart as ReAreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer } from 'recharts';
import EmptyState from './EmptyState';
import {
  buildChartLabel,
  chartAxisProps,
  chartGridProps,
  chartLegendProps,
  chartTooltipItemStyle,
  chartTooltipLabelStyle,
  chartTooltipStyle,
} from './chartTheme';

interface DataPoint { name: string; value: number; [key: string]: string | number; }
interface AreaChartProps {
  data: DataPoint[];
  areas: { key: string; color: string; name: string }[];
  title?: string;
  height?: number;
  stacked?: boolean;
  className?: string;
}

const AreaChart: React.FC<AreaChartProps> = ({ data, areas, title, height = 300, stacked = false, className = '' }) => {
  const rawId = useId().replace(/[^a-zA-Z0-9_-]/g, '');
  const gradientId = (key: string) => `area-${rawId}-${key}`;

  return (
    <div
      className={`w-full rounded-card border border-subtle bg-surface p-4 shadow-e1 ${className}`}
      role="img"
      aria-label={buildChartLabel(title, '面积图', areas.map((a) => a.name))}
    >
      {title && <h3 className="mb-4 text-lg font-semibold text-text-primary">{title}</h3>}
      {data.length === 0 ? (
        <EmptyState size="sm" title="暂无数据" description="数据加载后会显示在这里" />
      ) : (
        <ResponsiveContainer width="100%" height={height}>
          <ReAreaChart data={data} margin={{ top: 5, right: 30, left: 20, bottom: 5 }}>
            <defs>
              {areas.map((area) => (
                <linearGradient key={area.key} id={gradientId(area.key)} x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor={area.color} stopOpacity={0.8} />
                  <stop offset="95%" stopColor={area.color} stopOpacity={0.1} />
                </linearGradient>
              ))}
            </defs>
            <CartesianGrid {...chartGridProps} />
            <XAxis dataKey="name" {...chartAxisProps} />
            <YAxis {...chartAxisProps} />
            <Tooltip
              contentStyle={chartTooltipStyle}
              itemStyle={chartTooltipItemStyle}
              labelStyle={chartTooltipLabelStyle}
            />
            <Legend {...chartLegendProps} />
            {areas.map((area) => (
              <Area
                key={area.key}
                type="monotone"
                dataKey={area.key}
                stackId={stacked ? '1' : undefined}
                stroke={area.color}
                fill={`url(#${gradientId(area.key)})`}
                name={area.name}
              />
            ))}
          </ReAreaChart>
        </ResponsiveContainer>
      )}
    </div>
  );
};

export default AreaChart;
