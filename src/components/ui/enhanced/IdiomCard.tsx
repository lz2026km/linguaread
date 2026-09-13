import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";

interface IdiomCardProps {
  idiom: string;
  meaning: string;
  story?: string;
  example?: string;
  origin?: string;
  className?: string;
}

export function IdiomCard({
  idiom,
  meaning,
  story,
  example,
  origin,
  className = "",
}: IdiomCardProps) {
  const [isExpanded, setIsExpanded] = useState(false);

  return (
    <motion.div
      className={`bg-white dark:bg-gray-800 rounded-2xl shadow-xl overflow-hidden ${className}`}
      layout
    >
      <div className="p-5">
        <div className="flex items-start justify-between">
          <div>
            <h3 className="text-lg font-bold text-gray-800 dark:text-gray-100">{idiom}</h3>
            <p className="mt-1 text-sm text-gray-600 dark:text-gray-400">{meaning}</p>
          </div>
          <motion.button
            onClick={() => setIsExpanded(!isExpanded)}
            className="p-2 rounded-lg hover:bg-gray-100 dark:hover:bg-gray-700"
            whileTap={{ scale: 0.9 }}
          >
            <motion.svg
              className="w-5 h-5 text-gray-500"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth={2}
              animate={{ rotate: isExpanded ? 180 : 0 }}
            >
              <path d="M19 9l-7 7-7-7" />
            </motion.svg>
          </motion.button>
        </div>

        {example && (
          <div className="mt-3 p-3 bg-gray-50 dark:bg-gray-900 rounded-lg">
            <p className="text-xs text-gray-500 mb-1">Example</p>
            <p className="text-sm text-gray-700 dark:text-gray-300 italic">&quot;{example}&quot;</p>
          </div>
        )}
      </div>

      <AnimatePresence>
        {isExpanded && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            className="overflow-hidden"
          >
            <div className="px-5 pb-5 border-t border-gray-100 dark:border-gray-700">
              {story && (
                <div className="mt-4">
                  <h4 className="text-xs font-semibold text-indigo-500 uppercase mb-2">Story</h4>
                  <p className="text-sm text-gray-600 dark:text-gray-400 leading-relaxed">{story}</p>
                </div>
              )}
              {origin && (
                <div className="mt-3">
                  <h4 className="text-xs font-semibold text-indigo-500 uppercase mb-2">Origin</h4>
                  <p className="text-sm text-gray-600 dark:text-gray-400">{origin}</p>
                </div>
              )}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.div>
  );
}
