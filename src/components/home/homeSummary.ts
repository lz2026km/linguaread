/**
 * Lightweight, curated data for the home dashboard widgets.
 *
 * The home dashboard must not pull the multi-megabyte article/vocabulary
 * corpora into the initial bundle. This module intentionally contains only a
 * small, representative sample; the full corpora remain available on the
 * dedicated routes that need them.
 */
import type { Article, VocabularyItem } from '../../types';

export interface DashboardQuote {
  text: string;
  author: string;
  category: string;
}

export interface DashboardActivity {
  id: string;
  type: 'read' | 'word' | 'quiz' | 'achievement' | 'streak';
  title: string;
  timestamp: string;
  articleId?: string;
}

export const dashboardWords: VocabularyItem[] = [
  { word: 'serendipity', phonetic: '/ˌserənˈdɪpəti/', meaning: 'The occurrence of happy events by chance', example: 'Finding that bookshop was pure serendipity.' },
  { word: 'resilient', phonetic: '/rɪˈzɪliənt/', meaning: 'Able to recover quickly after difficulties', example: 'Children are often remarkably resilient.' },
  { word: 'nuance', phonetic: '/ˈnuːɑːns/', meaning: 'A subtle difference in meaning or expression', example: 'She caught every nuance of his tone.' },
  { word: 'eloquent', phonetic: '/ˈeləkwənt/', meaning: 'Fluent or persuasive in speaking or writing', example: 'He gave an eloquent speech.' },
  { word: 'meticulous', phonetic: '/məˈtɪkjələs/', meaning: 'Showing great attention to detail', example: 'She kept meticulous notes.' },
  { word: 'pragmatic', phonetic: '/præɡˈmætɪk/', meaning: 'Dealing with things sensibly and realistically', example: 'We need a pragmatic solution.' },
  { word: 'ineffable', phonetic: '/ɪˈnefəbl/', meaning: 'Too great or extreme to be expressed in words', example: 'The beauty of the sunrise was ineffable.' },
];

export const dashboardQuotes: DashboardQuote[] = [
  { text: 'The beautiful thing about learning is that nobody can take it away from you.', author: 'B.B. King', category: 'education' },
  { text: 'Knowledge is power.', author: 'Francis Bacon', category: 'wisdom' },
  { text: 'Every day is a new opportunity to learn something.', author: 'Unknown', category: 'motivation' },
  { text: 'The expert in anything was once a beginner.', author: 'Helen Hayes', category: 'success' },
  { text: 'Life is what happens when you are busy making other plans.', author: 'John Lennon', category: 'life' },
];

export const dashboardActivities: DashboardActivity[] = [
  { id: 'a1', type: 'read', title: "Read 'The Sun and the Moon'", timestamp: new Date(Date.now() - 7200000).toISOString(), articleId: 'e5' },
  { id: 'a2', type: 'word', title: 'Added 5 new words', timestamp: new Date(Date.now() - 86400000).toISOString() },
  { id: 'a3', type: 'quiz', title: 'Completed quiz - 8/10', timestamp: new Date(Date.now() - 172800000).toISOString() },
  { id: 'a4', type: 'streak', title: '7 day streak!', timestamp: new Date(Date.now() - 345600000).toISOString() },
];

export const dashboardLeaderboard = [
  { rank: 1, name: 'Amy', score: 2480 },
  { rank: 2, name: 'Leo', score: 2130 },
  { rank: 3, name: 'Chen', score: 1905 },
  { rank: 4, name: 'Sarah', score: 1740 },
  { rank: 5, name: 'You', score: 1620 },
];

/** Small article sample used only for "continue learning" placeholders. */
export const dashboardArticles: Article[] = [];
