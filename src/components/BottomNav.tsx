import React from 'react';
import { Link, useLocation } from 'react-router-dom';
import { motion } from 'framer-motion';
import { useTranslation } from 'react-i18next';
import { Home, BookOpen, GraduationCap, ClipboardCheck, BookMarked, Settings, type LucideIcon } from 'lucide-react';
import { useApp } from '../context/useApp';
import Badge from './ui/Badge';

interface NavItem {
  path: string;
  icon: LucideIcon;
  labelZh: string;
  labelEn: string;
  i18nKey: string;
  badgeKey?: string;
}

const navItems: NavItem[] = [
  { path: '/', icon: Home, labelZh: '首页', labelEn: 'Home', i18nKey: 'nav.home' },
  { path: '/articles', icon: BookOpen, labelZh: '阅读', labelEn: 'Articles', i18nKey: 'nav.articles' },
  { path: '/grammar', icon: GraduationCap, labelZh: '语法', labelEn: 'Grammar', i18nKey: 'nav.grammar' },
  { path: '/quiz', icon: ClipboardCheck, labelZh: '测试', labelEn: 'Quiz', i18nKey: 'nav.quiz' },
  { path: '/vocabulary', icon: BookMarked, labelZh: '词汇', labelEn: 'Vocabulary', i18nKey: 'nav.vocabulary', badgeKey: 'favorites' },
  { path: '/settings', icon: Settings, labelZh: '设置', labelEn: 'Settings', i18nKey: 'nav.settings' },
];

const BottomNav: React.FC = () => {
  const location = useLocation();
  const { favorites } = useApp();
  const { t, i18n } = useTranslation();
  const isZh = (i18n?.language ?? 'zh-CN').startsWith('zh');
  const translate = (item: NavItem) =>
    i18n?.isInitialized ? t(item.i18nKey, { defaultValue: isZh ? item.labelZh : item.labelEn }) : (isZh ? item.labelZh : item.labelEn);

  const getActiveIndex = (): number => {
    const idx = navItems.findIndex((item) =>
      item.path === '/' ? location.pathname === '/' : location.pathname.startsWith(item.path)
    );
    return idx === -1 ? 0 : idx;
  };

  const activeIndex = getActiveIndex();

  const getBadge = (item: NavItem): number | undefined => {
    if (item.badgeKey === 'favorites' && favorites.length > 0) return favorites.length;
    return undefined;
  };

  return (
    <nav
      aria-label={i18n?.isInitialized ? t('nav.navigation', { defaultValue: '主导航' }) : '主导航'}
      className="fixed bottom-0 left-0 right-0 z-sticky surface-raised backdrop-blur-xl border-t border-default safe-area-bottom lg:hidden"
    >
      <div className="flex items-stretch h-16 overflow-x-auto snap-x snap-mandatory scrollbar-hide">
        {navItems.map((item, index) => {
          const Icon = item.icon;
          const isActive = index === activeIndex;
          const badge = getBadge(item);

          return (
            <Link
              key={item.path}
              to={item.path}
              aria-current={isActive ? 'page' : undefined}
              className={`relative flex flex-col items-center justify-center flex-1 min-w-[64px] snap-center transition-colors duration-base focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-indigo-500 ${
                isActive
                  ? 'text-indigo-600 dark:text-indigo-400'
                  : 'text-muted hover:text-text-primary'
              }`}
            >
              {isActive && (
                <motion.div
                  layoutId="nav-pill"
                  className="absolute inset-x-3 inset-y-1 rounded-card bg-indigo-50 dark:bg-indigo-500/10"
                  transition={{ type: 'spring', stiffness: 380, damping: 30 }}
                />
              )}

              <div className="relative z-10 flex flex-col items-center gap-0.5">
                <Icon className={`w-5 h-5 transition-transform duration-base ${isActive ? 'scale-110' : ''}`} />

                {badge !== undefined && (
                  <Badge variant="success" size="sm">
                    {badge > 99 ? '99+' : badge}
                  </Badge>
                )}

                <span className={`text-[10px] sm:text-xs leading-none transition-colors duration-base text-muted ${isActive ? 'font-semibold !text-indigo-600 dark:!text-indigo-400' : ''}`}>
                  {translate(item)}
                </span>
              </div>
            </Link>
          );
        })}
      </div>
    </nav>
  );
};

export default BottomNav;
