import React from 'react';
import { Link, useLocation } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import { ChevronRight, Home } from 'lucide-react';
import { useApp } from '../context/useApp';

const ROUTE_LABELS: Record<string, { en: string; zh: string }> = {
  '/': { en: 'Home', zh: '首页' },
  '/articles': { en: 'Articles', zh: '文章' },
  '/grammar': { en: 'Grammar', zh: '语法' },
  '/quiz': { en: 'Quiz', zh: '词汇测验' },
  '/courses': { en: 'Courses', zh: '课程' },
  '/vocabulary': { en: 'Vocabulary', zh: '词汇' },
  '/new-words': { en: 'New Words', zh: '生词本' },
  '/review': { en: 'Review', zh: '复习中心' },
  '/wrong-answers': { en: 'Wrong Book', zh: '错题本' },
  '/word-game': { en: 'Word Game', zh: '单词游戏' },
  '/video-learning': { en: 'Video', zh: '视频学习' },
  '/learning-methods': { en: 'Methods', zh: '学习方法' },
  '/ai-assistant': { en: 'AI Assistant', zh: 'AI助手' },
  '/daily-quote': { en: 'Daily Quote', zh: '每日谚语' },
  '/idioms': { en: 'Idioms', zh: '习语专题' },
  '/stats': { en: 'Stats', zh: '统计数据' },
  '/achievements': { en: 'Achievements', zh: '成就中心' },
  '/leaderboard': { en: 'Leaderboard', zh: '排行榜' },
  '/report': { en: 'Report', zh: '学习报告' },
  '/books': { en: 'Books', zh: '书籍中心' },
  '/download': { en: 'Download', zh: '下载中心' },
  '/guestbook': { en: 'Guestbook', zh: '留言板' },
  '/search': { en: 'Search', zh: '搜索' },
  '/settings': { en: 'Settings', zh: '设置' },
  '/exam-papers': { en: 'Exams', zh: '考试中心' },
  '/exams': { en: 'Online Exams', zh: '在线考试' },
};

function getLabel(segment: string, basePath: string, lang: string): string {
  const fullPath = basePath ? `${basePath}/${segment}` : `/${segment}`;
  const route = ROUTE_LABELS[fullPath];
  if (route) return lang === 'zh' ? route.zh : route.en;
  return segment.charAt(0).toUpperCase() + segment.slice(1).replace(/-/g, ' ');
}

const Breadcrumbs: React.FC = () => {
  const { pathname } = useLocation();
  const { i18n } = useTranslation();
  const { darkMode } = useApp();
  const lang = i18n.language.startsWith('zh') ? 'zh' : 'en';

  const segments = pathname.split('/').filter(Boolean);
  if (segments.length === 0) return null;

  const items: { label: string; path: string; isLast: boolean }[] = [];
  let basePath = '';

  for (let i = 0; i < segments.length; i++) {
    basePath += `/${segments[i]}`;
    items.push({
      label: getLabel(segments[i], basePath.slice(0, -segments[i].length - 1) || '', lang),
      path: basePath,
      isLast: i === segments.length - 1,
    });
  }

  const visibleItems = items.length > 3 ? [items[0], null, ...items.slice(-2)] : items;

  return (
    <nav
      aria-label="Breadcrumb"
      className={`flex items-center gap-1 px-4 py-2 text-sm overflow-x-auto ${darkMode ? 'text-text-muted' : 'text-text-muted'}`}
    >
      <Link
        to="/"
        className={`flex items-center gap-1 shrink-0 transition-colors ${
          darkMode ? 'hover:text-indigo-400' : 'hover:text-indigo-600'
        }`}
      >
        <Home className="w-3.5 h-3.5" />
      </Link>

      {visibleItems.map((item, idx) => {
        if (item === null) {
          return (
            <span key="ellipsis" className="shrink-0 px-1">
              <ChevronRight className="w-3.5 h-3.5 opacity-40" />
            </span>
          );
        }

        return (
          <React.Fragment key={item.path + idx}>
            <ChevronRight className="w-3.5 h-3.5 shrink-0 opacity-40" />
            {item.isLast ? (
              <span className={`shrink-0 font-medium truncate max-w-[140px] ${
                darkMode ? 'text-gray-200' : 'text-gray-800'
              }`}>
                {item.label}
              </span>
            ) : (
              <Link
                to={item.path}
                className={`shrink-0 truncate max-w-[140px] transition-colors ${
                  darkMode
                    ? 'hover:text-indigo-400 hover:underline'
                    : 'hover:text-indigo-600 hover:underline'
                }`}
              >
                {item.label}
              </Link>
            )}
          </React.Fragment>
        );
      })}
    </nav>
  );
};

export default Breadcrumbs;
