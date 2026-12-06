import React from 'react';
import { RadarChart as ReRadarChart, Radar, PolarGrid, PolarAngleAxis, PolarRadiusAxis, ResponsiveContainer, Tooltip, Legend } from 'recharts';
import EmptyState from './EmptyState';
import {
  buildChartLabel,
  chartLegendProps,
  chartTooltipItemStyle,
  chartTooltipLabelStyle,
  chartTooltipStyle,
} from './chartTheme';

interface DataPoint { subject: string; value: number; [key: string]: string | number; }
interface RadarChartProps {
  data: DataPoint[];
  radars: { key: string; color: string; name: string }[];
  title?: string;
  height?: number;
  className?: string;
}

const RadarChart: React.FC<RadarChartProps> = ({ data, radars, title, height = 300, className = '' }) => (
  <div
    className={`w-full rounded-card border border-subtle bg-surface p-4 shadow-e1 ${className}`}
    role="img"
    aria-label={buildChartLabel(title, '雷达图', radars.map((r) => r.name))}
  >
    {title && <h3 className="mb-4 text-lg font-semibold text-text-primary">{title}</h3>}
    {data.length === 0 ? (
      <EmptyState size="sm" title="暂无数据" description="数据加载后会显示在这里" />
    ) : (
      <ResponsiveContainer width="100%" height={height}>
        <ReRadarChart data={data} cx="50%" cy="50%" outerRadius="70%">
          <PolarGrid stroke="var(--border-default)" />
          <PolarAngleAxis dataKey="subject" tick={{ fill: 'var(--text-muted)', fontSize: 12 }} />
          <PolarRadiusAxis tick={{ fill: 'var(--text-muted)', fontSize: 10 }} stroke="var(--border-default)" />
          <Tooltip
            contentStyle={chartTooltipStyle}
            itemStyle={chartTooltipItemStyle}
            labelStyle={chartTooltipLabelStyle}
          />
          <Legend {...chartLegendProps} />
          {radars.map((radar) => (
            <Radar key={radar.key} name={radar.name} dataKey={radar.key} stroke={radar.color} fill={radar.color} fillOpacity={0.2} strokeWidth={2} />
          ))}
        </ReRadarChart>
      </ResponsiveContainer>
    )}
  </div>
);

export default RadarChart;
