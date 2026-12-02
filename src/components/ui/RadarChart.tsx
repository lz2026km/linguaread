import React from 'react';
import { RadarChart as ReRadarChart, Radar, PolarGrid, PolarAngleAxis, PolarRadiusAxis, ResponsiveContainer, Tooltip, Legend } from 'recharts';

interface DataPoint { subject: string; value: number; [key: string]: string | number; }
interface RadarChartProps {
  data: DataPoint[];
  radars: { key: string; color: string; name: string }[];
  title?: string;
  height?: number;
  className?: string;
}

const tooltipStyle = {
  borderRadius: 12,
  border: '1px solid var(--border-default)',
  boxShadow: 'var(--elevation-2)',
};

const RadarChart: React.FC<RadarChartProps> = ({ data, radars, title, height = 300, className = '' }) => (
  <div className={`w-full rounded-card surface p-4 shadow-e1 ${className}`} role="img" aria-label={title || '雷达图'}>
    {title && <h3 className="text-lg font-semibold text-text-primary mb-4">{title}</h3>}
    <ResponsiveContainer width="100%" height={height}>
      <ReRadarChart data={data} cx="50%" cy="50%" outerRadius="70%">
        <PolarGrid stroke="var(--border-default)" />
        <PolarAngleAxis dataKey="subject" stroke="var(--text-muted)" fontSize={12} />
        <PolarRadiusAxis stroke="var(--border-default)" fontSize={10} />
        <Tooltip contentStyle={tooltipStyle} />
        <Legend />
        {radars.map((radar) => (
          <Radar key={radar.key} name={radar.name} dataKey={radar.key} stroke={radar.color} fill={radar.color} fillOpacity={0.2} strokeWidth={2} />
        ))}
      </ReRadarChart>
    </ResponsiveContainer>
  </div>
);

export default RadarChart;
