import React, { useState, useMemo, useEffect } from 'react';
import { motion } from 'framer-motion';
import { useTranslation } from 'react-i18next';
import {
  Target, Clock, Trophy, Flame, Calendar,
} from 'lucide-react';
import Header from '../components/Header';
import PageContainer from '../components/ui/PageContainer';
import PageHeader from '../components/ui/PageHeader';
import EmptyState from '../components/ui/EmptyState';
import Skeleton from '../components/skeletons/Skeleton';
import QuestCard from '../components/quests/QuestCard';
import {
  generateDailyQuests, generateWeeklyQuests, getQuestProgress, getTotalXpFromQuests,
  type Quest,
} from '../services/quests/questService';
import { addXp } from '../services/gamification/xp';
import { addNotification } from '../services/notifications';
import { useApp } from '../context/useApp';
import Button from '../components/ui/Button';
import { useToast } from '../components/ui/useToast';

const DailyQuestsPage: React.FC = () => {
  const { darkMode } = useApp();
  const { t } = useTranslation();
  const { toast } = useToast();
  const [activeTab, setActiveTab] = useState<'daily' | 'weekly'>('daily');
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    const id = requestAnimationFrame(() => setIsLoading(false));
    return () => cancelAnimationFrame(id);
  }, []);
  const [, setQuests] = useState<Quest[]>(() => generateDailyQuests());
  const [completedToday, setCompletedToday] = useState(0);

  const dailyQuests = useMemo(() => generateDailyQuests(), []);
  const weeklyQuests = useMemo(() => generateWeeklyQuests(), []);

  const currentQuests = activeTab === 'daily' ? dailyQuests : weeklyQuests;
  const progress = getQuestProgress(currentQuests);
  const totalXp = getTotalXpFromQuests(currentQuests);

  const bgClass = darkMode ? 'bg-gray-900' : 'bg-gray-50';
  const cardBg = darkMode ? 'bg-gray-800 border-gray-700' : 'bg-white border-gray-100';
  const textPrimary = darkMode ? 'text-gray-100' : 'text-gray-800';
  const textSecondary = darkMode ? 'text-text-muted' : 'text-text-muted';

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
    } catch (error) {
      console.error('[DailyQuests] Quest reward failed:', error);
      toast({ description: '任务完成，但经验值/通知记录失败', variant: 'warning' });
      setCompletedToday(prev => Math.max(0, prev - 1)); // rollback optimistic counter
    }
  };

  return (
    <div className={`min-h-screen ${bgClass}`}>
      <Header title={t('quests.title', '每日任务')} />
      <PageContainer width="wide" className="space-y-4">
        <PageHeader
          title={t('quests.heading', '每日任务')}
          subtitle={t('quests.subtitle', '完成任务获取 XP')}
          icon={<Target />}
          count={t('quests.count', completedToday + ' 项已完成')}
        />

        {/* Stats */}
        <div className="grid grid-cols-3 gap-3">
          <div className={`${cardBg} rounded-card p-3 border shadow-e1 text-center`}>
            <Flame className="w-5 h-5 mx-auto mb-1 text-orange-500" />
            <p className={`text-lg font-bold ${textPrimary}`}>{completedToday}</p>
            <p className={`text-xs ${textSecondary}`}>{t('quests.completed', '已完成')}</p>
          </div>
          <div className={`${cardBg} rounded-card p-3 border shadow-e1 text-center`}>
            <Target className="w-5 h-5 mx-auto mb-1 text-indigo-500" />
            <p className={`text-lg font-bold ${textPrimary}`}>{progress}%</p>
            <p className={`text-xs ${textSecondary}`}>{t('quests.progress', '进度')}</p>
          </div>
          <div className={`${cardBg} rounded-card p-3 border shadow-e1 text-center`}>
            <Trophy className="w-5 h-5 mx-auto mb-1 text-amber-500" />
            <p className={`text-lg font-bold ${textPrimary}`}>{totalXp}</p>
            <p className={`text-xs ${textSecondary}`}>{t('quests.xpEarned', '获得 XP')}</p>
          </div>
        </div>

        {/* Progress bar */}
        <div className={`${cardBg} rounded-control p-4 border`}>
          <div className="flex items-center justify-between mb-2">
            <span className={`text-sm font-medium ${textPrimary}`}>{t('quests.overallProgress', '总进度')}</span>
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
        <div className="flex gap-1 bg-gray-100 dark:bg-gray-800 p-1 rounded-control">
          {[
            { id: 'daily' as const, label: 'Daily', icon: Calendar },
            { id: 'weekly' as const, label: 'Weekly', icon: Clock },
          ].map(tab => (
            <Button
              key={tab.id}
              onClick={() => setActiveTab(tab.id)}
              variant={activeTab === tab.id ? 'soft' : 'ghost'}
              size="sm"
              className="flex-1 !rounded-lg"
              icon={<tab.icon className="w-4 h-4" />}
            >
              {t('quests.tab.' + tab.id, tab.label)}
            </Button>
          ))}
        </div>

        {/* Quest list */}
        <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 2xl:grid-cols-4 gap-3 xl:gap-4" aria-busy={isLoading}>
          {isLoading
            ? Array.from({ length: 6 }).map((_, i) => <Skeleton key={i} className="h-28 w-full rounded-card" />)
            : currentQuests.length === 0
              ? <EmptyState className="col-span-full" icon={<Target />} title={t('quests.empty', '暂无任务')} description={t('quests.emptyHint', '稍后再来看看吧')} />
              : currentQuests.map((quest, i) => (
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
      </PageContainer>
    </div>
  );
};

export default DailyQuestsPage;

