import React, { useState, useCallback, useMemo } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useNavigate } from 'react-router-dom';
import {
  Headphones, Play, Clock, BookOpen, ChevronRight, Filter,
  CheckCircle, Star, ArrowLeft,
} from 'lucide-react';
import Header from '../components/Header';
import BottomNav from '../components/BottomNav';
import AudioPlayer from '../components/listening/AudioPlayer';
import TranscriptViewer from '../components/listening/TranscriptViewer';
import ComprehensionQuestions from '../components/listening/ComprehensionQuestions';
import {
  listeningLessons, getListeningLessonsByLevel, getListeningLessonsByCategory,
  LISTENING_CATEGORIES, LISTENING_LEVELS,
  type ListeningLesson,
} from '../data/listening/listeningLessons';
import { useApp } from '../context/useApp';

const ListeningPage: React.FC = () => {
  const { darkMode } = useApp();
  const navigate = useNavigate();
  const [selectedLevel, setSelectedLevel] = useState('beginner');
  const [selectedCategory, setSelectedCategory] = useState('all');
  const [activeLesson, setActiveLesson] = useState<ListeningLesson | null>(null);
  const [currentTime, setCurrentTime] = useState(0);
  const [playbackSpeed, setPlaybackSpeed] = useState(1);
  const [abLoop, setAbLoop] = useState<{ start: number | null; end: number | null }>({ start: null, end: null });
  const [showTranslation, setShowTranslation] = useState(true);
  const [showQuestions, setShowQuestions] = useState(false);
  const [score, setScore] = useState<number | null>(null);
  const [completedLessons, setCompletedLessons] = useState<Set<string>>(new Set());

  const filteredLessons = useMemo(() => {
    let lessons = getListeningLessonsByLevel(selectedLevel);
    if (selectedCategory !== 'all') {
      lessons = lessons.filter(l => l.category === selectedCategory);
    }
    return lessons;
  }, [selectedLevel, selectedCategory]);

  const handleLessonClick = (lesson: ListeningLesson) => {
    setActiveLesson(lesson);
    setCurrentTime(0);
    setPlaybackSpeed(1);
    setAbLoop({ start: null, end: null });
    setShowQuestions(false);
    setScore(null);
  };

  const handleTimeUpdate = useCallback((time: number) => {
    setCurrentTime(time);
  }, []);

  const handleAudioEnded = useCallback(() => {
    setShowQuestions(true);
  }, []);

  const handleQuizComplete = useCallback((quizScore: number) => {
    setScore(quizScore);
    if (activeLesson) {
      setCompletedLessons(prev => new Set(prev).add(activeLesson.id));
    }
  }, [activeLesson]);

  const handleBack = () => {
    if (showQuestions || score !== null) {
      setShowQuestions(false);
      setScore(null);
    } else if (activeLesson) {
      setActiveLesson(null);
    }
  };

  const bgClass = darkMode ? 'bg-gray-900' : 'bg-gray-50';
  const cardBg = darkMode ? 'bg-gray-800 border-gray-700' : 'bg-white border-gray-100';
  const textPrimary = darkMode ? 'text-gray-100' : 'text-gray-800';
  const textSecondary = darkMode ? 'text-gray-400' : 'text-gray-500';

  if (activeLesson) {
    return (
      <div className={`min-h-screen ${bgClass}`}>
        <Header title={activeLesson.titleZh} />
        <main className="pt-20 pb-24 px-3 sm:px-4 lg:px-6 xl:px-8 max-w-3xl xl:max-w-4xl mx-auto space-y-4">
          <button
            onClick={handleBack}
            className="flex items-center gap-2 text-sm text-indigo-500 hover:text-indigo-600"
          >
            <ArrowLeft className="w-4 h-4" /> 返回
          </button>

          <div className={`${cardBg} rounded-xl p-3 border`}>
            <div className="flex items-center gap-3 mb-2">
              <span className="px-2 py-0.5 text-xs font-medium bg-indigo-100 dark:bg-indigo-900 text-indigo-700 dark:text-indigo-300 rounded">
                {activeLesson.categoryZh}
              </span>
              <span className={`px-2 py-0.5 text-xs font-medium rounded ${
                activeLesson.level === 'beginner' ? 'bg-green-100 text-green-700' :
                activeLesson.level === 'intermediate' ? 'bg-blue-100 text-blue-700' :
                'bg-purple-100 text-purple-700'
              }`}>
                {LISTENING_LEVELS.find(l => l.id === activeLesson.level)?.nameZh}
              </span>
            </div>
            <h2 className={`text-lg font-bold ${textPrimary}`}>{activeLesson.title}</h2>
            <p className={`text-sm ${textSecondary}`}>{activeLesson.titleZh}</p>
          </div>

          <AudioPlayer
            duration={activeLesson.duration}
            onTimeUpdate={handleTimeUpdate}
            onEnded={handleAudioEnded}
            speed={playbackSpeed}
            onSpeedChange={setPlaybackSpeed}
            abLoop={abLoop}
            onAbLoopChange={setAbLoop}
            darkMode={darkMode}
          />

          {!showQuestions && score === null && (
            <TranscriptViewer
              segments={activeLesson.segments}
              currentTime={currentTime}
              showTranslation={showTranslation}
              darkMode={darkMode}
            />
          )}

          {activeLesson.vocabulary.length > 0 && !showQuestions && score === null && (
            <div className={`${cardBg} rounded-xl p-4 border`}>
              <h3 className={`text-sm font-semibold ${textPrimary} mb-2`}>Key Vocabulary</h3>
              <div className="flex flex-wrap gap-2">
                {activeLesson.vocabulary.map((v, i) => (
                  <span
                    key={i}
                    className="px-2 py-1 text-xs bg-amber-50 dark:bg-amber-900/20 text-amber-700 dark:text-amber-300 rounded-lg"
                  >
                    {v.word}: {v.meaning}
                  </span>
                ))}
              </div>
            </div>
          )}

          {(showQuestions || score !== null) && (
            <ComprehensionQuestions
              questions={activeLesson.questions}
              onComplete={handleQuizComplete}
              darkMode={darkMode}
            />
          )}

          {score !== null && (
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              className={`${cardBg} rounded-xl p-4 border text-center`}
            >
              <CheckCircle className="w-10 h-10 mx-auto mb-2 text-green-500" />
              <p className={`text-lg font-bold ${textPrimary}`}>Score: {score}%</p>
              <p className={`text-sm ${textSecondary}`}>
                {score >= 80 ? 'Great job!' : score >= 60 ? 'Good effort!' : 'Keep practicing!'}
              </p>
            </motion.div>
          )}
        </main>
        <BottomNav />
      </div>
    );
  }

  return (
    <div className={`min-h-screen ${bgClass}`}>
      <Header title="听力训练" />
      <main className="pt-20 pb-24 px-3 sm:px-4 lg:px-6 xl:px-8 max-w-4xl xl:max-w-6xl 2xl:max-w-[1600px] mx-auto space-y-4">
        <motion.div
          initial={{ opacity: 0, y: -10 }}
          animate={{ opacity: 1, y: 0 }}
          className="flex items-center gap-3 mb-2"
        >
          <div className="p-2 bg-indigo-100 dark:bg-indigo-900 rounded-xl">
            <Headphones className="w-5 h-5 text-indigo-600 dark:text-indigo-400" />
          </div>
          <div>
            <h1 className={`text-xl font-bold ${textPrimary}`}>Listening Practice</h1>
            <p className={`text-sm ${textSecondary}`}>听力练习 路 {listeningLessons.length} lessons</p>
          </div>
        </motion.div>

        {/* Level filter */}
        <div className="flex gap-2 overflow-x-auto pb-2 scrollbar-hide">
          {LISTENING_LEVELS.map(level => (
            <button
              key={level.id}
              onClick={() => setSelectedLevel(level.id)}
              className={`px-4 py-2 rounded-full text-sm font-medium whitespace-nowrap transition-all ${
                selectedLevel === level.id
                  ? 'bg-indigo-500 text-white shadow-md'
                  : `${cardBg} border ${textSecondary} hover:bg-gray-100 dark:hover:bg-gray-700`
              }`}
            >
              {level.nameZh}
            </button>
          ))}
        </div>

        {/* Category filter */}
        <div className="flex gap-2 overflow-x-auto pb-2 scrollbar-hide">
          {LISTENING_CATEGORIES.map(cat => (
            <button
              key={cat.id}
              onClick={() => setSelectedCategory(cat.id)}
              className={`px-3 py-1.5 rounded-full text-xs font-medium whitespace-nowrap transition-all ${
                selectedCategory === cat.id
                  ? 'bg-indigo-100 dark:bg-indigo-900 text-indigo-700 dark:text-indigo-300'
                  : `${textSecondary} hover:bg-gray-100 dark:hover:bg-gray-700`
              }`}
            >
              {cat.nameZh}
            </button>
          ))}
        </div>

        {/* Lesson list */}
        <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 2xl:grid-cols-4 gap-3 xl:gap-4">
          {filteredLessons.map((lesson, i) => (
            <motion.button
              key={lesson.id}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.05 }}
              onClick={() => handleLessonClick(lesson)}
              className={`w-full text-left ${cardBg} rounded-xl p-4 border hover:shadow-md transition-all`}
            >
              <div className="flex items-start justify-between">
                <div className="flex-1">
                  <div className="flex items-center gap-2 mb-1">
                    <span className={`px-2 py-0.5 text-xs font-medium rounded ${
                      lesson.level === 'beginner' ? 'bg-green-100 text-green-700' :
                      lesson.level === 'intermediate' ? 'bg-blue-100 text-blue-700' :
                      'bg-purple-100 text-purple-700'
                    }`}>
                      {LISTENING_LEVELS.find(l => l.id === lesson.level)?.nameZh}
                    </span>
                    <span className="text-xs text-gray-400">{lesson.categoryZh}</span>
                  </div>
                  <h3 className={`font-semibold ${textPrimary}`}>{lesson.title}</h3>
                  <p className={`text-sm ${textSecondary}`}>{lesson.titleZh}</p>
                  <div className="flex items-center gap-3 mt-2">
                    <span className="flex items-center gap-1 text-xs text-gray-400">
                      <Clock className="w-3 h-3" /> {Math.floor(lesson.duration / 60)}:{(lesson.duration % 60).toString().padStart(2, '0')}
                    </span>
                    <span className="flex items-center gap-1 text-xs text-gray-400">
                      <BookOpen className="w-3 h-3" /> {lesson.questions.length} questions
                    </span>
                  </div>
                </div>
                <div className="flex items-center gap-2">
                  {completedLessons.has(lesson.id) && (
                    <CheckCircle className="w-5 h-5 text-green-500" />
                  )}
                  <ChevronRight className="w-5 h-5 text-gray-400" />
                </div>
              </div>
            </motion.button>
          ))}
        </div>

        {filteredLessons.length === 0 && (
          <div className="text-center py-12">
            <Headphones className="w-12 h-12 mx-auto mb-3 text-gray-300" />
            <p className={`text-sm ${textSecondary}`}>No lessons available for this filter</p>
          </div>
        )}
      </main>
      <BottomNav />
    </div>
  );
};

export default ListeningPage;

