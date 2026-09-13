import React from 'react';
import { AreaChart as ReAreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer } from 'recharts';

interface DataPoint { name: string; value: number; [key: string]: string | number; }
interface AreaChartProps { data: DataPoint[]; areas: { key: string; color: string; name: string }[]; title?: string; height?: number; stacked?: boolean; }

const AreaChart: React.FC<AreaChartProps> = ({ data, areas, title, height = 300, stacked = false }) => (
  <div className="w-full">
    {title && <h3 className="text-lg font-semibold text-gray-800 dark:text-gray-100 mb-4">{title}</h3>}
    <ResponsiveContainer width="100%" height={height}>
      <ReAreaChart data={data} margin={{ top: 5, right: 30, left: 20, bottom: 5 }}>
        <defs>
          {areas.map((area) => (
            <linearGradient key={area.key} id={`grad-${area.key}`} x1="0" y1="0" x2="0" y2="1">
              <stop offset="5%" stopColor={area.color} stopOpacity={0.8} />
              <stop offset="95%" stopColor={area.color} stopOpacity={0.1} />
            </linearGradient>
          ))}
        </defs>
        <CartesianGrid strokeDasharray="3 3" stroke="#e5e7eb" />
        <XAxis dataKey="name" stroke="#9ca3af" fontSize={12} />
        <YAxis stroke="#9ca3af" fontSize={12} />
        <Tooltip contentStyle={{ borderRadius: 8, border: 'none', boxShadow: '0 4px 12px rgba(0,0,0,0.1)' }} />
        <Legend />
        {areas.map((area) => (
          <Area key={area.key} type="monotone" dataKey={area.key} stackId={stacked ? '1' : undefined} stroke={area.color} fill={`url(#grad-${area.key})`} name={area.name} />
        ))}
      </ReAreaChart>
    </ResponsiveContainer>
  </div>
);

export default AreaChart;