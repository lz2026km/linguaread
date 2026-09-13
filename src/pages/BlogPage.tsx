import { useState, useMemo } from 'react';
import { motion } from 'framer-motion';
import { useTranslation } from 'react-i18next';
import Header from '../components/Header';
import BottomNav from '../components/BottomNav';
import { blogPosts, getFeaturedPosts, searchPosts } from '../data/blog/posts';
import type { BlogPost } from '../data/blog/posts';

export default function BlogPage() {
  const { t } = useTranslation();
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState<string>('all');
  const [selectedPost, setSelectedPost] = useState<BlogPost | null>(null);

  const categories = useMemo(() => {
    const cats = new Set(blogPosts.map(p => p.category));
    return ['all', ...Array.from(cats)];
  }, []);

  const filteredPosts = useMemo(() => {
    let posts = searchQuery ? searchPosts(searchQuery) : blogPosts;
    if (selectedCategory !== 'all') {
      posts = posts.filter(p => p.category === selectedCategory);
    }
    return posts;
  }, [searchQuery, selectedCategory]);

  const featuredPosts = getFeaturedPosts();

  return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-900 text-gray-800 dark:text-white">
      <Header title="博客" />
      {/* Header */}
      <div className="sticky top-0 z-40 bg-white/80 dark:bg-gray-900/80 backdrop-blur-xl border-b border-gray-200 dark:border-gray-700 pt-20">
        <div className="max-w-6xl mx-auto px-4 py-4">
          <h1 className="text-2xl font-bold bg-gradient-to-r from-blue-600 to-purple-600 dark:from-blue-400 dark:to-purple-500 bg-clip-text text-transparent">
            {t('blog.title', 'Blog')}
          </h1>
          <p className="text-sm text-gray-500 dark:text-gray-400 mt-0.5">
            {t('blog.subtitle', 'Tips, insights, and resources for language learners')}
          </p>
        </div>
      </div>

      <div className="max-w-6xl mx-auto px-4 py-6">
        {/* Featured Posts */}
        {featuredPosts.length > 0 && !searchQuery && selectedCategory === 'all' && (
          <div className="mb-8">
            <h2 className="text-lg font-bold text-gray-800 dark:text-white mb-4">{t('blog.featured', 'Featured')}</h2>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              {featuredPosts.map((post) => (
                <motion.div
                  key={post.id}
                  whileHover={{ y: -4 }}
                  onClick={() => setSelectedPost(post)}
                  className="p-5 bg-gradient-to-br from-blue-500/10 to-purple-500/10 rounded-2xl border border-blue-500/20 cursor-pointer"
                >
                  <div className="text-3xl mb-3">{post.authorAvatar}</div>
                  <h3 className="font-bold text-gray-800 dark:text-white mb-2 line-clamp-2">{post.title}</h3>
                  <p className="text-xs text-gray-500 dark:text-gray-400 line-clamp-2 mb-3">{post.excerpt}</p>
                  <div className="flex items-center justify-between text-xs text-gray-500">
                    <span>{post.author}</span>
                    <span>{post.readTime} min read</span>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        )}

        {/* Search & Filters */}
        <div className="mb-6 space-y-3">
          <input
            type="text"
            placeholder={t('blog.search', 'Search articles...')}
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="w-full px-4 py-3 bg-white dark:bg-gray-800 border border-gray-200 dark:border-gray-700 rounded-xl text-gray-800 dark:text-white placeholder-gray-400 dark:placeholder-gray-500 focus:outline-none focus:border-blue-500"
          />

          <div className="flex gap-2 overflow-x-auto pb-2">
            {categories.map(cat => (
              <button
                key={cat}
                onClick={() => setSelectedCategory(cat)}
                className={`px-3 py-1.5 rounded-full text-xs font-medium whitespace-nowrap transition-colors ${
                  selectedCategory === cat
                    ? 'bg-blue-600 text-white'
                    : 'bg-gray-100 dark:bg-gray-700 text-gray-600 dark:text-gray-300 hover:bg-gray-200 dark:hover:bg-gray-600'
                }`}
              >
                {cat === 'all' ? t('blog.all', 'All') : cat}
              </button>
            ))}
          </div>
        </div>

        {/* Posts Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {filteredPosts.map((post) => (
            <motion.div
              key={post.id}
              whileHover={{ y: -4 }}
              onClick={() => setSelectedPost(post)}
              className="p-5 bg-white dark:bg-gray-800 rounded-xl border border-gray-200 dark:border-gray-700 shadow-sm cursor-pointer hover:border-blue-500/30 transition-all"
            >
              <div className="flex items-center gap-2 mb-3">
                <span className="text-2xl">{post.authorAvatar}</span>
                <div>
                  <p className="text-xs text-gray-500 dark:text-gray-400">{post.author}</p>
                  <p className="text-[10px] text-gray-500">
                    {new Date(post.publishedAt).toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' })}
                  </p>
                </div>
              </div>

              <h3 className="font-semibold text-gray-800 dark:text-white mb-2 line-clamp-2">{post.title}</h3>
              <p className="text-xs text-gray-500 dark:text-gray-400 line-clamp-3 mb-3">{post.excerpt}</p>

              <div className="flex items-center justify-between">
                <span className="px-2 py-0.5 bg-gray-100 dark:bg-gray-700 rounded text-[10px] text-gray-500 dark:text-gray-400">
                  {post.category}
                </span>
                <span className="text-[10px] text-gray-500">{post.readTime} min</span>
              </div>

              <div className="flex flex-wrap gap-1 mt-2">
                {post.tags.slice(0, 3).map(tag => (
                  <span key={tag} className="text-[10px] text-blue-600 dark:text-blue-400">#{tag}</span>
                ))}
              </div>
            </motion.div>
          ))}
        </div>

        {filteredPosts.length === 0 && (
          <div className="text-center py-12 text-gray-500">
            <p className="text-4xl mb-4">📝</p>
            <p>{t('blog.noResults', 'No articles found')}</p>
          </div>
        )}
      </div>

      {/* Post Detail Modal */}
      {selectedPost && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          className="fixed inset-0 z-50 bg-black/60 flex items-center justify-center p-4"
          onClick={() => setSelectedPost(null)}
        >
          <motion.div
            initial={{ scale: 0.9, y: 20 }}
            animate={{ scale: 1, y: 0 }}
            onClick={(e) => e.stopPropagation()}
            className="w-full max-w-2xl bg-white dark:bg-gray-800 rounded-2xl p-6 max-h-[80vh] overflow-y-auto"
          >
            <div className="flex items-center justify-between mb-4">
              <div className="flex items-center gap-2">
                <span className="text-3xl">{selectedPost.authorAvatar}</span>
                <div>
                  <p className="font-medium text-gray-800 dark:text-white">{selectedPost.author}</p>
                  <p className="text-xs text-gray-500 dark:text-gray-400">
                    {new Date(selectedPost.publishedAt).toLocaleDateString('en-US', { month: 'long', day: 'numeric', year: 'numeric' })} • {selectedPost.readTime} min read
                  </p>
                </div>
              </div>
              <button onClick={() => setSelectedPost(null)} className="text-gray-500 hover:text-gray-800 dark:text-gray-400 dark:hover:text-white">✕</button>
            </div>

            <h2 className="text-2xl font-bold text-gray-800 dark:text-white mb-4">{selectedPost.title}</h2>
            <p className="text-gray-600 dark:text-gray-300 leading-relaxed mb-4">{selectedPost.excerpt}</p>
            <p className="text-gray-500 dark:text-gray-400 text-sm leading-relaxed">{selectedPost.content}</p>

            <div className="flex flex-wrap gap-2 mt-6">
              {selectedPost.tags.map(tag => (
                <span key={tag} className="px-2 py-1 bg-gray-100 dark:bg-gray-700 rounded text-xs text-gray-500 dark:text-gray-400">#{tag}</span>
              ))}
            </div>
          </motion.div>
        </motion.div>
      )}
      <BottomNav />
    </div>
  );
}
