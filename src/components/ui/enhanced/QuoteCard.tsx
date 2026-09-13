import { useState } from "react";
import { motion } from "framer-motion";

interface QuoteCardProps {
  text: string;
  author: string;
  source?: string;
  variant?: "default" | "gradient" | "minimal";
  className?: string;
}

export function QuoteCard({
  text,
  author,
  source,
  variant = "default",
  className = "",
}: QuoteCardProps) {
  const [isHovered, setIsHovered] = useState(false);

  if (variant === "minimal") {
    return (
      <motion.div
        className={`py-6 px-8 ${className}`}
        onMouseEnter={() => setIsHovered(true)}
        onMouseLeave={() => setIsHovered(false)}
      >
        <div className="text-4xl text-indigo-500/30 font-serif leading-none">&ldquo;</div>
        <p className="mt-2 text-lg text-gray-700 dark:text-gray-300 italic">{text}</p>
        <div className="mt-4">
          <p className="text-sm font-medium text-gray-800 dark:text-gray-200">{author}</p>
          {source && <p className="text-xs text-gray-500">{source}</p>}
        </div>
      </motion.div>
    );
  }

  if (variant === "gradient") {
    return (
      <motion.div
        className={`relative overflow-hidden rounded-2xl p-6 bg-gradient-to-br from-indigo-500 via-purple-500 to-pink-500 ${className}`}
        onMouseEnter={() => setIsHovered(true)}
        onMouseLeave={() => setIsHovered(false)}
        whileHover={{ scale: 1.02 }}
      >
        <motion.div
          className="absolute inset-0 opacity-20"
          animate={{
            backgroundPosition: isHovered ? "100% 100%" : "0% 0%",
          }}
          transition={{ duration: 2 }}
        />
        <div className="relative z-10">
          <svg className="w-8 h-8 text-white/50 mb-2" viewBox="0 0 24 24" fill="currentColor">
            <path d="M14.017 21v-7.391c0-5.704 3.731-9.57 8.983-10.609l.995 2.151c-2.432.917-3.995 3.638-3.995 5.849h4v10h-9.983zm-14.017 0v-7.391c0-5.704 3.748-9.57 9-10.609l.996 2.151c-2.433.917-3.996 3.638-3.996 5.849h3.983v10h-9.983z" />
          </svg>
          <p className="text-lg text-white font-medium italic">{text}</p>
          <div className="mt-4">
            <p className="text-sm font-semibold text-white">{author}</p>
            {source && <p className="text-xs text-white/70">{source}</p>}
          </div>
        </div>
      </motion.div>
    );
  }

  return (
    <motion.div
      className={`bg-white dark:bg-gray-800 rounded-2xl shadow-xl p-6 ${className}`}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
      whileHover={{ y: -4 }}
    >
      <div className="text-4xl text-indigo-500/20 font-serif leading-none">&ldquo;</div>
      <p className="mt-2 text-lg text-gray-700 dark:text-gray-300 italic">{text}</p>
      <div className="mt-4 flex items-center gap-3">
        <div className="w-10 h-10 rounded-full bg-gradient-to-br from-indigo-500 to-purple-500 flex items-center justify-center text-white text-sm font-bold">
          {author.charAt(0)}
        </div>
        <div>
          <p className="text-sm font-medium text-gray-800 dark:text-gray-200">{author}</p>
          {source && <p className="text-xs text-gray-500">{source}</p>}
        </div>
      </div>
    </motion.div>
  );
}
