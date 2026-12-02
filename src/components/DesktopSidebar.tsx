import React, { useMemo, useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { AnimatePresence, motion } from 'framer-motion';
import { useTranslation } from 'react-i18next';
import {
  Activity, BookMarked, BookOpen, BookText, Bot, Brain, Calendar, ChevronDown,
  ChevronLeft, ChevronRight, Circle, ClipboardCheck, ClipboardList, Coins,
  Database, Download, FileText, Film, Flame, Gamepad2, Gift, Globe, GraduationCap,
  Heart, HelpCircle, Home, Image, Info, Languages, Layers, Lightbulb, LineChart,
  Library, ListChecks, Map, Medal, MessageCircle, MessageSquare, Mic, Moon,
  Newspaper, PenLine, PenTool, PlayCircle, Puzzle, Quote, RotateCcw, Search,
  Settings, ShoppingCart, Sparkles, Star, Sun, Target, Trophy, User, Users,
  Video, Wrench, BarChart3, Award, type LucideIcon,
} from 'lucide-react';
import { routes, type RouteConfig } from '../routes/routesConfig';
import { useApp } from '../context/useApp';
import Button from './ui/Button';


interface NavItem {
  path: string;
  icon: LucideIcon;
  label: string;
  badge?: number;
}

interface NavSection {
  id: string;
  title: string;
  icon: LucideIcon;
  path: string;
  items: NavItem[];
}

interface DesktopSidebarProps {
  collapsed: boolean;
  onToggle: () => void;
}

type NavRoute = Pick<RouteConfig, 'path' | 'label' | 'labelZh' | 'icon'>;

/** Icon registry for the icon strings used by routesConfig. */
const ICON_BY_NAME: Record<string, LucideIcon> = {
  home: Home,
  'book-open': BookOpen,
  book: BookOpen,
  'book-marked': BookMarked,
  'graduation-cap': GraduationCap,
  'pen-tool': PenTool,
  'clipboard-list': ClipboardList,
  'file-text': FileText,
  brain: Brain,
  heart: Heart,
  headphones: BookText,
  mic: Mic,
  quote: Quote,
  languages: Languages,
  lightbulb: Lightbulb,
  wrench: Wrench,
  bot: Bot,
  'message-circle': MessageCircle,
  'message-square': MessageSquare,
  video: Video,
  'play-circle': PlayCircle,
  target: Target,
  flame: Flame,
  layers: Layers,
  'gamepad-2': Gamepad2,
  'rotate-ccw': RotateCcw,
  download: Download,
  'bar-chart-3': BarChart3,
  'line-chart': LineChart,
  medal: Medal,
  trophy: Trophy,
  award: Award,
  calendar: Calendar,
  film: Film,
  image: Image,
  users: Users,
  user: User,
  'shopping-cart': ShoppingCart,
  gift: Gift,
  'help-circle': HelpCircle,
  info: Info,
  globe: Globe,
  map: Map,
  database: Database,
  activity: Activity,
  search: Search,
  settings: Settings,
  library: Library,
  sparkles: Sparkles,
  bookmark: BookMarked,
  network: Puzzle,
  'file-bar-chart': BarChart3,
  'clipboard-check': ClipboardCheck,
  'alert-circle': Info,
};

/**
 * Unique icon per path for routes whose icon string is reused (e.g. FileText ×5,
 * trophy ×3, users ×3). This keeps collapsed-rail items distinguishable.
 */
const PATH_ICON_OVERRIDES: Record<string, LucideIcon> = {
  '/articles': Newspaper,
  '/reading-comp': BookText,
  '/stories': BookMarked,
  '/blog': FileText,
  '/grammar': GraduationCap,
  '/writing': PenLine,
  '/writing-lab': PenLine,
  '/ai-tutor': Bot,
  '/live-tutor': Video,
  '/video-learning': Video,
  '/test-prep': ClipboardCheck,
  '/exams': ClipboardCheck,
  '/daily-challenge': Flame,
  '/goals': Target,
  '/analytics': LineChart,
  '/league': Trophy,
  '/tournament': Star,
  '/library': Library,
  '/books': BookOpen,
  '/podcasts': MessageCircle,
  '/clubs': Users,
  '/study-groups': Users,
  '/tutors': Users,
  '/referrals': Gift,
  '/listening': BookText,
  '/pronunciation': Mic,
  '/phrasal-verbs': Languages,
  '/word-family': Puzzle,
  '/learning-path': Map,
  '/shop': ShoppingCart,
  '/pricing': Coins,
  '/system-status': Activity,
  '/new-words': BookMarked,
  '/review': RotateCcw,
};

/** Fallback IA if routesConfig is unavailable or has no sidebar-tagged routes. */
const FALLBACK_ROUTES: NavRoute[] = [
  { path: '/', label: 'Home', labelZh: '首页', icon: 'home' },
  { path: '/articles', label: 'Articles', labelZh: '阅读', icon: 'book-open' },
  { path: '/quiz', label: 'Quiz', labelZh: '测试', icon: 'brain' },
  { path: '/vocabulary', label: 'Vocabulary', labelZh: '词汇', icon: 'bookmark' },
  { path: '/settings', label: 'Settings', labelZh: '设置', icon: 'settings' },
];

interface SectionDefinition {
  id: string;
  titleZh: string;
  titleEn: string;
  icon: LucideIcon;
  paths: string[];
}

/** ~8 curated primary sections; all other sidebar routes fall into "更多". */
const SECTION_DEFINITIONS: SectionDefinition[] = [
  {
    id: 'study',
    titleZh: '学习',
    titleEn: 'Learn',
    icon: BookOpen,
    paths: ['/', '/articles', '/courses', '/grammar', '/quiz', '/vocabulary', '/listening',
      '/reading-comp', '/speaking', '/writing', '/pronunciation', '/daily-quote',
      '/idioms', '/learning-methods', '/reading-tools', '/phrasal-verbs'],
  },
  {
    id: 'ai',
    titleZh: 'AI 智能',
    titleEn: 'AI Studio',
    icon: Sparkles,
    paths: ['/ai-assistant', '/ai-tutor', '/conversation', '/chat', '/live-tutor', '/live-lesson'],
  },
  {
    id: 'practice',
    titleZh: '练习与复习',
    titleEn: 'Practice',
    icon: ListChecks,
    paths: ['/daily-quests', '/daily-challenge', '/challenges', '/flashcards', '/goals',
      '/test-prep', '/exam-papers', '/exams', '/word-game'],
  },
  {
    id: 'progress',
    titleZh: '进度与分析',
    titleEn: 'Progress',
    icon: BarChart3,
    paths: ['/stats', '/analytics', '/leaderboard', '/league', '/achievements', '/calendar', '/report'],
  },
  {
    id: 'library',
    titleZh: '内容库',
    titleEn: 'Library',
    icon: Library,
    paths: ['/stories', '/library', '/books', '/video-learning', '/video-library',
      '/podcasts', '/picture-dictionary', '/word-family', '/blog', '/tutors'],
  },
  {
    id: 'collection',
    titleZh: '我的收藏',
    titleEn: 'My Collection',
    icon: BookMarked,
    paths: ['/new-words', '/wrong-answers', '/review', '/download'],
  },
  {
    id: 'community',
    titleZh: '社区',
    titleEn: 'Community',
    icon: Users,
    paths: ['/guestbook', '/search', '/clubs', '/study-groups', '/tournament',
      '/shop', '/referrals', '/profile'],
  },
  {
    id: 'more',
    titleZh: '更多',
    titleEn: 'More',
    icon: Settings,
    paths: ['/pricing', '/help', '/about', '/culture', '/learning-path',
      '/data-management', '/system-status'],
  },
];

const iconForRoute = (route: NavRoute): LucideIcon =>
  PATH_ICON_OVERRIDES[route.path] ?? ICON_BY_NAME[route.icon] ?? Circle;

const DesktopSidebar: React.FC<DesktopSidebarProps> = ({ collapsed, onToggle }) => {
  const location = useLocation();
  const { t, i18n } = useTranslation();
  const { darkMode, toggleDarkMode, favorites } = useApp();
  const [expanded, setExpanded] = useState<string[]>(['study']);

  const isZh = (i18n?.language ?? 'zh-CN').startsWith('zh');
  const translate = (key: string, fallback: string) =>
    i18n?.isInitialized ? t(key, { defaultValue: fallback }) : fallback;

  const sections = useMemo<NavSection[]>(() => {
    const sidebarRoutes: NavRoute[] = routes
      .filter((route) => route.showInSidebar && !route.path.includes(':'))
      .map(({ path, label, labelZh, icon }) => ({ path, label, labelZh, icon }));
    const source = sidebarRoutes.length > 0 ? sidebarRoutes : FALLBACK_ROUTES;
    const claimed = new Set<string>();

    const built = SECTION_DEFINITIONS.map((definition) => {
      const items: NavItem[] = source
        .filter((route) => {
          if (claimed.has(route.path)) return false;
          const match = definition.paths.some(
            (prefix) => route.path === prefix || route.path.startsWith(`${prefix}/`)
          );
          if (match) claimed.add(route.path);
          return match;
        })
        .map((route) => ({
          path: route.path,
          icon: iconForRoute(route),
          label: isZh ? route.labelZh : route.label,
          badge: route.path === '/vocabulary' && favorites.length > 0 ? favorites.length : undefined,
        }));

      return {
        id: definition.id,
        title: translate(`sidebar.${definition.id}`, isZh ? definition.titleZh : definition.titleEn),
        icon: definition.icon,
        path: items[0]?.path ?? '/',
        items,
      };
    });

    // Any sidebar route not claimed by a curated section goes to "More".
    const leftovers = source.filter((route) => !claimed.has(route.path));
    return built.map((section) =>
      section.id === 'more'
        ? {
            ...section,
            items: [
              ...section.items,
              ...leftovers.map((route) => ({
                path: route.path,
                icon: iconForRoute(route),
                label: isZh ? route.labelZh : route.label,
              })),
            ],
          }
        : section
    );
    // Static definitions + locale/favorites are the only inputs.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [isZh, favorites.length, t]);

  const isActive = (path: string): boolean => {
    if (path === '/') return location.pathname === '/';
    return location.pathname === path || location.pathname.startsWith(`${path}/`);
  };

  const sectionActive = (section: NavSection) => section.items.some((item) => isActive(item.path));

  const toggleSection = (id: string) => {
    setExpanded((prev) =>
      prev.includes(id) ? prev.filter((value) => value !== id) : [...prev, id]
    );
  };

  return (
    <aside
      className={`hidden lg:flex flex-col fixed left-0 top-0 h-full z-fixed transition-[width] duration-base ease-out w-[var(--sidebar-w)] surface border-r border-default`}
    >
      <div className="h-14 flex items-center justify-between px-3 border-b border-subtle flex-shrink-0">
        {!collapsed && (
          <div className="flex items-center space-x-2 min-w-0">
            <div className="w-8 h-8 flex-shrink-0 bg-gradient-to-br from-indigo-500 to-violet-600 rounded-control flex items-center justify-center shadow-e1">
              <BookOpen className="w-4 h-4 text-white" />
            </div>
            <span className="font-bold text-base truncate text-text-primary">老刘爱英语</span>
          </div>
        )}
        <Button variant="ghost"
          onClick={onToggle}
          aria-label={collapsed ? translate('sidebar.expand', '展开侧边栏') : translate('sidebar.collapse', '收起侧边栏')}
          className="p-1.5 rounded-control text-muted hover:bg-surface-raised hover:text-text-primary transition-colors duration-fast focus-visible:ring-2 focus-visible:ring-indigo-500 flex-shrink-0"
        >
          {collapsed ? <ChevronRight className="w-4 h-4" /> : <ChevronLeft className="w-4 h-4" />}
        </Button>
      </div>

      <nav aria-label={translate('nav.navigation', '导航')} className="flex-1 overflow-y-auto py-3 px-2 scrollbar-hide">
        {sections.map((section) => {
          const SectionIcon = section.icon;
          const activeSection = sectionActive(section);
          const open = !collapsed && expanded.includes(section.id);

          return (
            <div key={section.id} className="mb-0.5">
              {collapsed ? (
                <Link
                  to={section.path}
                  aria-label={section.title}
                  aria-current={activeSection ? 'page' : undefined}
                  className={`relative flex items-center justify-center h-10 rounded-control transition-colors duration-fast group ${
                    activeSection
                      ? 'bg-indigo-50 text-indigo-600 dark:bg-indigo-500/15 dark:text-indigo-300'
                      : 'text-muted hover:bg-surface-raised hover:text-text-primary'
                  }`}
                >
                  <SectionIcon className="w-5 h-5 flex-shrink-0" />
                  <span className={`absolute left-full ml-2 px-2 py-1 rounded-control text-xs whitespace-nowrap opacity-0 group-hover:opacity-100 group-focus-visible:opacity-100 pointer-events-none z-tooltip surface-raised shadow-e2 text-text-primary`}>
                    {section.title}
                  </span>
                </Link>
              ) : (
                <>
                  <Button variant="ghost"
                    type="button"
                    onClick={() => toggleSection(section.id)}
                    aria-expanded={open}
                    aria-controls={`sidebar-section-${section.id}`}
                    className={`flex items-center w-full h-9 px-3 rounded-control transition-colors duration-fast focus-visible:ring-2 focus-visible:ring-indigo-500 ${
                      activeSection
                        ? 'bg-indigo-50 text-indigo-600 dark:bg-indigo-500/15 dark:text-indigo-300'
                        : 'text-muted hover:bg-surface-raised hover:text-text-primary'
                    }`}
                  >
                    <SectionIcon className="w-4 h-4 flex-shrink-0" />
                    <span className="ml-3 text-sm font-medium flex-1 text-left truncate">{section.title}</span>
                    <ChevronDown className={`w-3.5 h-3.5 transition-transform duration-fast ${open ? 'rotate-180' : ''}`} />
                  </Button>

                  <AnimatePresence initial={false}>
                    {open && (
                      <motion.div
                        id={`sidebar-section-${section.id}`}
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: 'auto', opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        transition={{ duration: 0.18, ease: 'easeOut' }}
                        className="overflow-hidden"
                      >
                        <div className="py-0.5 pl-3 border-l border-subtle ml-4">
                          {section.items.length === 0 && (
                            <p className="px-2 py-1.5 text-xs text-muted">
                              {translate('sidebar.empty', '暂无内容')}
                            </p>
                          )}
                          {section.items.map((item) => {
                            const Icon = item.icon;
                            const active = isActive(item.path);
                            return (
                              <Link
                                key={item.path}
                                to={item.path}
                                aria-current={active ? 'page' : undefined}
                                className={`relative flex items-center h-8 px-2 mb-0.5 rounded-control transition-colors duration-fast focus-visible:ring-2 focus-visible:ring-indigo-500 ${
                                  active
                                    ? 'bg-indigo-50 text-indigo-600 dark:bg-indigo-500/15 dark:text-indigo-300 font-semibold'
                                    : 'text-muted hover:bg-surface-raised hover:text-text-primary'
                                }`}
                              >
                                <Icon className="w-3.5 h-3.5 flex-shrink-0" />
                                <span className="ml-2.5 text-xs truncate">{item.label}</span>
                                {item.badge !== undefined && item.badge > 0 && (
                                  <span className="ml-auto px-1.5 text-2xs font-semibold rounded-chip bg-indigo-100 text-indigo-700 dark:bg-indigo-500/20 dark:text-indigo-300">
                                    {item.badge > 99 ? '99+' : item.badge}
                                  </span>
                                )}
                              </Link>
                            );
                          })}
                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </>
              )}
            </div>
          );
        })}
      </nav>

      <div className="flex-shrink-0 border-t border-subtle px-2 py-3 space-y-1">
        <Button variant="outline"
          onClick={toggleDarkMode}
          aria-label={darkMode
            ? translate('header.lightMode', '切换到亮色模式')
            : translate('header.darkMode', '切换到暗色模式')}
          className={`flex items-center w-full h-10 rounded-control transition-colors duration-fast focus-visible:ring-2 focus-visible:ring-indigo-500 ${
            collapsed ? 'justify-center px-2' : 'px-3'
          } text-muted hover:bg-surface-raised hover:text-text-primary`}
        >
          {darkMode ? <Sun className="w-5 h-5" /> : <Moon className="w-5 h-5" />}
          {!collapsed && (
            <span className="ml-3 text-sm font-medium">
              {darkMode ? translate('header.lightModeShort', '浅色模式') : translate('header.darkModeShort', '深色模式')}
            </span>
          )}
        </Button>

        <Link
          to="/settings"
          aria-label={translate('nav.settings', '设置')}
          className={`flex items-center w-full h-10 rounded-control transition-colors duration-fast focus-visible:ring-2 focus-visible:ring-indigo-500 ${
            collapsed ? 'justify-center px-2' : 'px-3'
          } ${
            isActive('/settings')
              ? 'bg-indigo-50 text-indigo-600 dark:bg-indigo-500/15 dark:text-indigo-300'
              : 'text-muted hover:bg-surface-raised hover:text-text-primary'
          }`}
        >
          <Settings className="w-5 h-5 flex-shrink-0" />
          {!collapsed && <span className="ml-3 text-sm font-medium">{translate('nav.settings', '设置')}</span>}
        </Link>
      </div>
    </aside>
  );
};

export default DesktopSidebar;
