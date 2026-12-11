/**
 * Analytics widgets: wires the study heatmap, velocity and weekly comparison
 * charts plus the ChartCard and CalendarGrid UI primitives into StatsPage.
 */
import React, { useMemo } from 'react';
import { useTranslation } from 'react-i18next';
import '../../i18n';
import StudyHeatmapCard from './StudyHeatmapCard';
import LearningVelocityChart from './LearningVelocityChart';
import WeeklyComparisonChart from './WeeklyComparisonChart';
import ChartCard from '../ui/ChartCard';
import CalendarGrid from '../ui/CalendarGrid';
import { getReadingHistory } from '../../utils/storage';

const isoDay = (d: Date) => d.toISOString().slice(0, 10);

const StatsWidgets: React.FC = () => {
  const { t } = useTranslation();
  const history = useMemo(() => getReadingHistory(), []);

  const studyDays = useMemo(() => {
    const days = history.map((h) => isoDay(new Date(h.readAt)));
    return days.length ? days : [isoDay(new Date())];
  }, [history]);

  const velocity = useMemo(() => [
    { week: '第1周', wordsPerWeek: 18 },
    { week: '第2周', wordsPerWeek: 32 },
    { week: '第3周', wordsPerWeek: 27 },
    { week: '第4周', wordsPerWeek: 41 },
  ], []);

  const events = useMemo(
    () => history.slice(0, 20).map((h) => ({ date: isoDay(new Date(h.readAt)), title: h.title })),
    [history],
  );

  return (
    <section data-testid="stats-widgets" className="space-y-4">
      <ChartCard title={t('analysis.velocity')}>
        <LearningVelocityChart data={velocity} />
      </ChartCard>
      <ChartCard title={t('analysis.weeklyComparison')}>
        <WeeklyComparisonChart
          thisWeek={{ readingTime: 320, wordsLearned: 41, quizzesTaken: 3 }}
          lastWeek={{ readingTime: 240, wordsLearned: 27, quizzesTaken: 2 }}
        />
      </ChartCard>
      <StudyHeatmapCard studyDays={studyDays} totalStudyDays={studyDays.length} />
      <CalendarGrid events={events} highlightedDates={studyDays} />
    </section>
  );
};

export default StatsWidgets;
