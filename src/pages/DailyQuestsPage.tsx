import React, { useState, useMemo } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  Target, CheckCircle, Clock, Trophy, Flame, Calendar, ChevronRight,
} from 'lucide-react';
import Header from '../components/Header';
import QuestCard from '../components/quests/QuestCard';
import {
  generateDailyQuests, generateWeeklyQuests, getQuestProgress, getTotalXpFromQuests,
  type Quest,
} from '../services/quests/questService';
import { addXp } from '../services/gamification/xp';
import { addNotification } from '../services/notifications';
import { useApp } from '../context/useApp';

const DailyQuestsPage: React.FC = () => {
  const { darkMode } = useApp();
  const [activeTab, setActiveTab] = useState<'daily' | 'weekly'>('daily');
  const [quests, setQuests] = useState<Quest[]>(() => generateDailyQuests());
  const [completedToday, setCompletedToday] = useState(0);

  const dailyQuests = useMemo(() => generateDailyQuests(), []);
  const weeklyQuests = useMemo(() => generateWeeklyQuests(), []);

  const currentQuests = activeTab === 'daily' ? dailyQuests : weeklyQuests;
  const progress = getQuestProgress(currentQuests);
  const totalXp = getTotalXpFromQuests(currentQuests);

  const bgClass = darkMode ? 'bg-gray-900' : 'bg-gray-50';
  const cardBg = darkMode ? 'bg-gray-800 border-gray-700' : 'bg-white border-gray-100';
  const textPrimary = darkMode ? 'text-gray-100' : 'text-gray-800';
  const textSecondary = darkMode ? 'text-gray-400' : 'text-gray-500';

  const handleQuestComplete = (questId: string) => {
    const quest = currentQuests.find(q => q.id === questId);
    setQuests(prev => prev.map(q =>
      q.id === questId ? { ...q, completed: true, completedAt: new Date().toISOString() } : q
    ));
    setCompletedToday(prev => prev + 1);
    try {
      const { gained } = addXp('completeQuiz');
      addNotification({
        type: 'achievement',
        title: '任务完成',
        message: quest
          ? `已完成「${quest.titleZh || quest.title}」，获得 ${gained} XP`
          : `任务完成，获得 ${gained} XP`,
      });
    } catch {
      // 奖励发放失败时不影响页面状态
    }
  };

  return (
    <div className={`min-h-screen ${bgClass}`}>
      <Header title="每日任务" />
      <div className="pt-20 pb-24 px-3 sm:px-4 lg:px-6 xl:px-8 max-w-4xl xl:max-w-6xl 2xl:max-w-[1600px] mx-auto space-y-4">
        <div className="flex items-center gap-3 mb-2">
          <div className="p-2 bg-amber-100 dark:bg-amber-900 rounded-xl">
            <Target className="w-5 h-5 text-amber-600 dark:text-amber-400" />
          </div>
          <div>
            <h1 className={`text-xl font-bold ${textPrimary}`}>Daily Quests</h1>
            <p className={`text-sm ${textSecondary}`}>Complete tasks to earn XP</p>
          </div>
        </div>

        {/* Stats */}
        <div className="grid grid-cols-3 gap-3">
          <div className={`${cardBg} rounded-xl p-3 border text-center`}>
            <Flame className="w-5 h-5 mx-auto mb-1 text-orange-500" />
            <p className={`text-lg font-bold ${textPrimary}`}>{completedToday}</p>
            <p className={`text-xs ${textSecondary}`}>Completed</p>
          </div>
          <div className={`${cardBg} rounded-xl p-3 border text-center`}>
            <Target className="w-5 h-5 mx-auto mb-1 text-indigo-500" />
            <p className={`text-lg font-bold ${textPrimary}`}>{progress}%</p>
            <p className={`text-xs ${textSecondary}`}>Progress</p>
          </div>
          <div className={`${cardBg} rounded-xl p-3 border text-center`}>
            <Trophy className="w-5 h-5 mx-auto mb-1 text-amber-500" />
            <p className={`text-lg font-bold ${textPrimary}`}>{totalXp}</p>
            <p className={`text-xs ${textSecondary}`}>XP Earned</p>
          </div>
        </div>

        {/* Progress bar */}
        <div className={`${cardBg} rounded-xl p-4 border`}>
          <div className="flex items-center justify-between mb-2">
            <span className={`text-sm font-medium ${textPrimary}`}>Overall Progress</span>
            <span className={`text-sm ${textSecondary}`}>{progress}%</span>
          </div>
          <div className="h-3 bg-gray-200 dark:bg-gray-700 rounded-full overflow-hidden">
            <motion.div
              initial={{ width: 0 }}
              animate={{ width: `${progress}%` }}
              transition={{ duration: 0.5 }}
              className="h-full bg-gradient-to-r from-amber-400 to-orange-500 rounded-full"
            />
          </div>
        </div>

        {/* Tabs */}
        <div className="flex gap-1 bg-gray-100 dark:bg-gray-800 p-1 rounded-xl">
          {[
            { id: 'daily' as const, label: 'Daily', icon: Calendar },
            { id: 'weekly' as const, label: 'Weekly', icon: Clock },
          ].map(tab => (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id)}
              className={`flex-1 flex items-center justify-center gap-1 py-2.5 text-sm font-medium rounded-lg transition-colors ${
                activeTab === tab.id
                  ? 'bg-white dark:bg-gray-700 text-gray-900 dark:text-white shadow'
                  : 'text-gray-500 hover:text-gray-700'
              }`}
            >
              <tab.icon className="w-4 h-4" />
              {tab.label}
            </button>
          ))}
        </div>

        {/* Quest list */}
        <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 2xl:grid-cols-4 gap-3 xl:gap-4">
          {currentQuests.map((quest, i) => (
            <motion.div
              key={quest.id}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.05 }}
            >
              <QuestCard
                quest={quest}
                onComplete={handleQuestComplete}
                darkMode={darkMode}
              />
            </motion.div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default DailyQuestsPage;

