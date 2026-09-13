import { motion } from "framer-motion";

interface QuizResult {
  totalQuestions: number;
  correctAnswers: number;
  timeSpent: number;
  xpEarned: number;
  accuracy: number;
}

interface QuizResultsCardProps {
  results: QuizResult;
  onRetry?: () => void;
  onContinue?: () => void;
  className?: string;
}

export function QuizResultsCard({
  results,
  onRetry,
  onContinue,
  className = "",
}: QuizResultsCardProps) {
  const formatTime = (seconds: number) => {
    const mins = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `${mins}m ${secs}s`;
  };

  const getGrade = (accuracy: number) => {
    if (accuracy >= 90) return { label: "Excellent", color: "text-green-500", bg: "bg-green-100 dark:bg-green-900/30" };
    if (accuracy >= 70) return { label: "Good", color: "text-blue-500", bg: "bg-blue-100 dark:bg-blue-900/30" };
    if (accuracy >= 50) return { label: "Fair", color: "text-yellow-500", bg: "bg-yellow-100 dark:bg-yellow-900/30" };
    return { label: "Needs Practice", color: "text-red-500", bg: "bg-red-100 dark:bg-red-900/30" };
  };

  const grade = getGrade(results.accuracy);

  return (
    <motion.div
      className={`bg-white dark:bg-gray-800 rounded-2xl shadow-xl p-6 ${className}`}
      initial={{ opacity: 0, scale: 0.9 }}
      animate={{ opacity: 1, scale: 1 }}
    >
      <div className="text-center mb-6">
        <motion.div
          className="w-20 h-20 mx-auto rounded-full bg-gradient-to-br from-indigo-500 to-purple-600 flex items-center justify-center text-white text-2xl font-bold mb-4"
          initial={{ scale: 0 }}
          animate={{ scale: 1 }}
          transition={{ type: "spring", bounce: 0.5 }}
        >
          {results.accuracy}%
        </motion.div>
        <h2 className="text-xl font-bold text-gray-800 dark:text-gray-100">Quiz Complete!</h2>
        <span className={`inline-block mt-2 px-3 py-1 text-sm font-semibold rounded-full ${grade.color} ${grade.bg}`}>
          {grade.label}
        </span>
      </div>

      <div className="grid grid-cols-2 gap-4 mb-6">
        <div className="text-center p-3 bg-gray-50 dark:bg-gray-900 rounded-xl">
          <p className="text-2xl font-bold text-gray-800 dark:text-gray-100">
            {results.correctAnswers}/{results.totalQuestions}
          </p>
          <p className="text-xs text-gray-500">Correct</p>
        </div>
        <div className="text-center p-3 bg-gray-50 dark:bg-gray-900 rounded-xl">
          <p className="text-2xl font-bold text-gray-800 dark:text-gray-100">
            {formatTime(results.timeSpent)}
          </p>
          <p className="text-xs text-gray-500">Time</p>
        </div>
        <div className="text-center p-3 bg-gray-50 dark:bg-gray-900 rounded-xl">
          <p className="text-2xl font-bold text-yellow-500">+{results.xpEarned}</p>
          <p className="text-xs text-gray-500">XP Earned</p>
        </div>
        <div className="text-center p-3 bg-gray-50 dark:bg-gray-900 rounded-xl">
          <p className="text-2xl font-bold text-indigo-500">{results.accuracy}%</p>
          <p className="text-xs text-gray-500">Accuracy</p>
        </div>
      </div>

      <div className="flex gap-3">
        {onRetry && (
          <motion.button
            onClick={onRetry}
            className="flex-1 py-3 border-2 border-indigo-500 text-indigo-600 dark:text-indigo-400 font-semibold rounded-xl hover:bg-indigo-50 dark:hover:bg-indigo-900/20 transition-colors"
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.98 }}
          >
            Retry
          </motion.button>
        )}
        {onContinue && (
          <motion.button
            onClick={onContinue}
            className="flex-1 py-3 bg-indigo-600 text-white font-semibold rounded-xl hover:bg-indigo-700 transition-colors"
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.98 }}
          >
            Continue
          </motion.button>
        )}
      </div>
    </motion.div>
  );
}
