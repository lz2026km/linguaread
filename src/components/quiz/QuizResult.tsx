import React from 'react';
import { RotateCcw, ArrowLeft } from 'lucide-react';
import Button from '../ui/Button';


interface QuizResultProps {
  score: number;
  total: number;
  correctAnswers: number;
  wrongWords: string[];
  onRetry: () => void;
  onBack: () => void;
  darkMode?: boolean;
}

const FEEDBACK_MESSAGES = [
  { min: 0, max: 20, message: '继续努力！', emoji: '💪' },
  { min: 21, max: 40, message: '还需加油！', emoji: '📖' },
  { min: 41, max: 60, message: '还不错！', emoji: '😊' },
  { min: 61, max: 80, message: '很棒！', emoji: '🎉' },
  { min: 81, max: 100, message: '太厉害了！', emoji: '🏆' },
];

function getFeedback(percentage: number) {
  return FEEDBACK_MESSAGES.find((f) => percentage >= f.min && percentage <= f.max) || FEEDBACK_MESSAGES[0];
}

export default function QuizResult({
  score,
  total,
  correctAnswers,
  wrongWords,
  onRetry,
  onBack,
  darkMode,
}: QuizResultProps) {
  const percentage = total > 0 ? Math.round((score / total) * 100) : 0;
  const feedback = getFeedback(percentage);

  return (
    <div
      className={`max-w-md mx-auto p-6 rounded-card shadow-lg ${
        darkMode ? 'bg-gray-800 text-white' : 'bg-white text-gray-900'
      }`}
    >
      <div className="text-center mb-6">
        <div className="text-5xl mb-2">{feedback.emoji}</div>
        <div
          className={`w-24 h-24 mx-auto rounded-full flex items-center justify-center text-3xl font-bold border-4 mb-3 ${
            percentage >= 60
              ? 'border-green-500 text-green-500'
              : 'border-red-500 text-red-500'
          }`}
        >
          {score}/{total}
        </div>
        <p className={`text-lg font-semibold ${darkMode ? 'text-gray-200' : 'text-gray-700'}`}>
          {feedback.message}
        </p>
        <p className={`text-sm ${darkMode ? 'text-text-muted' : 'text-text-muted'}`}>
          正确率 {percentage}%
        </p>
      </div>

      {wrongWords.length > 0 && (
        <div className="mb-6">
          <h3
            className={`text-sm font-medium mb-2 ${
              darkMode ? 'text-text-muted' : 'text-gray-600'
            }`}
          >
            错误单词 ({wrongWords.length})
          </h3>
          <div
            className={`max-h-32 overflow-y-auto p-3 rounded-lg text-sm ${
              darkMode ? 'bg-gray-700' : 'bg-gray-50'
            }`}
          >
            {wrongWords.map((word, i) => (
              <span
                key={i}
                className={`inline-block mr-2 mb-1 px-2 py-1 rounded ${
                  darkMode ? 'bg-gray-600 text-gray-200' : 'bg-gray-200 text-gray-700'
                }`}
              >
                {word}
              </span>
            ))}
          </div>
        </div>
      )}

      <div className="flex gap-3">
        <Button variant="ghost"
          onClick={onBack}
          className={`flex-1 flex items-center justify-center gap-2 py-3 rounded-control font-medium transition-colors ${
            darkMode
              ? 'bg-gray-700 text-text-muted hover:bg-gray-600'
              : 'bg-gray-100 text-gray-600 hover:bg-gray-200'
          }`}
        >
          <ArrowLeft size={16} />
          返回
        </Button>
        <Button variant="primary"
          onClick={onRetry}
          className="flex-1 flex items-center justify-center gap-2 bg-indigo-500 hover:bg-indigo-600 text-white py-3 rounded-control font-medium transition-colors"
        >
          <RotateCcw size={16} />
          重新测试
        </Button>
      </div>
    </div>
  );
}
