import React, { useState, useRef, useCallback } from 'react';
import { motion } from 'framer-motion';
import { Mic, MicOff, CheckCircle, XCircle, RotateCcw, Volume2 } from 'lucide-react';
import { useSpeechSynthesis } from '../../hooks/useSpeechSynthesis';
import Button from '../ui/Button';


interface DictationExerciseProps {
  sentence: string;
  sentenceZh: string;
  darkMode?: boolean;
  onComplete?: (correct: boolean) => void;
}

const DictationExercise: React.FC<DictationExerciseProps> = ({
  sentence,
  sentenceZh,
  darkMode = false,
  onComplete,
}) => {
  const [userInput, setUserInput] = useState('');
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [isListening, setIsListening] = useState(false);
  const { speak, stop, isSpeaking } = useSpeechSynthesis();
  const inputRef = useRef<HTMLTextAreaElement>(null);

  const isCorrect = userInput.trim().toLowerCase() === sentence.toLowerCase();

  const handlePlaySentence = () => {
    stop();
    speak(sentence);
  };

  const handleSubmit = () => {
    if (!userInput.trim()) return;
    setIsSubmitted(true);
    onComplete?.(isCorrect);
  };

  const handleReset = () => {
    setUserInput('');
    setIsSubmitted(false);
    inputRef.current?.focus();
  };

  const bgClass = darkMode ? 'bg-gray-800' : 'bg-white';
  const textPrimary = darkMode ? 'text-gray-100' : 'text-gray-800';
  const textSecondary = darkMode ? 'text-text-muted' : 'text-text-muted';

  return (
    <div className={`${bgClass} rounded-control p-4 border ${darkMode ? 'border-gray-700' : 'border-gray-100'}`}>
      <p className={`text-xs ${textSecondary} mb-3`}>{sentenceZh}</p>

      {/* Play button */}
      <div className="flex items-center gap-3 mb-4">
        <Button variant="primary"
          onClick={handlePlaySentence}
          className="flex items-center gap-2 px-4 py-2 bg-indigo-500 text-white rounded-control text-sm font-medium hover:bg-indigo-600 transition-all"
        >
          <Volume2 className="w-4 h-4" />
          Play Audio
        </Button>
      </div>

      {/* Input */}
      <textarea
        ref={inputRef}
        value={userInput}
        onChange={e => setUserInput(e.target.value)}
        placeholder="Type what you hear..."
        disabled={isSubmitted}
        className={`w-full p-3 rounded-control border text-sm resize-none outline-none transition-all ${
          isSubmitted
            ? isCorrect
              ? 'border-green-500 bg-green-50 dark:bg-green-900/20'
              : 'border-red-500 bg-red-50 dark:bg-red-900/20'
            : 'border-gray-200 dark:border-gray-700 focus:border-indigo-500'
        } ${darkMode ? 'bg-gray-700 text-white' : 'bg-gray-50 text-gray-900'}`}
        rows={3}
      />

      {/* Actions */}
      {!isSubmitted ? (
        <Button variant="primary"
          onClick={handleSubmit}
          disabled={!userInput.trim()}
          className="mt-3 w-full py-2 bg-indigo-500 text-white rounded-control text-sm font-medium hover:bg-indigo-600 disabled:opacity-50 transition-all"
        >
          Check
        </Button>
      ) : (
        <div className="mt-3">
          <div className={`flex items-center gap-2 mb-2 ${isCorrect ? 'text-green-600' : 'text-red-600'}`}>
            {isCorrect ? <CheckCircle className="w-4 h-4" /> : <XCircle className="w-4 h-4" />}
            <span className="text-sm font-medium">{isCorrect ? 'Perfect!' : 'Not quite right'}</span>
          </div>
          {!isCorrect && (
            <div className="p-3 rounded-control bg-green-50 dark:bg-green-900/20 mb-2">
              <p className="text-xs text-green-700 dark:text-green-300 font-medium">Correct answer:</p>
              <p className="text-sm text-green-800 dark:text-green-200">{sentence}</p>
            </div>
          )}
          <Button variant="ghost"
            onClick={handleReset}
            className="flex items-center gap-1 text-xs text-indigo-500"
          >
            <RotateCcw className="w-3 h-3" /> Try again
          </Button>
        </div>
      )}
    </div>
  );
};

export default DictationExercise;
