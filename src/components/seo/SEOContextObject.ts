import { createContext } from 'react';

export interface SEOData {
  title: string;
  description: string;
  keywords?: string;
  ogImage?: string;
  ogType?: string;
  twitterCard?: string;
  canonical?: string;
  themeColor?: string;
  noindex?: boolean;
}

export interface SEOContextValue {
  setSEO: (data: SEOData) => void;
  resetSEO: () => void;
}

export const defaultSEO: SEOData = {
  title: 'LinguaRead - AI-Powered English Learning',
  description: 'Master English with AI-powered tutoring, live lessons, and a vibrant learning community. Start your journey to fluency today.',
  keywords: 'English learning, language learning, AI tutor, English courses, vocabulary, grammar, pronunciation',
  ogImage: '/og-default.png',
  ogType: 'website',
  twitterCard: 'summary_large_image',
  themeColor: '#111827',
  noindex: false,
};

export const SEOContext = createContext<SEOContextValue>({
  setSEO: () => {},
  resetSEO: () => {},
});
