import { useState, useMemo } from 'react';
import { useTranslation } from 'react-i18next';
import { motion, AnimatePresence } from 'framer-motion';
import { Trophy, Zap, Calendar, CheckCircle, Clock, Plus } from 'lucide-react';
import Header from '../components/Header';
import ChallengeCard from '../components/gamification/ChallengeCard';
import type { Challenge } from '../types';
import { getTotalXp, getTodayXp, getWeeklyXp } from '../services/gamification/xp';
import {
  buyStreakInsurance,
  getInsuranceCost,
  getInsuranceDaysRemaining,
  getTotalInsuranceUsed,
  canAffordInsurance,
  hasStreakInsurance,
} from '../services/gamification/streakInsurance';
import {
  generateDailyQuests,
  generateWeeklyQuests,
  getTotalXpFromQuests,
} from '../services/quests/questService';
import QuestCard from '../components/quests/QuestCard';
import Button from '../components/ui/Button';
import GamificationWidgets from '../components/gamification/GamificationWidgets';
import PageContainer from '../components/ui/PageContainer';


const MOCK_CHALLENGES: Challenge[] = [
  {
    id: '1',
    type: 'reading',
    title: 'Read 5 Articles',
    titleZh: '阅读5篇文章',
    description: 'Read 5 articles this week',
    descriptionZh: '本周阅读5篇文章',
    target: 5,
    progress: 2,
    reward: 100,
    startDate: new Date(Date.now() - 2 * 24 * 60 * 60 * 1000).toISOString(),
    endDate: new Date(Date.now() + 5 * 24 * 60 * 60 * 1000).toISOString(),
    status: 'active',
  },
  {
    id: '2',
    type: 'quiz',
    title: 'Ace 3 Quizzes',
    titleZh: '完成3次测验',
    description: 'Get perfect score on 3 quizzes',
    descriptionZh: '在3次测验中获得满分',
    target: 3,
    progress: 3,
    reward: 150,
    startDate: new Date(Date.now() - 5 * 24 * 60 * 60 * 1000).toISOString(),
    endDate: new Date(Date.now() - 1 * 24 * 60 * 60 * 1000).toISOString(),
    status: 'completed',
  },
  {
    id: '3',
    type: 'vocabulary',
    title: 'Learn 20 Words',
    titleZh: '学习20个单词',
    description: 'Add 20 new words to vocabulary',
    descriptionZh: '添加20个新单词到词汇表',
    target: 20,
    progress: 8,
    reward: 80,
    startDate: new Date(Date.now() - 1 * 24 * 60 * 60 * 1000).toISOString(),
    endDate: new Date(Date.now() + 6 * 24 * 60 * 60 * 1000).toISOString(),
    status: 'active',
  },
  {
    id: '4',
    type: 'streak',
    title: '7-Day Streak',
    titleZh: '连续7天',
    description: 'Check in for 7 consecutive days',
    descriptionZh: '连续签到7天',
    target: 7,
    progress: 4,
    reward: 200,
    startDate: new Date(Date.now() - 4 * 24 * 60 * 60 * 1000).toISOString(),
    endDate: new Date(Date.now() + 3 * 24 * 60 * 60 * 1000).toISOString(),
    status: 'active',
  },
];

const AVAILABLE_CHALLENGES: Challenge[] = [
  {
    id: 'a1',
    type: 'reading',
    title: 'Speed Reader',
    titleZh: '快速阅读',
    description: 'Read 10 articles in one day',
    descriptionZh: '一天内阅读10篇文章',
    target: 10,
    progress: 0,
    reward: 250,
    startDate: new Date().toISOString(),
    endDate: new Date(Date.now() + 1 * 24 * 60 * 60 * 1000).toISOString(),
    status: 'active',
  },
  {
    id: 'a2',
    type: 'quiz',
    title: 'Quiz Master',
    titleZh: '测验大师',
    description: 'Complete 10 quizzes with 80%+ score',
    descriptionZh: '完成10次测验并获得80%以上分数',
    target: 10,
    progress: 0,
    reward: 300,
    startDate: new Date().toISOString(),
    endDate: new Date(Date.now() + 7 * 24 * 60 * 60 * 1000).toISOString(),
    status: 'active',
  },
];

