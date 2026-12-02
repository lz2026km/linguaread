import React from 'react';
import { Play } from 'lucide-react';
import Button from '../ui/Button';


interface QuizSetupProps {
  title: string;
  levels: Array<{ id: string; name: string }>;
  selectedLevel: string;
  onLevelChange: (level: string) => void;
  questionCounts: readonly number[];
  questionCount: number;
  onCountChange: (count: number) => void;
  onStart: () => void;
  darkMode?: boolean;
}

export default function QuizSetup({
  title,
  levels,
  selectedLevel,
  onLevelChange,
  questionCounts,
  questionCount,
  onCountChange,
  onStart,
  darkMode,
}: QuizSetupProps) {
  return (
    <div
      className={`max-w-md mx-auto p-6 rounded-card shadow-lg ${
        darkMode ? 'bg-gray-800 text-white' : 'bg-white text-gray-900'
      }`}
    >
      <h2 className="text-2xl font-bold text-center mb-6">{title}</h2>

      <div className="mb-6">
        <label
          className={`block text-sm font-medium mb-2 ${
            darkMode ? 'text-text-muted' : 'text-gray-600'
          }`}
        >
          选择难度
        </label>
        <div className="flex gap-2 flex-wrap">
          {levels.map((level) => (
            <Button variant="ghost"
              key={level.id}
              onClick={() => onLevelChange(level.id)}
              className={`px-4 py-2 rounded-lg text-sm font-medium transition-all ${
                selectedLevel === level.id
                  ? 'bg-indigo-500 text-white shadow-md'
                  : darkMode
                  ? 'bg-gray-700 text-text-muted hover:bg-gray-600'
                  : 'bg-gray-100 text-gray-600 hover:bg-gray-200'
              }`}
            >
              {level.name}
            </Button>
          ))}
        </div>
      </div>

      <div className="mb-6">
        <label
          className={`block text-sm font-medium mb-2 ${
            darkMode ? 'text-text-muted' : 'text-gray-600'
          }`}
        >
          题目数量
        </label>
        <div className="flex gap-2 flex-wrap">
          {questionCounts.map((count) => (
            <Button variant="primary"
              key={count}
              onClick={() => onCountChange(count)}
              className={`px-4 py-2 rounded-lg text-sm font-medium transition-all ${
                questionCount === count
                  ? 'bg-indigo-500 text-white shadow-md'
                  : darkMode
                  ? 'bg-gray-700 text-text-muted hover:bg-gray-600'
                  : 'bg-gray-100 text-gray-600 hover:bg-gray-200'
              }`}
            >
              {count}题
            </Button>
          ))}
        </div>
      </div>

      <Button variant="primary"
        onClick={onStart}
        className="w-full flex items-center justify-center gap-2 bg-indigo-500 hover:bg-indigo-600 text-white font-semibold py-3 rounded-control transition-colors shadow-lg"
      >
        <Play size={18} />
        开始测验
      </Button>
    </div>
  );
}
