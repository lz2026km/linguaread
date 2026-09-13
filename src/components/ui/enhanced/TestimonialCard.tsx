import { useState } from "react";
import { motion } from "framer-motion";

interface TestimonialCardProps {
  name: string;
  role?: string;
  avatar?: string;
  rating?: number;
  text: string;
  className?: string;
}

export function TestimonialCard({
  name,
  role,
  avatar,
  rating,
  text,
  className = "",
}: TestimonialCardProps) {
  const [isHovered, setIsHovered] = useState(false);

  return (
    <motion.div
      className={`bg-white dark:bg-gray-800 rounded-2xl shadow-xl p-6 ${className}`}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
      whileHover={{ y: -4 }}
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
    >
      {rating !== undefined && (
        <div className="flex gap-1 mb-3">
          {Array.from({ length: 5 }).map((_, i) => (
            <motion.svg
              key={i}
              className={`w-4 h-4 ${i < rating ? "text-yellow-400" : "text-gray-300 dark:text-gray-600"}`}
              viewBox="0 0 24 24"
              fill="currentColor"
              initial={{ opacity: 0, scale: 0 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: i * 0.05 }}
            >
              <path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z" />
            </motion.svg>
          ))}
        </div>
      )}
      <p className="text-sm text-gray-600 dark:text-gray-400 italic">&ldquo;{text}&rdquo;</p>
      <div className="mt-4 flex items-center gap-3">
        {avatar ? (
          <img src={avatar} alt={name} className="w-10 h-10 rounded-full object-cover" />
        ) : (
          <div className="w-10 h-10 rounded-full bg-gradient-to-br from-indigo-500 to-purple-500 flex items-center justify-center text-white text-sm font-bold">
            {name.charAt(0)}
          </div>
        )}
        <div>
          <p className="text-sm font-semibold text-gray-800 dark:text-gray-200">{name}</p>
          {role && <p className="text-xs text-gray-500">{role}</p>}
        </div>
      </div>
    </motion.div>
  );
}
