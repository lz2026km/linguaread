import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";

interface Definition {
  partOfSpeech: string;
  meaning: string;
  example?: string;
  translation?: string;
}

interface WordDefinitionCardProps {
  word: string;
  pronunciation?: string;
  audioUrl?: string;
  definitions: Definition[];
  synonyms?: string[];
  antonyms?: string[];
  className?: string;
}

export function WordDefinitionCard({
  word,
  pronunciation,
  definitions,
  synonyms,
  antonyms,
  className = "",
}: WordDefinitionCardProps) {
  const [expandedIndex, setExpandedIndex] = useState<number | null>(null);
  const [isPlaying, setIsPlaying] = useState(false);

  const handlePlay = () => {
    setIsPlaying(true);
    setTimeout(() => setIsPlaying(false), 1000);
  };

  return (
    <div className={`bg-white dark:bg-gray-800 rounded-2xl shadow-xl p-6 ${className}`}>
      <div className="flex items-start justify-between">
        <div>
          <h2 className="text-2xl font-bold text-gray-800 dark:text-gray-100">{word}</h2>
          {pronunciation && (
            <p className="mt-1 text-sm text-gray-500 dark:text-gray-400">{pronunciation}</p>
          )}
        </div>
        <motion.button
          onClick={handlePlay}
          className="p-2 rounded-full bg-indigo-100 dark:bg-indigo-900/30 text-indigo-600 dark:text-indigo-400"
          whileHover={{ scale: 1.1 }}
          whileTap={{ scale: 0.9 }}
        >
          <motion.svg
            className="w-5 h-5"
            viewBox="0 0 24 24"
            fill="currentColor"
            animate={isPlaying ? { scale: [1, 1.2, 1] } : {}}
            transition={{ duration: 0.3 }}
          >
            <path d="M8 5v14l11-7z" />
          </motion.svg>
        </motion.button>
      </div>

      <div className="mt-4 space-y-3">
        {definitions.map((def, index) => (
          <motion.div
            key={index}
            className="border-l-2 border-indigo-500 pl-3"
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: index * 0.1 }}
          >
            <button
              onClick={() => setExpandedIndex(expandedIndex === index ? null : index)}
              className="w-full text-left"
            >
              <span className="text-xs font-semibold text-indigo-500 uppercase">{def.partOfSpeech}</span>
              <p className="mt-1 text-sm text-gray-700 dark:text-gray-300">{def.meaning}</p>
            </button>
            <AnimatePresence>
              {expandedIndex === index && (
                <motion.div
                  initial={{ height: 0, opacity: 0 }}
                  animate={{ height: "auto", opacity: 1 }}
                  exit={{ height: 0, opacity: 0 }}
                  className="overflow-hidden"
                >
                  {def.example && (
                    <p className="mt-2 text-xs text-gray-500 dark:text-gray-400 italic">
                      &quot;{def.example}&quot;
                    </p>
                  )}
                  {def.translation && (
                    <p className="mt-1 text-xs text-gray-400">{def.translation}</p>
                  )}
                </motion.div>
              )}
            </AnimatePresence>
          </motion.div>
        ))}
      </div>

      {(synonyms?.length || antonyms?.length) && (
        <div className="mt-4 pt-4 border-t border-gray-100 dark:border-gray-700">
          {synonyms && synonyms.length > 0 && (
            <div className="flex flex-wrap gap-2 mb-2">
              <span className="text-xs font-medium text-gray-500">Synonyms:</span>
              {synonyms.map((s) => (
                <span key={s} className="px-2 py-0.5 text-xs bg-green-100 dark:bg-green-900/30 text-green-700 dark:text-green-400 rounded-full">
                  {s}
                </span>
              ))}
            </div>
          )}
          {antonyms && antonyms.length > 0 && (
            <div className="flex flex-wrap gap-2">
              <span className="text-xs font-medium text-gray-500">Antonyms:</span>
              {antonyms.map((a) => (
                <span key={a} className="px-2 py-0.5 text-xs bg-red-100 dark:bg-red-900/30 text-red-700 dark:text-red-400 rounded-full">
                  {a}
                </span>
              ))}
            </div>
          )}
        </div>
      )}
    </div>
  );
}
