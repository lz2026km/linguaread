import React, { useMemo } from 'react';
import { motion } from 'framer-motion';
import { BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer, Cell } from 'recharts';
import { TrendingUp } from 'lucide-react';
import { useTranslation } from 'react-i18next';

interface XpEntry {
  date: string;
  amount: number;
}

interface XpHistoryChartProps {
  history: XpEntry[];
}

function getLast30DaysData(history: XpEntry[]) {
  const days: { date: string; amount: number; label: string }[] = [];
  const now = new Date();

  for (let i = 29; i >= 0; i--) {
    const d = new Date(now);
    d.setDate(d.getDate() - i);
    const dateStr = d.toISOString().split('T')[0];
    const label = `${d.getMonth() + 1}/${d.getDate()}`;
    days.push({ date: dateStr, amount: 0, label });
  }

  for (const entry of history) {
    const entryDate = entry.date.split('T')[0];
    const day = days.find((d) => d.date === entryDate);
    if (day) {
      day.amount += entry.amount;
    }
  }

  return days;
}

interface TooltipEntry {
  value: string | number;
  payload: { label: string };
}

const CustomTooltip = ({ active, payload }: { active?: boolean; payload?: TooltipEntry[] }) => {
  if (active && payload && payload.length) {
    return (
      <div className="bg-gray-900 dark:bg-gray-100 text-white dark:text-gray-900 px-3 py-2 rounded-lg text-xs shadow-lg">
        <p className="font-medium">{payload[0].payload.label}</p>
        <p className="text-green-400 dark:text-green-600">+{payload[0].value} XP</p>
      </div>
    );
  }
  return null;
};

export default function XpHistoryChart({ history }: XpHistoryChartProps) {
  const { t } = useTranslation();
  const data = useMemo(() => getLast30DaysData(history), [history]);
  const totalXp = useMemo(() => history.reduce((sum, e) => sum + e.amount, 0), [history]);

  return (
    <motion.div
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      className="rounded-control border border-gray-200 bg-white p-4 dark:border-gray-700 dark:bg-gray-800"
    >
      <div className="flex items-center justify-between mb-4">
        <div className="flex items-center gap-2">
          <TrendingUp className="w-4 h-4 text-green-500" />
          <h3 className="text-sm font-semibold text-gray-900 dark:text-white">{t('miscUi.xpHistory', 'XP History')}</h3>
        </div>
        <span className="text-xs font-medium text-green-600 dark:text-green-400">
          {t('miscUi.totalXp', { xp: totalXp.toLocaleString(), defaultValue: 'Total: {{xp}} XP' })}
        </span>
      </div>

      <div className="h-48">
        <ResponsiveContainer width="100%" height="100%">
          <BarChart data={data} margin={{ top: 5, right: 5, left: -20, bottom: 5 }}>
            <XAxis
              dataKey="label"
              tick={{ fontSize: 10, fill: 'var(--chart-axis)' }}
              tickLine={false}
              axisLine={false}
              interval={4}
            />
            <YAxis
              tick={{ fontSize: 10, fill: 'var(--chart-axis)' }}
              tickLine={false}
              axisLine={false}
            />
            <Tooltip content={<CustomTooltip />} cursor={{ fill: 'rgba(99,102,241,0.05)' }} />
            <Bar dataKey="amount" radius={[4, 4, 0, 0]} maxBarSize={16}>
              {data.map((entry, index) => (
                <Cell
                  key={`cell-${index}`}
                  fill={entry.amount > 0 ? 'var(--chart-indigo)' : 'var(--border-default)'}
                  className="dark:fill-gray-700"
                />
              ))}
            </Bar>
          </BarChart>
        </ResponsiveContainer>
      </div>
    </motion.div>
  );
}
