import React from 'react';
import { motion } from 'framer-motion';
import { Clock, BookOpen, Eye } from 'lucide-react';
import { useApp } from '../../context/useApp';

interface BlogCardProps {
  id: string;
  title: string;
  excerpt: string;
  coverImage: string;
  author: string;
  readTime: number;
  views: number;
  category: string;
  publishedAt: string;
  onClick: () => void;
}

const BlogCard: React.FC<BlogCardProps> = ({
  title,
  excerpt,
  coverImage,
  author,
  readTime,
  views,
  category,
  publishedAt,
  onClick,
}) => {
  const { darkMode } = useApp();

  return (
    <motion.article
      whileHover={{ y: -2 }}
      whileTap={{ scale: 0.98 }}
      onClick={onClick}
      className={`rounded-card overflow-hidden border cursor-pointer transition-shadow hover:shadow-lg ${
        darkMode ? 'bg-gray-800 border-gray-700' : 'bg-white border-gray-100'
      }`}
    >
      <div className="relative h-40 overflow-hidden">
        {coverImage.startsWith('gradient://') ? (
          (() => {
            const parts = coverImage.split('/');
            const c2 = parts[parts.length - 1] || '6366f1';
            const c1 = parts[parts.length - 2] || '8b5cf6';
            return (
              <div
                role="img"
                aria-label={title}
                className="w-full h-full transition-transform hover:scale-105"
                style={{ background: `linear-gradient(135deg, #${c1}, #${c2})` }}
              />
            );
          })()
        ) : (
          <img
            src={coverImage}
            alt={title}
            className="w-full h-full object-cover transition-transform hover:scale-105"
            onError={(e) => {
              (e.target as HTMLImageElement).src = `data:image/svg+xml,${encodeURIComponent(
                `<svg xmlns="http://www.w3.org/2000/svg" width="400" height="160"><rect width="400" height="160" fill="%236366f1"/><text x="200" y="85" text-anchor="middle" fill="white" font-size="16">${title}</text></svg>`
              )}`;
            }}
          />
        )}
        <div className="absolute top-3 left-3">
          <span className="px-2 py-1 rounded-full text-xs font-medium bg-indigo-500 text-white">
            {category}
          </span>
        </div>
      </div>

      <div className="p-4">
        <h3 className={`font-bold text-lg line-clamp-2 mb-2 ${
          darkMode ? 'text-white' : 'text-gray-800'
        }`}>
          {title}
        </h3>
        <p className={`text-sm line-clamp-2 mb-3 ${
          darkMode ? 'text-text-muted' : 'text-text-muted'
        }`}>
          {excerpt}
        </p>

        <div className="flex items-center justify-between">
          <div className="flex items-center gap-3">
            <span className={`text-xs ${darkMode ? 'text-text-muted' : 'text-text-muted'}`}>
              {author}
            </span>
            <span className={`text-xs ${darkMode ? 'text-text-muted' : 'text-text-muted'}`}>
              {new Date(publishedAt).toLocaleDateString('zh-CN')}
            </span>
          </div>

          <div className="flex items-center gap-3 text-xs text-text-muted">
            <span className="flex items-center gap-1">
              <Clock className="w-3 h-3" />
              {readTime}鍒嗛挓
            </span>
            <span className="flex items-center gap-1">
              <Eye className="w-3 h-3" />
              {views}
            </span>
          </div>
        </div>
      </div>
    </motion.article>
  );
};

export default BlogCard;

