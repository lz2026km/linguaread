import React from 'react';
import { BarChart as ReBarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer } from 'recharts';

interface DataPoint { name: string; value: number; [key: string]: string | number; }
interface BarChartProps { data: DataPoint[]; bars: { key: string; color: string; name: string }[]; title?: string; height?: number; horizontal?: boolean; }

const BarChart: React.FC<BarChartProps> = ({ data, bars, title, height = 300, horizontal = false }) => (
  <div className="w-full">
    {title && <h3 className="text-lg font-semibold text-gray-800 dark:text-gray-100 mb-4">{title}</h3>}
    <ResponsiveContainer width="100%" height={height}>
      <ReBarChart data={data} layout={horizontal ? 'vertical' : 'horizontal'} margin={{ top: 5, right: 30, left: 20, bottom: 5 }}>
        <CartesianGrid strokeDasharray="3 3" stroke="#e5e7eb" />
        {horizontal ? (
          <><XAxis type="number" stroke="#9ca3af" fontSize={12} /><YAxis dataKey="name" type="category" stroke="#9ca3af" fontSize={12} width={80} /></>
        ) : (
          <><XAxis dataKey="name" stroke="#9ca3af" fontSize={12} /><YAxis stroke="#9ca3af" fontSize={12} /></>
        )}
        <Tooltip contentStyle={{ borderRadius: 8, border: 'none', boxShadow: '0 4px 12px rgba(0,0,0,0.1)' }} />
        <Legend />
        {bars.map((bar) => (
          <Bar key={bar.key} dataKey={bar.key} fill={bar.color} name={bar.name} radius={[4, 4, 0, 0]} />
        ))}
      </ReBarChart>
    </ResponsiveContainer>
  </div>
);

export default BarChart;