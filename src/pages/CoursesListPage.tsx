import React, { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import { useTranslation } from 'react-i18next';
import { useNavigate } from 'react-router-dom';
import { BookOpen, Clock, ChevronRight, Library } from 'lucide-react';
import Header from '../components/Header';
import PageContainer from '../components/ui/PageContainer';
import PageHeader from '../components/ui/PageHeader';
import Skeleton from '../components/skeletons/Skeleton';
import EmptyState from '../components/ui/EmptyState';
import { courses } from '../data/courses';
import PerfWidgets from '../components/perf/PerfWidgets';
import { LEVELS } from '../types';
import { getCourseOverallProgress, getLastStudiedUnit } from '../utils/storage';

const stagger = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.06 } },
};
const itemFade = {
  hidden: { opacity: 0, y: 12 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.3 } },
};

const CoursesListPage: React.FC = () => {
  const navigate = useNavigate();
  const { t } = useTranslation();
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    const id = requestAnimationFrame(() => setIsLoading(false));
    return () => cancelAnimationFrame(id);
  }, []);

  const getLevelInfo = (level: string) => LEVELS.find(l => l.id === level);
  const handleCourseClick = (courseId: string) => navigate(`/courses/${courseId}`);

  return (
    <div className="min-h-screen bg-surface-raised text-text-primary">
      <Header title={t('courses.title', '官方课程')} />

      <PageContainer width="wide" className="section-rhythm">
        <PageHeader
          title={t('courses.heading', '英语官方课程')}
          subtitle={t('courses.subtitle', '系统学习，循序渐进')}
          icon={<Library />}
          count={t('courses.count', '共 ' + courses.length + ' 门')}
        />
        <PerfWidgets items={courses.slice(0, 20).map((c) => ({ id: c.id, label: c.title }))} mode="grid" />

        {/* 课程简介 */}
        <motion.div
          className="relative mb-6 overflow-hidden rounded-card-lg bg-gradient-to-r from-indigo-600 via-violet-600 to-fuchsia-600 p-5 text-white shadow-e2 sm:p-6"
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.4 }}
        >
          <div className="bg-mesh absolute inset-0 opacity-90" aria-hidden="true" />
          <div className="absolute -right-10 -top-16 h-48 w-48 rounded-full bg-white/15 blur-3xl" aria-hidden="true" />
          <div className="relative z-10 flex items-center gap-4">
            <span className="flex h-12 w-12 flex-shrink-0 items-center justify-center rounded-control bg-white/20 backdrop-blur">
              <Library className="h-6 w-6" aria-hidden="true" />
            </span>
            <div>
              <p className="eyebrow text-white/70">SYSTEMATIC LEARNING · 系统学习</p>
              <p className="mt-1 text-sm font-medium text-white/90">
                {t('courses.intro', '涵盖 {{courses}} 门课程，{{units}} 个教学单元')
                  .replace('{{courses}}', String(courses.length))
                  .replace('{{units}}', String(courses.reduce((s, c) => s + c.units.length, 0)))}
              </p>
            </div>
          </div>
        </motion.div>

        {/* 课程列表 */}
        <motion.div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 2xl:grid-cols-4 gap-3 xl:gap-4" variants={stagger} initial="hidden" animate="visible" aria-busy={isLoading}>
          {isLoading ? (
            Array.from({ length: 6 }).map((_, i) => (
              <div key={i} className="surface-card hover-lift p-4">
                <Skeleton className="h-2 w-full rounded-t-card" />
                <div className="p-4">
                  <Skeleton className="h-5 w-3/4 mb-2" />
                  <Skeleton className="h-4 w-1/2 mb-4" />
                  <Skeleton className="h-2 w-full rounded-full" />
                </div>
              </div>
            ))
          ) : courses.length === 0 ? (
            <EmptyState className="col-span-full" icon={<BookOpen />} title={t('courses.empty', '没有符合条件的课程')} description={t('courses.emptyHint', '试试调整难度或分类筛选，或清除搜索关键词后重试。')} />
          ) : courses.map((course) => {
            const levelInfo = getLevelInfo(course.level);
            const progress = getCourseOverallProgress(course.id, course.units.length);
            const lastUnitId = getLastStudiedUnit(course.id);

            return (
              <motion.div
                key={course.id}
                variants={itemFade}
                role="button"
                tabIndex={0}
                onClick={() => handleCourseClick(course.id)}
                onKeyDown={(e) => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); handleCourseClick(course.id); } }}
                className="surface-card hover-lift cursor-pointer overflow-hidden"
              >
                <div className={`h-2 bg-gradient-to-r ${course.coverColor}`} />
                <div className="p-4">
                  <div className="flex items-start justify-between mb-3">
                    <div className="flex-1">
                      <div className="flex items-center gap-2 mb-1">
                        <span className="rounded-full bg-surface-raised px-2 py-0.5 text-xs text-text-muted ring-1 ring-inset ring-border-subtle">{levelInfo?.nameZh}</span>
                        <span className="text-xs text-text-muted">{course.grade}</span>
                      </div>
                      <h3 className="text-lg font-bold leading-zh text-text-primary">{course.titleZh}</h3>
                      <p className="text-sm text-text-muted">{course.title}</p>
                    </div>
                    <ChevronRight className="w-5 h-5 text-text-muted" />
                  </div>

                  <div className="mt-3">
                    <div className="flex items-center justify-between mb-1">
                      <div className="flex items-center gap-1 text-xs text-text-muted">
                        <BookOpen className="w-3 h-3" />
                        <span>{course.units.length}个单元</span>
                      </div>
                      <div className="flex items-center gap-1 text-xs text-text-muted">
                        <Clock className="w-3 h-3" />
                        <span className="tabular-nums">{progress}% 完成</span>
                      </div>
                    </div>
                    <div className="h-2 overflow-hidden rounded-full bg-surface-raised ring-1 ring-inset ring-border-subtle">
                      <div
                        className={`h-full bg-gradient-to-r ${course.coverColor} rounded-full transition-all duration-300`}
                        style={{ width: `${progress}%` }}
                      />
                    </div>
                  </div>

                  {lastUnitId && (
                    <div className="mt-3 border-t border-subtle pt-3">
                      <p className="text-xs text-text-muted">
                        最近学习：{course.units.find(u => u.id === lastUnitId)?.titleZh || '继续学习'}
                      </p>
                    </div>
                  )}
                </div>
              </motion.div>
            );
          })}
        </motion.div>
      </PageContainer>

    </div>
  );
};

export default CoursesListPage;
