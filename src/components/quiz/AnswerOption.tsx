import React from 'react';
import { Check, X } from 'lucide-react';
import Button from '../ui/Button';


interface AnswerOptionProps {
  text: string;
  index: number;
  selected: boolean;
  correct?: boolean;
  showResult: boolean;
  disabled?: boolean;
  onClick: () => void;
  darkMode?: boolean;
}

const letters = ['A', 'B', 'C', 'D'];

export default function AnswerOption({
  text,
  index,
  selected,
  correct,
  showResult,
  disabled,
  onClick,
  darkMode,
}: AnswerOptionProps) {
  const getButtonStyle = () => {
    if (showResult) {
      if (correct) return 'border-green-500 bg-green-50 dark:bg-green-900/30 text-green-700 dark:text-green-300';
      if (selected && !correct) return 'border-red-500 bg-red-50 dark:bg-red-900/30 text-red-700 dark:text-red-300';
    }
    if (selected) return 'border-indigo-500 bg-indigo-50 dark:bg-indigo-900/30 text-indigo-700 dark:text-indigo-300';
    return darkMode
      ? 'border-gray-600 bg-gray-800 text-gray-200 hover:border-gray-500'
      : 'border-gray-300 bg-white text-gray-700 hover:border-gray-400';
  };

  return (
    <Button variant="ghost"
      onClick={onClick}
      disabled={disabled}
      className={`w-full flex items-center gap-3 p-3 rounded-lg border-2 transition-all text-left ${getButtonStyle()} ${
        disabled ? 'cursor-not-allowed opacity-60' : 'cursor-pointer'
      }`}
    >
      <span
        className={`w-8 h-8 flex items-center justify-center rounded-full text-sm font-bold shrink-0 ${
          darkMode ? 'bg-gray-700 text-text-muted' : 'bg-gray-100 text-gray-600'
        }`}
      >
        {letters[index]}
      </span>
      <span className="flex-1 text-sm">{text}</span>
      {showResult && correct && <Check size={16} className="text-green-500 shrink-0" />}
      {showResult && selected && !correct && <X size={16} className="text-red-500 shrink-0" />}
    </Button>
  );
}