export default function ChallengesPage() {
  const { t } = useTranslation();
  const [challenges] = useState<Challenge[]>(MOCK_CHALLENGES);
  const [activeTab, setActiveTab] = useState<'active' | 'completed' | 'available'>('active');
  const [insuranceMessage, setInsuranceMessage] = useState('');
  const [insurance, setInsurance] = useState(() => ({
    daysRemaining: getInsuranceDaysRemaining(),
    totalUsed: getTotalInsuranceUsed(),
    active: hasStreakInsurance(),
  }));

  const refreshInsurance = () => {
    setInsurance({
      daysRemaining: getInsuranceDaysRemaining(),
      totalUsed: getTotalInsuranceUsed(),
      active: hasStreakInsurance(),
    });
  };

  const handleBuyInsurance = (days: number) => {
    const ok = buyStreakInsurance(days);
    setInsuranceMessage(ok
      ? t('challenges.insuranceBought', '已购买 {{days}} 天连续打卡保险，消耗 {{cost}} XP', { days, cost: getInsuranceCost(days) })
      : t('challenges.insuranceTooExpensive', '购买失败：需要 {{cost}} XP，当前 {{xp}} XP', { cost: getInsuranceCost(days), xp: getTotalXp() }));
    refreshInsurance();
  };

  const activeChallenges = useMemo(
    () => challenges.filter((c) => c.status === 'active'),
    [challenges]
  );

  const completedChallenges = useMemo(
    () => challenges.filter((c) => c.status === 'completed'),
    [challenges]
  );

  const totalXp = getTotalXp();
  const totalCompleted = completedChallenges.length;
  const totalXpEarned = completedChallenges.reduce((sum, c) => sum + c.reward, 0);
  const quests = useMemo(
    () => [...generateDailyQuests(), ...generateWeeklyQuests()],
    []
  );
  const questXp = getTotalXpFromQuests(quests);

  const tabs = [
    { id: 'active' as const, label: 'Active', count: activeChallenges.length },
    { id: 'completed' as const, label: 'Completed', count: totalCompleted },
    { id: 'available' as const, label: 'Available (demo)', count: AVAILABLE_CHALLENGES.length },
  ];

  return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-900 pt-20">
      <Header showBack title="挑战" />
      <PageContainer width="default">
      <div className="mx-auto max-w-2xl xl:max-w-4xl px-4 py-6">
        <GamificationWidgets mode="challenges" />
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          className="mb-6"
        >
          <h1 className="text-2xl font-bold xl:text-3xl text-gray-900 dark:text-white">
            Challenges
          </h1>
          <p className="mt-1 text-sm text-text-muted">
            Complete challenges to earn XP rewards
          </p>
          <p role="note" className="mt-2 inline-flex rounded-lg bg-amber-50 px-3 py-1.5 text-xs text-amber-700 dark:bg-amber-900/20 dark:text-amber-300">
            {t('challenges.demoNotice', '演示数据：挑战列表（MOCK_CHALLENGES / AVAILABLE_CHALLENGES）为内置示例，完成后不会写入真实账号进度。')}
          </p>
        </motion.div>

        <div className="mb-6 grid grid-cols-3 xl:grid-cols-4 gap-3">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="rounded-control border border-gray-200 bg-white p-4 dark:border-gray-700 dark:bg-gray-800"
          >
            <div className="flex items-center gap-2 text-amber-500">
              <Trophy className="h-4 w-4" />
              <span className="text-xs font-medium">{t('challenges.totalXp', 'Total XP')}</span>
            </div>
            <p className="mt-1 text-xl font-bold text-gray-900 dark:text-white">
              {totalXp.toLocaleString()}
            </p>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            className="rounded-control border border-gray-200 bg-white p-4 dark:border-gray-700 dark:bg-gray-800"
          >
            <div className="flex items-center gap-2 text-green-500">
              <CheckCircle className="h-4 w-4" />
              <span className="text-xs font-medium">{t('challenges.completed', 'Completed')}</span>
            </div>
            <p className="mt-1 text-xl font-bold text-gray-900 dark:text-white">
              {totalCompleted}
            </p>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3 }}
            className="rounded-control border border-gray-200 bg-white p-4 dark:border-gray-700 dark:bg-gray-800"
          >
            <div className="flex items-center gap-2 text-indigo-500">
              <Zap className="h-4 w-4" />
              <span className="text-xs font-medium">{t('challenges.xpEarned', 'XP Earned')}</span>
            </div>
            <p className="mt-1 text-xl font-bold text-gray-900 dark:text-white">
              {totalXpEarned}
            </p>
          </motion.div>
        </div>

        <div className="mb-6 rounded-control border border-gray-200 bg-white p-4 dark:border-gray-700 dark:bg-gray-800">
          <div className="flex items-center justify-between gap-2">
            <div>
              <h2 className="flex items-center gap-2 text-sm font-semibold text-gray-900 dark:text-white">
                <Zap className="h-4 w-4 text-emerald-500" />
                {t('challenges.insuranceTitle', '连续打卡保险')}
              </h2>
              <p className="mt-1 text-xs text-gray-500 dark:text-gray-300">
                {t('challenges.insuranceSummary', '剩余 {{days}} 天 · 已使用 {{used}} 天 · 今日 {{today}} XP / 本周 {{week}} XP', {
                  days: insurance.daysRemaining,
                  used: insurance.totalUsed,
                  today: getTodayXp(),
                  week: getWeeklyXp(),
                })}
              </p>
            </div>
            <span className={`rounded-full px-2 py-0.5 text-xs ${insurance.active ? 'bg-emerald-100 text-emerald-700 dark:bg-emerald-900/30 dark:text-emerald-300' : 'bg-gray-100 text-gray-500 dark:bg-gray-700'}`}>
              {insurance.active ? t('challenges.insuranceActive', '已生效') : t('challenges.insuranceInactive', '未购买')}
            </span>
          </div>
          <div className="mt-3 flex flex-wrap gap-2">
            {[1, 3, 7].map(days => (
              <Button
                key={days}
                variant="outline"
                size="sm"
                disabled={!canAffordInsurance(days)}
                onClick={() => handleBuyInsurance(days)}
              >
                {t('challenges.buyInsurance', '购买 {{days}} 天（{{cost}} XP）', { days, cost: getInsuranceCost(days) })}
              </Button>
            ))}
          </div>
          {insuranceMessage && (
            <p role="status" className="mt-2 text-xs text-indigo-600 dark:text-indigo-300">{insuranceMessage}</p>
          )}
        </div>

        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.3 }}
          className="mb-6 flex items-center gap-2 rounded-control border border-gray-200 bg-white px-4 py-3 dark:border-gray-700 dark:bg-gray-800"
        >
          <Calendar className="h-4 w-4 text-violet-500" />
          <span className="text-sm text-gray-600 dark:text-text-muted">
            Weekly reset in
          </span>
          <span className="text-sm font-semibold text-gray-900 dark:text-white">
            {(() => {
              const now = new Date();
              const daysUntilSunday = 7 - now.getDay();
              return `${daysUntilSunday} days`;
            })()}
          </span>
        </motion.div>

        <div className="mb-4 flex gap-1 rounded-control bg-gray-100 p-1 dark:bg-gray-800">
          {tabs.map((tab) => (
            <Button variant="outline"
              key={tab.id}
              onClick={() => setActiveTab(tab.id)}
              className={`flex-1 rounded-lg px-3 py-2 text-sm font-medium transition-colors ${
                activeTab === tab.id
                  ? 'bg-white text-gray-900 shadow dark:bg-gray-700 dark:text-white'
                  : 'text-text-muted hover:text-gray-700 dark:text-text-muted dark:hover:text-gray-200'
              }`}
            >
              {tab.label}
              <span className="ml-1.5 text-xs text-text-muted">({tab.count})</span>
            </Button>
          ))}
        </div>

        <AnimatePresence mode="wait">
          <motion.div
            key={activeTab}
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -20 }}
            transition={{ duration: 0.2 }}
            className="space-y-3"
          >
            {activeTab === 'active' && (
              <>
                {activeChallenges.length === 0 ? (
                  <EmptyState message="No active challenges" />
                ) : (
                  activeChallenges.map((challenge, i) => (
                    <motion.div
                      key={challenge.id}
                      initial={{ opacity: 0, y: 20 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ delay: i * 0.1 }}
                    >
                      <ChallengeCard challenge={challenge} />
                    </motion.div>
                  ))
                )}
              </>
            )}

            {activeTab === 'completed' && (
              <>
                {completedChallenges.length === 0 ? (
                  <EmptyState message="No completed challenges yet" />
                ) : (
                  completedChallenges.map((challenge, i) => (
                    <motion.div
                      key={challenge.id}
                      initial={{ opacity: 0, y: 20 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ delay: i * 0.1 }}
                    >
                      <ChallengeCard challenge={challenge} />
                    </motion.div>
                  ))
                )}
              </>
            )}

            {activeTab === 'available' && (
              <>
                {AVAILABLE_CHALLENGES.map((challenge, i) => (
                  <motion.div
                    key={challenge.id}
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: i * 0.1 }}
                    className="relative"
                  >
                    <ChallengeCard challenge={challenge} />
                    <Button variant="ghost"
                      onClick={() => {
                        setActiveTab('active');
                      }}
                      className="absolute right-4 top-4 flex items-center gap-1 rounded-lg bg-amber-500 px-3 py-1.5 text-xs font-semibold text-white dark:text-white shadow-md transition-colors hover:bg-amber-600"
                    >
                      <Plus className="h-3 w-3" />
                      Start
                    </Button>
                  </motion.div>
                ))}
              </>
            )}
          </motion.div>
        </AnimatePresence>

        {/* questService 每日 / 每周任务 */}
        <div className="mt-8">
          <div className="mb-3 flex items-center justify-between">
            <h2 className="text-lg font-bold text-gray-900 dark:text-white">每日 / 每周任务</h2>
            <span className="text-xs text-text-muted">可获 {questXp} XP</span>
          </div>
          <div className="space-y-3">
            {quests.map(quest => (
              <QuestCard key={quest.id} quest={quest} />
            ))}
          </div>
        </div>
      </div>
    
      </PageContainer>
    </div>
  );
}

function EmptyState({ message }: { message: string }) {
  return (
    <div className="flex flex-col items-center justify-center rounded-control border border-dashed border-gray-300 py-12 dark:border-gray-600">
      <Clock className="mb-3 h-8 w-8 text-text-muted dark:text-gray-600" />
      <p className="text-sm text-text-muted">{message}</p>
    </div>
  );
}
