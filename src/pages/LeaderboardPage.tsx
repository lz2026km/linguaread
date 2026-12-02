import React, { useMemo, useState } from 'react';
import PageContainer from '../components/ui/PageContainer';
import Button from '../components/ui/Button';
import { Trophy, Clock, AlertCircle, Medal, ChevronRight, Crown, Star, UserRound } from 'lucide-react';
import Header from '../components/Header';
import { useApp } from '../context/useApp';
import {
  getReadingTime,
  getTotalCheckInCount,
  getWrongWords,
  getUnlockedCount,
} from '../utils/storage';
import { getTotalXp } from '../services/gamification/xp';
import {
  readingLeaderboard,
  wrongWordsLeaderboard,
  type LeaderboardUser,
} from '../data/mockLeaderboard';
import { allMockLeaderboard } from '../data/mockContent';

type TabType = 'total' | 'reading' | 'wrong';

interface LeaderboardItem {
  rank: number;
  name: string;
  avatar: string;
  value: number;
  label: string;
  isMe?: boolean;
  level?: string;
}

const TAB_DATA: Record<TabType, LeaderboardUser[]> = {
  total: allMockLeaderboard,
  reading: readingLeaderboard,
  wrong: wrongWordsLeaderboard,
};

const TAB_LABEL: Record<TabType, string> = {
  total: '综合积分',
  reading: '阅读时长（分钟）',
  wrong: '已攻克错词',
};

const LEVEL_LABEL: Record<string, string> = {
  elementary: '初级',
  junior: '中级',
  senior: '高级',
  university: '大学',
};

