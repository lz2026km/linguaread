import { motion } from "framer-motion";

interface VocabularyItem {
  id: string;
  word: string;
  translation?: string;
  mastery: number;
}

interface VocabularyListCardProps {
  title?: string;
  words: VocabularyItem[];
  onWordClick?: (word: VocabularyItem) => void;
  className?: string;
}

export function VocabularyListCard({
  title = "Vocabulary List",
  words,
  onWordClick,
  className = "",
}: VocabularyListCardProps) {
  return (
    <div className={`bg-white dark:bg-gray-800 rounded-2xl shadow-xl overflow-hidden ${className}`}>
      <div className="p-4 border-b border-gray-100 dark:border-gray-700">
        <h3 className="text-sm font-bold text-gray-800 dark:text-gray-100">{title}</h3>
        <p className="text-xs text-gray-500">{words.length} words</p>
      </div>

      <div className="divide-y divide-gray-100 dark:divide-gray-700 max-h-80 overflow-y-auto">
        {words.map((word, index) => (
          <motion.div
            key={word.id}
            className="flex items-center gap-3 p-3 px-4 hover:bg-gray-50 dark:hover:bg-gray-800/50 cursor-pointer"
            onClick={() => onWordClick?.(word)}
            initial={{ opacity: 0, x: -10 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: index * 0.05 }}
            whileHover={{ x: 4 }}
          >
            <div className="flex-1 min-w-0">
              <p className="text-sm font-medium text-gray-800 dark:text-gray-100">{word.word}</p>
              {word.translation && (
                <p className="text-xs text-gray-500 truncate">{word.translation}</p>
              )}
            </div>

            <div className="w-16 h-1.5 bg-gray-200 dark:bg-gray-700 rounded-full overflow-hidden">
              <motion.div
                className={`h-full rounded-full ${
                  word.mastery >= 80 ? "bg-green-500" : word.mastery >= 50 ? "bg-yellow-500" : "bg-red-500"
                }`}
                initial={{ width: 0 }}
                animate={{ width: `${word.mastery}%` }}
                transition={{ duration: 0.5, delay: index * 0.05 }}
              />
            </div>

            <span className="text-xs text-gray-400 w-8 text-right">{word.mastery}%</span>
          </motion.div>
        ))}
      </div>
    </div>
  );
}
