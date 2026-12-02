import React, { useState, useCallback, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { GripVertical, CheckCircle, XCircle, RotateCcw } from 'lucide-react';
import Button from '../ui/Button';


interface FillInBlankProps {
  sentence: string;
  sentenceZh: string;
  blank: string;
  options: string[];
  correctAnswer: string;
  explanation: string;
  explanationZh: string;
  darkMode?: boolean;
  onComplete?: (correct: boolean) => void;
}

const FillInBlank: React.FC<FillInBlankProps> = ({
  sentence,
  sentenceZh,
  options,
  correctAnswer,
  explanation,
  explanationZh,
  darkMode = false,
  onComplete,
}) => {
  const [selected, setSelected] = useState<string | null>(null);
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [draggedItem, setDraggedItem] = useState<string | null>(null);
  const [dropZoneActive, setDropZoneActive] = useState(false);

  const isCorrect = selected === correctAnswer;

  const handleDragStart = (option: string) => {
    setDraggedItem(option);
  };

  const handleDragOver = (e: React.DragEvent) => {
    e.preventDefault();
    setDropZoneActive(true);
  };

  const handleDragLeave = () => {
    setDropZoneActive(false);
  };

  const handleDrop = (e: React.DragEvent) => {
    e.preventDefault();
    setDropZoneActive(false);
    if (draggedItem) {
      setSelected(draggedItem);
      setDraggedItem(null);
    }
  };

  const handleSubmit = () => {
    if (!selected) return;
    setIsSubmitted(true);
    onComplete?.(isCorrect);
  };

  const handleReset = () => {
    setSelected(null);
    setIsSubmitted(false);
    setDraggedItem(null);
  };

  const parts = sentence.split('___');

  const bgClass = darkMode ? 'bg-gray-800' : 'bg-white';
  const textPrimary = darkMode ? 'text-gray-100' : 'text-gray-800';
  const textSecondary = darkMode ? 'text-text-muted' : 'text-text-muted';

  return (
    <div className={`${bgClass} rounded-control p-4 border ${darkMode ? 'border-gray-700' : 'border-gray-100'}`}>
      {/* Sentence */}
      <div className={`text-sm ${textPrimary} mb-3 leading-relaxed`}>
        {parts[0]}
        <span
          onDragOver={handleDragOver}
          onDragLeave={handleDragLeave}
          onDrop={handleDrop}
          className={`inline-flex items-center justify-center min-w-[80px] h-7 mx-1 px-2 rounded-lg border-2 border-dashed text-sm font-medium transition-all ${
            dropZoneActive
              ? 'border-indigo-500 bg-indigo-50 dark:bg-indigo-900/30'
              : selected
              ? isSubmitted
                ? isCorrect
                  ? 'border-green-500 bg-green-50 dark:bg-green-900/20 text-green-700 dark:text-green-300'
                  : 'border-red-500 bg-red-50 dark:bg-red-900/20 text-red-700 dark:text-red-300'
                : 'border-indigo-500 bg-indigo-50 dark:bg-indigo-900/20 text-indigo-700 dark:text-indigo-300'
              : 'border-gray-300 dark:border-gray-600 text-text-muted'
          }`}
        >
          {selected || '___'}
        </span>
        {parts[1]}
      </div>
      <p className={`text-xs ${textSecondary} mb-4`}>{sentenceZh}</p>

      {/* Draggable options */}
      <div className="flex flex-wrap gap-2 mb-4">
        {options.map((option, i) => (
          <div
            key={i}
            draggable={!isSubmitted}
            onDragStart={() => handleDragStart(option)}
            onClick={() => !isSubmitted && setSelected(option)}
            className={`flex items-center gap-1 px-3 py-1.5 rounded-lg text-sm cursor-grab active:cursor-grabbing transition-all ${
              selected === option
                ? 'bg-indigo-500 text-white shadow-md'
                : `${darkMode ? 'bg-gray-700 text-text-muted hover:bg-gray-600' : 'bg-gray-100 text-gray-700 hover:bg-gray-200'}`
            } ${isSubmitted && option === correctAnswer ? 'ring-2 ring-green-500' : ''}`}
          >
            <GripVertical className="w-3 h-3 opacity-50" />
            {option}
          </div>
        ))}
      </div>

      {/* Submit / Result */}
      {!isSubmitted ? (
        <Button variant="primary"
          onClick={handleSubmit}
          disabled={!selected}
          className="w-full py-2 bg-indigo-500 text-white rounded-control text-sm font-medium hover:bg-indigo-600 disabled:opacity-50 transition-all"
        >
          Check Answer
        </Button>
      ) : (
        <div>
          <div className={`flex items-center gap-2 mb-2 ${isCorrect ? 'text-green-600' : 'text-red-600'}`}>
            {isCorrect ? <CheckCircle className="w-4 h-4" /> : <XCircle className="w-4 h-4" />}
            <span className="text-sm font-medium">{isCorrect ? 'Correct!' : 'Incorrect'}</span>
          </div>
          <p className="text-xs text-text-muted mb-1">{explanation}</p>
          <p className="text-xs text-text-muted mb-3">{explanationZh}</p>
          <Button variant="ghost"
            onClick={handleReset}
            className="flex items-center gap-1 text-xs text-indigo-500 hover:text-indigo-600"
          >
            <RotateCcw className="w-3 h-3" /> Try again
          </Button>
        </div>
      )}
    </div>
  );
};

export default FillInBlank;
