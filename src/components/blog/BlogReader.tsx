import React, { useState, useCallback } from 'react';
import { motion } from 'framer-motion';
import { ArrowLeft, Share2, Bookmark, Clock, Eye } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import { useApp } from '../../context/useApp';
import { sanitizeContent } from '../../services/security/sanitize';
import Button from '../ui/Button';
import StickyToolbar from '../ui/StickyToolbar';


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
      <StickyToolbar label="阅读工具栏" className={darkMode ? '!border-gray-800 !py-3' : '!py-3'}>
        <div className="flex items-center justify-between w-full max-w-3xl mx-auto">
          <Button variant="ghost"
            onClick={() => navigate(-1)}
            aria-label="返回"
            className={`p-2 rounded-control transition-colors ${
              darkMode ? 'hover:bg-gray-800 text-text-muted' : 'hover:bg-gray-100 text-gray-600'
            }`}
          >
            <ArrowLeft className="w-5 h-5" />
          </Button>

          <div className="flex items-center gap-2">
            <Button variant="ghost"
              onClick={decreaseFontSize}
              aria-label="缩小字号"
              className={`w-8 h-8 rounded-lg text-sm font-medium ${
                darkMode ? 'bg-gray-800 text-text-muted' : 'bg-gray-100 text-gray-600'
              }`}
            >
              A-
            </Button>
            <span className={`text-xs ${darkMode ? 'text-text-muted' : 'text-text-muted'}`}>
              {fontSize}px
            </span>
            <Button variant="ghost"
              onClick={increaseFontSize}
              aria-label="放大字号"
              className={`w-8 h-8 rounded-lg text-sm font-medium ${
                darkMode ? 'bg-gray-800 text-text-muted' : 'bg-gray-100 text-gray-600'
              }`}
            >
              A+
            </Button>

            <div className="w-px h-6 mx-1 bg-gray-200 dark:bg-gray-700" />

            <Button variant="ghost"
              onClick={onBookmark}
              aria-label={isBookmarked ? '取消收藏' : '收藏文章'}
              className={`p-2 rounded-control transition-colors ${
                isBookmarked
                  ? 'text-indigo-500 bg-indigo-50 dark:bg-indigo-900/20'
                  : darkMode ? 'hover:bg-gray-800 text-text-muted' : 'hover:bg-gray-100 text-gray-600'
              }`}
            >
              <Bookmark className={`w-5 h-5 ${isBookmarked ? 'fill-current' : ''}`} />
            </Button>

            <Button variant="ghost"
              onClick={onShare}
              aria-label="分享文章"
              className={`p-2 rounded-control transition-colors ${
                darkMode ? 'hover:bg-gray-800 text-text-muted' : 'hover:bg-gray-100 text-gray-600'
              }`}
            >
              <Share2 className="w-5 h-5" />
            </Button>
          </div>
        </div>
      </StickyToolbar>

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
              <span className={`text-sm font-medium ${darkMode ? 'text-text-muted' : 'text-gray-700'}`}>
                {article.author}
              </span>
            </div>
            <span className={`text-xs ${darkMode ? 'text-text-muted' : 'text-text-muted'}`}>
              {new Date(article.publishedAt).toLocaleDateString('zh-CN')}
            </span>
            <span className={`text-xs flex items-center gap-1 ${darkMode ? 'text-text-muted' : 'text-text-muted'}`}>
              <Clock className="w-3 h-3" />
              {article.readTime}鍒嗛挓
            </span>
            <span className={`text-xs flex items-center gap-1 ${darkMode ? 'text-text-muted' : 'text-text-muted'}`}>
              <Eye className="w-3 h-3" />
              {article.views}
            </span>
          </div>
        </motion.header>

        {article.coverImage && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="mb-8 rounded-card overflow-hidden"
          >
            {article.coverImage.startsWith('gradient://') ? (
              (() => {
                const parts = article.coverImage.split('/');
                const c2 = parts[parts.length - 1] || '6366f1';
                const c1 = parts[parts.length - 2] || '8b5cf6';
                return (
                  <div
                    role="img"
                    aria-label={article.title}
                    className="w-full h-48 sm:h-64"
                    style={{ background: `linear-gradient(135deg, #${c1}, #${c2})` }}
                  />
                );
              })()
            ) : (
              <img
                src={article.coverImage}
                alt={article.title}
                className="w-full h-48 sm:h-64 object-cover"
              />
            )}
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

