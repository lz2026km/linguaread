import { expandedBlogPosts } from './expanded-posts';
import { techBlogPosts } from './tech-deep-dives';

export interface BlogPost {
  id: string;
  title: string;
  excerpt: string;
  content: string;
  author: string;
  authorAvatar: string;
  category: string;
  tags: string[];
  publishedAt: string;
  readTime: number;
  featured: boolean;
  image?: string;
}

// expanded-posts 的 post-1..post-50 与基础数据冲突，统一加前缀重编号
const expandedBlogPostsRenumbered: BlogPost[] = expandedBlogPosts.map((p) => ({
  ...p,
  id: `blog-${p.id}`,
}));

export const blogPosts: BlogPost[] = [
  {
    id: 'post-1',
    title: '10 Tips for Mastering English Pronunciation',
    excerpt: 'Improve your English pronunciation with these practical tips that anyone can follow.',
    content: 'Full article content about pronunciation tips...',
    author: 'Sarah Chen',
    authorAvatar: '👩‍🏫',
    category: 'Pronunciation',
    tags: ['pronunciation', 'speaking', 'tips'],
    publishedAt: '2024-03-15',
    readTime: 8,
    featured: true,
  },
  {
    id: 'post-2',
    title: 'The Science Behind Language Learning',
    excerpt: 'Understanding how your brain acquires new languages and how to optimize the process.',
    content: 'Full article content about language learning science...',
    author: 'Dr. Yuki Tanaka',
    authorAvatar: '👩‍🔬',
    category: 'Science',
    tags: ['science', 'brain', 'learning'],
    publishedAt: '2024-03-10',
    readTime: 12,
    featured: true,
  },
  {
    id: 'post-3',
    title: 'How AI is Revolutionizing Language Education',
    excerpt: 'Explore how artificial intelligence is transforming the way we learn languages.',
    content: 'Full article content about AI in language education...',
    author: 'Marcus Johnson',
    authorAvatar: '👨‍💻',
    category: 'Technology',
    tags: ['AI', 'technology', 'education'],
    publishedAt: '2024-03-05',
    readTime: 10,
    featured: false,
  },
  {
    id: 'post-4',
    title: '5 Common Mistakes English Learners Make',
    excerpt: 'Avoid these frequent errors and improve your English faster.',
    content: 'Full article content about common mistakes...',
    author: 'Emma Wilson',
    authorAvatar: '👩‍💼',
    category: 'Grammar',
    tags: ['grammar', 'mistakes', 'beginners'],
    publishedAt: '2024-02-28',
    readTime: 6,
    featured: false,
  },
  {
    id: 'post-5',
    title: 'Building a Daily Language Learning Habit',
    excerpt: 'Practical strategies for making language learning a consistent part of your routine.',
    content: 'Full article content about building habits...',
    author: 'Carlos Rodriguez',
    authorAvatar: '👨‍💻',
    category: 'Lifestyle',
    tags: ['habits', 'routine', 'motivation'],
    publishedAt: '2024-02-20',
    readTime: 7,
    featured: false,
  },
  {
    id: 'post-6',
    title: 'The Best English Podcasts for Learners',
    excerpt: 'Curated list of podcasts to improve your listening skills at every level.',
    content: 'Full article content about podcasts...',
    author: 'David Park',
    authorAvatar: '👨‍🎨',
    category: 'Resources',
    tags: ['podcasts', 'listening', 'resources'],
    publishedAt: '2024-02-15',
    readTime: 5,
    featured: false,
  },
  {
    id: 'post-7',
    title: 'IELTS Writing Task 2: A Complete Guide',
    excerpt: 'Master the IELTS Writing Task 2 with our comprehensive guide and sample essays.',
    content: 'Full article content about IELTS writing...',
    author: 'Sarah Chen',
    authorAvatar: '👩‍🏫',
    category: 'Exam Prep',
    tags: ['IELTS', 'writing', 'exam'],
    publishedAt: '2024-02-10',
    readTime: 15,
    featured: false,
  },
  {
    id: 'post-8',
    title: 'How to Think in English (And Why It Matters)',
    excerpt: 'Learn why thinking in English is crucial for fluency and how to develop this skill.',
    content: 'Full article content about thinking in English...',
    author: 'Dr. Yuki Tanaka',
    authorAvatar: '👩‍🔬',
    category: 'Technique',
    tags: ['fluency', 'thinking', 'technique'],
    publishedAt: '2024-02-05',
    readTime: 9,
    featured: true,
  },
  {
    id: 'post-9',
    title: 'English Idioms You Need to Know',
    excerpt: 'Master the most common English idioms used in everyday conversation.',
    content: 'Full article content about idioms...',
    author: 'Emma Wilson',
    authorAvatar: '👩‍💼',
    category: 'Vocabulary',
    tags: ['idioms', 'vocabulary', 'speaking'],
    publishedAt: '2024-01-30',
    readTime: 7,
    featured: false,
  },
  {
    id: 'post-10',
    title: 'Preparing for a Job Interview in English',
    excerpt: 'Essential tips and phrases for acing your English job interview.',
    content: 'Full article content about job interviews...',
    author: 'Marcus Johnson',
    authorAvatar: '👨‍💻',
    category: 'Business',
    tags: ['business', 'interview', 'career'],
    publishedAt: '2024-01-25',
    readTime: 11,
    featured: false,
  },
  {
    id: 'post-11',
    title: 'The Role of Music in Language Learning',
    excerpt: 'Discover how listening to music can accelerate your language learning journey.',
    content: 'Full article content about music and language...',
    author: 'Carlos Rodriguez',
    authorAvatar: '👨‍💻',
    category: 'Science',
    tags: ['music', 'science', 'learning'],
    publishedAt: '2024-01-20',
    readTime: 8,
    featured: false,
  },
  {
    id: 'post-12',
    title: 'Travel English: Essential Phrases for Your Trip',
    excerpt: 'Pack these useful English phrases before your next trip to an English-speaking country.',
    content: 'Full article content about travel English...',
    author: 'David Park',
    authorAvatar: '👨‍🎨',
    category: 'Travel',
    tags: ['travel', 'phrases', 'practical'],
    publishedAt: '2024-01-15',
    readTime: 6,
    featured: false,
  },
  {
    id: 'post-13',
    title: 'Understanding English Tenses: A Visual Guide',
    excerpt: 'Master all English tenses with our easy-to-understand visual explanations.',
    content: 'Full article content about tenses...',
    author: 'Sarah Chen',
    authorAvatar: '👩‍🏫',
    category: 'Grammar',
    tags: ['grammar', 'tenses', 'visual'],
    publishedAt: '2024-01-10',
    readTime: 10,
    featured: false,
  },
  {
    id: 'post-14',
    title: 'How to Make English Learning Fun',
    excerpt: 'Creative ways to enjoy the language learning process and stay motivated.',
    content: 'Full article content about fun learning...',
    author: 'Emma Wilson',
    authorAvatar: '👩‍💼',
    category: 'Lifestyle',
    tags: ['fun', 'motivation', 'creativity'],
    publishedAt: '2024-01-05',
    readTime: 5,
    featured: false,
  },
  {
    id: 'post-15',
    title: 'The Future of Language Learning: Trends to Watch',
    excerpt: 'Explore emerging technologies and methodologies shaping language education.',
    content: 'Full article content about future trends...',
    author: 'Marcus Johnson',
    authorAvatar: '👨‍💻',
    category: 'Technology',
    tags: ['future', 'trends', 'technology'],
    publishedAt: '2024-01-01',
    readTime: 9,
    featured: true,
  },
  {
    id: 'post-16',
    title: 'Mastering Business English Emails',
    excerpt: 'Write professional emails that get results with these proven templates and tips.',
    content: 'Full article content about business emails...',
    author: 'Dr. Yuki Tanaka',
    authorAvatar: '👩‍🔬',
    category: 'Business',
    tags: ['business', 'writing', 'email'],
    publishedAt: '2023-12-28',
    readTime: 8,
    featured: false,
  },
  {
    id: 'post-17',
    title: 'Shadowing Technique: Speak Like a Native',
    excerpt: 'Learn the shadowing technique and improve your accent and fluency.',
    content: 'Full article content about shadowing...',
    author: 'Carlos Rodriguez',
    authorAvatar: '👨‍💻',
    category: 'Technique',
    tags: ['shadowing', 'pronunciation', 'technique'],
    publishedAt: '2023-12-20',
    readTime: 7,
    featured: false,
  },
  {
    id: 'post-18',
    title: 'Reading Strategies for English Learners',
    excerpt: 'Effective reading techniques to expand vocabulary and improve comprehension.',
    content: 'Full article content about reading strategies...',
    author: 'David Park',
    authorAvatar: '👨‍🎨',
    category: 'Skills',
    tags: ['reading', 'vocabulary', 'comprehension'],
    publishedAt: '2023-12-15',
    readTime: 9,
    featured: false,
  },
  {
    id: 'post-19',
    title: 'Overcoming the Intermediate Plateau',
    excerpt: 'Stuck at intermediate level? Here is how to break through to advanced English.',
    content: 'Full article content about intermediate plateau...',
    author: 'Sarah Chen',
    authorAvatar: '👩‍🏫',
    category: 'Tips',
    tags: ['intermediate', 'advanced', 'plateau'],
    publishedAt: '2023-12-10',
    readTime: 10,
    featured: false,
  },
  {
    id: 'post-20',
    title: 'The Power of Spaced Repetition',
    excerpt: 'Why spaced repetition works and how to implement it in your study routine.',
    content: 'Full article content about spaced repetition...',
    author: 'Emma Wilson',
    authorAvatar: '👩‍💼',
    category: 'Science',
    tags: ['spaced-repetition', 'memory', 'study'],
    publishedAt: '2023-12-05',
    readTime: 8,
    featured: false,
  },
  ...expandedBlogPostsRenumbered,
  ...techBlogPosts,
];

export function getPostById(id: string): BlogPost | undefined {
  return blogPosts.find(p => p.id === id);
}

export function getPostsByCategory(category: string): BlogPost[] {
  return blogPosts.filter(p => p.category === category);
}

export function getFeaturedPosts(): BlogPost[] {
  return blogPosts.filter(p => p.featured);
}

export function searchPosts(query: string): BlogPost[] {
  const lower = query.toLowerCase();
  return blogPosts.filter(
    p => p.title.toLowerCase().includes(lower) ||
    p.excerpt.toLowerCase().includes(lower) ||
    p.tags.some(t => t.toLowerCase().includes(lower))
  );
}
