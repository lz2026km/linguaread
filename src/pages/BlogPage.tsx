import { useState, useMemo, useEffect } from 'react';
import { motion } from 'framer-motion';
import { useTranslation } from 'react-i18next';
import { FilePenLine, X, SearchX } from 'lucide-react';
import Header from '../components/Header';
import PageContainer from '../components/ui/PageContainer';
import PageHeader from '../components/ui/PageHeader';
import Button from '../components/ui/Button';
import EmptyState from '../components/ui/EmptyState';
import Skeleton from '../components/skeletons/Skeleton';
import { blogPosts, getFeaturedPosts, searchPosts } from '../data/blog/posts';
import type { BlogPost } from '../data/blog/posts';
import BlogKit from '../components/blog/BlogKit';

export default function BlogPage() {
  const { t } = useTranslation();
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState<string>('all');
  const [selectedPost, setSelectedPost] = useState<BlogPost | null>(null);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    const id = requestAnimationFrame(() => setIsLoading(false));
    return () => cancelAnimationFrame(id);
  }, []);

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
      <Header title={t('blog.pageTitle', '博客')} />
      <PageContainer width="wide">
        <PageHeader
          title={t('blog.title', 'Blog')}
          subtitle={t('blog.subtitle', 'Tips, insights, and resources for language learners')}
          icon={<FilePenLine />}
        />
        <BlogKit />

        {/* Featured Posts */}
        {featuredPosts.length > 0 && !searchQuery && selectedCategory === 'all' && (
          <div className="mb-8">
            <h2 className="text-lg font-bold text-gray-800 dark:text-white mb-4">{t('blog.featured', 'Featured')}</h2>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              {featuredPosts.map((post) => (
                <motion.div
                  key={post.id}
                  whileHover={{ y: -4 }}
                  role="button"
                  tabIndex={0}
                  onKeyDown={(e) => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); setSelectedPost(post); } }}
                  onClick={() => setSelectedPost(post)}
                  className="p-5 bg-gradient-to-br from-indigo-500/10 to-violet-500/10 rounded-2xl border border-indigo-500/20 cursor-pointer transition-colors hover:border-indigo-400"
                >
                  <div className="text-3xl mb-3">{post.authorAvatar}</div>
                  <h3 className="font-bold text-gray-800 dark:text-white mb-2 line-clamp-2">{post.title}</h3>
                  <p className="text-xs text-gray-500 dark:text-gray-300 line-clamp-2 mb-3">{post.excerpt}</p>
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
            className="w-full px-4 py-3 bg-white dark:bg-gray-800 border border-gray-200 dark:border-gray-700 rounded-xl text-gray-800 dark:text-white placeholder-gray-400 dark:placeholder-gray-500 focus:outline-none focus:border-indigo-500"
          />

          <div className="flex gap-2 overflow-x-auto pb-2">
            {categories.map(cat => (
              <Button
                key={cat}
                onClick={() => setSelectedCategory(cat)}
                variant={selectedCategory === cat ? 'primary' : 'secondary'}
                size="xs"
                className="!rounded-full !h-auto !py-1.5 !px-3 whitespace-nowrap"
              >
                {cat === 'all' ? t('blog.all', 'All') : cat}
              </Button>
            ))}
          </div>
        </div>

        {/* Posts Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-3 gap-4" aria-busy={isLoading}>
          {isLoading
            ? Array.from({ length: 6 }).map((_, i) => (
                <div key={i} className="p-5 bg-white dark:bg-gray-800 rounded-2xl border border-gray-200 dark:border-gray-700 shadow-sm">
                  <Skeleton className="w-10 h-10 rounded-full mb-3" />
                  <Skeleton className="h-5 w-3/4 mb-2" />
                  <Skeleton className="h-3 w-full mb-1" />
                  <Skeleton className="h-3 w-2/3" />
                </div>
              ))
            : filteredPosts.map((post) => (
            <motion.div
              key={post.id}
              whileHover={{ y: -4 }}
              role="button"
              tabIndex={0}
              onKeyDown={(e) => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); setSelectedPost(post); } }}
              onClick={() => setSelectedPost(post)}
              className="p-5 bg-white dark:bg-gray-800 rounded-2xl border border-gray-200 dark:border-gray-700 shadow-sm cursor-pointer hover:border-indigo-500/30 transition-colors"
            >
              <div className="flex items-center gap-2 mb-3">
                <span className="text-2xl">{post.authorAvatar}</span>
                <div>
                  <p className="text-xs text-gray-500 dark:text-gray-300">{post.author}</p>
                  <p className="text-[10px] text-gray-500">
                    {new Date(post.publishedAt).toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' })}
                  </p>
                </div>
              </div>

              <h3 className="font-semibold text-gray-800 dark:text-white mb-2 line-clamp-2">{post.title}</h3>
              <p className="text-xs text-gray-500 dark:text-gray-300 line-clamp-3 mb-3">{post.excerpt}</p>

              <div className="flex items-center justify-between">
                <span className="px-2 py-0.5 bg-gray-100 dark:bg-gray-700 rounded text-[10px] text-gray-500 dark:text-gray-300">
                  {post.category}
                </span>
                <span className="text-[10px] text-gray-500">{post.readTime} min</span>
              </div>

              <div className="flex flex-wrap gap-1 mt-2">
                {post.tags.slice(0, 3).map(tag => (
                  <span key={tag} className="text-[10px] text-indigo-600 dark:text-indigo-400">#{tag}</span>
                ))}
              </div>
            </motion.div>
            ))}
        </div>

        {!isLoading && filteredPosts.length === 0 && (
          <EmptyState icon={<SearchX />} title={t('blog.noResults', 'No articles found')} description={t('blog.noResultsHint', '试试其他关键词或分类')} />
        )}
      </PageContainer>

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
                  <p className="text-xs text-gray-500 dark:text-gray-300">
                    {new Date(selectedPost.publishedAt).toLocaleDateString('en-US', { month: 'long', day: 'numeric', year: 'numeric' })} • {selectedPost.readTime} min read
                  </p>
                </div>
              </div>
              <Button onClick={() => setSelectedPost(null)} variant="ghost" size="sm" className="!px-1.5" aria-label={t('common.close', '关闭')}>
                <X className="w-5 h-5" />
              </Button>
            </div>

            <h2 className="text-2xl font-bold text-gray-800 dark:text-white mb-4">{selectedPost.title}</h2>
            <p className="text-gray-600 dark:text-gray-300 leading-relaxed mb-4">{selectedPost.excerpt}</p>
            <p className="text-gray-500 dark:text-gray-300 text-sm leading-relaxed">{selectedPost.content}</p>

            <div className="flex flex-wrap gap-2 mt-6">
              {selectedPost.tags.map(tag => (
                <span key={tag} className="px-2 py-1 bg-gray-100 dark:bg-gray-700 rounded text-xs text-gray-500 dark:text-gray-300">#{tag}</span>
              ))}
            </div>
          </motion.div>
        </motion.div>
      )}
    </div>
  );
}
