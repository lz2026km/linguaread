import React, { useState, useCallback } from 'react';
import { motion } from 'framer-motion';
import { ArrowLeft, Share2, Bookmark, Clock, Eye } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import { useApp } from '../../context/useApp';
import { sanitizeContent } from '../../services/security/sanitize';

interface BlogContent {
  id: string;
  title: string;
  content: string;
  coverImage: string;
  author: string;
  authorAvatar: string;
  readTime: number;
  views: number;
  publishedAt: string;
  category: string;
}

interface BlogReaderProps {
  article: BlogContent;
  isBookmarked: boolean;
  onBookmark: () => void;
  onShare: () => void;
}

const BlogReader: React.FC<BlogReaderProps> = ({
  article,
  isBookmarked,
  onBookmark,
  onShare,
}) => {
  const { darkMode } = useApp();
  const navigate = useNavigate();
  const [fontSize, setFontSize] = useState(16);

  const increaseFontSize = useCallback(() => setFontSize(prev => Math.min(prev + 2, 24)), []);
  const decreaseFontSize = useCallback(() => setFontSize(prev => Math.max(prev - 2, 12)), []);

  return (
    <div className={`min-h-screen ${darkMode ? 'bg-gray-900' : 'bg-white'}`}>
      <div className={`sticky top-0 z-40 border-b backdrop-blur-lg ${
        darkMode ? 'bg-gray-900/80 border-gray-800' : 'bg-white/80 border-gray-100'
      }`}>
        <div className="flex items-center justify-between px-4 py-3 max-w-3xl mx-auto">
          <button
            onClick={() => navigate(-1)}
            className={`p-2 rounded-xl transition-colors ${
              darkMode ? 'hover:bg-gray-800 text-gray-300' : 'hover:bg-gray-100 text-gray-600'
            }`}
          >
            <ArrowLeft className="w-5 h-5" />
          </button>

          <div className="flex items-center gap-2">
            <button
              onClick={decreaseFontSize}
              className={`w-8 h-8 rounded-lg text-sm font-medium ${
                darkMode ? 'bg-gray-800 text-gray-300' : 'bg-gray-100 text-gray-600'
              }`}
            >
              A-
            </button>
            <span className={`text-xs ${darkMode ? 'text-gray-500' : 'text-gray-400'}`}>
              {fontSize}px
            </span>
            <button
              onClick={increaseFontSize}
              className={`w-8 h-8 rounded-lg text-sm font-medium ${
                darkMode ? 'bg-gray-800 text-gray-300' : 'bg-gray-100 text-gray-600'
              }`}
            >
              A+
            </button>

            <div className="w-px h-6 mx-1 bg-gray-200 dark:bg-gray-700" />

            <button
              onClick={onBookmark}
              className={`p-2 rounded-xl transition-colors ${
                isBookmarked
                  ? 'text-indigo-500 bg-indigo-50 dark:bg-indigo-900/20'
                  : darkMode ? 'hover:bg-gray-800 text-gray-300' : 'hover:bg-gray-100 text-gray-600'
              }`}
            >
              <Bookmark className={`w-5 h-5 ${isBookmarked ? 'fill-current' : ''}`} />
            </button>

            <button
              onClick={onShare}
              className={`p-2 rounded-xl transition-colors ${
                darkMode ? 'hover:bg-gray-800 text-gray-300' : 'hover:bg-gray-100 text-gray-600'
              }`}
            >
              <Share2 className="w-5 h-5" />
            </button>
          </div>
        </div>
      </div>

      <article className="max-w-3xl mx-auto px-4 py-6">
        <motion.header
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="mb-6"
        >
          <span className="inline-block px-3 py-1 rounded-full text-xs font-medium bg-indigo-500 text-white mb-4">
            {article.category}
          </span>
          <h1 className={`text-2xl sm:text-3xl font-bold mb-4 ${
            darkMode ? 'text-white' : 'text-gray-800'
          }`}>
            {article.title}
          </h1>

          <div className="flex items-center gap-4">
            <div className="flex items-center gap-2">
              <img
                src={article.authorAvatar}
                alt={article.author}
                className="w-8 h-8 rounded-full object-cover"
                onError={(e) => {
                  (e.target as HTMLImageElement).src = `data:image/svg+xml,${encodeURIComponent(
                    `<svg xmlns="http://www.w3.org/2000/svg" width="32" height="32"><rect width="32" height="32" fill="%236366f1"/><text x="16" y="22" text-anchor="middle" fill="white" font-size="14">${article.author[0]}</text></svg>`
                  )}`;
                }}
              />
              <span className={`text-sm font-medium ${darkMode ? 'text-gray-300' : 'text-gray-700'}`}>
                {article.author}
              </span>
            </div>
            <span className={`text-xs ${darkMode ? 'text-gray-500' : 'text-gray-400'}`}>
              {new Date(article.publishedAt).toLocaleDateString('zh-CN')}
            </span>
            <span className={`text-xs flex items-center gap-1 ${darkMode ? 'text-gray-500' : 'text-gray-400'}`}>
              <Clock className="w-3 h-3" />
              {article.readTime}鍒嗛挓
            </span>
            <span className={`text-xs flex items-center gap-1 ${darkMode ? 'text-gray-500' : 'text-gray-400'}`}>
              <Eye className="w-3 h-3" />
              {article.views}
            </span>
          </div>
        </motion.header>

        {article.coverImage && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="mb-8 rounded-2xl overflow-hidden"
          >
            <img
              src={article.coverImage}
              alt={article.title}
              className="w-full h-48 sm:h-64 object-cover"
            />
          </motion.div>
        )}

        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.2 }}
          className={`prose prose-lg max-w-none ${
            darkMode ? 'prose-invert' : ''
          }`}
          style={{ fontSize: `${fontSize}px`, lineHeight: '1.8' }}
          dangerouslySetInnerHTML={{ __html: sanitizeContent(article.content) }}
        />
      </article>
    </div>
  );
};

export default BlogReader;

