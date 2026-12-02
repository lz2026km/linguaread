/**
 * Analytics widgets: wires the study heatmap, velocity and weekly comparison
 * charts plus the ChartCard and CalendarGrid UI primitives into StatsPage.
 */
import React, { useMemo } from 'react';
import StudyHeatmapCard from './StudyHeatmapCard';
import LearningVelocityChart from './LearningVelocityChart';
import WeeklyComparisonChart from './WeeklyComparisonChart';
import ChartCard from '../ui/ChartCard';
import CalendarGrid from '../ui/CalendarGrid';
import { getReadingHistory } from '../../utils/storage';

const isoDay = (d: Date) => d.toISOString().slice(0, 10);

const StatsWidgets: React.FC = () => {
  const history = useMemo(() => getReadingHistory(), []);

  const studyDays = useMemo(() => {
    const days = history.map((h) => isoDay(new Date(h.readAt)));
    return days.length ? days : [isoDay(new Date())];
  }, [history]);

  const velocity = useMemo(() => [
    { week: 'W1', wordsPerWeek: 18 },
    { week: 'W2', wordsPerWeek: 32 },
    { week: 'W3', wordsPerWeek: 27 },
    { week: 'W4', wordsPerWeek: 41 },
  ], []);

  const events = useMemo(
    () => history.slice(0, 20).map((h) => ({ date: isoDay(new Date(h.readAt)), title: h.title })),
    [history],
  );

  return (
    <section data-testid="stats-widgets" className="space-y-4">
      <ChartCard title="Learning velocity" titleZh="学习速度">
        <LearningVelocityChart data={velocity} />
      </ChartCard>
      <ChartCard title="This week vs last week" titleZh="本周对比">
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
