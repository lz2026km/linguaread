import React, { useId } from 'react';

interface ProgressRingProps {
  progress: number;
  size?: number;
  strokeWidth?: number;
  color?: string;
  showLabel?: boolean;
  /** Accessible name, e.g. "课程完成度". */
  label?: string;
  className?: string;
}

/** Circular SVG progress ring with stroke-dashoffset animation. */
const ProgressRing: React.FC<ProgressRingProps> = ({
  progress,
  size = 80,
  strokeWidth = 6,
  color = 'var(--brand-indigo)',
  showLabel = true,
  label = '进度',
  className = '',
}) => {
  const safeProgress = Number.isFinite(progress) ? Math.min(100, Math.max(0, progress)) : 0;
  const radius = (size - strokeWidth) / 2;
  const circumference = 2 * Math.PI * radius;
  const offset = circumference - (safeProgress / 100) * circumference;
  const gradientId = `ring-${useId().replace(/:/g, '')}`;

  return (
    <div
      className={`relative inline-flex items-center justify-center ${className}`}
      role="progressbar"
      aria-valuemin={0}
      aria-valuemax={100}
      aria-valuenow={Math.round(safeProgress)}
      aria-label={label}
    >
      <svg width={size} height={size} className="-rotate-90" aria-hidden="true" focusable="false">
        <defs>
          <linearGradient id={gradientId} x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stopColor={color} />
            <stop offset="100%" stopColor="var(--brand-accent)" />
          </linearGradient>
        </defs>
        {/* Soft outer halo gives the ring depth on both light and dark surfaces. */}
        <circle
          cx={size / 2}
          cy={size / 2}
          r={radius + strokeWidth / 2 + 2}
          fill="none"
          stroke="var(--border-subtle)"
          strokeWidth={1}
        />
        <circle
          cx={size / 2}
          cy={size / 2}
          r={radius}
          fill="none"
          stroke="currentColor"
          strokeWidth={strokeWidth}
          className="text-gray-200 dark:text-gray-700"
        />
        <circle
          cx={size / 2}
          cy={size / 2}
          r={radius}
          fill="none"
          stroke={`url(#${gradientId})`}
          strokeWidth={strokeWidth}
          strokeDasharray={circumference}
          strokeDashoffset={offset}
          strokeLinecap="round"
          className="transition-all duration-500 ease-out"
          style={{ filter: 'drop-shadow(0 0 3px rgba(139, 92, 246, 0.45))' }}
        />
      </svg>
      {showLabel && (
        <span aria-hidden="true" className="absolute text-sm font-bold tracking-tight text-text-primary">
          {Math.round(safeProgress)}%
        </span>
      )}
    </div>
  );
};

export default ProgressRing;
