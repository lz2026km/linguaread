import { motion } from "framer-motion";

interface CulturalNoteProps {
  title: string;
  content: string;
  country?: string;
  flag?: string;
  category?: string;
  className?: string;
}

export function CulturalNote({
  title,
  content,
  country,
  flag,
  category,
  className = "",
}: CulturalNoteProps) {
  return (
    <motion.div
      className={`bg-white dark:bg-gray-800 rounded-2xl shadow-xl overflow-hidden ${className}`}
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      whileHover={{ y: -4 }}
    >
      {flag && (
        <div className="h-2 bg-gradient-to-r from-indigo-500 via-purple-500 to-pink-500" />
      )}
      <div className="p-5">
        <div className="flex items-center gap-3 mb-3">
          {flag && (
            <span className="text-3xl">{flag}</span>
          )}
          <div>
            <h3 className="text-sm font-bold text-gray-800 dark:text-gray-100">{title}</h3>
            {country && (
              <p className="text-xs text-gray-500">{country}</p>
            )}
          </div>
          {category && (
            <span className="ml-auto px-2 py-0.5 text-xs font-medium bg-indigo-100 dark:bg-indigo-900/30 text-indigo-600 dark:text-indigo-400 rounded-full">
              {category}
            </span>
          )}
        </div>
        <p className="text-sm text-gray-600 dark:text-gray-400 leading-relaxed">{content}</p>
      </div>
    </motion.div>
  );
}
