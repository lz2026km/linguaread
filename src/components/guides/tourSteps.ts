export interface TourStep {
  id: string;
  title: string;
  titleZh?: string;
  content: string;
  contentZh?: string;
  target?: string;
  position?: 'top' | 'bottom' | 'left' | 'right';
  icon?: string;
}

export const TOUR_KEY = 'linguaread_tour_completed';

export const defaultSteps: TourStep[] = [
  { id: 'welcome', title: 'Welcome to LinguaRead!', titleZh: '欢迎来到LinguaRead！', content: 'Let us show you around the app so you can make the most of your English learning journey.', contentZh: '让我们带您浏览应用，帮助您充分利用英语学习之旅。', icon: '👋' },
  { id: 'articles', title: 'Read Articles', titleZh: '阅读文章', content: 'Browse hundreds of curated English articles at your level. Tap any article to start reading with inline translations.', contentZh: '浏览数百篇适合您水平的精选英语文章。点击任何文章即可开始阅读，支持行内翻译。', target: '#articles-link', icon: '📰' },
  { id: 'vocabulary', title: 'Build Vocabulary', titleZh: '积累词汇', content: 'Tap any word to look it up and save it. Your vocabulary list uses spaced repetition to help you remember new words.', contentZh: '点击任何单词即可查看释义并保存。您的词汇表使用间隔重复法帮助您记住新单词。', target: '#vocab-link', icon: '📚' },
  { id: 'listening', title: 'Listening Practice', titleZh: '听力练习', content: 'Improve your listening with dialogues, lectures, and stories. Each lesson includes a transcript and comprehension questions.', contentZh: '通过对话、讲座和故事提高听力。每节课都包含文字记录和理解题。', target: '#listening-link', icon: '🎧' },
  { id: 'courses', title: 'Structured Courses', titleZh: '结构化课程', content: 'Follow PE curriculum courses from elementary to university level. Each unit has bilingual content and vocabulary exercises.', contentZh: '跟随人教版课程从小学到大学。每个单元都有双语内容和词汇练习。', target: '#courses-link', icon: '📖' },
  { id: 'gamification', title: 'Earn Rewards', titleZh: '获取奖励', content: 'Track your streak, earn XP, unlock achievements, and climb the leaderboard. Stay motivated with daily challenges!', contentZh: '追踪连续学习天数、赚取经验值、解锁成就、攀升排行榜。通过每日挑战保持动力！', icon: '🏆' },
];
