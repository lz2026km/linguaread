/**
 * Blog kit: mounts the standalone BlogCard / BlogFilters / BlogReader
 * components with data from the shared blog corpus.
 */
import React, { useMemo, useState } from 'react';
import { blogPosts } from '../../data/blog/posts';
import type { BlogPost } from '../../data/blog/posts';
import BlogCard from './BlogCard';
import BlogFilters from './BlogFilters';
import BlogReader from './BlogReader';

const toReaderContent = (post: BlogPost) => ({
  id: post.id,
  title: post.title,
  content: post.content,
  coverImage: post.image || '',
  author: post.author,
  authorAvatar: post.authorAvatar,
  readTime: post.readTime,
  views: 0,
  publishedAt: post.publishedAt,
  category: post.category,
});

const BlogKit: React.FC = () => {
  const [category, setCategory] = useState('all');
  const [selected, setSelected] = useState<BlogPost | null>(null);
  const [bookmarked, setBookmarked] = useState(false);

  const categories = useMemo(
    () => ['all', ...Array.from(new Set(blogPosts.map((p) => p.category)))],
    [],
  );
  const posts = useMemo(
    () => (category === 'all' ? blogPosts : blogPosts.filter((p) => p.category === category)).slice(0, 12),
    [category],
  );

  if (selected) {
    return (
      <section data-testid="blog-kit-reader">
        <BlogReader
          article={toReaderContent(selected)}
          isBookmarked={bookmarked}
          onBookmark={() => setBookmarked((v) => !v)}
          onShare={() => undefined}
        />
        <button type="button" onClick={() => setSelected(null)} className="mt-4 px-4 py-2 text-sm rounded-control border border-gray-200 dark:border-gray-600">
          Back to posts
        </button>
      </section>
    );
  }

  return (
    <section data-testid="blog-kit" className="space-y-4">
      <BlogFilters categories={categories} activeCategory={category} onCategoryChange={setCategory} />
      <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-4">
        {posts.map((post) => (
          <BlogCard
            key={post.id}
            id={post.id}
            title={post.title}
            excerpt={post.excerpt}
            coverImage={post.image || ''}
            author={post.author}
            readTime={post.readTime}
            views={0}
            category={post.category}
            publishedAt={post.publishedAt}
            onClick={() => setSelected(post)}
          />
        ))}
      </div>
    </section>
  );
};

export default BlogKit;
