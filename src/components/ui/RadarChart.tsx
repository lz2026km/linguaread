import React from 'react';
import { RadarChart as ReRadarChart, Radar, PolarGrid, PolarAngleAxis, PolarRadiusAxis, ResponsiveContainer, Tooltip, Legend } from 'recharts';

interface DataPoint { subject: string; value: number; [key: string]: string | number; }
interface RadarChartProps { data: DataPoint[]; radars: { key: string; color: string; name: string }[]; title?: string; height?: number; }

const RadarChart: React.FC<RadarChartProps> = ({ data, radars, title, height = 300 }) => (
  <div className="w-full">
    {title && <h3 className="text-lg font-semibold text-gray-800 dark:text-gray-100 mb-4">{title}</h3>}
    <ResponsiveContainer width="100%" height={height}>
      <ReRadarChart data={data} cx="50%" cy="50%" outerRadius="70%">
        <PolarGrid stroke="#e5e7eb" />
        <PolarAngleAxis dataKey="subject" stroke="#9ca3af" fontSize={12} />
        <PolarRadiusAxis stroke="#d1d5db" fontSize={10} />
        <Tooltip contentStyle={{ borderRadius: 8, border: 'none', boxShadow: '0 4px 12px rgba(0,0,0,0.1)' }} />
        <Legend />
        {radars.map((radar) => (
          <Radar key={radar.key} name={radar.name} dataKey={radar.key} stroke={radar.color} fill={radar.color} fillOpacity={0.2} strokeWidth={2} />
        ))}
      </ReRadarChart>
    </ResponsiveContainer>
  </div>
);

export default RadarChart;