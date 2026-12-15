/**
 * Blog kit: mounts the standalone BlogCard / BlogFilters / BlogReader
 * components with data from the shared blog corpus.
 */
import React, { useMemo, useState } from 'react';
import type { BlogPost } from '../../data/blog/posts';
import BlogCard from './BlogCard';
import BlogFilters from './BlogFilters';
import BlogReader from './BlogReader';
import Button from '../ui/Button';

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

interface BlogKitProps {
  /** Posts are supplied by the page so this component never imports the corpus. */
  posts: BlogPost[];
}

const BlogKit: React.FC<BlogKitProps> = ({ posts: allPosts }) => {
  const [category, setCategory] = useState('all');
  const [selected, setSelected] = useState<BlogPost | null>(null);
  const [bookmarked, setBookmarked] = useState(false);

  const categories = useMemo(
    () => ['all', ...Array.from(new Set(allPosts.map((p) => p.category)))],
    [allPosts],
  );
  const posts = useMemo(
    () => (category === 'all' ? allPosts : allPosts.filter((p) => p.category === category)).slice(0, 12),
    [category, allPosts],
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
        <Button type="button" variant="outline" size="sm" onClick={() => setSelected(null)} className="mt-4">
          Back to posts
        </Button>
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
