import React, { useState, useEffect, useRef } from 'react';
import { ChevronDown, ChevronRight, Volume2, CheckCircle, XCircle, BookOpen, ListChecks, Trophy, ThumbsUp } from 'lucide-react';
import { useTranslation } from 'react-i18next';
import Header from '../components/Header';
import PageContainer from '../components/ui/PageContainer';
import PageHeader from '../components/ui/PageHeader';
import Button from '../components/ui/Button';
import ExamRunnerSkeleton from '../components/skeletons/ExamRunnerSkeleton';
import { exams, ExamPaper, ExamQuestion } from '../data/exams';
import { getPracticeExamPapers } from '../data/exams/paperEnhancer';
import { useSpeechSynthesis } from '../hooks/useSpeechSynthesis';

// The raw `exams` array contains ~1,160 single-question bundle shells that
// were folded into grouped practice papers. Show only usable papers.
const practiceExams = getPracticeExamPapers(exams).filter(paper => paper.questions.length > 0);

type ExamState = 'list' | 'playing' | 'result';

interface WrongAnswer {
  question: ExamQuestion;
  selectedIndex: number;
  correctIndex: number;
}

const ExamsPage: React.FC = () => {
  const { speak } = useSpeechSynthesis();
  const { t } = useTranslation();
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    const id = requestAnimationFrame(() => setIsLoading(false));
    return () => cancelAnimationFrame(id);
  }, []);

  const [examState, setExamState] = useState<ExamState>('list');
  const [currentPaper, setCurrentPaper] = useState<ExamPaper | null>(null);
  const [currentIndex, setCurrentIndex] = useState(0);
  const audioTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  useEffect(() => {
    return () => {
      if (audioTimerRef.current) clearTimeout(audioTimerRef.current);
    };
  }, []);
  const [selectedIndex, setSelectedIndex] = useState<number | null>(null);
  const [isAnswered, setIsAnswered] = useState(false);
  const [correctCount, setCorrectCount] = useState(0);
  const [wrongAnswers, setWrongAnswers] = useState<WrongAnswer[]>([]);
  const [expandedLevels, setExpandedLevels] = useState<string[]>(['elementary', 'junior', 'senior', 'university']);

  // Group practice papers by level (bundle shells are hidden)
  const groupedExams = {
    elementary: practiceExams.filter(e => e.level === 'elementary'),
    junior: practiceExams.filter(e => e.level === 'junior'),
    senior: practiceExams.filter(e => e.level === 'senior'),
    university: practiceExams.filter(e => e.level === 'university'),
  };

  const levelNames: Record<string, string> = {
    elementary: '小学',
    junior: '初中',
    senior: '高中',
    university: '大学',
  };

  const toggleLevel = (level: string) => {
    setExpandedLevels(prev =>
      prev.includes(level) ? prev.filter(l => l !== level) : [...prev, level]
    );
  };

  const startExam = (paper: ExamPaper) => {
    setCurrentPaper(paper);
    setCurrentIndex(0);
    setSelectedIndex(null);
    setIsAnswered(false);
    setCorrectCount(0);
    setWrongAnswers([]);
    setExamState('playing');

    // Auto play first question
    if (audioTimerRef.current) clearTimeout(audioTimerRef.current);
    audioTimerRef.current = setTimeout(() => {
      if (paper.questions[0]) {
        speak(paper.questions[0].question);
      }
    }, 500);
  };

  const playQuestionAudio = () => {
    if (currentPaper && currentPaper.questions[currentIndex]) {
      speak(currentPaper.questions[currentIndex].question);
    }
  };

  const handleSelectAnswer = (index: number) => {
    if (isAnswered || !currentPaper) return;

    setSelectedIndex(index);
    setIsAnswered(true);

    const question = currentPaper.questions[currentIndex];
    if (index === question.correctAnswer) {
      setCorrectCount(prev => prev + 1);
    } else {
      setWrongAnswers(prev => [...prev, {
        question,
        selectedIndex: index,
        correctIndex: question.correctAnswer,
      }]);
    }
  };

  const handleNext = () => {
    if (!currentPaper) return;

    if (currentIndex < currentPaper.questions.length - 1) {
      const nextIndex = currentIndex + 1;
      setCurrentIndex(nextIndex);
      setSelectedIndex(null);
      setIsAnswered(false);

      // Auto play next question
      if (audioTimerRef.current) clearTimeout(audioTimerRef.current);
      audioTimerRef.current = setTimeout(() => {
        speak(currentPaper.questions[nextIndex].question);
      }, 300);
    } else {
      setExamState('result');
    }
  };

  const handleBackToList = () => {
    setExamState('list');
    setCurrentPaper(null);
  };

  // Render exam list
  if (examState === 'list') {
    return (
      <div className="min-h-screen bg-gray-50">
        <Header title="考试试卷" showBack={false} />

        <PageContainer width="narrow">
          <PageHeader
            title={t('exams.title', '考试试卷')}
            subtitle={t('exams.subtitle', '按年级练习，巩固所学')}
            icon={<ListChecks />}
            count={t('exams.count', '共 ' + practiceExams.length + ' 套')}
          />
          {isLoading ? (
            <ExamRunnerSkeleton />
          ) : (
          <div className="space-y-3">
          {Object.entries(groupedExams).map(([level, papers]) => (
            <div key={level} className="mb-4">
              {/* Level Header */}
              <Button
                onClick={() => toggleLevel(level)}
                variant="ghost"
                className="!w-full !h-auto !p-4 !rounded-2xl !bg-white !text-gray-800 dark:!bg-gray-800 dark:!text-gray-100 shadow-sm border border-gray-100 dark:border-gray-700 mb-2 flex items-center justify-between"
                aria-expanded={expandedLevels.includes(level)}
                aria-label={t('exams.toggleLevel', '展开或收起年级')}
              >
                <span className="flex items-center space-x-3">
                  <BookOpen className="w-5 h-5 text-indigo-600 dark:text-indigo-400" />
                  <span className="font-semibold">{levelNames[level]}</span>
                  <span className="text-sm text-gray-500 dark:text-gray-400">({papers.length}{t('exams.papersUnit', '套试卷')})</span>
                </span>
                {expandedLevels.includes(level) ? (
                  <ChevronDown className="w-5 h-5 text-gray-500 dark:text-gray-400" />
                ) : (
                  <ChevronRight className="w-5 h-5 text-gray-500 dark:text-gray-400" />
                )}
              </Button>

              {/* Papers List */}
              {expandedLevels.includes(level) && (
                <div className="space-y-2 pl-4">
                  {papers.map((paper) => (
                    <Button
                      key={paper.id}
                      onClick={() => startExam(paper)}
                      variant="outline"
                      className="!w-full !h-auto !p-4 !rounded-2xl !text-left flex-col !items-start"
                    >
                      <span className="font-medium text-gray-800 dark:text-gray-100">{paper.titleZh}</span>
                      <span className="text-sm text-gray-500 dark:text-gray-400 mt-1">
                        {paper.questions.length} {t('exams.questionsUnit', '道题')}
                      </span>
                    </Button>
                  ))}
                </div>
              )}
            </div>
          ))}
          </div>
          )}
        </PageContainer>

      </div>
    );
  }

  // Render exam playing / result
  if (!currentPaper) return null;

  const currentQuestion = currentPaper.questions[currentIndex];

  // Playing state
  if (examState === 'playing') {
    return (
      <div className="min-h-screen bg-gray-50">
        <Header
          title={`${currentIndex + 1}/${currentPaper.questions.length}`}
          showBack
          onBack={handleBackToList}
        />

        <PageContainer width="narrow">
          <PageHeader
            title={currentPaper.titleZh}
            subtitle={`${currentIndex + 1} / ${currentPaper.questions.length}`}
            icon={<ListChecks />}
          />
          {/* Progress bar */}
          <div className="mb-6">
            <div className="w-full bg-gray-200 rounded-full h-2">
              <div
                className="bg-indigo-600 h-2 rounded-full transition-all duration-300"
                style={{ width: `${((currentIndex + 1) / currentPaper.questions.length) * 100}%` }}
              />
            </div>
          </div>

          {/* Question Card */}
          <div className="bg-white rounded-2xl p-6 shadow-sm border border-gray-100 mb-6">
            <div className="text-center mb-4">
              <div className="text-xl font-bold text-gray-800 mb-2">{currentQuestion.questionZh}</div>
              <div className="text-sm text-gray-500">{currentQuestion.question}</div>
            </div>

            {/* Audio button */}
            <div className="flex justify-center mb-4">
              <Button
                onClick={playQuestionAudio}
                variant="soft"
                className="!rounded-full !px-3"
                aria-label={t('exams.playAudio', '播放朗读')}
                title={t('exams.playAudio', '播放朗读')}
              >
                <Volume2 className="w-6 h-6" />
              </Button>
            </div>
          </div>

          {/* Options */}
          <div className="space-y-3">
            {currentQuestion.options.map((option, index) => {
              const isSelected = selectedIndex === index;
              const isCorrect = index === currentQuestion.correctAnswer;

              let buttonClass = '!w-full !h-auto !p-4 !rounded-2xl !text-left !font-medium border-2 ';
              if (!isAnswered) {
                buttonClass += isSelected
                  ? '!border-indigo-500 !bg-indigo-50 !text-indigo-700'
                  : '!border-gray-200 hover:!border-indigo-300 !bg-white';
              } else {
                if (isCorrect) {
                  buttonClass += '!border-green-500 !bg-green-50 !text-green-700';
                } else if (isSelected && !isCorrect) {
                  buttonClass += '!border-red-500 !bg-red-50 !text-red-700';
                } else {
                  buttonClass += '!border-gray-200 !bg-gray-50 !text-gray-500';
                }
              }

              return (
                <Button
                  key={option}
                  onClick={() => handleSelectAnswer(index)}
                  disabled={isAnswered}
                  variant="outline"
                  className={buttonClass}
                >
                  <div className="flex items-center space-x-3">
                    <span className="w-8 h-8 rounded-full bg-gray-200 flex items-center justify-center text-sm font-bold">
                      {String.fromCharCode(65 + index)}
                    </span>
                    <span>{option}</span>
                    {isAnswered && isCorrect && (
                      <CheckCircle className="w-5 h-5 ml-auto text-green-500" />
                    )}
                    {isAnswered && isSelected && !isCorrect && (
                      <XCircle className="w-5 h-5 ml-auto text-red-500" />
                    )}
                  </div>
                </Button>
              );
            })}
          </div>

          {/* Next button */}
          {isAnswered && (
            <Button
              onClick={handleNext}
              variant="primary"
              size="lg"
              fullWidth
              className="mt-6"
            >
              {currentIndex < currentPaper.questions.length - 1 ? t('exams.next', '下一题') : t('exams.viewResult', '查看结果')}
            </Button>
          )}
        </PageContainer>
      </div>
    );
  }

  // Result state
  if (examState === 'result') {
    const percentage = Math.round((correctCount / currentPaper.questions.length) * 100);

    return (
      <div className="min-h-screen bg-gray-50">
        <Header title="考试结果" showBack onBack={handleBackToList} />

        <PageContainer width="narrow">
          <PageHeader
            title={t('exams.result', '考试结果')}
            subtitle={currentPaper.titleZh}
            icon={<Trophy />}
          />
          {/* Score Card */}
          <div className="bg-white rounded-2xl p-6 shadow-sm border border-gray-100 text-center mb-6">
            <div className={`text-5xl font-bold mb-2 ${
              percentage >= 80 ? 'text-green-500' :
              percentage >= 60 ? 'text-yellow-500' : 'text-red-500'
            }`}>
              {correctCount}/{currentPaper.questions.length}
            </div>
            <div className="text-gray-500">正确率 {percentage}%</div>

            {/* Feedback */}
            <div className="mt-4" role="status" aria-live="polite">
              {percentage >= 80 && (
                <>
                  <Trophy className="w-8 h-8 mx-auto mb-2 text-amber-500" aria-hidden="true" />
                  <div className="text-green-600 dark:text-green-400 font-medium">{t('exams.great', '太棒了！继续保持！')}</div>
                </>
              )}
              {percentage >= 60 && percentage < 80 && (
                <>
                  <ThumbsUp className="w-8 h-8 mx-auto mb-2 text-indigo-500" aria-hidden="true" />
                  <div className="text-amber-600 dark:text-amber-400 font-medium">{t('exams.good', '不错哦！再接再厉！')}</div>
                </>
              )}
              {percentage < 60 && (
                <>
                  <BookOpen className="w-8 h-8 mx-auto mb-2 text-violet-500" aria-hidden="true" />
                  <div className="text-red-600 dark:text-red-400 font-medium">{t('exams.keepGoing', '需要加油！多练习！')}</div>
                </>
              )}
            </div>
          </div>

          {/* Wrong Answers */}
          {wrongAnswers.length > 0 && (
            <div className="bg-white rounded-2xl p-6 shadow-sm border border-gray-100 mb-6">
              <h3 className="text-lg font-semibold text-gray-800 mb-4">错题解析</h3>
              <div className="space-y-4">
                {wrongAnswers.map((wa, index) => (
                  <div key={wa.question.id ?? `${wa.question.question}-${index}`} className="border-b border-gray-100 pb-4 last:border-0 last:pb-0">
                    <div className="text-gray-800 font-medium mb-2">
                      {index + 1}. {wa.question.questionZh}
                    </div>
                    <div className="text-sm text-gray-600 mb-2">
                      题目：{wa.question.question}
                    </div>
                    <div className="flex items-center space-x-2 mb-2">
                      <span className="text-sm text-red-500">你的答案：{wa.question.options[wa.selectedIndex]}</span>
                    </div>
                    <div className="flex items-center space-x-2 mb-2">
                      <span className="text-sm text-green-600">正确答案：{wa.question.options[wa.correctIndex]}</span>
                    </div>
                    <div className="text-sm text-indigo-700 dark:text-indigo-200 bg-indigo-50 dark:bg-indigo-900/30 p-3 rounded-lg">
                      解析：{wa.question.explanation}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* Buttons */}
          <div className="space-y-3">
            <Button onClick={() => startExam(currentPaper)} variant="primary" size="lg" fullWidth>
              {t('exams.retry', '再测一次')}
            </Button>
            <Button onClick={handleBackToList} variant="outline" size="lg" fullWidth>
              {t('exams.backToList', '返回试卷列表')}
            </Button>
          </div>
        </PageContainer>

      </div>
    );
  }

  return null;
};

export default ExamsPage;