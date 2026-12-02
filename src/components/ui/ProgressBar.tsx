import React from 'react';

interface ProgressBarProps {
  value: number;
  max: number;
  label?: string;
  color?: string;
  showPercentage?: boolean;
  animated?: boolean;
}

const ProgressBar: React.FC<ProgressBarProps> = ({
  value,
  max,
  label,
  color = 'indigo',
  showPercentage = true,
  animated = true,
}) => {
  const percentage = Math.min(100, Math.round((value / max) * 100));

  const colorClasses: Record<string, string> = {
    indigo: 'bg-indigo-500',
    green: 'bg-green-500',
    blue: 'bg-indigo-500',
    pink: 'bg-pink-500',
    amber: 'bg-amber-500',
    red: 'bg-red-500',
  };

  const bgColor = colorClasses[color] || colorClasses.indigo;

  return (
    <div className="w-full">
      {(label || showPercentage) && (
        <div className="flex items-center justify-between mb-1">
          {label && (
            <span className="text-xs font-medium text-gray-600 dark:text-gray-300">{label}</span>
          )}
          {showPercentage && (
            <span className="text-xs font-medium text-gray-500 dark:text-gray-400">
              {percentage}%
            </span>
          )}
        </div>
      )}
      <div className="w-full h-2 bg-gray-200 dark:bg-gray-700 rounded-full overflow-hidden">
        <div
          className={`h-full ${bgColor} rounded-full ${animated ? 'transition-all duration-500 ease-out' : ''}`}
          style={{ width: `${percentage}%` }}
        />
      </div>
    </div>
  );
};

export default ProgressBar;
