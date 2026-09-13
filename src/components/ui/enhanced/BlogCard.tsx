import { motion } from "framer-motion";

interface BlogCardProps {
  title: string;
  excerpt: string;
  thumbnail?: string;
  author: string;
  publishedAt: string;
  readTime?: string;
  tags?: string[];
  onClick?: () => void;
  className?: string;
}

export function BlogCard({
  title,
  excerpt,
  thumbnail,
  author,
  publishedAt,
  readTime,
  tags,
  onClick,
  className = "",
}: BlogCardProps) {
  return (
    <motion.div
      className={`bg-white dark:bg-gray-800 rounded-2xl shadow-xl overflow-hidden cursor-pointer ${className}`}
      onClick={onClick}
      whileHover={{ y: -4 }}
      whileTap={{ scale: 0.98 }}
    >
      {thumbnail && (
        <div className="h-40 bg-gray-200 dark:bg-gray-700">
          <img src={thumbnail} alt={title} className="w-full h-full object-cover" />
        </div>
      )}

      <div className="p-5">
        {tags && tags.length > 0 && (
          <div className="flex flex-wrap gap-2 mb-3">
            {tags.slice(0, 3).map((tag) => (
              <span key={tag} className="px-2 py-0.5 text-xs bg-indigo-100 dark:bg-indigo-900/30 text-indigo-600 dark:text-indigo-400 rounded-full">
                {tag}
              </span>
            ))}
          </div>
        )}

        <h3 className="text-lg font-bold text-gray-800 dark:text-gray-100 line-clamp-2">{title}</h3>
        <p className="mt-2 text-sm text-gray-600 dark:text-gray-400 line-clamp-2">{excerpt}</p>

        <div className="mt-4 flex items-center justify-between text-xs text-gray-500">
          <div className="flex items-center gap-2">
            <div className="w-6 h-6 rounded-full bg-gradient-to-br from-indigo-500 to-purple-500 flex items-center justify-center text-white text-xs font-bold">
              {author.charAt(0)}
            </div>
            <span>{author}</span>
          </div>
          <div className="flex items-center gap-2">
            <span>{publishedAt}</span>
            {readTime && <span>• {readTime}</span>}
          </div>
        </div>
      </div>
    </motion.div>
  );
}
