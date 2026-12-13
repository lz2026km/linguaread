import PageContainer from '../components/ui/PageContainer';
import Button from '../components/ui/Button';
import React from 'react';
import { Link } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import { motion } from 'framer-motion';
import Header from '../components/Header';
import AchievementShowcase from '../components/profile/AchievementShowcase';
import ProfileEditor from '../components/profile/ProfileEditor';
import ProfileStats from '../components/profile/ProfileStats';
import { useAuth } from '../context/useAuth';
import { useSubscription } from '../context/useSubscription';
import { ACHIEVEMENTS } from '../data/achievements';
import {
  getUnlockedAchievements,
  getReadArticlesCount,
  getFavoriteCount,
  getStreakData,
  getQuizHistory,
  getReadingHistory,
  getCheckInRecords,
} from '../utils/storage';
import { getTotalXp, getCurrentLevel } from '../services/gamification/xp';
import { LOCAL_DEMO_ACCOUNT_LABEL, LOCAL_DEMO_ACCOUNT_NOTE } from '../services/auth/authService';
import type { Achievement } from '../types';

interface ProfileFormData {
  name: string;
  bio: string;
  location: string;
  website: string;
  avatar: string;
}

interface TimelineItem {
  id: string;
  date: string;
  action: string;
  detail: string;
}

function buildTimeline(): TimelineItem[] {
  const items: TimelineItem[] = [];

  getReadingHistory().forEach(reading => {
    items.push({
      id: `read-${reading.articleId}-${reading.readAt}`,
      date: reading.readAt.slice(0, 10),
      action: '阅读文章',
      detail: reading.title || reading.titleZh,
    });
  });

  getQuizHistory().forEach(quiz => {
    items.push({
      id: `quiz-${quiz.id}`,
      date: quiz.date.slice(0, 10),
      action: '完成测验',
      detail: `答对 ${quiz.correctAnswers}/${quiz.totalQuestions}`,
    });
  });

  getCheckInRecords().forEach(record => {
    items.push({
      id: `checkin-${record.date}`,
      date: record.date,
      action: '每日打卡',
      detail: '坚持学习，继续保持！',
    });
  });

  getUnlockedAchievements().forEach(unlocked => {
    const achievement = ACHIEVEMENTS.find(a => a.id === unlocked.achievementId);
    items.push({
      id: `achievement-${unlocked.achievementId}`,
      date: unlocked.unlockedAt.slice(0, 10),
      action: '解锁成就',
      detail: achievement?.titleZh || achievement?.title || unlocked.achievementId,
    });
  });

  return items.sort((a, b) => b.date.localeCompare(a.date)).slice(0, 12);
}

