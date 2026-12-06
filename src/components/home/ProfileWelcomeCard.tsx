import React, { useEffect, useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import { ArrowRight, Bell, BookOpen, Clock, GraduationCap, Sparkles, Target } from 'lucide-react';
import { summarizeOnboarding, type OnboardingSummary } from '../../services/onboarding/profileStorage';

/**
 * Personalised home strip driven by the onboarding profile:
 * placement level, goal, interests, daily time and reminder.
 */
const ProfileWelcomeCard: React.FC<{ className?: string }> = ({ className = '' }) => {
  const { t } = useTranslation();
  const [summary, setSummary] = useState<OnboardingSummary | null>(() => summarizeOnboarding());

  useEffect(() => {
    const sync = () => setSummary(summarizeOnboarding());
    window.addEventListener('storage', sync);
    window.addEventListener('linguaread:onboarding-updated', sync);
    return () => {
      window.removeEventListener('storage', sync);
      window.removeEventListener('linguaread:onboarding-updated', sync);
    };
  }, []);

  const recommendedLinks = useMemo(() => {
    const level = summary?.level || '';
    const levelQuery = level ? `?level=${level}` : '';
    const interests = new Set(summary?.interests.map((interest) => interest.id) ?? []);
    const links = [
      { to: `/articles${levelQuery}`, label: t('home.profile.read', '分级阅读'), icon: BookOpen },
      { to: '/grammar', label: t('home.profile.grammar', '语法练习'), icon: GraduationCap },
      { to: '/courses', label: t('home.profile.courses', '官方课程'), icon: BookOpen },
    ];
    if (interests.has('music') || interests.has('movies')) {
      links.push({ to: '/listening', label: t('home.profile.listening', '听力训练'), icon: Clock });
    }
    if (interests.has('travel')) {
      links.push({ to: '/oral-practice', label: t('home.profile.speaking', '口语情景'), icon: Target });
    }
    return links;
  }, [summary, t]);

  if (!summary || (!summary.level && !summary.goalLabel && summary.interests.length === 0)) {
    return (
      <section
        aria-labelledby="profile-welcome-title"
        className={`flex flex-wrap items-center justify-between gap-3 rounded-card border border-indigo-100 bg-indigo-50/70 p-4 dark:border-indigo-900/40 dark:bg-indigo-900/20 ${className}`}
      >
        <div className="flex items-center gap-3">
          <Sparkles className="h-5 w-5 text-indigo-600 dark:text-indigo-400" aria-hidden />
          <div>
            <h2 id="profile-welcome-title" className="text-sm font-semibold text-gray-800 dark:text-gray-100">
              {t('home.profile.emptyTitle', '完成入学测评，获得个性化学习建议')}
            </h2>
            <p className="text-xs text-text-muted">
              {t('home.profile.emptyHint', '约 2 分钟，帮我们确定你的级别和每日计划')}
            </p>
          </div>
        </div>
        <Link
          to="/onboarding"
          className="flex items-center gap-1 rounded-control bg-indigo-600 px-3 py-2 text-xs font-medium text-white hover:bg-indigo-700"
        >
          {t('home.profile.start', '开始测评')}
          <ArrowRight className="h-3.5 w-3.5" aria-hidden />
        </Link>
      </section>
    );
  }

  return (
    <section
      aria-labelledby="profile-welcome-title"
      className={`rounded-card border border-indigo-100 bg-gradient-to-r from-indigo-50 to-violet-50 p-4 dark:border-indigo-900/40 dark:from-indigo-900/20 dark:to-violet-900/20 xl:p-5 ${className}`}
    >
      <div className="flex flex-wrap items-start justify-between gap-3">
        <div className="min-w-0">
          <h2 id="profile-welcome-title" className="flex flex-wrap items-center gap-2 text-sm font-semibold text-gray-800 dark:text-gray-100">
            {t('home.profile.title', '为你定制')}
            {summary.levelLabel && (
              <span className="rounded-full bg-indigo-600 px-2 py-0.5 text-2xs font-medium text-white">
                {summary.levelLabel}
              </span>
            )}
            {summary.goalLabel && (
              <span className="rounded-full bg-white px-2 py-0.5 text-2xs font-medium text-indigo-600 dark:bg-gray-800 dark:text-indigo-300">
                {summary.goalLabel}
              </span>
            )}
          </h2>
          <p className="mt-1 flex flex-wrap items-center gap-x-3 gap-y-1 text-xs text-text-muted">
            <span className="flex items-center gap-1">
              <Clock className="h-3.5 w-3.5" aria-hidden />
              {t('home.profile.daily', '每日 {{minutes}} 分钟', { minutes: summary.dailyMinutes })}
            </span>
            <span className="flex items-center gap-1">
              <Bell className="h-3.5 w-3.5" aria-hidden />
              {summary.notifications
                ? t('home.profile.reminder', '提醒 {{time}}', { time: summary.reminderTime })
                : t('home.profile.reminderOff', '提醒已关闭')}
            </span>
          </p>
        </div>
        <Link
          to="/onboarding?retake=1"
          className="rounded-control border border-indigo-200 px-2.5 py-1.5 text-xs font-medium text-indigo-600 hover:bg-white dark:border-indigo-800 dark:text-indigo-300 dark:hover:bg-gray-800"
        >
          {t('home.profile.retake', '重新测评')}
        </Link>
      </div>

      {summary.interests.length > 0 && (
        <div className="mt-3 flex flex-wrap gap-1.5">
          {summary.interests.map((interest) => (
            <span
              key={interest.id}
              className="rounded-full bg-white/80 px-2 py-0.5 text-2xs text-gray-600 dark:bg-gray-800/80 dark:text-gray-300"
            >
              {interest.label}
            </span>
          ))}
        </div>
      )}

      <div className="mt-3 flex flex-wrap gap-2">
        {recommendedLinks.map((link) => (
          <Link
            key={`${link.to}-${link.label}`}
            to={link.to}
            className="flex items-center gap-1 rounded-control bg-white px-2.5 py-1.5 text-xs font-medium text-indigo-600 shadow-sm hover:bg-indigo-50 dark:bg-gray-800 dark:text-indigo-300 dark:hover:bg-gray-700"
          >
            <link.icon className="h-3.5 w-3.5" aria-hidden />
            {link.label}
          </Link>
        ))}
      </div>
    </section>
  );
};

export default ProfileWelcomeCard;
