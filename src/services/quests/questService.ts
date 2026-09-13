export interface Quest {
  id: string;
  title: string;
  titleZh: string;
  description: string;
  descriptionZh: string;
  type: 'daily' | 'weekly' | 'achievement';
  category: 'reading' | 'vocabulary' | 'listening' | 'writing' | 'speaking' | 'social';
  icon: string;
  xpReward: number;
  target: number;
  progress: number;
  completed: boolean;
  completedAt?: string;
  expiresAt: string;
}

export interface QuestProgress {
  questId: string;
  current: number;
  target: number;
  completed: boolean;
}

const today = new Date();
const tomorrow = new Date(today);
tomorrow.setDate(tomorrow.getDate() + 1);
const nextWeek = new Date(today);
nextWeek.setDate(nextWeek.getDate() + 7);

const createDailyQuests = (): Quest[] => [
  {
    id: 'dq-001',
    title: 'Read One Article',
    titleZh: '阅读一篇文章',
    description: 'Complete reading one article today',
    descriptionZh: '今天完成阅读一篇文章',
    type: 'daily',
    category: 'reading',
    icon: '📖',
    xpReward: 30,
    target: 1,
    progress: 0,
    completed: false,
    expiresAt: tomorrow.toISOString(),
  },
  {
    id: 'dq-002',
    title: 'Learn 10 New Words',
    titleZh: '学习10个新单词',
    description: 'Add 10 new words to your vocabulary',
    descriptionZh: '添加10个新单词到词汇表',
    type: 'daily',
    category: 'vocabulary',
    icon: '📝',
    xpReward: 40,
    target: 10,
    progress: 0,
    completed: false,
    expiresAt: tomorrow.toISOString(),
  },
  {
    id: 'dq-003',
    title: 'Listen to a Lesson',
    titleZh: '听一节课',
    description: 'Complete one listening lesson',
    descriptionZh: '完成一节听力课',
    type: 'daily',
    category: 'listening',
    icon: '🎧',
    xpReward: 35,
    target: 1,
    progress: 0,
    completed: false,
    expiresAt: tomorrow.toISOString(),
  },
  {
    id: 'dq-004',
    title: 'Write a Short Paragraph',
    titleZh: '写一段短文',
    description: 'Write a paragraph in English',
    descriptionZh: '写一段英文短文',
    type: 'daily',
    category: 'writing',
    icon: '✍️',
    xpReward: 40,
    target: 1,
    progress: 0,
    completed: false,
    expiresAt: tomorrow.toISOString(),
  },
  {
    id: 'dq-005',
    title: 'Review Flashcards',
    titleZh: '复习闪卡',
    description: 'Review 20 flashcards',
    descriptionZh: '复习20张闪卡',
    type: 'daily',
    category: 'vocabulary',
    icon: '🔄',
    xpReward: 25,
    target: 20,
    progress: 0,
    completed: false,
    expiresAt: tomorrow.toISOString(),
  },
  {
    id: 'dq-006',
    title: 'Practice Pronunciation',
    titleZh: '练习发音',
    description: 'Complete one pronunciation exercise',
    descriptionZh: '完成一个发音练习',
    type: 'daily',
    category: 'speaking',
    icon: '🎤',
    xpReward: 30,
    target: 1,
    progress: 0,
    completed: false,
    expiresAt: tomorrow.toISOString(),
  },
];

const createWeeklyQuests = (): Quest[] => [
  {
    id: 'wq-001',
    title: 'Read 5 Articles This Week',
    titleZh: '本周阅读5篇文章',
    description: 'Read a total of 5 articles this week',
    descriptionZh: '本周总共阅读5篇文章',
    type: 'weekly',
    category: 'reading',
    icon: '📚',
    xpReward: 150,
    target: 5,
    progress: 0,
    completed: false,
    expiresAt: nextWeek.toISOString(),
  },
  {
    id: 'wq-002',
    title: 'Master 50 New Words',
    titleZh: '掌握50个新单词',
    description: 'Add 50 words to your mastered list',
    descriptionZh: '将50个单词添加到已掌握列表',
    type: 'weekly',
    category: 'vocabulary',
    icon: '🏆',
    xpReward: 200,
    target: 50,
    progress: 0,
    completed: false,
    expiresAt: nextWeek.toISOString(),
  },
  {
    id: 'wq-003',
    title: 'Complete 3 Listening Lessons',
    titleZh: '完成3节听力课',
    description: 'Finish 3 listening comprehension lessons',
    descriptionZh: '完成3节听力理解课',
    type: 'weekly',
    category: 'listening',
    icon: '🎶',
    xpReward: 180,
    target: 3,
    progress: 0,
    completed: false,
    expiresAt: nextWeek.toISOString(),
  },
  {
    id: 'wq-004',
    title: 'Score 80% on a Quiz',
    titleZh: '在测验中得80%以上',
    description: 'Achieve 80% or higher on any quiz',
    descriptionZh: '在任何测验中获得80%或更高分数',
    type: 'weekly',
    category: 'vocabulary',
    icon: '🎯',
    xpReward: 120,
    target: 1,
    progress: 0,
    completed: false,
    expiresAt: nextWeek.toISOString(),
  },
  {
    id: 'wq-005',
    title: 'Study Every Day This Week',
    titleZh: '这周每天都学习',
    description: 'Check in and study every day for 7 days',
    descriptionZh: '连续7天签到学习',
    type: 'weekly',
    category: 'reading',
    icon: '🔥',
    xpReward: 300,
    target: 7,
    progress: 0,
    completed: false,
    expiresAt: nextWeek.toISOString(),
  },
  {
    id: 'wq-006',
    title: 'Write 3 Journal Entries',
    titleZh: '写3篇日记',
    description: 'Write English journal entries 3 times this week',
    descriptionZh: '这周写3篇英文日记',
    type: 'weekly',
    category: 'writing',
    icon: '📓',
    xpReward: 160,
    target: 3,
    progress: 0,
    completed: false,
    expiresAt: nextWeek.toISOString(),
  },
];

export const generateDailyQuests = (): Quest[] => createDailyQuests();
export const generateWeeklyQuests = (): Quest[] => createWeeklyQuests();

export const getQuestsByType = (type: 'daily' | 'weekly'): Quest[] => {
  return type === 'daily' ? generateDailyQuests() : generateWeeklyQuests();
};

export const getQuestProgress = (quests: Quest[]): number => {
  if (quests.length === 0) return 0;
  const completed = quests.filter(q => q.completed).length;
  return Math.round((completed / quests.length) * 100);
};

export const getTotalXpFromQuests = (quests: Quest[]): number => {
  return quests.filter(q => q.completed).reduce((sum, q) => sum + q.xpReward, 0);
};

export const CATEGORY_COLORS: Record<string, string> = {
  reading: 'bg-blue-100 text-blue-700',
  vocabulary: 'bg-purple-100 text-purple-700',
  listening: 'bg-green-100 text-green-700',
  writing: 'bg-amber-100 text-amber-700',
  speaking: 'bg-pink-100 text-pink-700',
  social: 'bg-teal-100 text-teal-700',
};

export const CATEGORY_LABELS: Record<string, { name: string; nameZh: string }> = {
  reading: { name: 'Reading', nameZh: '阅读' },
  vocabulary: { name: 'Vocabulary', nameZh: '词汇' },
  listening: { name: 'Listening', nameZh: '听力' },
  writing: { name: 'Writing', nameZh: '写作' },
  speaking: { name: 'Speaking', nameZh: '口语' },
  social: { name: 'Social', nameZh: '社交' },
};