const LeaderboardPage: React.FC = () => {
  const [activeTab, setActiveTab] = useState<TabType>('total');
  const { quizHistory } = useApp();

  const userStats = useMemo(() => {
    const totalXp = getTotalXp();
    const readingMinutes = Math.round(getReadingTime() / 60);
    const masteredWrongWords = getWrongWords().filter(w => w.mastered).length;
    const quizScore = quizHistory.reduce((acc, h) => acc + h.correctAnswers * 10, 0);
    return {
      total: totalXp + quizScore + getTotalCheckInCount() * 20 + getUnlockedCount() * 30,
      reading: readingMinutes,
      wrong: masteredWrongWords,
      readingMinutes,
      checkIns: getTotalCheckInCount(),
      achievements: getUnlockedCount(),
    };
  }, [quizHistory]);

  const leaderboard = useMemo(() => {
    const myName = '我';
    const myValue = userStats[activeTab];
    const rows: LeaderboardItem[] = TAB_DATA[activeTab].map(entry => ({
      rank: entry.rank,
      name: entry.nickname,
      avatar: entry.avatar,
      value: entry.score,
      label: LEVEL_LABEL[entry.level] ?? entry.level,
      level: entry.level,
    }));
    const me: LeaderboardItem = {
      rank: 0,
      name: myName,
      avatar: '🙂',
      value: myValue,
      label: '我的成绩',
      isMe: true,
    };
    const merged = [...rows, me].sort((a, b) => b.value - a.value);
    merged.forEach((row, i) => {
      row.rank = i + 1;
    });
    return merged;
  }, [activeTab, userStats]);

  const myRank = leaderboard.find(item => item.isMe)?.rank ?? leaderboard.length;

  const tabs = [
    { key: 'total' as TabType, label: '总分', icon: Trophy },
    { key: 'reading' as TabType, label: '阅读时长', icon: Clock },
    { key: 'wrong' as TabType, label: '攻克错词', icon: AlertCircle },
  ];

  const getRankIcon = (rank: number) => {
    if (rank === 1) return <Crown className="w-5 h-5 text-amber-500" />;
    if (rank === 2) return <Medal className="w-5 h-5 text-gray-600 dark:text-gray-300" />;
    if (rank === 3) return <Medal className="w-5 h-5 text-amber-600" />;
    return <span className="w-5 h-5 flex items-center justify-center text-sm text-gray-500">{rank}</span>;
  };

  const podium = leaderboard.slice(0, 3);

  return (
    <div className="min-h-screen bg-gradient-to-b from-indigo-50/50 to-white dark:from-gray-900 dark:to-gray-950">
      <Header showBack title="排行榜" />

      <PageContainer width="default" className="xl:max-w-6xl">
        <div className="text-center mb-6">
          <div className="flex items-center justify-center gap-2 mb-2">
            <Trophy className="w-6 h-6 text-amber-500" />
            <h1 className="text-2xl font-bold text-gray-800 dark:text-white">学习排行榜</h1>
          </div>
          <p className="text-gray-500 text-sm">你的真实学习数据已加入榜单，与社区一起进步</p>
          <p className="mt-2 inline-block rounded-full bg-amber-100 px-3 py-0.5 text-xs font-medium text-amber-700 dark:bg-amber-900/30 dark:text-amber-300">
            演示数据：其他用户与积分为本地模拟，仅用于界面展示
          </p>
        </div>

        {/* 领先者展示台 */}
        <div className="mb-6 grid grid-cols-3 gap-3">
          {podium.map((item, idx) => (
            <div
              key={item.name}
              className={`flex flex-col items-center rounded-2xl border p-4 ${
                idx === 0
                  ? 'bg-gradient-to-b from-amber-50 to-white border-amber-200 shadow-lg dark:from-amber-900/20 dark:to-gray-800 dark:border-amber-800'
                  : 'bg-white border-gray-100 dark:bg-gray-800 dark:border-gray-700'
              }`}
            >
              {getRankIcon(item.rank)}
              <span className="text-3xl my-2" aria-hidden>{item.avatar}</span>
              <p className="text-sm font-medium text-gray-800 dark:text-white text-center truncate max-w-full">{item.name}</p>
              <p className="text-xs text-indigo-600 dark:text-indigo-400 font-semibold">{item.value.toLocaleString()}</p>
            </div>
          ))}
        </div>

        <div className="bg-gradient-to-r from-indigo-500 to-violet-600 rounded-2xl p-4 mb-6 text-white shadow-lg">
          <div className="flex items-center justify-between flex-wrap gap-3">
            <div>
              <p className="text-white/85 text-sm flex items-center gap-1"><UserRound className="w-4 h-4" />我的排名</p>
              <p className="text-3xl font-bold">#{myRank}</p>
            </div>
            <div className="flex items-center gap-5">
              <div className="text-center">
                <p className="text-white/85 text-xs">累计积分</p>
                <p className="font-bold">{userStats.total.toLocaleString()}</p>
              </div>
              <div className="text-center">
                <p className="text-white/85 text-xs">阅读</p>
                <p className="font-bold">{userStats.readingMinutes}min</p>
              </div>
              <div className="text-center">
                <p className="text-white/85 text-xs">打卡</p>
                <p className="font-bold">{userStats.checkIns}天</p>
              </div>
              <div className="text-center hidden sm:block">
                <p className="text-white/85 text-xs">成就</p>
                <p className="font-bold">{userStats.achievements}</p>
              </div>
            </div>
          </div>
        </div>

        <div className="flex bg-white dark:bg-gray-800 rounded-xl p-1 shadow-sm border border-gray-100 dark:border-gray-700 mb-4">
          {tabs.map((tab) => {
            const Icon = tab.icon;
            const isActive = activeTab === tab.key;
            return (
              <Button variant="soft" size="sm"
                key={tab.key}
                onClick={() => setActiveTab(tab.key)}
                className={`flex-1 flex items-center justify-center gap-1.5 py-2.5 rounded-lg transition-all ${
                  isActive
                    ? 'bg-indigo-100 text-indigo-600 dark:bg-indigo-900/50 dark:text-indigo-300'
                    : 'text-gray-500 hover:text-gray-700 dark:hover:text-gray-200'
                }`}
              >
                <Icon className={`w-4 h-4 ${isActive ? 'text-indigo-600' : ''}`} />
                <span className="text-sm font-medium">{tab.label}</span>
              </Button>
            );
          })}
        </div>
        <p className="text-xs text-gray-600 dark:text-gray-300 mb-3 text-center">排序依据：{TAB_LABEL[activeTab]}</p>

        <div className="space-y-2">
          {leaderboard.map((item) => (
            <div
              key={`${item.name}-${item.rank}`}
              className={`flex items-center px-4 py-3 rounded-xl border transition-colors ${
                item.isMe
                  ? 'bg-indigo-50 border-indigo-300 dark:bg-indigo-900/30 dark:border-indigo-700'
                  : 'bg-white border-gray-100 hover:bg-gray-50 dark:bg-gray-800 dark:border-gray-700 dark:hover:bg-gray-700'
              }`}
            >
              <div className="w-10 flex items-center justify-center">{getRankIcon(item.rank)}</div>
              <span className="text-2xl mr-3" aria-hidden>{item.avatar}</span>
              <div className="flex-1 ml-1 min-w-0">
                <p className={`font-medium truncate ${item.isMe ? 'text-indigo-700 dark:text-indigo-200' : 'text-gray-800 dark:text-white'}`}>
                  {item.name}
                </p>
                <p className="text-xs text-gray-600 dark:text-gray-300">{item.label}</p>
              </div>
              <div className="flex items-center gap-2">
                <span className="text-indigo-600 dark:text-indigo-300 font-semibold">
                  {item.value.toLocaleString()}
                </span>
                {item.isMe ? (
                  <Star className="w-4 h-4 text-amber-500" />
                ) : (
                  <ChevronRight className="w-4 h-4 text-gray-600 dark:text-gray-300" />
                )}
              </div>
            </div>
          ))}
        </div>

        <div className="mt-6 text-center text-xs text-gray-600 dark:text-gray-300">
          <p>榜单为本地演示数据，你的排名由真实学习记录实时计算</p>
          <p className="mt-1">积分 = XP + 答题得分 + 打卡奖励 + 成就奖励</p>
        </div>
      </PageContainer>
    </div>
  );
};

export default LeaderboardPage;
