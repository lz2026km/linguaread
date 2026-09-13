import { useState } from "react";
import { motion } from "framer-motion";

interface StatItem {
  label: string;
  value: number;
  previousValue?: number;
  change?: number;
  icon?: React.ReactNode;
  color?: string;
}

interface StatsDashboardProps {
  stats: StatItem[];
  className?: string;
}

export function StatsDashboard({ stats, className = "" }: StatsDashboardProps) {
  const [hoveredIndex, setHoveredIndex] = useState<number | null>(null);

  return (
    <div className={`grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 ${className}`}>
      {stats.map((stat, index) => {
        const changePercent = stat.change || (stat.previousValue ? ((stat.value - stat.previousValue) / stat.previousValue) * 100 : 0);
        const isPositive = changePercent >= 0;

        return (
          <motion.div
            key={stat.label}
            className="relative bg-white dark:bg-gray-800 rounded-2xl shadow-xl p-6 overflow-hidden"
            onMouseEnter={() => setHoveredIndex(index)}
            onMouseLeave={() => setHoveredIndex(null)}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: index * 0.1 }}
            whileHover={{ y: -4 }}
          >
            <div className="absolute inset-0 bg-gradient-to-br from-indigo-500/5 to-purple-500/5" />
            <div className="relative z-10">
              <div className="flex items-center justify-between">
                <span className="text-sm font-medium text-gray-500 dark:text-gray-400">{stat.label}</span>
                {stat.icon && <span className="text-gray-400">{stat.icon}</span>}
              </div>
              <div className="mt-2 flex items-end gap-2">
                <motion.span
                  className="text-3xl font-bold text-gray-800 dark:text-gray-100"
                  key={stat.value}
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                >
                  {stat.value.toLocaleString()}
                </motion.span>
                {changePercent !== 0 && (
                  <span className={`text-sm font-medium mb-1 ${isPositive ? "text-green-500" : "text-red-500"}`}>
                    {isPositive ? "+" : ""}{changePercent.toFixed(1)}%
                  </span>
                )}
              </div>
              {stat.previousValue !== undefined && (
                <div className="mt-3 h-1.5 bg-gray-200 dark:bg-gray-700 rounded-full overflow-hidden">
                  <motion.div
                    className="h-full rounded-full"
                    style={{ backgroundColor: stat.color || "#6366f1" }}
                    initial={{ width: 0 }}
                    animate={{ width: `${Math.min((stat.value / Math.max(stat.value, stat.previousValue)) * 100, 100)}%` }}
                    transition={{ duration: 1, delay: index * 0.1 }}
                  />
                </div>
              )}
            </div>
            {hoveredIndex === index && (
              <motion.div
                className="absolute inset-0 bg-gradient-to-br from-indigo-500/10 to-purple-500/10"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
              />
            )}
          </motion.div>
        );
      })}
    </div>
  );
}
