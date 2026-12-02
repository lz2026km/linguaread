import React, { useState, useEffect, useCallback, useMemo } from 'react';
import { motion } from 'framer-motion';
import { useTranslation } from 'react-i18next';
import { Flame, Star, CheckCircle, Target, Gift, ShieldCheck, Newspaper, BookOpen, Headphones, Check } from 'lucide-react';

import { useApp } from '../context/useApp';
import Header from '../components/Header';
import PageContainer from '../components/ui/PageContainer';
import PageHeader from '../components/ui/PageHeader';
import {
  getStreakInsurance,
  useStreakInsurance as consumeStreakInsurance,
  hasStreakInsurance,
} from '../services/gamification/streakInsurance';
import { addXp } from '../services/gamification/xp';
import { addNotification } from '../services/notifications';
import Button from '../components/ui/Button';
import { useToast } from '../components/ui/useToast';
import { checkIn, getStreakData, isCheckedIn } from '../utils/storage';

interface DailyChallengeData {
  id: string;
  type: 'reading' | 'vocabulary' | 'quiz' | 'listening';
  title: string;
  titleZh: string;
  description: string;
  descriptionZh: string;
  target: number;
  progress: number;
  reward: number;
  completed: boolean;
  icon: string;
}

interface StreakData {
  current: number;
  longest: number;
  todayChecked: boolean;
  history: string[];
  insurance: number;
}

