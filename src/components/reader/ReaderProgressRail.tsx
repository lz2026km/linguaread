import React from 'react';
import Button from '../ui/Button';


interface ReaderProgressRailProps {
  progress: number;
  totalParagraphs: number;
  currentParagraph: number;
  visitedParagraphs: number[];
  onJump: (index: number) => void;
  darkMode?: boolean;
  finished?: boolean;
}

/**
 * Fixed right-margin reading progress rail. Shows a live percentage and
 * one tick per paragraph; visited paragraphs are filled and the current one
 * is highlighted. Clicking a tick jumps to that paragraph.
 */
const ReaderProgressRail: React.FC<ReaderProgressRailProps> = ({
  progress,
  totalParagraphs,
  currentParagraph,
  visitedParagraphs,
  onJump,
  darkMode = false,
  finished = false,
}) => {
  const percentage = Math.min(100, Math.max(0, Math.round(progress * 100)));
  const visited = new Set(visitedParagraphs);
  const ticks = Array.from({ length: Math.min(totalParagraphs, 40) }, (_, index) => {
    if (totalParagraphs <= 40) return index;
    return Math.round((index / 39) * (totalParagraphs - 1));
  });

  return (
    <nav
      aria-label="阅读进度导航"
      className={`fixed right-1 top-1/2 z-30 hidden -translate-y-1/2 flex-col items-center gap-1 rounded-full px-1.5 py-3 shadow-lg backdrop-blur-sm lg:flex ${
        darkMode ? 'bg-gray-900/80 ring-1 ring-gray-700' : 'bg-white/85 ring-1 ring-gray-200'
      }`}
    >
      <span
        className={`mb-1 text-2xs font-semibold tabular-nums ${
          darkMode ? 'text-indigo-300' : 'text-indigo-600'
        }`}
        aria-label={`已阅读 ${percentage}%`}
      >
        {finished ? '✓' : `${percentage}%`}
      </span>
      <div className="relative flex flex-col items-center gap-1">
        <div
          className={`absolute left-1/2 w-0.5 -translate-x-1/2 rounded-full ${
            darkMode ? 'bg-gray-700' : 'bg-gray-200'
          }`}
          style={{ top: 0, bottom: 0 }}
        />
        <div
          className="absolute left-1/2 w-0.5 -translate-x-1/2 rounded-full bg-indigo-500 transition-all"
          style={{ top: 0, height: `${percentage}%` }}
        />
        {ticks.map((paragraphIndex) => {
          const isCurrent = paragraphIndex === currentParagraph;
          const isVisited = visited.has(paragraphIndex);
          return (
            <Button variant="ghost"
              key={paragraphIndex}
              type="button"
              onClick={() => onJump(paragraphIndex)}
              title={`跳转到段落 ${paragraphIndex + 1}`}
              aria-label={`跳转到段落 ${paragraphIndex + 1}`}
              aria-current={isCurrent ? 'true' : undefined}
              className={`relative z-10 h-2 w-2 rounded-full transition-all focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-indigo-400 ${
                isCurrent
                  ? 'h-3 w-3 bg-indigo-500 ring-2 ring-indigo-300'
                  : isVisited
                    ? 'bg-indigo-400'
                    : darkMode
                      ? 'bg-gray-600'
                      : 'bg-gray-300'
              }`}
             />
          );
        })}
      </div>
    </nav>
  );
};

export default ReaderProgressRail;
