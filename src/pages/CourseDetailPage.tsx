import React from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { BookOpen, CheckCircle, Circle, ChevronRight, Volume2 } from 'lucide-react';
import Header from '../components/Header';
import EmptyState from '../components/ui/EmptyState';
import { getCourseById } from '../data/courses';
import { getCourseOverallProgress, getCourseProgressList, getCourseProgress } from '../utils/storage';
import { useSpeechSynthesis } from '../hooks/useSpeechSynthesis';

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: { staggerChildren: 0.06 },
  },
};

const itemVariants = {
  hidden: { opacity: 0, y: 12 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.3, ease: 'easeOut' } },
};

const CourseDetailPage: React.FC = () => {
  const { courseId } = useParams<{ courseId: string }>();
  const navigate = useNavigate();
  const course = courseId ? getCourseById(courseId) : undefined;
  const { speak } = useSpeechSynthesis();

  if (!course) {
    return (
      <div className="min-h-screen bg-gray-50 pt-20">
        <Header title="课程详情" showBack />
        <EmptyState
          icon={<BookOpen className="w-10 h-10" />}
          title="课程不存在"
          description="请返回课程列表查看其他课程"
          action={{ label: '返回课程列表', onClick: () => navigate('/courses') }}
        />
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

  return (
    <div className="min-h-screen bg-gray-50">
      <Header title={course.titleZh} showBack />

      <div className="pt-20 pb-24 px-3 sm:px-4 lg:px-6 xl:px-8 max-w-4xl xl:max-w-5xl 2xl:max-w-[1600px] mx-auto">
        {/* Course info card */}
        <motion.div
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.35, ease: 'easeOut' }}
          className="bg-white rounded-2xl shadow-sm border border-gray-100 overflow-hidden mb-6"
        >
          <div className={`h-3 bg-gradient-to-r ${course.coverColor}`} />
          <div className="p-4">
            <h1 className="text-xl font-bold text-gray-800 mb-1">{course.titleZh}</h1>
            <p className="text-sm text-gray-500 mb-3">{course.title}</p>

            <div className="flex items-center gap-4 text-sm text-gray-500 mb-4">
              <span>{course.grade}</span>
              <span>·</span>
              <span>{course.units.length}个单元</span>
              <span>·</span>
              <span>{course.publisher}</span>
            </div>

            {/* Progress bar */}
            <div>
              <div className="flex items-center justify-between mb-2">
                <span className="text-sm text-gray-600">学习进度</span>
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
          <h2 className="text-lg font-semibold text-gray-800 mb-4">课程单元</h2>
          <motion.div
            className="grid grid-cols-1 lg:grid-cols-2 2xl:grid-cols-3 gap-3"
            variants={containerVariants}
            initial="hidden"
            animate="visible"
          >
            {course.units.map((unit, index) => {
              const unitProgress = getCourseProgress(course.id, unit.id);
              const isCompleted = unitProgress?.completed || false;
              const hasStarted = unitProgress !== null;

              return (
                <motion.div
                  key={unit.id}
                  variants={itemVariants}
                  onClick={() => handleUnitClick(unit.id)}
                  className="card-hover bg-white rounded-xl shadow-sm border border-gray-100 p-4 cursor-pointer"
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
                        <Circle className="w-5 h-5 text-gray-400" />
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
                      <p className="text-sm text-gray-500 truncate">{unit.title}</p>
                    </div>

                    <div className="flex items-center gap-2">
                      <button
                        onClick={(e) => handlePreview(e, unit.contentEn.substring(0, 100))}
                        className="btn-press p-2 text-gray-400 hover:text-indigo-600 hover:bg-indigo-50 rounded-lg transition-colors focus-visible:ring-2 focus-visible:ring-indigo-500"
                        title="预览朗读"
                        aria-label={`朗读 ${unit.titleZh}`}
                      >
                        <Volume2 className="w-4 h-4" />
                      </button>
                      <ChevronRight className="w-5 h-5 text-gray-400" />
                    </div>
                  </div>

                  <div className="mt-3 pt-3 border-t border-gray-50 flex items-center justify-between text-xs text-gray-500">
                    <span>{unit.wordCount} 词</span>
                    <span>Unit {index + 1}</span>
                  </div>
                </motion.div>
              );
            })}
          </motion.div>
        </div>
      </div>

    </div>
  );
};

export default CourseDetailPage;
