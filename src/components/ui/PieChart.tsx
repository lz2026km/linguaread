import React from 'react';
import { PieChart as RePieChart, Pie, Cell, Tooltip, Legend, ResponsiveContainer } from 'recharts';

interface DataPoint { name: string; value: number; color?: string; }
interface PieChartProps { data: DataPoint[]; title?: string; height?: number; innerRadius?: number; outerRadius?: number; }

const DEFAULT_COLORS = ['#4f46e5', '#10b981', '#f59e0b', '#ef4444', '#7c3aed', '#ec4899', '#06b6d4', '#84cc16'];

const PieChartComponent: React.FC<PieChartProps> = ({ data, title, height = 300, innerRadius = 60, outerRadius = 100 }) => (
  <div className="w-full">
    {title && <h3 className="text-lg font-semibold text-gray-800 dark:text-gray-100 mb-4">{title}</h3>}
    <ResponsiveContainer width="100%" height={height}>
      <RePieChart>
        <Pie data={data} cx="50%" cy="50%" innerRadius={innerRadius} outerRadius={outerRadius} dataKey="value" paddingAngle={2} label={({ name, percent }) => `${name} ${(percent * 100).toFixed(0)}%`} labelLine={false}>
          {data.map((entry, index) => (
            <Cell key={index} fill={entry.color || DEFAULT_COLORS[index % DEFAULT_COLORS.length]} />
          ))}
        </Pie>
        <Tooltip formatter={(value: number) => [`${value}`, '']} contentStyle={{ borderRadius: 8, border: 'none', boxShadow: '0 4px 12px rgba(0,0,0,0.1)' }} />
        <Legend />
      </RePieChart>
    </ResponsiveContainer>
  </div>
);

export default PieChartComponent;