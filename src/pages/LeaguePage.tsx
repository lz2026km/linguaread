import PageContainer from '../components/ui/PageContainer';
import PageHeader from '../components/ui/PageHeader';
import { useTranslation } from 'react-i18next';
import React, { useState, useMemo } from 'react';
import { motion } from 'framer-motion';
import { TrendingUp, Info, ArrowUp, ArrowDown, Timer, Sparkles } from 'lucide-react';
import { useApp } from '../context/useApp';
import Header from '../components/Header';
import LeagueTable from '../components/leagues/LeagueTable';
import LeagueBadge, { LeagueTier, leaguePoints } from '../components/leagues/LeagueBadge';
import { getLeagueTier, getNextTier } from '../components/leagues/leagueUtils';
import Button from '../components/ui/Button';

interface LeagueEntry {
  userId: string;
  name: string;
  avatar: string;
  xp: number;
  tier: LeagueTier;
  rank: number;
  change: number;
}

const LeaguePage: React.FC = () => {
  const { t } = useTranslation();
  const { darkMode } = useApp();

  const currentUserId = 'user-1';
  const currentXp = 1250;
  const currentTier = getLeagueTier(currentXp);
  const nextTier = getNextTier(currentTier);
  const progressToNext = nextTier
    ? ((currentXp - leaguePoints(currentTier)) / (leaguePoints(nextTier) - leaguePoints(currentTier))) * 100
    : 100;

  const [activeTab, setActiveTab] = useState<'weekly' | 'monthly' | 'alltime'>('weekly');

  const weeklyEntries: LeagueEntry[] = [
    { userId: 'user-1', name: '我', avatar: '', xp: 1250, tier: 'gold', rank: 1, change: 2 },
    { userId: 'user-2', name: 'EnglishPro', avatar: '', xp: 1180, tier: 'gold', rank: 2, change: -1 },
    { userId: 'user-3', name: 'BookWorm99', avatar: '', xp: 1050, tier: 'gold', rank: 3, change: 1 },
    { userId: 'user-4', name: 'WordMaster', avatar: '', xp: 920, tier: 'silver', rank: 4, change: 3 },
    { userId: 'user-5', name: 'ReadingNinja', avatar: '', xp: 850, tier: 'silver', rank: 5, change: -2 },
    { userId: 'user-6', name: 'StudyBuddy', avatar: '', xp: 780, tier: 'silver', rank: 6, change: 0 },
    { userId: 'user-7', name: 'LingoLearner', avatar: '', xp: 650, tier: 'silver', rank: 7, change: 1 },
    { userId: 'user-8', name: 'WordWizard', avatar: '', xp: 520, tier: 'silver', rank: 8, change: -1 },
    { userId: 'user-9', name: 'BookReader', avatar: '', xp: 450, tier: 'bronze', rank: 9, change: 0 },
    { userId: 'user-10', name: 'NewLearner', avatar: '', xp: 320, tier: 'bronze', rank: 10, change: -3 },
  ];

  const leagues = [
    { name: '钻石联赛', minXP: 3500, color: 'from-cyan-400 to-indigo-500', icon: '💎', members: 12 },
    { name: '黄金联赛', minXP: 1500, color: 'from-yellow-400 to-amber-500', icon: '🏆', members: 50 },
    { name: '白银联赛', minXP: 500, color: 'from-gray-300 to-gray-500', icon: '🥈', members: 120 },
    { name: '青铜联赛', minXP: 0, color: 'from-amber-600 to-orange-700', icon: '🥉', members: 200 },
  ];

  const daysUntilReset = useMemo(() => {
    const now = new Date();
    const monday = new Date(now);
    monday.setDate(now.getDate() + ((7 - now.getDay()) % 7 || 7));
    monday.setHours(23, 59, 59, 999);
    const diff = monday.getTime() - now.getTime();
    return Math.ceil(diff / 86400000);
  }, []);

  const getDaysText = () => {
    if (daysUntilReset === 0) return '今天重置';
    if (daysUntilReset === 1) return '明天重置';
    return `${daysUntilReset}天后重置`;
  };

  return (
    <div className={`min-h-screen ${darkMode ? 'bg-gray-900' : 'bg-gray-50'}`}>
      <Header showBack title="联赛" />

      <PageContainer width="default">
        <PageHeader title={t('league.title', '联赛')} subtitle={t('league.subtitle', '高效学习，每天进步一点点')} icon={<Sparkles className="w-5 h-5" />} />

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className={`rounded-card p-6 mb-6 border ${
            darkMode ? 'bg-gray-800 border-gray-700' : 'bg-white border-gray-100'
          }`}
        >
          <div className="flex items-center justify-between mb-4">
            <div className="flex items-center gap-3">
              <LeagueBadge tier={currentTier} size="lg" showLabel />
            </div>
            <div className="text-right">
              <div className="flex items-center gap-1 text-sm text-text-muted">
                <Timer className="w-4 h-4" />
                {getDaysText()}
              </div>
              <div className={`text-2xl font-bold xl:text-3xl mt-1 ${darkMode ? 'text-white' : 'text-gray-800'}`}>
                {currentXp.toLocaleString()} XP
              </div>
            </div>
          </div>

          {nextTier && (
            <div className="mt-4">
              <div className="flex items-center justify-between text-xs mb-1">
                <span className={darkMode ? 'text-text-muted' : 'text-text-muted'}>
                  距{nextTier === 'gold' ? '黄金' : nextTier === 'diamond' ? '钻石' : '王者'} 还需 {leaguePoints(nextTier) - currentXp} XP
                </span>
                <span className="text-indigo-500">{Math.round(progressToNext)}%</span>
              </div>
              <div className={`h-2 rounded-full ${darkMode ? 'bg-gray-700' : 'bg-gray-100'}`}>
                <motion.div
                  initial={{ width: 0 }}
                  animate={{ width: `${progressToNext}%` }}
                  transition={{ duration: 1, ease: 'easeOut' }}
                  className="h-full rounded-full bg-gradient-to-r from-indigo-500 to-violet-500"
                />
              </div>
            </div>
          )}
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
          className="mb-6"
        >
          <h3 className={`font-bold mb-3 ${darkMode ? 'text-white' : 'text-gray-800'}`}>
            联赛等级
          </h3>
          <div className="space-y-2">
            {leagues.map((league, index) => {
              const isCurrentLeague = currentXp >= league.minXP &&
                (index === leagues.length - 1 || currentXp < leagues[index + 1].minXP);

              return (
                <motion.div
                  key={league.name}
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: 0.15 + index * 0.05 }}
                  className={`flex items-center gap-3 p-3 rounded-control border transition-all ${
                    isCurrentLeague
                      ? darkMode ? 'bg-indigo-500/10 border-indigo-500/30' : 'bg-indigo-50 border-indigo-200'
                      : darkMode ? 'bg-gray-800 border-gray-700' : 'bg-white border-gray-100'
                  }`}
                >
                  <div className={`w-10 h-10 rounded-full bg-gradient-to-br ${league.color} flex items-center justify-center`}>
                    <span className="text-lg">{league.icon}</span>
                  </div>
                  <div className="flex-1">
                    <div className="flex items-center gap-2">
                      <span className={`text-sm font-medium ${darkMode ? 'text-white' : 'text-gray-800'}`}>
                        {league.name}
                      </span>
                      {isCurrentLeague && (
                        <span className="px-1.5 py-0.5 text-xs bg-indigo-500 text-white rounded">当前</span>
                      )}
                    </div>
                    <span className={`text-xs ${darkMode ? 'text-text-muted' : 'text-text-muted'}`}>
                      {league.minXP > 0 ? `${league.minXP.toLocaleString()}+ XP` : '所有玩家'} · {league.members}名成员
                    </span>
                  </div>
                </motion.div>
              );
            })}
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
        >
          <div className={`flex gap-1 p-1 rounded-control mb-4 ${darkMode ? 'bg-gray-800' : 'bg-gray-100'}`}>
            {(['weekly', 'monthly', 'alltime'] as const).map(tab => (
              <Button
                key={tab}
                onClick={() => setActiveTab(tab)}
                className={`flex-1 py-2 rounded-lg text-sm font-medium transition-colors ${
                  activeTab === tab
                    ? 'bg-white dark:bg-gray-700 shadow-e1 text-indigo-500'
                    : darkMode ? 'text-text-muted' : 'text-text-muted'
                }`}
              >
                {tab === 'weekly' ? '每周' : tab === 'monthly' ? '每月' : '总计'}
              </Button>
            ))}
          </div>

          <LeagueTable entries={weeklyEntries} currentUserId={currentUserId} />
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3 }}
          className={`mt-6 rounded-card p-4 border ${
            darkMode ? 'bg-gray-800 border-gray-700' : 'bg-white border-gray-100'
          }`}
        >
          <div className="flex items-center gap-2 mb-3">
            <Info className="w-4 h-4 text-indigo-500" />
            <h4 className={`font-bold text-sm ${darkMode ? 'text-white' : 'text-gray-800'}`}>
              联赛规则
            </h4>
          </div>
          <ul className={`text-xs space-y-1.5 ${darkMode ? 'text-text-muted' : 'text-text-muted'}`}>
            <li className="flex items-start gap-2">
              <ArrowUp className="w-3 h-3 text-green-500 mt-0.5 flex-shrink-0" />
              每周排名前2名晋级更高联赛
            </li>
            <li className="flex items-start gap-2">
              <ArrowDown className="w-3 h-3 text-red-500 mt-0.5 flex-shrink-0" />
              每周排名后2名降级
            </li>
            <li className="flex items-start gap-2">
              <TrendingUp className="w-3 h-3 text-indigo-500 mt-0.5 flex-shrink-0" />
              获得XP可提升联赛排名
            </li>
            <li className="flex items-start gap-2">
              <Timer className="w-3 h-3 text-yellow-500 mt-0.5 flex-shrink-0" />
              每周一凌晨重置排名
            </li>
          </ul>
        </motion.div>
      </PageContainer>

    </div>
  );
};

export default LeaguePage;
