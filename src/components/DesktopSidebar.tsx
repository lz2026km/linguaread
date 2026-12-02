import React from 'react';
import { Link, useLocation } from 'react-router-dom';
import {
  Home, BookOpen, GraduationCap, PenTool, BookMarked, Library, Bot, Video,
  Medal, Download, FileText, Settings, Heart, ChevronLeft, ChevronRight,
  Trophy, BarChart3, Brain, Book, Mic, Flame, Target, Calendar, Users,
  MessageCircle, CreditCard, User, HelpCircle, Headphones, Layers,
  Gamepad2, Lightbulb, RotateCcw, Search, Award, LineChart, Quote,
  Map, Globe, Sparkles, Info, Play, Film, Image, Gift, Database, Activity, Wrench
} from 'lucide-react';
import { useApp } from '../context/useApp';

interface NavItem {
  path: string;
  icon: React.ComponentType<{ className?: string }>;
  label: string;
  badge?: number;
}

interface NavSection {
  title: string;
  items: NavItem[];
}

interface DesktopSidebarProps {
  collapsed: boolean;
  onToggle: () => void;
}

const DesktopSidebar: React.FC<DesktopSidebarProps> = ({ collapsed, onToggle }) => {
  const location = useLocation();
  const { darkMode, toggleDarkMode, favorites } = useApp();

  const isActive = (path: string): boolean => {
    if (path === '/') return location.pathname === '/';
    return location.pathname.startsWith(path);
  };

  const navSections: NavSection[] = [
    {
      title: '学习',
      items: [
        { path: '/', icon: Home, label: '首页' },
        { path: '/articles', icon: BookOpen, label: '阅读' },
        { path: '/courses', icon: Library, label: '课程' },
        { path: '/grammar', icon: GraduationCap, label: '语法' },
        { path: '/quiz', icon: PenTool, label: '测试' },
        { path: '/vocabulary', icon: Heart, label: '词汇', badge: favorites.length },
        { path: '/listening', icon: Headphones, label: '听力' },
        { path: '/reading-comp', icon: BookOpen, label: '阅读理解' },
        { path: '/speaking', icon: Mic, label: '口语练习' },
        { path: '/writing', icon: PenTool, label: '写作助手' },
        { path: '/pronunciation', icon: Mic, label: '发音实验室' },
        { path: '/daily-quote', icon: Quote, label: '每日谚语' },
        { path: '/idioms', icon: Sparkles, label: '习语专题' },
        { path: '/learning-methods', icon: Lightbulb, label: '学习方法' },
        { path: '/reading-tools', icon: Wrench, label: '阅读工具' },
      ],
    },
    {
      title: 'AI 智能',
      items: [
        { path: '/ai-assistant', icon: Bot, label: 'AI助手' },
        { path: '/ai-tutor', icon: GraduationCap, label: 'AI导师' },
        { path: '/conversation', icon: MessageCircle, label: 'AI对话' },
        { path: '/chat', icon: MessageCircle, label: '聊天' },
        { path: '/live-tutor', icon: Video, label: '直播导师' },
        { path: '/live-lesson', icon: Play, label: '直播课' },
      ],
    },
    {
      title: '练习与复习',
      items: [
        { path: '/daily-quests', icon: Target, label: '每日任务' },
        { path: '/daily-challenge', icon: Flame, label: '每日挑战' },
        { path: '/challenges', icon: Flame, label: '挑战' },
        { path: '/flashcards', icon: Layers, label: '闪卡复习' },
        { path: '/goals', icon: Target, label: '学习目标' },
        { path: '/test-prep', icon: FileText, label: '考试准备' },
        { path: '/exam-papers', icon: FileText, label: '试卷' },
        { path: '/exams', icon: FileText, label: '在线考试' },
        { path: '/word-game', icon: Gamepad2, label: '单词游戏' },
      ],
    },
    {
      title: '学习进度',
      items: [
        { path: '/stats', icon: BarChart3, label: '统计' },
        { path: '/analytics', icon: LineChart, label: '学习分析' },
        { path: '/leaderboard', icon: Medal, label: '排行榜' },
        { path: '/league', icon: Trophy, label: '联赛' },
        { path: '/achievements', icon: Award, label: '成就' },
        { path: '/calendar', icon: Calendar, label: '学习日历' },
        { path: '/report', icon: FileText, label: '学习报告' },
      ],
    },
    {
      title: '内容库',
      items: [
        { path: '/stories', icon: BookOpen, label: '故事图书馆' },
        { path: '/library', icon: Library, label: '资源库' },
        { path: '/books', icon: Book, label: '书籍' },
        { path: '/video-learning', icon: Video, label: '视频学习' },
        { path: '/video-library', icon: Film, label: '视频库' },
        { path: '/podcasts', icon: Headphones, label: '播客' },
        { path: '/picture-dictionary', icon: Image, label: '图片词典' },
        { path: '/word-family', icon: Sparkles, label: '词族学习' },
        { path: '/blog', icon: FileText, label: '博客' },
        { path: '/tutors', icon: Users, label: '导师列表' },
      ],
    },
    {
      title: '我的收藏',
      items: [
        { path: '/new-words', icon: BookMarked, label: '生词本' },
        { path: '/wrong-answers', icon: Brain, label: '错题本' },
        { path: '/review', icon: RotateCcw, label: '复习中心' },
        { path: '/download', icon: Download, label: '下载' },
      ],
    },
    {
      title: '社区与其他',
      items: [
        { path: '/guestbook', icon: MessageCircle, label: '留言板' },
        { path: '/search', icon: Search, label: '搜索' },
        { path: '/clubs', icon: Users, label: '学习俱乐部' },
        { path: '/study-groups', icon: Users, label: '学习小组' },
        { path: '/tournament', icon: Trophy, label: '锦标赛' },
        { path: '/shop', icon: Gift, label: '积分商城' },
        { path: '/referrals', icon: Gift, label: '邀请好友' },
        { path: '/profile', icon: User, label: '个人资料' },
        { path: '/pricing', icon: CreditCard, label: '价格方案' },
        { path: '/help', icon: HelpCircle, label: '帮助中心' },
        { path: '/about', icon: Info, label: '关于我们' },
        { path: '/culture', icon: Globe, label: '文化探索' },
        { path: '/learning-path', icon: Map, label: '学习路径' },
        { path: '/data-management', icon: Database, label: '数据管理' },
        { path: '/system-status', icon: Activity, label: '系统状态' },
      ],
    },
  ];

  return (
    <>
      {/* Desktop Sidebar - hidden on mobile, visible on lg+ */}
      <aside
        className={`hidden lg:flex flex-col fixed left-0 top-0 h-full z-50 transition-all duration-300 ${
          collapsed ? 'w-16' : 'w-56'
        } ${
          darkMode
            ? 'bg-gray-900 border-r border-gray-700'
            : 'bg-white border-r border-gray-200'
        }`}
      >
        {/* Logo */}
        <div className={`h-14 flex items-center justify-between px-3 border-b ${
          darkMode ? 'border-gray-700' : 'border-gray-100'
        }`}>
          {!collapsed && (
            <div className="flex items-center space-x-2">
              <div className="w-8 h-8 bg-gradient-to-br from-indigo-500 to-violet-600 rounded-lg flex items-center justify-center">
                <BookOpen className="w-4 h-4 text-white" />
              </div>
              <span className={`font-bold text-base ${darkMode ? 'text-white' : 'text-gray-800'}`}>
                老刘爱英语
              </span>
            </div>
          )}
          <button
            onClick={onToggle}
            aria-label={collapsed ? '展开侧边栏' : '收起侧边栏'}
            className={`p-1.5 rounded-lg transition-colors ${
              darkMode
                ? 'hover:bg-gray-700 text-gray-400'
                : 'hover:bg-gray-100 text-gray-500'
            }`}
          >
            {collapsed ? <ChevronRight className="w-4 h-4" /> : <ChevronLeft className="w-4 h-4" />}
          </button>
        </div>

        {/* Nav Items */}
        <nav className="flex-1 overflow-y-auto py-3 px-2">
          {navSections.map((section) => (
            <div key={section.title} className="mb-2">
              {!collapsed && (
                <p className={`px-3 pt-2 pb-1 text-xs font-semibold uppercase tracking-wider ${
                  darkMode ? 'text-gray-500' : 'text-gray-400'
                }`}>
                  {section.title}
                </p>
              )}
              {collapsed && (
                <div className={`mx-2 my-2 border-t ${darkMode ? 'border-gray-700' : 'border-gray-100'}`} />
              )}
              {section.items.map((item) => {
                const Icon = item.icon;
                const active = isActive(item.path);

                return (
                  <Link
                    key={item.path}
                    to={item.path}
                    className={`flex items-center h-9 mb-0.5 rounded-lg transition-colors relative group ${
                      collapsed ? 'justify-center px-2' : 'px-3'
                    } ${
                      active
                        ? darkMode
                          ? 'bg-indigo-600 text-white'
                          : 'bg-indigo-50 text-indigo-600'
                        : darkMode
                          ? 'text-gray-400 hover:bg-gray-800 hover:text-white'
                          : 'text-gray-600 hover:bg-gray-50 hover:text-gray-900'
                    }`}
                  >
                    <Icon className="w-4 h-4 flex-shrink-0" />
                    {!collapsed && (
                      <span className="ml-3 text-sm font-medium truncate">{item.label}</span>
                    )}
                    {item.badge !== undefined && item.badge > 0 && (
                      <span className={`absolute top-1 ${collapsed ? 'right-1' : 'right-3'} w-2 h-2 bg-green-500 rounded-full`} />
                    )}
                    {/* Tooltip for collapsed state */}
                    {collapsed && (
                      <div className={`absolute left-full ml-2 px-2 py-1 rounded text-xs whitespace-nowrap opacity-0 group-hover:opacity-100 pointer-events-none z-50 ${
                        darkMode ? 'bg-gray-700 text-white' : 'bg-gray-800 text-white'
                      }`}>
                        {item.label}
                      </div>
                    )}
                  </Link>
                );
              })}
            </div>
          ))}
        </nav>

        {/* Footer: Settings + Dark Mode */}
        <div className={`border-t px-2 py-3 space-y-1 ${
          darkMode ? 'border-gray-700' : 'border-gray-100'
        }`}>
          {/* Dark Mode Toggle */}
          <button
            onClick={toggleDarkMode}
            className={`flex items-center w-full h-10 rounded-lg transition-colors ${
              collapsed ? 'justify-center px-2' : 'px-3'
            } ${darkMode
              ? 'text-gray-400 hover:bg-gray-800 hover:text-white'
              : 'text-gray-600 hover:bg-gray-50 hover:text-gray-900'
            }`}
          >
            {darkMode ? (
              <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 3v1m0 16v1m9-9h-1M4 12H3m15.364 6.364l-.707-.707M6.343 6.343l-.707-.707m12.728 0l-.707.707M6.343 17.657l-.707.707M16 12a4 4 0 11-8 0 4 4 0 018 0z" />
              </svg>
            ) : (
              <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M20.354 15.354A9 9 0 018.646 3.646 9.003 9.003 0 0012 21a9.003 9.003 0 008.354-5.646z" />
              </svg>
            )}
            {!collapsed && (
              <span className="ml-3 text-sm font-medium">
                {darkMode ? '浅色模式' : '深色模式'}
              </span>
            )}
          </button>

          {/* Settings */}
          <Link
            to="/settings"
            className={`flex items-center w-full h-10 rounded-lg transition-colors ${
              collapsed ? 'justify-center px-2' : 'px-3'
            } ${isActive('/settings')
              ? darkMode
                ? 'bg-indigo-600 text-white'
                : 'bg-indigo-50 text-indigo-600'
              : darkMode
                ? 'text-gray-400 hover:bg-gray-800 hover:text-white'
                : 'text-gray-600 hover:bg-gray-50 hover:text-gray-900'
            }`}
          >
            <Settings className="w-5 h-5 flex-shrink-0" />
            {!collapsed && <span className="ml-3 text-sm font-medium">设置</span>}
          </Link>
        </div>
      </aside>
    </>
  );
};

export default DesktopSidebar;
