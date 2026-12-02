import React from 'react';
import { PieChart as RePieChart, Pie, Cell, Tooltip, Legend, ResponsiveContainer } from 'recharts';
import { colors } from '../../utils/tokens/colors';

interface DataPoint { name: string; value: number; color?: string; }
interface PieChartProps {
  data: DataPoint[];
  title?: string;
  height?: number;
  innerRadius?: number;
  outerRadius?: number;
  className?: string;
}

const DEFAULT_COLORS = [
  colors.primary[600],
  colors.success[500],
  colors.warning[500],
  colors.danger[500],
  colors.secondary[600],
  colors.accent[500],
  colors.primary[400],
  colors.success[400],
];

const tooltipStyle = {
  borderRadius: 12,
  border: '1px solid var(--border-default)',
  boxShadow: 'var(--elevation-2)',
};

const PieChartComponent: React.FC<PieChartProps> = ({ data, title, height = 300, innerRadius = 60, outerRadius = 100, className = '' }) => (
  <div className={`w-full rounded-card surface p-4 shadow-e1 ${className}`} role="img" aria-label={title || '饼图'}>
    {title && <h3 className="text-lg font-semibold text-text-primary mb-4">{title}</h3>}
    <ResponsiveContainer width="100%" height={height}>
      <RePieChart>
        <Pie data={data} cx="50%" cy="50%" innerRadius={innerRadius} outerRadius={outerRadius} dataKey="value" paddingAngle={2} label={({ name, percent }) => `${name} ${(percent * 100).toFixed(0)}%`} labelLine={false}>
          {data.map((entry, index) => (
            <Cell key={index} fill={entry.color || DEFAULT_COLORS[index % DEFAULT_COLORS.length]} />
          ))}
        </Pie>
        <Tooltip formatter={(value: number) => [`${value}`, '']} contentStyle={tooltipStyle} />
        <Legend />
      </RePieChart>
    </ResponsiveContainer>
  </div>
);

export default PieChartComponent;
