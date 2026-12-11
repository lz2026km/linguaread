import React, { useMemo } from 'react';
import { Link } from 'react-router-dom';
import { BarChart3, Flame } from 'lucide-react';
import { useTranslation } from 'react-i18next';
import '../../i18n';
import { format } from '../../utils/dateHelpers';

interface StudyHeatmapCardProps {
  studyDays?: string[];
  totalStudyDays?: number;
}

const StudyHeatmapCard: React.FC<StudyHeatmapCardProps> = ({
  studyDays = [],
  totalStudyDays = 0,
}) => {
  const { t } = useTranslation();

  const weeksData = useMemo(() => {
    const weeks: { week: Date; days: { date: Date; count: number; active: boolean }[] }[] = [];
    const today = new Date();

    for (let w = 11; w >= 0; w--) {
      const weekStart = new Date(today);
      weekStart.setDate(today.getDate() - today.getDay() - w * 7);
      weekStart.setHours(0, 0, 0, 0);

      const days: { date: Date; count: number; active: boolean }[] = [];
      for (let d = 0; d < 7; d++) {
        const date = new Date(weekStart);
        date.setDate(weekStart.getDate() + d);
        const dateStr = format(date, 'yyyy-MM-dd');
        days.push({
          date,
          count: studyDays.includes(dateStr) ? 1 : 0,
          active: studyDays.includes(dateStr),
        });
      }
      weeks.push({ week: weekStart, days });
    }
    return weeks;
  }, [studyDays]);

  const getIntensity = (active: boolean): string => {
    if (!active) return 'bg-gray-100 dark:bg-gray-800';
    return 'bg-emerald-500';
  };

  return (
    <div className="bg-white dark:bg-gray-800 rounded-card border border-gray-100 dark:border-gray-700 p-4">
      <div className="flex items-center justify-between mb-3">
        <h3 className="text-sm font-bold text-gray-900 dark:text-gray-100 flex items-center gap-2">
          <Flame className="w-4 h-4 text-orange-500" />
          {t('analysis.heatmap')}
        </h3>
        <Link
          to="/stats"
          className="text-xs text-indigo-500 hover:text-indigo-600 flex items-center gap-1"
        >
          <BarChart3 className="w-3 h-3" />
          {t('analysis.viewFull')}
        </Link>
      </div>

      <div className="flex gap-0.5 overflow-x-auto pb-1">
        {weeksData.map((week, wi) => (
          <div key={wi} className="flex flex-col gap-0.5">
            {week.days.map((day, di) => (
              <div
                key={di}
                className={`w-3 h-3 rounded-sm ${getIntensity(day.active)} transition-colors`}
                title={`${format(day.date, 'yyyy-MM-dd')}: ${t(day.count ? 'analysis.active' : 'analysis.noActivity')}`}
              />
            ))}
          </div>
        ))}
      </div>

      <div className="flex items-center justify-between mt-3">
        <p className="text-xs text-text-muted">
          {t('analysis.studyDaysThisYear', { count: totalStudyDays })}
        </p>
        <div className="flex items-center gap-1 text-2xs text-text-muted">
          <div className="w-2.5 h-2.5 rounded-sm bg-gray-100 dark:bg-gray-800" />
          <span>{t('analysis.less')}</span>
          <div className="w-2.5 h-2.5 rounded-sm bg-emerald-500" />
          <span>{t('analysis.more')}</span>
        </div>
      </div>
    </div>
  );
};

export default StudyHeatmapCard;
