import React from 'react';
import { LineChart as ReLineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer } from 'recharts';

interface DataPoint { name: string; value: number; [key: string]: string | number; }
interface LineChartProps {
  data: DataPoint[];
  lines: { key: string; color: string; name: string }[];
  title?: string;
  height?: number;
  className?: string;
}

const tooltipStyle = {
  borderRadius: 12,
  border: '1px solid var(--border-default)',
  boxShadow: 'var(--elevation-2)',
};

const LineChart: React.FC<LineChartProps> = ({ data, lines, title, height = 300, className = '' }) => (
  <div className={`w-full rounded-card surface p-4 shadow-e1 ${className}`} role="img" aria-label={title || '折线图'}>
    {title && <h3 className="text-lg font-semibold text-text-primary mb-4">{title}</h3>}
    <ResponsiveContainer width="100%" height={height}>
      <ReLineChart data={data} margin={{ top: 5, right: 30, left: 20, bottom: 5 }}>
        <CartesianGrid strokeDasharray="3 3" stroke="var(--border-default)" />
        <XAxis dataKey="name" stroke="var(--text-muted)" fontSize={12} />
        <YAxis stroke="var(--text-muted)" fontSize={12} />
        <Tooltip contentStyle={tooltipStyle} />
        <Legend />
        {lines.map((line) => (
          <Line key={line.key} type="monotone" dataKey={line.key} stroke={line.color} strokeWidth={2} name={line.name} dot={{ r: 4 }} activeDot={{ r: 6 }} />
        ))}
      </ReLineChart>
    </ResponsiveContainer>
  </div>
);

export default LineChart;
