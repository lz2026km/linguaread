import React from 'react';
import { BarChart as ReBarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer } from 'recharts';

interface DataPoint { name: string; value: number; [key: string]: string | number; }
interface BarChartProps {
  data: DataPoint[];
  bars: { key: string; color: string; name: string }[];
  title?: string;
  height?: number;
  horizontal?: boolean;
  className?: string;
}

const tooltipStyle = {
  borderRadius: 12,
  border: '1px solid var(--border-default)',
  boxShadow: 'var(--elevation-2)',
};

const BarChart: React.FC<BarChartProps> = ({ data, bars, title, height = 300, horizontal = false, className = '' }) => (
  <div className={`w-full rounded-card surface p-4 shadow-e1 ${className}`} role="img" aria-label={title || '柱状图'}>
    {title && <h3 className="text-lg font-semibold text-text-primary mb-4">{title}</h3>}
    <ResponsiveContainer width="100%" height={height}>
      <ReBarChart data={data} layout={horizontal ? 'vertical' : 'horizontal'} margin={{ top: 5, right: 30, left: 20, bottom: 5 }}>
        <CartesianGrid strokeDasharray="3 3" stroke="var(--border-default)" />
        {horizontal ? (
          <><XAxis type="number" stroke="var(--text-muted)" fontSize={12} /><YAxis dataKey="name" type="category" stroke="var(--text-muted)" fontSize={12} width={80} /></>
        ) : (
          <><XAxis dataKey="name" stroke="var(--text-muted)" fontSize={12} /><YAxis stroke="var(--text-muted)" fontSize={12} /></>
        )}
        <Tooltip contentStyle={tooltipStyle} />
        <Legend />
        {bars.map((bar) => (
          <Bar key={bar.key} dataKey={bar.key} fill={bar.color} name={bar.name} radius={[4, 4, 0, 0]} />
        ))}
      </ReBarChart>
    </ResponsiveContainer>
  </div>
);

export default BarChart;
