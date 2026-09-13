import { useState } from "react";
import { motion } from "framer-motion";

interface VideoCardProps {
  title: string;
  thumbnail?: string;
  duration?: string;
  views?: number;
  onClick?: () => void;
  className?: string;
}

export function VideoCard({
  title,
  thumbnail,
  duration,
  views,
  onClick,
  className = "",
}: VideoCardProps) {
  const [isHovered, setIsHovered] = useState(false);

  return (
    <motion.div
      className={`bg-white dark:bg-gray-800 rounded-2xl shadow-xl overflow-hidden cursor-pointer ${className}`}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
      onClick={onClick}
      whileHover={{ y: -4 }}
      whileTap={{ scale: 0.98 }}
    >
      <div className="relative aspect-video bg-gray-200 dark:bg-gray-700">
        {thumbnail ? (
          <img src={thumbnail} alt={title} className="w-full h-full object-cover" />
        ) : (
          <div className="w-full h-full flex items-center justify-center bg-gradient-to-br from-indigo-500 to-purple-500">
            <svg className="w-12 h-12 text-white/80" viewBox="0 0 24 24" fill="currentColor">
              <path d="M8 5v14l11-7z" />
            </svg>
          </div>
        )}

        {duration && (
          <div className="absolute bottom-2 right-2 px-2 py-0.5 bg-black/70 text-white text-xs rounded-md">
            {duration}
          </div>
        )}

        <motion.div
          className="absolute inset-0 bg-black/20 flex items-center justify-center"
          initial={{ opacity: 0 }}
          animate={{ opacity: isHovered ? 1 : 0 }}
        >
          <motion.div
            className="w-14 h-14 rounded-full bg-white/90 flex items-center justify-center"
            initial={{ scale: 0.8 }}
            animate={{ scale: isHovered ? 1 : 0.8 }}
          >
            <svg className="w-6 h-6 text-indigo-600 ml-1" viewBox="0 0 24 24" fill="currentColor">
              <path d="M8 5v14l11-7z" />
            </svg>
          </motion.div>
        </motion.div>
      </div>

      <div className="p-4">
        <h3 className="text-sm font-semibold text-gray-800 dark:text-gray-100 line-clamp-2">{title}</h3>
        {views !== undefined && (
          <p className="mt-1 text-xs text-gray-500">{views.toLocaleString()} views</p>
        )}
      </div>
    </motion.div>
  );
}