const DailyChallengePage: React.FC = () => {
  const { darkMode } = useApp();
  const { t } = useTranslation();
  const { toast } = useToast();

  const [streak, setStreak] = useState<StreakData>(() => {
    const saved = getStreakData();
    return {
      current: saved.currentStreak ?? 0,
      longest: saved.longestStreak ?? 0,
      todayChecked: isCheckedIn(new Date().toISOString().split('T')[0]),
      history: [],
      insurance: getStreakInsurance().daysRemaining,
    };
  });

  const [challenges] = useState<DailyChallengeData[]>([
    { id: '1', type: 'reading', title: 'Read 2 Articles', titleZh: '阅读2篇文章', description: 'Read any 2 articles to complete', descriptionZh: '阅读任意2篇文章即可完成', target: 2, progress: 1, reward: 50, completed: false, icon: '📰' },
    { id: '2', type: 'vocabulary', title: 'Learn 10 Words', titleZh: '学习10个单词', description: 'Add 10 new words to your vocabulary', descriptionZh: '添加10个新单词到词汇库', target: 10, progress: 6, reward: 30, completed: false, icon: '📖' },
    { id: '3', type: 'quiz', title: 'Complete a Quiz', titleZh: '完成一次测试', description: 'Score 80% or higher', descriptionZh: '得分80%以上', target: 1, progress: 0, reward: 40, completed: false, icon: '🎯' },
    { id: '4', type: 'listening', title: 'Listen for 10 min', titleZh: '听力练习10分钟', description: 'Practice listening for 10 minutes', descriptionZh: '练习听力10分钟', target: 10, progress: 3, reward: 35, completed: false, icon: '🎧' },
  ]);

  const [dailyReward, setDailyReward] = useState({ claimed: false, amount: 10 });

  const [insurance, setInsurance] = useState({
    hasInsurance: false,
    daysRemaining: 0,
    totalUsed: 0,
  });
  const [insuranceMsg, setInsuranceMsg] = useState<string | null>(null);

  const loadInsurance = useCallback(() => {
    try {
      const data = getStreakInsurance();
      setInsurance({
        hasInsurance: hasStreakInsurance(),
        daysRemaining: data.daysRemaining,
        totalUsed: data.totalUsed,
      });
    } catch (error) {
      console.error('[DailyChallenge] Could not read insurance state:', error);
      setInsuranceMsg('连续保护状态读取失败');
      toast({ description: '连续保护状态读取失败', variant: 'error' });
    }
  }, [toast]);

  useEffect(() => {
    loadInsurance();
  }, [loadInsurance]);

  const handleUseInsurance = useCallback(() => {
    try {
      const used = consumeStreakInsurance();
      loadInsurance();
      setInsuranceMsg(used ? '已使用一次连续保护，今日断签不会中断记录' : '暂无可用的连续保护次数');
    } catch (error) {
      console.error('[DailyChallenge] Could not use insurance:', error);
      setInsuranceMsg('使用保护失败，请稍后重试');
      toast({ description: '使用保护失败，请稍后重试', variant: 'error' });
      loadInsurance(); // rollback optimistic state
    }
  }, [loadInsurance, toast]);

  const totalProgress = useMemo(() => {
    const total = challenges.reduce((sum, c) => sum + c.target, 0);
    const current = challenges.reduce((sum, c) => sum + Math.min(c.progress, c.target), 0);
    return Math.round((current / total) * 100);
  }, [challenges]);

  const totalReward = useMemo(() => {
    return challenges.filter(c => c.completed).reduce((sum, c) => sum + c.reward, 0);
  }, [challenges]);

  const handleCheckIn = useCallback(() => {
    if (streak.todayChecked) return;
    const previous = streak;
    // Persist the check-in first; only then update the optimistic UI.
    const recorded = checkIn();
    setStreak(prev => ({
      ...prev,
      todayChecked: true,
      current: prev.current + 1,
      history: [...prev.history, new Date().toISOString()],
    }));
    try {
      const { gained } = addXp('checkIn');
      addNotification({
        type: 'achievement',
        title: '签到成功',
        message: `连续签到 ${streak.current + 1} 天，获得 ${gained} XP`,
      });
    } catch (error) {
      console.error('[DailyChallenge] Check-in reward failed:', error);
      toast({ description: '签到成功，但经验值/通知记录失败', variant: 'warning' });
    }
    if (!recorded) {
      setStreak(previous); // rollback the optimistic UI
      toast({ description: '签到记录失败，请稍后重试', variant: 'error' });
    }
  }, [streak, toast]);

  const handleClaimReward = useCallback(() => {
    if (dailyReward.claimed) return;
    setDailyReward(prev => ({ ...prev, claimed: true }));
    try {
      const { gained } = addXp('streakBonus');
      addNotification({
        type: 'achievement',
        title: '奖励领取',
        message: `已领取每日奖励，获得 ${gained} XP`,
      });
    } catch (error) {
      console.error('[DailyChallenge] Daily reward failed:', error);
      toast({ description: '领取失败，经验值未入账，请重试', variant: 'error' });
      setDailyReward(prev => ({ ...prev, claimed: false })); // rollback
    }
  }, [dailyReward.claimed, toast]);

  const getStreakColor = () => {
    if (streak.current >= 30) return 'from-yellow-400 to-amber-500';
    if (streak.current >= 14) return 'from-violet-400 to-pink-500';
    if (streak.current >= 7) return 'from-indigo-400 to-cyan-500';
    return 'from-green-400 to-emerald-500';
  };

  const getDaysUntilReset = () => {
    const now = new Date();
    const endOfDay = new Date(now);
    endOfDay.setHours(23, 59, 59, 999);
    const diff = endOfDay.getTime() - now.getTime();
    const hours = Math.floor(diff / 3600000);
    const minutes = Math.floor((diff % 3600000) / 60000);
    return `${hours}小时${minutes}分钟`;
  };

  return (
    <div className={`min-h-screen ${darkMode ? 'bg-gray-900' : 'bg-gray-50'}`}>
      <Header showBack title={t('dailyChallenge.title', '每日挑战')} />
      <PageContainer width="default">
        <PageHeader
          title={t('dailyChallenge.heading', '每日挑战')}
          subtitle={t('dailyChallenge.subtitle', '完成任务，赢取奖励')}
          icon={<Target />}
          count={t('dailyChallenge.streak', '连续 ' + streak.current + ' 天')}
        />
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="mb-6"
        >
          <div className={`rounded-card p-6 bg-gradient-to-br ${getStreakColor()} text-white shadow-xl`}>
            <div className="flex items-center justify-between mb-4">
              <div>
                <h2 className="text-2xl font-bold xl:text-3xl flex items-center gap-2">
                  <Flame className="w-8 h-8" />
                  {streak.current}天连续
                </h2>
                <p className="text-white text-sm mt-1">
                  最长记录: {streak.longest}天
                </p>
              </div>
              <div className="text-right">
                <div className="text-3xl font-bold">{streak.current}</div>
                <div className="text-xs text-white">当前连续</div>
              </div>
            </div>

            <div className="flex gap-1 mb-4">
              {Array.from({ length: 7 }).map((_, i) => {
                const isActive = i < streak.current % 7 || (streak.current >= 7 && i < 7);
                return (
                  <motion.div
                    key={i}
                    initial={{ scale: 0 }}
                    animate={{ scale: 1 }}
                    transition={{ delay: i * 0.05 }}
                    className={`flex-1 h-8 rounded-lg flex items-center justify-center text-xs font-medium ${
                      isActive
                        ? 'bg-white/30'
                        : 'bg-white/10'
                    }`}
                  >
                    {isActive ? <Check className="w-4 h-4" aria-hidden="true" /> : t('dailyChallenge.weekday.' + i, ['一', '二', '三', '四', '五', '六', '日'][i])}
                  </motion.div>
                );
              })}
            </div>

            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2 text-sm text-white">
                <Gift className="w-4 h-4" />
                {streak.insurance}次保险可用
              </div>
              <Button
                onClick={handleCheckIn}
                disabled={streak.todayChecked}
                variant={streak.todayChecked ? 'secondary' : 'primary'}
                size="sm"
                className={streak.todayChecked ? '!bg-white/20 !text-white' : '!bg-white !text-indigo-600 hover:!bg-white/90 shadow-lg'}
              >
                {streak.todayChecked ? t('dailyChallenge.checkedIn', '已签到') : t('dailyChallenge.checkIn', '立即签到')}
              </Button>
            </div>
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.05 }}
          className={`rounded-card p-4 mb-6 border ${
            darkMode ? 'bg-gray-800 border-gray-700' : 'bg-white border-gray-100'
          }`}
        >
          <div className="flex items-center justify-between mb-3">
            <div className="flex items-center gap-2">
              <ShieldCheck className={`w-5 h-5 ${insurance.hasInsurance ? 'text-emerald-500' : darkMode ? 'text-text-muted' : 'text-text-muted'}`} />
              <h3 className={`font-bold ${darkMode ? 'text-white' : 'text-gray-800'}`}>
                连续保护
              </h3>
            </div>
            <span className={`px-2 py-0.5 rounded-full text-xs font-medium ${
              insurance.hasInsurance
                ? 'bg-emerald-50 text-emerald-600 dark:bg-emerald-900/30 dark:text-emerald-400'
                : darkMode ? 'bg-gray-700 text-text-muted' : 'bg-gray-100 text-text-muted'
            }`}>
              {insurance.hasInsurance ? '已投保' : '未投保'}
            </span>
          </div>

          <div className="grid grid-cols-2 xl:grid-cols-3 gap-3 mb-3">
            <div className={`rounded-control p-3 text-center ${darkMode ? 'bg-gray-700/50' : 'bg-gray-50'}`}>
              <p className={`text-xl font-bold ${darkMode ? 'text-white' : 'text-gray-800'}`}>
                {insurance.daysRemaining}
              </p>
              <p className={`text-xs mt-0.5 ${darkMode ? 'text-text-muted' : 'text-text-muted'}`}>可用次数</p>
            </div>
            <div className={`rounded-control p-3 text-center ${darkMode ? 'bg-gray-700/50' : 'bg-gray-50'}`}>
              <p className={`text-xl font-bold ${darkMode ? 'text-white' : 'text-gray-800'}`}>
                {insurance.totalUsed}
              </p>
              <p className={`text-xs mt-0.5 ${darkMode ? 'text-text-muted' : 'text-text-muted'}`}>保护覆盖天数</p>
            </div>
          </div>

          <div className="flex items-center justify-between gap-3">
            <p className={`text-xs flex-1 ${darkMode ? 'text-text-muted' : 'text-text-muted'}`} role="status" aria-live="polite">
              {insuranceMsg ?? t('dailyChallenge.insuranceHint', '断签时消耗一次保护，维持连续记录')}
            </p>
            <Button onClick={handleUseInsurance} disabled={!insurance.hasInsurance} variant={insurance.hasInsurance ? 'success' : 'secondary'} size="sm">
              {t('dailyChallenge.useInsurance', '使用保护')}
            </Button>
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
          className={`rounded-card p-4 mb-6 border ${
            darkMode ? 'bg-gray-800 border-gray-700' : 'bg-white border-gray-100'
          }`}
        >
          <div className="flex items-center justify-between mb-3">
            <h3 className={`font-bold ${darkMode ? 'text-white' : 'text-gray-800'}`}>
              今日总进度
            </h3>
            <span className={`text-sm ${darkMode ? 'text-text-muted' : 'text-text-muted'}`}>
              {getDaysUntilReset()}后重置
            </span>
          </div>
          <div className={`h-3 rounded-full ${darkMode ? 'bg-gray-700' : 'bg-gray-100'}`}>
            <motion.div
              initial={{ width: 0 }}
              animate={{ width: `${totalProgress}%` }}
              transition={{ duration: 1, ease: 'easeOut' }}
              className="h-full rounded-full bg-gradient-to-r from-indigo-500 to-violet-500"
            />
          </div>
          <div className="flex justify-between mt-2 text-xs">
            <span className={darkMode ? 'text-text-muted' : 'text-text-muted'}>
              完成度: {totalProgress}%
            </span>
            <span className="text-indigo-500 font-medium">
              +{totalReward} XP 已获得
            </span>
          </div>
        </motion.div>

        <div className="space-y-3">
          <h3 className={`font-bold ${darkMode ? 'text-white' : 'text-gray-800'}`}>
            今日任务（演示数据，进度未接入真实学习记录）
          </h3>

          {challenges.map((challenge, index) => (
            <motion.div
              key={challenge.id}
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.15 + index * 0.05 }}
              className={`rounded-card p-4 border shadow-e1 transition-colors ${
                challenge.completed
                  ? darkMode ? 'bg-green-900/20 border-green-800' : 'bg-green-50 border-green-200'
                  : darkMode ? 'bg-gray-800 border-gray-700' : 'bg-white border-gray-100'
              }`}
            >
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-control bg-indigo-50 dark:bg-indigo-900/30 text-indigo-600 dark:text-indigo-400 flex items-center justify-center flex-shrink-0">
                  {challenge.type === 'reading' ? <Newspaper className="w-5 h-5" /> : challenge.type === 'vocabulary' ? <BookOpen className="w-5 h-5" /> : challenge.type === 'quiz' ? <Target className="w-5 h-5" /> : <Headphones className="w-5 h-5" />}
                </div>
                <div className="flex-1 min-w-0">
                  <div className="flex items-center gap-2">
                    <span className={`text-sm font-medium ${darkMode ? 'text-white' : 'text-gray-800'}`}>
                      {challenge.titleZh}
                    </span>
                    {challenge.completed && (
                      <CheckCircle className="w-4 h-4 text-green-500" />
                    )}
                  </div>
                  <p className={`text-xs mt-0.5 ${darkMode ? 'text-text-muted' : 'text-text-muted'}`}>
                    {challenge.descriptionZh}
                  </p>
                  <div className="mt-2">
                    <div className={`h-2 rounded-full ${darkMode ? 'bg-gray-700' : 'bg-gray-100'}`}>
                      <motion.div
                        initial={{ width: 0 }}
                        animate={{ width: `${Math.min((challenge.progress / challenge.target) * 100, 100)}%` }}
                        transition={{ duration: 0.5 }}
                        className={`h-full rounded-full ${
                          challenge.completed ? 'bg-green-500' : 'bg-indigo-500'
                        }`}
                      />
                    </div>
                    <div className="flex justify-between mt-1">
                      <span className={`text-xs ${darkMode ? 'text-text-muted' : 'text-text-muted'}`}>
                        {challenge.progress}/{challenge.target}
                      </span>
                      <span className="text-xs text-indigo-500 font-medium">
                        +{challenge.reward} XP
                      </span>
                    </div>
                  </div>
                </div>
              </div>
            </motion.div>
          ))}
        </div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.4 }}
          className={`mt-6 rounded-card p-4 border ${
            darkMode ? 'bg-gray-800 border-gray-700' : 'bg-white border-gray-100'
          }`}
        >
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div className="w-12 h-12 rounded-full bg-gradient-to-br from-yellow-400 to-amber-500 flex items-center justify-center">
                <Star className="w-6 h-6 text-white" />
              </div>
              <div>
                <h4 className={`font-bold ${darkMode ? 'text-white' : 'text-gray-800'}`}>
                  每日奖励
                </h4>
                <p className={`text-xs ${darkMode ? 'text-text-muted' : 'text-text-muted'}`}>
                  签到即可领取 {dailyReward.amount} 金币
                </p>
              </div>
            </div>
            <Button onClick={handleClaimReward} disabled={dailyReward.claimed} variant={dailyReward.claimed ? 'secondary' : 'primary'} size="sm">
              {dailyReward.claimed ? t('dailyChallenge.claimed', '已领取') : t('dailyChallenge.claim', '领取')}
            </Button>
          </div>
        </motion.div>
      </PageContainer>

    </div>
  );
};

export default DailyChallengePage;
