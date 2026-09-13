export interface PageSEOConfig {
  title?: string;
  description?: string;
  keywords?: string;
  ogImage?: string;
  ogType?: string;
  twitterCard?: string;
  canonical?: string;
  noindex?: boolean;
}

export const pageSEO: Record<string, PageSEOConfig> = {
  '/': {
    title: 'LinguaRead - AI-Powered English Learning Platform',
    description: 'Master English with AI tutoring, live lessons, vocabulary training, and a global learning community. Start free today.',
    keywords: 'English learning, AI tutor, language learning, vocabulary, grammar, pronunciation',
  },
  '/articles': {
    title: 'English Articles - LinguaRead',
    description: 'Read curated English articles across all levels. From beginner to university, find content that matches your learning journey.',
    keywords: 'English articles, reading comprehension, English texts, graded readers',
  },
  '/courses': {
    title: 'English Courses - LinguaRead',
    description: 'Structured English courses from elementary to university level. Follow PE curriculum with bilingual content and exercises.',
    keywords: 'English courses, PEP English, elementary English, high school English',
  },
  '/listening': {
    title: 'Listening Practice - LinguaRead',
    description: 'Improve your English listening with dialogues, lectures, news, and stories at every level.',
    keywords: 'English listening, listening comprehension, audio lessons',
  },
  '/vocabulary': {
    title: 'Vocabulary Training - LinguaRead',
    description: 'Build your English vocabulary with flashcards, spaced repetition, and contextual learning.',
    keywords: 'English vocabulary, flashcards, word learning, SRS',
  },
  '/grammar': {
    title: 'English Grammar - LinguaRead',
    description: 'Master English grammar with interactive lessons, exercises, and real-world examples.',
    keywords: 'English grammar, grammar exercises, grammar lessons',
  },
  '/speaking': {
    title: 'Speaking Practice - LinguaRead',
    description: 'Practice English speaking with AI-powered conversation partners and pronunciation feedback.',
    keywords: 'English speaking, pronunciation, conversation practice',
  },
  '/profile': {
    title: 'My Profile - LinguaRead',
    description: 'Track your learning progress, achievements, and stats on LinguaRead.',
    noindex: true,
  },
  '/settings': {
    title: 'Settings - LinguaRead',
    description: 'Manage your LinguaRead account settings.',
    noindex: true,
  },
  '/feedback': {
    title: 'Feedback - LinguaRead',
    description: 'Share your feedback, report bugs, or request features for LinguaRead.',
  },
  '/about': {
    title: 'About Us - LinguaRead',
    description: 'Learn about LinguaRead\'s mission to make quality English education accessible worldwide.',
    keywords: 'about LinguaRead, language learning platform, edtech',
  },
  '/pricing': {
    title: 'Pricing - LinguaRead',
    description: 'Choose the right plan for your English learning journey. Free, Pro, and Team plans available.',
    keywords: 'LinguaRead pricing, English learning plans, subscription',
  },
  '/blog': {
    title: 'Blog - LinguaRead',
    description: 'Tips, guides, and insights for effective English learning from our expert educators.',
    keywords: 'English learning tips, language blog, study advice',
  },
  '/changelog': {
    title: 'Changelog - LinguaRead',
    description: 'See what\'s new in LinguaRead. Latest features, improvements, and bug fixes.',
  },
};

export const defaultMeta = {
  title: 'LinguaRead - AI-Powered English Learning',
  description: 'Master English with AI tutoring, live lessons, and a vibrant learning community.',
  keywords: 'English learning, AI tutor, language learning',
  ogImage: '/og-default.png',
};
