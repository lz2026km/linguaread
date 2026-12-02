import React from 'react';
import { Link, useLocation } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Home, BookOpen, GraduationCap, ClipboardCheck, BookMarked, Settings } from 'lucide-react';
import { useApp } from '../context/useApp';
import Badge from './ui/Badge';

interface NavItem {
  path: string;
  icon: React.FC<{ className?: string }>;
  label: string;
  badgeKey?: string;
}

const navItems: NavItem[] = [
  { path: '/', icon: Home, label: '首页' },
  { path: '/articles', icon: BookOpen, label: '阅读' },
  { path: '/grammar', icon: GraduationCap, label: '语法' },
  { path: '/quiz', icon: ClipboardCheck, label: '测试' },
  { path: '/vocabulary', icon: BookMarked, label: '词汇', badgeKey: 'favorites' },
  { path: '/settings', icon: Settings, label: '设置' },
];

const BottomNav: React.FC = () => {
  const location = useLocation();
  const { favorites } = useApp();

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
      aria-label="Main navigation"
      className="fixed bottom-0 left-0 right-0 z-40 bg-white/80 dark:bg-gray-900/80 backdrop-blur-xl border-t border-gray-200/50 dark:border-gray-700/50 safe-area-bottom lg:hidden"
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
              className={`relative flex flex-col items-center justify-center flex-1 min-w-[64px] snap-center transition-colors duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-indigo-500 ${
                isActive
                  ? 'text-indigo-600 dark:text-indigo-400'
                  : 'text-gray-400 dark:text-gray-500 hover:text-gray-600 dark:hover:text-gray-300'
              }`}
            >
              {isActive && (
                <motion.div
                  layoutId="nav-pill"
                  className="absolute inset-x-3 inset-y-1 rounded-xl bg-indigo-50 dark:bg-indigo-500/10"
                  transition={{ type: 'spring', stiffness: 380, damping: 30 }}
                />
              )}

              <div className="relative z-10 flex flex-col items-center gap-0.5">
                <Icon className={`w-5 h-5 transition-transform duration-200 ${isActive ? 'scale-110' : ''}`} />

                {badge !== undefined && (
                  <Badge variant="success" size="sm">
                    {badge > 99 ? '99+' : badge}
                  </Badge>
                )}

                <span className={`text-[10px] sm:text-xs leading-none transition-colors duration-200 ${isActive ? 'font-semibold' : ''}`}>
                  {item.label}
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

