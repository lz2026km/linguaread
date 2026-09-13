export interface Club {
  id: string;
  name: string;
  nameZh: string;
  description: string;
  descriptionZh: string;
  category: 'reading' | 'writing' | 'speaking' | 'exam' | 'general';
  categoryZh: string;
  memberCount: number;
  maxMembers: number;
  level: string;
  levelZh: string;
  coverColor: string;
  tags: string[];
  createdBy: string;
  createdAt: string;
  isPublic: boolean;
  recentActivity: string;
}

export interface ClubMember {
  id: string;
  userId: string;
  nickname: string;
  avatar: string;
  role: 'owner' | 'admin' | 'member';
  joinedAt: string;
  contribution: number;
}

export interface ClubPost {
  id: string;
  clubId: string;
  authorId: string;
  authorName: string;
  content: string;
  contentZh: string;
  likes: number;
  comments: number;
  createdAt: string;
  type: 'discussion' | 'resource' | 'achievement' | 'event';
}

const mockClubs: Club[] = [
  {
    id: 'club-001',
    name: 'Daily Reading Warriors',
    nameZh: '每日阅读战士',
    description: 'A community dedicated to daily reading practice',
    descriptionZh: '致力于每日阅读练习的社区',
    category: 'reading',
    categoryZh: '阅读',
    memberCount: 156,
    maxMembers: 200,
    level: 'All Levels',
    levelZh: '所有级别',
    coverColor: 'from-blue-500 to-indigo-600',
    tags: ['reading', 'daily', 'beginner-friendly'],
    createdBy: 'admin',
    createdAt: '2024-01-15',
    isPublic: true,
    recentActivity: '2 minutes ago',
  },
  {
    id: 'club-002',
    name: 'Writing Workshop',
    nameZh: '写作工坊',
    description: 'Improve your English writing skills together',
    descriptionZh: '一起提高英语写作技能',
    category: 'writing',
    categoryZh: '写作',
    memberCount: 89,
    maxMembers: 150,
    level: 'Intermediate+',
    levelZh: '中级以上',
    coverColor: 'from-purple-500 to-pink-600',
    tags: ['writing', 'feedback', 'essays'],
    createdBy: 'admin',
    createdAt: '2024-02-01',
    isPublic: true,
    recentActivity: '15 minutes ago',
  },
  {
    id: 'club-003',
    name: 'TOEFL Prep Squad',
    nameZh: '托福备考小队',
    description: 'Prepare for TOEFL with study partners',
    descriptionZh: '和学习伙伴一起准备托福',
    category: 'exam',
    categoryZh: '考试',
    memberCount: 234,
    maxMembers: 300,
    level: 'Advanced',
    levelZh: '高级',
    coverColor: 'from-red-500 to-orange-600',
    tags: ['TOEFL', 'exam', 'test-prep'],
    createdBy: 'admin',
    createdAt: '2024-01-20',
    isPublic: true,
    recentActivity: '5 minutes ago',
  },
  {
    id: 'club-004',
    name: 'English Speaking Corner',
    nameZh: '英语口语角',
    description: 'Practice speaking English with others',
    descriptionZh: '和其他人一起练习英语口语',
    category: 'speaking',
    categoryZh: '口语',
    memberCount: 178,
    maxMembers: 250,
    level: 'All Levels',
    levelZh: '所有级别',
    coverColor: 'from-green-500 to-teal-600',
    tags: ['speaking', 'conversation', 'pronunciation'],
    createdBy: 'admin',
    createdAt: '2024-02-10',
    isPublic: true,
    recentActivity: '30 minutes ago',
  },
  {
    id: 'club-005',
    name: 'Vocabulary Masters',
    nameZh: '词汇大师',
    description: 'Master new vocabulary through games and challenges',
    descriptionZh: '通过游戏和挑战掌握新词汇',
    category: 'general',
    categoryZh: '综合',
    memberCount: 312,
    maxMembers: 500,
    level: 'All Levels',
    levelZh: '所有级别',
    coverColor: 'from-amber-500 to-yellow-600',
    tags: ['vocabulary', 'games', 'challenges'],
    createdBy: 'admin',
    createdAt: '2024-01-05',
    isPublic: true,
    recentActivity: '1 hour ago',
  },
  {
    id: 'club-006',
    name: 'IELTS Band 7+ Club',
    nameZh: '雅思7分俱乐部',
    description: 'Target band 7 or above in IELTS',
    descriptionZh: '目标雅思7分或以上',
    category: 'exam',
    categoryZh: '考试',
    memberCount: 145,
    maxMembers: 200,
    level: 'Advanced',
    levelZh: '高级',
    coverColor: 'from-teal-500 to-cyan-600',
    tags: ['IELTS', 'exam', 'high-score'],
    createdBy: 'admin',
    createdAt: '2024-03-01',
    isPublic: true,
    recentActivity: '3 hours ago',
  },
];

export const getClubs = (): Club[] => mockClubs;

export const getClubById = (id: string): Club | undefined => {
  return mockClubs.find(c => c.id === id);
};

export const getClubsByCategory = (category: string): Club[] => {
  if (category === 'all') return mockClubs;
  return mockClubs.filter(c => c.category === category);
};

export const searchClubs = (query: string): Club[] => {
  const q = query.toLowerCase();
  return mockClubs.filter(c =>
    c.name.toLowerCase().includes(q) ||
    c.nameZh.includes(q) ||
    c.description.toLowerCase().includes(q) ||
    c.tags.some(t => t.includes(q))
  );
};

export const CLUB_CATEGORIES = [
  { id: 'all', name: 'All', nameZh: '全部' },
  { id: 'reading', name: 'Reading', nameZh: '阅读' },
  { id: 'writing', name: 'Writing', nameZh: '写作' },
  { id: 'speaking', name: 'Speaking', nameZh: '口语' },
  { id: 'exam', name: 'Exam Prep', nameZh: '考试准备' },
  { id: 'general', name: 'General', nameZh: '综合' },
];
