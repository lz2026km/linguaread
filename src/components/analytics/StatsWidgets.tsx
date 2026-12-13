/**
 * Analytics widgets: wires the study heatmap, velocity and weekly comparison
 * charts plus the ChartCard and CalendarGrid UI primitives into StatsPage.
 *
 * All figures come from this browser's learning records; no demo numbers are
 * injected here. Empty local data renders zero-valued charts, not fake trends.
 */
import React, { useMemo } from 'react';
import { useTranslation } from 'react-i18next';
import '../../i18n';
import StudyHeatmapCard from './StudyHeatmapCard';
import LearningVelocityChart from './LearningVelocityChart';
import WeeklyComparisonChart from './WeeklyComparisonChart';
import ChartCard from '../ui/ChartCard';
import CalendarGrid from '../ui/CalendarGrid';
import { getReadingHistory, getFavoriteWords } from '../../utils/storage';
import { collectLocalLearningMetrics, countInRange, getWeekRange } from './localLearningStats';

const isoDay = (d: Date) => d.toISOString().slice(0, 10);

const StatsWidgets: React.FC = () => {
  const { t } = useTranslation();
  const history = useMemo(() => getReadingHistory(), []);
  const metrics = useMemo(() => collectLocalLearningMetrics(), []);

  const studyDays = useMemo(() => {
    const days = history.map((h) => isoDay(new Date(h.readAt)));
    return days.length ? days : [isoDay(new Date())];
  }, [history]);

  // Four most recent weeks, oldest first. Each value is a real count of saved
  // words whose createdAt falls inside that week.
  const velocity = useMemo(() => {
    const now = new Date();
    const wordDates = getFavoriteWords().map((word) => word.createdAt);
    return [3, 2, 1, 0].map((offset, index) => ({
      week: `第${index + 1}周`,
      wordsPerWeek: countInRange(wordDates, getWeekRange(-offset, now)),
    }));
  }, []);

  const events = useMemo(
    () => history.slice(0, 20).map((h) => ({ date: isoDay(new Date(h.readAt)), title: h.title })),
    [history],
  );

  const comparisonNote = '本周 / 上周对比来自本机阅读、生词与测验记录，未连接在线统计服务。';

  return (
    <section data-testid="stats-widgets" className="space-y-4">
      <ChartCard title={t('analysis.velocity')}>
        <LearningVelocityChart data={velocity} />
        <p className="mt-2 text-2xs text-text-muted">按本机生词收藏时间统计最近四周，无数据时显示为 0。</p>
      </ChartCard>
      <ChartCard title={t('analysis.weeklyComparison')}>
        <WeeklyComparisonChart
          thisWeek={{
            articlesRead: metrics.thisWeek.articlesRead,
            wordsLearned: metrics.thisWeek.wordsLearned,
            quizzesTaken: metrics.thisWeek.quizzesTaken,
          }}
          lastWeek={{
            articlesRead: metrics.lastWeek.articlesRead,
            wordsLearned: metrics.lastWeek.wordsLearned,
            quizzesTaken: metrics.lastWeek.quizzesTaken,
          }}
          readingLabel="阅读篇数"
          readingUnit="篇"
          note={comparisonNote}
        />
      </ChartCard>
      <StudyHeatmapCard studyDays={studyDays} totalStudyDays={studyDays.length} />
      <CalendarGrid events={events} highlightedDates={studyDays} />
    </section>
  );
};

export default StatsWidgets;
