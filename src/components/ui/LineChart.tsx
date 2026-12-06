import React from 'react';
import { LineChart as ReLineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer } from 'recharts';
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
interface LineChartProps {
  data: DataPoint[];
  lines: { key: string; color: string; name: string }[];
  title?: string;
  height?: number;
  className?: string;
}

const LineChart: React.FC<LineChartProps> = ({ data, lines, title, height = 300, className = '' }) => (
  <div
    className={`w-full rounded-card border border-subtle bg-surface p-4 shadow-e1 ${className}`}
    role="img"
    aria-label={buildChartLabel(title, '折线图', lines.map((l) => l.name))}
  >
    {title && <h3 className="mb-4 text-lg font-semibold text-text-primary">{title}</h3>}
    {data.length === 0 ? (
      <EmptyState size="sm" title="暂无数据" description="数据加载后会显示在这里" />
    ) : (
      <ResponsiveContainer width="100%" height={height}>
        <ReLineChart data={data} margin={{ top: 5, right: 30, left: 20, bottom: 5 }}>
          <CartesianGrid {...chartGridProps} />
          <XAxis dataKey="name" {...chartAxisProps} />
          <YAxis {...chartAxisProps} />
          <Tooltip
            contentStyle={chartTooltipStyle}
            itemStyle={chartTooltipItemStyle}
            labelStyle={chartTooltipLabelStyle}
          />
          <Legend {...chartLegendProps} />
          {lines.map((line) => (
            <Line
              key={line.key}
              type="monotone"
              dataKey={line.key}
              stroke={line.color}
              strokeWidth={2}
              name={line.name}
              dot={{ r: 4 }}
              activeDot={{ r: 6 }}
            />
          ))}
        </ReLineChart>
      </ResponsiveContainer>
    )}
  </div>
);

export default LineChart;
