import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";

interface Answer {
  id: string;
  text: string;
}

interface QuestionCardProps {
  question: string;
  questionNumber: number;
  totalQuestions: number;
  answers: Answer[];
  type?: "single" | "multiple";
  selectedAnswers?: string[];
  onAnswerSelect?: (answerId: string) => void;
  onCheck?: () => void;
  className?: string;
}

export function QuestionCard({
  question,
  questionNumber,
  totalQuestions,
  answers,
  type = "single",
  selectedAnswers = [],
  onAnswerSelect,
  onCheck,
  className = "",
}: QuestionCardProps) {
  const [isAnswered, setIsAnswered] = useState(false);

  const handleSelect = (answerId: string) => {
    if (isAnswered) return;
    onAnswerSelect?.(answerId);
  };

  const handleCheck = () => {
    setIsAnswered(true);
    onCheck?.();
  };

  return (
    <div className={`bg-white dark:bg-gray-800 rounded-2xl shadow-xl p-6 ${className}`}>
      <div className="flex items-center justify-between mb-4">
        <span className="text-xs font-semibold text-indigo-500 uppercase">
          Question {questionNumber}/{totalQuestions}
        </span>
        <div className="flex gap-1">
          {Array.from({ length: totalQuestions }).map((_, i) => (
            <div
              key={i}
              className={`w-2 h-2 rounded-full ${
                i < questionNumber - 1
                  ? "bg-green-500"
                  : i === questionNumber - 1
                    ? "bg-indigo-500"
                    : "bg-gray-300 dark:bg-gray-600"
              }`}
            />
          ))}
        </div>
      </div>

      <p className="text-lg font-medium text-gray-800 dark:text-gray-100 mb-6">{question}</p>

      <div className="space-y-3">
        {answers.map((answer, index) => {
          const isSelected = selectedAnswers.includes(answer.id);

          return (
            <motion.button
              key={answer.id}
              className={`w-full p-4 rounded-xl border-2 text-left transition-all ${
                isSelected
                  ? "border-indigo-500 bg-indigo-50 dark:bg-indigo-900/20"
                  : "border-gray-200 dark:border-gray-700 hover:border-gray-300 dark:hover:border-gray-600"
              } ${isAnswered ? "cursor-default" : "cursor-pointer"}`}
              onClick={() => handleSelect(answer.id)}
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: index * 0.1 }}
              whileHover={!isAnswered ? { x: 4 } : undefined}
            >
              <div className="flex items-center gap-3">
                <div
                  className={`w-6 h-6 rounded-full border-2 flex items-center justify-center ${
                    isSelected
                      ? "border-indigo-500 bg-indigo-500"
                      : "border-gray-300 dark:border-gray-600"
                  }`}
                >
                  {isSelected && (
                    <motion.div
                      className="w-2 h-2 bg-white rounded-full"
                      initial={{ scale: 0 }}
                      animate={{ scale: 1 }}
                    />
                  )}
                </div>
                <span className="text-sm text-gray-700 dark:text-gray-300">{answer.text}</span>
              </div>
            </motion.button>
          );
        })}
      </div>

      <AnimatePresence>
        {selectedAnswers.length > 0 && !isAnswered && (
          <motion.button
            className="mt-6 w-full py-3 bg-indigo-600 text-white font-semibold rounded-xl hover:bg-indigo-700 transition-colors"
            onClick={handleCheck}
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 10 }}
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.98 }}
          >
            Check Answer
          </motion.button>
        )}
      </AnimatePresence>
    </div>
  );
}
