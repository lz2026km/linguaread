import React from 'react';
import { BarChart as ReBarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer } from 'recharts';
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
interface BarChartProps {
  data: DataPoint[];
  bars: { key: string; color: string; name: string }[];
  title?: string;
  height?: number;
  horizontal?: boolean;
  className?: string;
}

const BarChart: React.FC<BarChartProps> = ({ data, bars, title, height = 300, horizontal = false, className = '' }) => (
  <div
    className={`w-full rounded-card border border-subtle bg-surface p-4 shadow-e1 ${className}`}
    role="img"
    aria-label={buildChartLabel(title, '柱状图', bars.map((b) => b.name))}
  >
    {title && <h3 className="mb-4 text-lg font-semibold text-text-primary">{title}</h3>}
    {data.length === 0 ? (
      <EmptyState size="sm" title="暂无数据" description="数据加载后会显示在这里" />
    ) : (
      <ResponsiveContainer width="100%" height={height}>
        <ReBarChart data={data} layout={horizontal ? 'vertical' : 'horizontal'} margin={{ top: 5, right: 30, left: 20, bottom: 5 }}>
          <CartesianGrid {...chartGridProps} />
          {horizontal ? (
            <>
              <XAxis type="number" {...chartAxisProps} />
              <YAxis dataKey="name" type="category" width={80} {...chartAxisProps} />
            </>
          ) : (
            <>
              <XAxis dataKey="name" {...chartAxisProps} />
              <YAxis {...chartAxisProps} />
            </>
          )}
          <Tooltip
            contentStyle={chartTooltipStyle}
            itemStyle={chartTooltipItemStyle}
            labelStyle={chartTooltipLabelStyle}
          />
          <Legend {...chartLegendProps} />
          {bars.map((bar) => (
            <Bar key={bar.key} dataKey={bar.key} fill={bar.color} name={bar.name} radius={horizontal ? [0, 4, 4, 0] : [4, 4, 0, 0]} />
          ))}
        </ReBarChart>
      </ResponsiveContainer>
    )}
  </div>
);

export default BarChart;
