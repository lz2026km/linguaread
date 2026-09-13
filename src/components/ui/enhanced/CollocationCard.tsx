import { motion } from "framer-motion";

interface CollocationCardProps {
  word: string;
  collocations: { pattern: string; example: string }[];
  className?: string;
}

export function CollocationCard({
  word,
  collocations,
  className = "",
}: CollocationCardProps) {
  return (
    <div className={`bg-white dark:bg-gray-800 rounded-2xl shadow-xl p-5 ${className}`}>
      <div className="flex items-center gap-2 mb-4">
        <div className="w-8 h-8 rounded-lg bg-indigo-100 dark:bg-indigo-900/30 flex items-center justify-center">
          <svg className="w-4 h-4 text-indigo-600 dark:text-indigo-400" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2}>
            <path d="M13.828 10.172a4 4 0 00-5.656 0l-4 4a4 4 0 105.656 5.656l1.102-1.101m-.758-4.899a4 4 0 005.656 0l4-4a4 4 0 00-5.656-5.656l-1.1 1.1" />
          </svg>
        </div>
        <h3 className="text-sm font-bold text-gray-800 dark:text-gray-100">
          Collocations with &quot;{word}&quot;
        </h3>
      </div>

      <div className="space-y-3">
        {collocations.map((collocation, index) => (
          <motion.div
            key={index}
            className="p-3 rounded-xl bg-gray-50 dark:bg-gray-900"
            initial={{ opacity: 0, x: -10 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: index * 0.1 }}
          >
            <p className="text-sm font-medium text-indigo-600 dark:text-indigo-400">
              {collocation.pattern}
            </p>
            <p className="mt-1 text-xs text-gray-500 italic">&quot;{collocation.example}&quot;</p>
          </motion.div>
        ))}
      </div>
    </div>
  );
}
