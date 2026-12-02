import React from 'react';
import { useTranslation } from 'react-i18next';
import { motion } from 'framer-motion';
import Header from '../components/Header';
import AchievementShowcase from '../components/profile/AchievementShowcase';
import { useAuth } from '../context/useAuth';
import { useSubscription } from '../context/useSubscription';
import { ACHIEVEMENTS } from '../data/achievements';
import {
  getUnlockedAchievements,
  getReadArticlesCount,
  getFavoriteCount,
  getStreakData,
} from '../utils/storage';
import type { Achievement } from '../types';

export function ProfilePage() {
  const { t } = useTranslation();
  const { user, updateProfile } = useAuth();
  const { currentPlan, subscription } = useSubscription();
  const [isEditing, setIsEditing] = React.useState(false);
  const [name, setName] = React.useState(user?.name || '');
  const [bio, setBio] = React.useState(user?.bio || '');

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

  if (!user) return null;

  const streakData = getStreakData();

  const stats = [
    { label: t('profile.stats.articles', 'Articles Read'), value: getReadArticlesCount(), icon: '📰' },
    { label: t('profile.stats.words', 'Words Learned'), value: getFavoriteCount(), icon: '📖' },
    { label: t('profile.stats.streak', 'Day Streak'), value: streakData.currentStreak, icon: '🔥' },
    { label: t('profile.stats.xp', 'Total XP'), value: user.xp, icon: '⚡' },
  ];

  const activityTimeline = [
    { date: '2026-08-25', action: t('profile.activity.readArticle', 'Read an article'), detail: 'Technology Trends' },
    { date: '2026-08-24', action: t('profile.activity.learnedWords', 'Learned 15 new words'), detail: '' },
    { date: '2026-08-23', action: t('profile.activity.achievedStreak', 'Achieved 14-day streak'), detail: '' },
    { date: '2026-08-22', action: t('profile.activity.readArticle', 'Read an article'), detail: 'Science Daily' },
  ];

  const handleSave = async () => {
    await updateProfile({ name, bio });
    setIsEditing(false);
  };

  return (
    <div className="max-w-4xl mx-auto p-6 pt-20 space-y-8">
      <Header showBack title="个人资料" />
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="bg-white dark:bg-gray-800 rounded-2xl shadow-xl p-8"
      >
        <div className="flex flex-col sm:flex-row items-center gap-6">
          <div className="relative">
            <div className="w-24 h-24 rounded-full bg-gradient-to-br from-indigo-500 to-violet-600 flex items-center justify-center text-white text-3xl font-bold">
              {user.avatar ? (
                <img src={user.avatar} alt={user.name} className="w-full h-full rounded-full object-cover" />
              ) : (
                user.name.charAt(0).toUpperCase()
              )}
            </div>
            <button className="absolute bottom-0 right-0 w-8 h-8 bg-indigo-600 rounded-full flex items-center justify-center text-white hover:bg-indigo-700">
              <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 9a2 2 0 012-2h.93a2 2 0 001.664-.89l.812-1.22A2 2 0 0110.07 4h3.86a2 2 0 011.664.89l.812 1.22A2 2 0 0018.07 7H19a2 2 0 012 2v9a2 2 0 01-2 2H5a2 2 0 01-2-2V9z" />
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 13a3 3 0 11-6 0 3 3 0 016 0z" />
              </svg>
            </button>
          </div>

          <div className="flex-1 text-center sm:text-left">
            {isEditing ? (
              <div className="space-y-3">
                <input
                  type="text"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  className="w-full px-3 py-2 rounded-lg border border-gray-300 dark:border-gray-600 bg-white dark:bg-gray-700 text-gray-900 dark:text-white"
                />
                <textarea
                  value={bio}
                  onChange={(e) => setBio(e.target.value)}
                  rows={2}
                  className="w-full px-3 py-2 rounded-lg border border-gray-300 dark:border-gray-600 bg-white dark:bg-gray-700 text-gray-900 dark:text-white"
                />
                <div className="flex gap-2">
                  <button onClick={handleSave} className="px-4 py-1 bg-indigo-600 text-white rounded-lg text-sm">{t('common.save', 'Save')}</button>
                  <button onClick={() => setIsEditing(false)} className="px-4 py-1 border border-gray-300 rounded-lg text-sm">{t('common.cancel', 'Cancel')}</button>
                </div>
              </div>
            ) : (
              <>
                <h1 className="text-2xl font-bold text-gray-900 dark:text-white">{user.name}</h1>
                <p className="text-gray-500 dark:text-gray-400">{user.email}</p>
                {user.bio && <p className="mt-1 text-gray-600 dark:text-gray-300">{user.bio}</p>}
                <button onClick={() => setIsEditing(true)} className="mt-2 text-sm text-indigo-600 hover:underline">
                  {t('profile.editProfile', 'Edit Profile')}
                </button>
              </>
            )}
          </div>

          <div className="text-center">
            <div className="text-2xl font-bold text-indigo-600">Lv.{user.level}</div>
            <div className="text-sm text-gray-500">{user.xp} XP</div>
          </div>
        </div>
      </motion.div>

      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        {stats.map((stat) => (
          <motion.div
            key={stat.label}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="bg-white dark:bg-gray-800 rounded-xl p-4 text-center shadow-lg"
          >
            <div className="text-2xl mb-1">{stat.icon}</div>
            <div className="text-2xl font-bold text-gray-900 dark:text-white">{stat.value}</div>
            <div className="text-xs text-gray-500 dark:text-gray-400">{stat.label}</div>
          </motion.div>
        ))}
      </div>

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
            <a href="/pricing" className="text-sm text-indigo-600 hover:underline">{t('profile.subscription.manage', 'Manage')}</a>
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="bg-white dark:bg-gray-800 rounded-2xl shadow-xl p-6"
        >
          <h2 className="text-xl font-bold text-gray-900 dark:text-white mb-4">{t('profile.activity.title', 'Recent Activity')}</h2>
          <div className="space-y-3">
            {activityTimeline.map((item, i) => (
              <div key={i} className="flex items-start gap-3">
                <div className="w-2 h-2 mt-2 rounded-full bg-indigo-500" />
                <div>
                  <div className="text-sm font-medium text-gray-900 dark:text-white">{item.action}</div>
                  {item.detail && <div className="text-xs text-gray-500">{item.detail}</div>}
                  <div className="text-xs text-gray-400">{item.date}</div>
                </div>
              </div>
            ))}
          </div>
        </motion.div>
      </div>
    </div>
  );
}

export default ProfilePage;