export function ProfilePage() {
  const { t } = useTranslation();
  const { user, updateProfile } = useAuth();
  const { currentPlan, subscription } = useSubscription();
  const [isEditing, setIsEditing] = React.useState(false);
  const [formData, setFormData] = React.useState<ProfileFormData>({
    name: user?.name || '',
    bio: user?.bio || '',
    location: '',
    website: '',
    avatar: user?.avatar || '',
  });

  const achievements = React.useMemo<Achievement[]>(() => {
    try {
      const unlockedMap = new Map(
        getUnlockedAchievements().map(u => [u.achievementId, u.unlockedAt])
      );
      return ACHIEVEMENTS.map(a => ({
        id: a.id,
        title: a.title,
        titleZh: a.titleZh,
        description: a.description,
        descriptionZh: a.descriptionZh,
        icon: a.icon,
        category: a.category,
        requirement: a.requirement,
        progress: 0,
        unlocked: unlockedMap.has(a.id),
        unlockedAt: unlockedMap.get(a.id),
      }));
    } catch {
      return [];
    }
  }, []);

  const streakData = getStreakData();
  const totalXp = getTotalXp() || user?.xp || 0;
  const stats = {
    totalWords: getFavoriteCount(),
    articlesRead: getReadArticlesCount(),
    quizzesCompleted: getQuizHistory().length,
    currentStreak: streakData.currentStreak,
    longestStreak: streakData.longestStreak,
    totalXp,
    level: getCurrentLevel(),
    studyMinutes: Math.round(getReadingHistory().length * 5),
  };

  const activityTimeline = React.useMemo(buildTimeline, []);
  const displayName = user?.name || formData.name || '学习者';
  const displayBio = user?.bio || formData.bio;

  const handleSave = async (data: ProfileFormData) => {
    setFormData(data);
    if (user) {
      await updateProfile({ name: data.name, bio: data.bio, avatar: data.avatar || undefined });
    }
    setIsEditing(false);
  };

  return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-900">
      <Header showBack title="个人资料" />
      <PageContainer width="default" className="p-6 space-y-8">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="bg-white dark:bg-gray-800 rounded-2xl shadow-xl p-8"
      >
        <div className="flex flex-col sm:flex-row items-center gap-6">
          <div className="relative">
            <div className="w-24 h-24 rounded-full bg-gradient-to-br from-indigo-500 to-violet-600 flex items-center justify-center text-white text-3xl font-bold overflow-hidden">
              {(formData.avatar || user?.avatar) ? (
                <img src={formData.avatar || user?.avatar} alt={displayName} className="w-full h-full rounded-full object-cover" />
              ) : (
                displayName.charAt(0).toUpperCase()
              )}
            </div>
          </div>

          <div className="flex-1 text-center sm:text-left">
            {isEditing ? (
              <ProfileEditor
                initialData={formData}
                onSave={handleSave}
                onCancel={() => setIsEditing(false)}
              />
            ) : (
              <>
                <div className="flex flex-wrap items-center justify-center gap-2 sm:justify-start">
                  <h1 className="text-2xl font-bold text-gray-900 dark:text-white">{displayName}</h1>
                  <span className="rounded-full bg-amber-100 px-2.5 py-0.5 text-xs font-medium text-amber-700 dark:bg-amber-900/40 dark:text-amber-300">
                    {LOCAL_DEMO_ACCOUNT_LABEL}
                  </span>
                </div>
                <p className="text-gray-500 dark:text-gray-300">{user?.email || '本地学习者'}</p>
                <p role="note" className="mt-1 text-xs text-amber-700 dark:text-amber-300">
                  {LOCAL_DEMO_ACCOUNT_NOTE}
                </p>
                {displayBio && <p className="mt-1 text-gray-600 dark:text-gray-300">{displayBio}</p>}
                <Button variant="soft" size="sm" onClick={() => setIsEditing(true)} className="mt-2 text-sm text-indigo-600 hover:underline">
                  {t('profile.editProfile', 'Edit Profile')}
                </Button>
              </>
            )}
          </div>

          <div className="text-center">
            <div className="text-2xl font-bold text-indigo-600">Lv.{stats.level}</div>
            <div className="text-sm text-gray-500">{totalXp} XP</div>
          </div>
        </div>
      </motion.div>

      <ProfileStats stats={stats} />

      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="bg-white dark:bg-gray-800 rounded-2xl shadow-xl p-6"
      >
        <AchievementShowcase achievements={achievements} maxDisplay={12} />
      </motion.div>

      <div className="grid md:grid-cols-2 gap-6">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="bg-white dark:bg-gray-800 rounded-2xl shadow-xl p-6"
        >
          <h2 className="text-xl font-bold text-gray-900 dark:text-white mb-4">{t('profile.subscription.title', 'Subscription')}</h2>
          <div className="flex items-center justify-between">
            <div>
              <div className="font-medium text-gray-900 dark:text-white capitalize">{currentPlan?.name || 'Free'}</div>
              <div className="text-sm text-gray-500">
                {subscription?.status === 'active' ? t('profile.subscription.active', 'Active') : t('profile.subscription.free', 'Free Plan')}
              </div>
            </div>
            <Link to="/pricing" className="text-sm text-indigo-600 hover:underline">{t('profile.subscription.manage', 'Manage')}</Link>
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="bg-white dark:bg-gray-800 rounded-2xl shadow-xl p-6"
        >
          <h2 className="text-xl font-bold text-gray-900 dark:text-white mb-4">{t('profile.activity.title', 'Recent Activity')}</h2>
          {activityTimeline.length === 0 ? (
            <p className="text-sm text-gray-500">还没有学习记录，开始阅读或完成一次测验吧！</p>
          ) : (
            <div className="space-y-3">
              {activityTimeline.map(item => (
                <div key={item.id} className="flex items-start gap-3">
                  <div className="w-2 h-2 mt-2 rounded-full bg-indigo-500" />
                  <div>
                    <div className="text-sm font-medium text-gray-900 dark:text-white">{item.action}</div>
                    {item.detail && <div className="text-xs text-gray-500">{item.detail}</div>}
                    <div className="text-xs text-gray-600 dark:text-gray-300">{item.date}</div>
                  </div>
                </div>
              ))}
            </div>
          )}
        </motion.div>
      </div>
      </PageContainer>
    </div>
  );
}

export default ProfilePage;
