import React from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { useTranslation } from 'react-i18next';
import { BookOpen, CheckCircle, Circle, ChevronRight, Volume2 } from 'lucide-react';
import Header from '../components/Header';
import PageContainer from '../components/ui/PageContainer';
import PageHeader from '../components/ui/PageHeader';
import EmptyState from '../components/ui/EmptyState';
import Skeleton from '../components/skeletons/Skeleton';
import { getCourseOverallProgress, getCourseProgress } from '../utils/storage';
import { useLazyCorpus } from '../hooks/useLazyCorpus';
import { loadCourseById } from '../data/courseLoader';
import { CorpusErrorState, CorpusSkeleton } from './_CorpusState';
import { useSpeechSynthesis } from '../hooks/useSpeechSynthesis';
import Button from '../components/ui/Button';
import VirtualGrid from '../components/perf/VirtualGrid';
import { shouldVirtualize } from '../components/perf/VirtualizedList';

const CourseDetailPage: React.FC = () => {
  const { courseId } = useParams<{ courseId: string }>();
  const navigate = useNavigate();
  const { speak } = useSpeechSynthesis();
  const { t } = useTranslation();
  // Each course lives in its own shard: opening one course never parses the
  // full ~17 MB course corpus.
  const { data: loadedCourse, loading: corpusLoading, error, retry } = useLazyCorpus(
    courseId ? `course:${courseId}` : 'course:none',
    () => (courseId ? loadCourseById(courseId) : Promise.resolve(undefined)),
  );
  // Ignore the previous course for one render while a new id is resolving.
  const course = loadedCourse && loadedCourse.id === courseId ? loadedCourse : undefined;
  const isLoading = corpusLoading || (loadedCourse != null && loadedCourse.id !== courseId);

  if (isLoading || error) {
    return (
      <div className="min-h-screen bg-gray-50 dark:bg-gray-900 text-gray-900 dark:text-gray-100">
        <Header title={t('courseDetail.title', '课程详情')} showBack />
        <PageContainer width="default">
          <PageHeader title={t('courseDetail.title', '课程详情')} icon={<BookOpen />} />
          {isLoading ? (
            <CorpusSkeleton label="课程详情" dark={false} />
          ) : (
            <CorpusErrorState error={error} onRetry={retry} label="课程详情" />
          )}
        </PageContainer>
      </div>
    );
  }

  if (!course) {
    return (
      <div className="min-h-screen bg-gray-50 dark:bg-gray-900 text-gray-900 dark:text-gray-100 dark:bg-gray-900 text-gray-900 dark:text-gray-100">
        <Header title={t('courseDetail.title', '课程详情')} showBack />
        <PageContainer width="default">
          <PageHeader title={t('courseDetail.title', '课程详情')} icon={<BookOpen />} />
          <EmptyState
            icon={<BookOpen />}
            title={t('courseDetail.notFound', '课程不存在')}
            description={t('courseDetail.notFoundHint', '请返回课程列表查看其他课程')}
            action={{ label: t('courseDetail.back', '返回课程列表'), onClick: () => navigate('/courses') }}
          />
        </PageContainer>
      </div>
    );
  }

  const progress = getCourseOverallProgress(course.id, course.units.length);

  const handleUnitClick = (unitId: string) => {
    navigate(`/courses/${course.id}/units/${unitId}`);
  };

  const handlePreview = (e: React.MouseEvent, text: string) => {
    e.stopPropagation();
    speak(text);
  };

  // 个别课程含 260+ 单元：虚拟网格只挂载视口内的行。
  const virtualizeUnits = shouldVirtualize(course.units.length, 104, 640);
  const renderUnit = (unit: typeof course.units[number], index: number) => {
    const unitProgress = getCourseProgress(course.id, unit.id);
    const isCompleted = unitProgress?.completed || false;
    const hasStarted = unitProgress !== null;

    return (
      <motion.div
        key={unit.id}
        initial={{ opacity: 0, y: 12 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.3 }}
        onClick={() => handleUnitClick(unit.id)}
        role="button"
        tabIndex={0}
        onKeyDown={(e) => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); handleUnitClick(unit.id); } }}
        className="card-hover bg-white dark:bg-gray-800 rounded-card shadow-e1 border border-gray-100 dark:border-gray-700 p-4 cursor-pointer transition-colors hover:border-indigo-300"
      >
        <div className="flex items-center gap-3">
          <div className={`flex-shrink-0 w-8 h-8 rounded-full flex items-center justify-center ${
            isCompleted ? 'bg-green-100' : hasStarted ? 'bg-indigo-100' : 'bg-gray-100'
          }`}>
            {isCompleted ? (
              <CheckCircle className="w-5 h-5 text-green-600" />
            ) : hasStarted ? (
              <span className="text-sm font-medium text-indigo-600">{index + 1}</span>
            ) : (
              <Circle className="w-5 h-5 text-text-muted" />
            )}
          </div>

          <div className="flex-1 min-w-0">
            <div className="flex items-center gap-2">
              <h3 className="font-medium text-gray-800 truncate">{unit.titleZh}</h3>
              {hasStarted && !isCompleted && (
                <span className="text-xs px-1.5 py-0.5 bg-indigo-50 text-indigo-600 rounded">
                  在学
                </span>
              )}
            </div>
            <p className="text-sm text-text-muted truncate">{unit.title}</p>
          </div>

          <div className="flex items-center gap-2">
            <Button
              onClick={(e) => handlePreview(e, unit.contentEn.substring(0, 100))}
              variant="ghost"
              size="sm"
              className="!px-2 text-text-muted hover:text-indigo-600 dark:text-text-muted"
              title={t('courseDetail.preview', '预览朗读')}
              aria-label={t('courseDetail.readAloud', '朗读 ' + unit.titleZh)}
            >
              <Volume2 className="w-4 h-4" />
            </Button>
            <ChevronRight className="w-5 h-5 text-text-muted" />
          </div>
        </div>

        <div className="mt-3 pt-3 border-t border-gray-50 flex items-center justify-between text-xs text-text-muted">
          <span>{unit.wordCount} 词</span>
          <span>Unit {index + 1}</span>
        </div>
      </motion.div>
    );
  };

  return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-900 text-gray-900 dark:text-gray-100 dark:bg-gray-900 text-gray-900 dark:text-gray-100">
      <Header title={course.titleZh} showBack />

      <PageContainer width="default">
        <PageHeader
          title={course.titleZh}
          subtitle={course.title}
          icon={<BookOpen />}
          count={t('courseDetail.unitCount', course.units.length + ' 个单元')}
        />
        {/* Course info card */}
        <motion.div
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.35, ease: 'easeOut' }}
          className="bg-white rounded-card shadow-e1 border border-gray-100 overflow-hidden mb-6 transition-shadow hover:shadow-md"
        >
          <div className={`h-3 bg-gradient-to-r ${course.coverColor}`} />
          <div className="p-4">
            <div className="flex items-center gap-4 text-sm text-text-muted mb-4">
              <span>{course.grade}</span>
              <span>·</span>
              <span>{course.units.length}{t('courseDetail.unitUnit', '个单元')}</span>
              <span>·</span>
              <span>{course.publisher}</span>
            </div>

            {/* Progress bar */}
            <div>
              <div className="flex items-center justify-between mb-2">
                <span className="text-sm text-gray-600 dark:text-text-muted">{t('courseDetail.progress', '学习进度')}</span>
                <span className="text-sm font-medium text-indigo-600">{progress}%</span>
              </div>
              <div className="h-2 bg-gray-100 rounded-full overflow-hidden">
                <motion.div
                  className={`h-full bg-gradient-to-r ${course.coverColor} rounded-full`}
                  initial={{ width: 0 }}
                  animate={{ width: `${progress}%` }}
                  transition={{ duration: 0.8, ease: 'easeOut' }}
                />
              </div>
            </div>
          </div>
        </motion.div>

        {/* Unit list */}
        <div>
          <h2 className="text-lg font-semibold text-gray-800 dark:text-gray-100 mb-4">{t('courseDetail.units', '课程单元')}</h2>
          <div aria-busy={isLoading}>
            {isLoading ? (
              <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-2 2xl:grid-cols-3 gap-3">
                {Array.from({ length: 4 }).map((_, i) => <Skeleton key={i} className="h-24 w-full rounded-card" />)}
              </div>
            ) : virtualizeUnits ? (
              <VirtualGrid
                items={course.units}
                getKey={(unit) => unit.id}
                renderItem={renderUnit}
                minColumnWidth={320}
                rowHeight={104}
              />
            ) : (
              <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-2 2xl:grid-cols-3 gap-3">
                {course.units.map(renderUnit)}
              </div>
            )}
          </div>
        </div>
      </PageContainer>

    </div>
  );
};

export default CourseDetailPage;
