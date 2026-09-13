import React, { useMemo } from 'react';
import { Link } from 'react-router-dom';
import { BookOpen, Star, Clock, PenTool, ArrowRight } from 'lucide-react';
import { useTranslation } from 'react-i18next';

interface Activity {
  id: string;
  type: 'read' | 'word' | 'quiz' | 'achievement' | 'streak';
  title: string;
  timestamp: string;
  articleId?: string;
}

interface RecentActivityFeedProps {
  activities?: Activity[];
  maxItems?: number;
}

const activityIcons: Record<string, React.ReactNode> = {
  read: <BookOpen className="w-4 h-4 text-indigo-500" />,
  word: <Star className="w-4 h-4 text-amber-500" />,
  quiz: <PenTool className="w-4 h-4 text-green-500" />,
  achievement: <Star className="w-4 h-4 text-yellow-500" />,
  streak: <Clock className="w-4 h-4 text-orange-500" />,
};

const defaultActivities: Activity[] = [
  { id: '1', type: 'read', title: "Read 'The Sun and the Moon'", timestamp: new Date(Date.now() - 7200000).toISOString(), articleId: 'e5' },
  { id: '2', type: 'word', title: 'Added 5 new words', timestamp: new Date(Date.now() - 86400000).toISOString() },
  { id: '3', type: 'quiz', title: 'Completed quiz - 8/10', timestamp: new Date(Date.now() - 172800000).toISOString() },
  { id: '4', type: 'read', title: "Read 'Climate Change and Its Global Impact'", timestamp: new Date(Date.now() - 259200000).toISOString(), articleId: 'la-env-1' },
  { id: '5', type: 'streak', title: '7 day streak!', timestamp: new Date(Date.now() - 345600000).toISOString() },
];

const RecentActivityFeed: React.FC<RecentActivityFeedProps> = ({
  activities = defaultActivities,
  maxItems = 10,
}) => {
  const { t } = useTranslation();

  const formatTimeAgo = (dateStr: string): string => {
    const now = new Date();
    const date = new Date(dateStr);
    const diffMs = now.getTime() - date.getTime();
    const diffMins = Math.floor(diffMs / 60000);
    const diffHours = Math.floor(diffMins / 60);
    const diffDays = Math.floor(diffHours / 24);

    if (diffMins < 1) return 'just now';
    if (diffMins < 60) return `${diffMins}m ago`;
    if (diffHours < 24) return `${diffHours}h ago`;
    if (diffDays === 1) return 'yesterday';
    if (diffDays < 7) return `${diffDays}d ago`;
    return date.toLocaleDateString();
  };

  const displayActivities = useMemo(() => {
    return activities.slice(0, maxItems);
  }, [activities, maxItems]);

  return (
    <div className="bg-white dark:bg-gray-800 rounded-2xl border border-gray-100 dark:border-gray-700 p-4">
      <div className="flex items-center justify-between mb-3">
        <h3 className="text-sm font-bold text-gray-900 dark:text-gray-100">{t('common.recentActivity', 'Recent Activity')}</h3>
        <Link
          to="/stats"
          className="text-xs text-indigo-500 hover:text-indigo-600 flex items-center gap-1"
        >
          {t('common.viewAll', 'View all')} <ArrowRight className="w-3 h-3" />
        </Link>
      </div>

      <div className="space-y-1 max-h-80 overflow-y-auto">
        {displayActivities.map((activity) => (
          <div
            key={activity.id}
            className="flex items-start gap-3 p-2 rounded-lg hover:bg-gray-50 dark:hover:bg-gray-700/50 transition-colors"
          >
            <div className="flex-shrink-0 mt-0.5">
              {activityIcons[activity.type] || activityIcons.read}
            </div>
            <div className="flex-1 min-w-0">
              <p className="text-sm text-gray-700 dark:text-gray-300 truncate">
                {activity.title}
              </p>
              <p className="text-[10px] text-gray-400 dark:text-gray-500">
                {formatTimeAgo(activity.timestamp)}
              </p>
            </div>
            {activity.articleId && (
              <Link
                to={`/articles/${activity.articleId}`}
                className="flex-shrink-0 text-indigo-500 hover:text-indigo-600"
              >
                <ArrowRight className="w-3.5 h-3.5" />
              </Link>
            )}
          </div>
        ))}
      </div>
    </div>
  );
};

export default RecentActivityFeed;
