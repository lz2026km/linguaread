import React from 'react';

interface ProgressBarProps {
  current: number;
  total: number;
  darkMode?: boolean;
}

export default function ProgressBar({ current, total, darkMode }: ProgressBarProps) {
  const percentage = total > 0 ? (current / total) * 100 : 0;

  return (
    <div className="w-full">
      <div className="flex justify-between mb-1">
        <span
          className={`text-sm font-medium ${
            darkMode ? 'text-text-muted' : 'text-gray-700'
          }`}
        >
          问题 {current} / {total}
        </span>
        <span
          className={`text-sm ${
            darkMode ? 'text-text-muted' : 'text-text-muted'
          }`}
        >
          {Math.round(percentage)}%
        </span>
      </div>
      <div
        className={`w-full h-2 rounded-full overflow-hidden ${
          darkMode ? 'bg-gray-700' : 'bg-gray-200'
        }`}
      >
        <div
          className="h-full bg-indigo-500 rounded-full transition-all duration-300"
          style={{ width: `${percentage}%` }}
        />
      </div>
    </div>
  );
}
