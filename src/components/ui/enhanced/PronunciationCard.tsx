import { useState } from "react";
import { motion } from "framer-motion";

interface PronunciationCardProps {
  word: string;
  phonetic?: string;
  audioUrl?: string;
  onRecord?: () => void;
  score?: number;
  className?: string;
}

export function PronunciationCard({
  word,
  phonetic,
  audioUrl,
  onRecord,
  score,
  className = "",
}: PronunciationCardProps) {
  const [isPlaying, setIsPlaying] = useState(false);
  const [isRecording, setIsRecording] = useState(false);

  const handlePlay = () => {
    setIsPlaying(true);
    setTimeout(() => setIsPlaying(false), 1000);
  };

  const handleRecord = () => {
    setIsRecording(true);
    onRecord?.();
    setTimeout(() => setIsRecording(false), 2000);
  };

  return (
    <div className={`bg-white dark:bg-gray-800 rounded-2xl shadow-xl p-6 ${className}`}>
      <div className="text-center">
        <h2 className="text-3xl font-bold text-gray-800 dark:text-gray-100">{word}</h2>
        {phonetic && (
          <p className="mt-2 text-sm text-gray-500">{phonetic}</p>
        )}
      </div>

      <div className="mt-6 flex justify-center gap-4">
        <motion.button
          onClick={handlePlay}
          className="w-14 h-14 rounded-full bg-indigo-100 dark:bg-indigo-900/30 text-indigo-600 dark:text-indigo-400 flex items-center justify-center"
          whileHover={{ scale: 1.1 }}
          whileTap={{ scale: 0.9 }}
        >
          <motion.svg
            className="w-6 h-6"
            viewBox="0 0 24 24"
            fill="currentColor"
            animate={isPlaying ? { scale: [1, 1.2, 1] } : {}}
          >
            <path d="M3 9v6h4l5 5V4L7 9H3zm13.5 3c0-1.77-1.02-3.29-2.5-4.03v8.05c1.48-.73 2.5-2.25 2.5-4.02zM14 3.23v2.06c2.89.86 5 3.54 5 6.71s-2.11 5.85-5 6.71v2.06c4.01-.91 7-4.49 7-8.77s-2.99-7.86-7-8.77z" />
          </motion.svg>
        </motion.button>

        <motion.button
          onClick={handleRecord}
          className={`w-14 h-14 rounded-full flex items-center justify-center ${
            isRecording
              ? "bg-red-500 text-white"
              : "bg-red-100 dark:bg-red-900/30 text-red-600 dark:text-red-400"
          }`}
          whileHover={{ scale: 1.1 }}
          whileTap={{ scale: 0.9 }}
          animate={isRecording ? { scale: [1, 1.1, 1] } : {}}
          transition={isRecording ? { duration: 1, repeat: Infinity } : undefined}
        >
          <svg className="w-6 h-6" viewBox="0 0 24 24" fill="currentColor">
            <path d="M12 14c1.66 0 3-1.34 3-3V5c0-1.66-1.34-3-3-3S9 3.34 9 5v6c0 1.66 1.34 3 3 3zm-1-9c0-.55.45-1 1-1s1 .45 1 1v6c0 .55-.45 1-1 1s-1-.45-1-1V5zm6 6c0 2.76-2.24 5-5 5s-5-2.24-5-5H5c0 3.53 2.61 6.43 6 6.92V21h2v-3.08c3.39-.49 6-3.39 6-6.92h-2z" />
          </svg>
        </motion.button>
      </div>

      {isRecording && (
        <motion.div
          className="mt-4 text-center text-sm text-red-500"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
        >
          Recording... Speak now
        </motion.div>
      )}

      {score !== undefined && (
        <motion.div
          className="mt-4 text-center"
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
        >
          <div className={`inline-flex items-center gap-2 px-4 py-2 rounded-full ${
            score >= 80
              ? "bg-green-100 dark:bg-green-900/30 text-green-700 dark:text-green-400"
              : score >= 60
                ? "bg-yellow-100 dark:bg-yellow-900/30 text-yellow-700 dark:text-yellow-400"
                : "bg-red-100 dark:bg-red-900/30 text-red-700 dark:text-red-400"
          }`}>
            <span className="text-sm font-semibold">Score: {score}%</span>
          </div>
        </motion.div>
      )}
    </div>
  );
}
