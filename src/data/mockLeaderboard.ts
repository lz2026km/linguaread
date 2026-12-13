// Content workstream C: +30 users
//
// HONESTY NOTE: every participant below is fabricated demo data. There is no
// messaging/leaderboard backend in this app; the real, locally-computed row is
// added by LeaderboardPage and is the only non-demo entry in the rendered list.
import { megaLeaderboardUsers } from './mega-leaderboard';

/** Persistent Chinese badge shown on every fabricated leaderboard participant. */
export const DEMO_PARTICIPANT_LABEL = '演示';

export interface LeaderboardUser {
  rank: number;
  nickname: string;
  score: number;
  avatar: string;
  studyDays: number;
  level: string;
}

export const totalLeaderboard: LeaderboardUser[] = [
  { rank: 1, nickname: "学霸小明", score: 15000, avatar: "🧑‍🎓", studyDays: 365, level: "university" },
  { rank: 2, nickname: "勤奋的兔子", score: 14200, avatar: "🐰", studyDays: 320, level: "university" },
  { rank: 3, nickname: "快乐学英语", score: 13500, avatar: "🎉", studyDays: 310, level: "university" },
  { rank: 4, nickname: "单词达人", score: 12800, avatar: "📚", studyDays: 290, level: "senior" },
  { rank: 5, nickname: "每天进步一点点", score: 12100, avatar: "🌱", studyDays: 280, level: "senior" },
  { rank: 6, nickname: "英语小王子", score: 11400, avatar: "👑", studyDays: 270, level: "senior" },
  { rank: 7, nickname: "追梦人", score: 10700, avatar: "⭐", studyDays: 260, level: "senior" },
  { rank: 8, nickname: "开心学英语", score: 10000, avatar: "😊", studyDays: 250, level: "junior" },
  { rank: 9, nickname: "小红花", score: 9300, avatar: "🌺", studyDays: 240, level: "junior" },
  { rank: 10, nickname: "努力的蜗牛", score: 8600, avatar: "🐌", studyDays: 230, level: "junior" },
  { rank: 11, nickname: "阳光少年", score: 7900, avatar: "☀️", studyDays: 220, level: "junior" },
  { rank: 12, nickname: "学海无涯", score: 7200, avatar: "🌊", studyDays: 210, level: "junior" },
  { rank: 13, nickname: "小蜜蜂", score: 6500, avatar: "🐝", studyDays: 200, level: "elementary" },
  { rank: 14, nickname: "星星之火", score: 5800, avatar: "🌟", studyDays: 190, level: "elementary" },
  { rank: 15, nickname: "加油鸭", score: 5100, avatar: "🦆", studyDays: 180, level: "elementary" },
  { rank: 16, nickname: "彩虹糖", score: 4400, avatar: "🌈", studyDays: 170, level: "elementary" },
  { rank: 17, nickname: "小书虫", score: 3900, avatar: "📖", studyDays: 160, level: "elementary" },
  { rank: 18, nickname: "甜甜圈", score: 3600, avatar: "🍩", studyDays: 150, level: "elementary" },
  { rank: 19, nickname: "小糊涂", score: 3300, avatar: "🤪", studyDays: 140, level: "elementary" },
  { rank: 20, nickname: "菜鸟一只", score: 3000, avatar: "🐤", studyDays: 130, level: "elementary" },
];

export const readingLeaderboard: LeaderboardUser[] = [
  { rank: 1, nickname: "阅读狂人", score: 500, avatar: "📚", studyDays: 300, level: "university" },
  { rank: 2, nickname: "书虫小王", score: 480, avatar: "🐛", studyDays: 290, level: "university" },
  { rank: 3, nickname: "博览群书", score: 450, avatar: "📖", studyDays: 280, level: "senior" },
  { rank: 4, nickname: "速读达人", score: 420, avatar: "⚡", studyDays: 270, level: "senior" },
  { rank: 5, nickname: "阅读之星", score: 390, avatar: "⭐", studyDays: 260, level: "senior" },
  { rank: 6, nickname: "故事大王", score: 360, avatar: "🦁", studyDays: 250, level: "junior" },
  { rank: 7, nickname: "沉浸式阅读", score: 330, avatar: "🎧", studyDays: 240, level: "junior" },
  { rank: 8, nickname: "阅读小能手", score: 300, avatar: "✋", studyDays: 230, level: "junior" },
  { rank: 9, nickname: "爱读书的猫", score: 270, avatar: "🐱", studyDays: 220, level: "junior" },
  { rank: 10, nickname: "书海拾贝", score: 240, avatar: "🐚", studyDays: 210, level: "elementary" },
  { rank: 11, nickname: "一页一页读", score: 210, avatar: "📄", studyDays: 200, level: "elementary" },
  { rank: 12, nickname: "小书迷", score: 180, avatar: "📕", studyDays: 190, level: "elementary" },
  { rank: 13, nickname: "阅读初学者", score: 150, avatar: "📘", studyDays: 180, level: "elementary" },
  { rank: 14, nickname: "慢慢来", score: 120, avatar: "🐢", studyDays: 170, level: "elementary" },
  { rank: 15, nickname: "刚起步", score: 50, avatar: "👶", studyDays: 160, level: "elementary" },
];

export const wrongWordsLeaderboard: LeaderboardUser[] = [
  { rank: 1, nickname: "纠错大师", score: 200, avatar: "🔍", studyDays: 300, level: "university" },
  { rank: 2, nickname: "不放过一个", score: 190, avatar: "🎯", studyDays: 290, level: "university" },
  { rank: 3, nickname: "词汇粉碎机", score: 180, avatar: "💥", studyDays: 280, level: "senior" },
  { rank: 4, nickname: "错词克星", score: 170, avatar: "⭐", studyDays: 270, level: "senior" },
  { rank: 5, nickname: "死磕到底", score: 160, avatar: "💪", studyDays: 260, level: "senior" },
  { rank: 6, nickname: "词汇收割机", score: 150, avatar: "🌾", studyDays: 250, level: "junior" },
  { rank: 7, nickname: "不认输", score: 140, avatar: "😤", studyDays: 240, level: "junior" },
  { rank: 8, nickname: "越挫越勇", score: 130, avatar: "🔥", studyDays: 230, level: "junior" },
  { rank: 9, nickname: "小强精神", score: 120, avatar: "🐜", studyDays: 220, level: "junior" },
  { rank: 10, nickname: "慢慢积累", score: 110, avatar: "🧱", studyDays: 210, level: "elementary" },
  { rank: 11, nickname: "不气馁", score: 100, avatar: "😊", studyDays: 200, level: "elementary" },
  { rank: 12, nickname: "进步中", score: 80, avatar: "📈", studyDays: 190, level: "elementary" },
  { rank: 13, nickname: "初学者加油", score: 60, avatar: "🎓", studyDays: 180, level: "elementary" },
  { rank: 14, nickname: "慢慢来比较快", score: 30, avatar: "🐢", studyDays: 170, level: "elementary" },
  { rank: 15, nickname: "万事开头难", score: 5, avatar: "🌱", studyDays: 160, level: "elementary" },
];

// Content workstream C: append new users to the overall ranking.
totalLeaderboard.push(...(megaLeaderboardUsers as unknown as LeaderboardUser[]));
