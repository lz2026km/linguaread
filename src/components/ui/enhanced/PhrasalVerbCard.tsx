import { motion } from "framer-motion";

interface PhrasalVerbProps {
  verb: string;
  meaning: string;
  examples: string[];
  synonyms?: string[];
  className?: string;
}

export function PhrasalVerbCard({
  verb,
  meaning,
  examples,
  synonyms,
  className = "",
}: PhrasalVerbProps) {
  return (
    <motion.div
      className={`bg-white dark:bg-gray-800 rounded-2xl shadow-xl p-5 ${className}`}
      whileHover={{ y: -4 }}
    >
      <div className="flex items-center gap-2 mb-3">
        <div className="w-8 h-8 rounded-lg bg-purple-100 dark:bg-purple-900/30 flex items-center justify-center">
          <svg className="w-4 h-4 text-purple-600 dark:text-purple-400" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2}>
            <path d="M13 10V3L4 14h7v7l9-11h-7z" />
          </svg>
        </div>
        <h3 className="text-lg font-bold text-gray-800 dark:text-gray-100">{verb}</h3>
      </div>

      <p className="text-sm text-gray-600 dark:text-gray-400 mb-3">{meaning}</p>

      <div className="space-y-2">
        <p className="text-xs font-semibold text-gray-500 uppercase">Examples</p>
        {examples.map((example, index) => (
          <motion.div
            key={index}
            className="pl-3 border-l-2 border-purple-300 dark:border-purple-700"
            initial={{ opacity: 0, x: -10 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: index * 0.1 }}
          >
            <p className="text-sm text-gray-700 dark:text-gray-300 italic">&quot;{example}&quot;</p>
          </motion.div>
        ))}
      </div>

      {synonyms && synonyms.length > 0 && (
        <div className="mt-3 pt-3 border-t border-gray-100 dark:border-gray-700">
          <p className="text-xs font-semibold text-gray-500 uppercase mb-2">Synonyms</p>
          <div className="flex flex-wrap gap-2">
            {synonyms.map((syn) => (
              <span
                key={syn}
                className="px-2 py-0.5 text-xs bg-purple-100 dark:bg-purple-900/30 text-purple-700 dark:text-purple-400 rounded-full"
              >
                {syn}
              </span>
            ))}
          </div>
        </div>
      )}
    </motion.div>
  );
}
