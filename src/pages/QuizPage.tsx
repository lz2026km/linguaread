import React, { useState, useEffect, useRef } from 'react';
import { useTranslation } from 'react-i18next';
import { Play, CheckCircle, XCircle, History, Volume2, ThumbsUp, Smile, Dumbbell, ClipboardList, RotateCcw, Home, ListChecks } from 'lucide-react';
import Header from '../components/Header';
import PageContainer from '../components/ui/PageContainer';
import PageHeader from '../components/ui/PageHeader';
import EmptyState from '../components/ui/EmptyState';
import QuizSkeleton from '../components/skeletons/QuizSkeleton';
import { QuizQuestion, QuizHistory, WrongWord } from '../types';
import { useApp } from '../context/useApp';
import { useLazyCorpus } from '../hooks/useLazyCorpus';
import { CorpusErrorState, CorpusSkeleton } from './_CorpusState';
import { useSpeechSynthesis } from '../hooks/useSpeechSynthesis';
import { addWrongWord, getVoiceSettings } from '../utils/storage';
import { addXp } from '../services/gamification/xp';
import { addNotification } from '../services/notifications';
import Button from '../components/ui/Button';
import { useSearchParams } from 'react-router-dom';
import { useToast } from '../components/ui/useToast';
import { shuffleArray } from '../utils/dedupe';
import {
  pickAdaptiveQuizQuestion,
  submitAdaptiveQuizAnswer,
  toQuizDifficulty,
  getAdaptiveQuizSummary,
  setQuizBankSize,
  type AdaptiveQuizCandidate,
} from '../services/adaptiveQuizIntegration';

type QuizState = 'setup' | 'playing' | 'result';

/** Optional metadata attached to quiz items at runtime (see data/quizExplanations.ts). */
interface QuizQuestionExtras {
  definition?: string;
  definitionZh?: string;
  example?: string;
  exampleZh?: string;
  explanation?: string;
  explanationZh?: string;
}

function firstNonEmptyText(...values: Array<string | undefined>): string | undefined {
  for (const value of values) {
    if (typeof value === 'string' && value.trim()) return value.trim();
  }
  return undefined;
}

/**
 * Convert a wrong quiz answer into a wrong-book entry.
 * Vocabulary, cloze, matching and translation quiz items all ask the learner to
 * understand the prompt word, so they are stored as `meaning` wrong answers;
 * the retry engine can then rebuild word→answer multiple-choice questions.
 */
function buildQuizWrongWord(
  question: QuizQuestion,
  selectedAnswer: string,
): Omit<WrongWord, 'id' | 'createdAt' | 'reviewCount'> | null {
  const word = String(question.word ?? '').trim();
  const correctAnswer = String(question.correctAnswer ?? '').trim();
  const wrongAnswer = String(selectedAnswer ?? '').trim();
  if (!word || !correctAnswer || !wrongAnswer) return null;

  const meta = question as QuizQuestion & QuizQuestionExtras;
  // Prefer the Chinese-first fields when both languages exist.
  const definition = firstNonEmptyText(meta.definitionZh, meta.definition);
  const exampleSentence = firstNonEmptyText(meta.example, meta.exampleZh);
  const explanation = firstNonEmptyText(meta.explanationZh, meta.explanation);

  return {
    word,
    wrongType: 'meaning',
    wrongAnswer,
    correctAnswer,
    mastered: false,
    ...(definition ? { definition } : {}),
    ...(exampleSentence ? { exampleSentence } : {}),
    ...(explanation ? { explanation } : {}),
  };
}

const QuizPage: React.FC = () => {
  const { t } = useTranslation();
  const { quizHistory, addToQuizHistory } = useApp();
  const { speak, isSpeaking } = useSpeechSynthesis();
  const { toast } = useToast();
  const [searchParams] = useSearchParams();
  // Deep links from the library / search use /quiz?id=<contentId>.
  const sourceId = searchParams.get('id');

  const [quizState, setQuizState] = useState<QuizState>('setup');
  const [questionCount, setQuestionCount] = useState(20);
  const [level, setLevel] = useState(() => {
    const fromLink = searchParams.get('id');
    return ['all', 'elementary', 'junior', 'senior'].includes(fromLink || '') ? fromLink! : 'all';
  });
  const [questions, setQuestions] = useState<QuizQuestion[]>([]);
  const [currentIndex, setCurrentIndex] = useState(0);
  const [selectedAnswer, setSelectedAnswer] = useState<string | null>(null);
  const [isAnswered, setIsAnswered] = useState(false);
  const [correctCount, setCorrectCount] = useState(0);
  const [wrongWords, setWrongWords] = useState<string[]>([]);
  const [showHistory, setShowHistory] = useState(false);
  const [shuffledOptions, setShuffledOptions] = useState<string[]>([]);
  const [adaptiveCandidate, setAdaptiveCandidate] = useState<AdaptiveQuizCandidate | null>(null);
  // ~1.9 MB question bank: only needed once the user starts a quiz.
  const { data: quizModule, loading, error, retry } = useLazyCorpus(
    'quiz',
    () => import('../data/quiz'),
  );
  const questionStartedAtRef = useRef<number>(Date.now());
  const audioTimerRef = useRef<number | null>(null);
  // Wrong-book dedupe guard for the current quiz attempt: the same wrong word is
  // recorded at most once per attempt (across attempts addWrongWord dedupes by
  // word + wrongType and updates the existing entry instead of adding a new one).
  const recordedWrongKeysRef = useRef<Set<string>>(new Set());
  const adaptiveSummary = getAdaptiveQuizSummary();

  useEffect(() => {
    return () => {
      if (audioTimerRef.current) window.clearTimeout(audioTimerRef.current);
    };
  }, []);

  // Register the bank size once the lazy quiz corpus is available, so the
  // adaptive bridge never has to import the ~1.9 MB bank eagerly.
  useEffect(() => {
    if (quizModule?.quizQuestions) setQuizBankSize(quizModule.quizQuestions.length);
  }, [quizModule]);

  const scheduleSpeak = (word: string, delay: number) => {
    if (audioTimerRef.current) window.clearTimeout(audioTimerRef.current);
    audioTimerRef.current = window.setTimeout(() => speak(word), delay);
  };

  // 开始测试
  const startQuiz = () => {
    if (!quizModule) return;
    const quizQuestions = quizModule.getRandomQuestions(questionCount, level);
    setQuestions(quizQuestions);
    setCurrentIndex(0);
    setSelectedAnswer(null);
    setIsAnswered(false);
    setCorrectCount(0);
    setWrongWords([]);
    recordedWrongKeysRef.current = new Set();
    setQuizState('playing');
    // 自适应选题：记录当前应练习的技能/难度，答题后回写掌握度。
    setAdaptiveCandidate(pickAdaptiveQuizQuestion());
    questionStartedAtRef.current = Date.now();

    if (quizQuestions.length > 0) {
      setShuffledOptions(shuffleArray(quizQuestions[0].options));
    }

    const settings = getVoiceSettings();
    if (settings.autoPlayInQuiz && quizQuestions.length > 0) {
      scheduleSpeak(quizQuestions[0].word, 500);
    }
  };

  // 播放单词读音
  const playWordAudio = () => {
    if (currentQuestion) speak(currentQuestion.word);
  };

  // 当题目变化时，重新打乱选项（只执行一次）
  useEffect(() => {
    if (questions.length > 0 && currentIndex < questions.length) {
      setShuffledOptions(shuffleArray(questions[currentIndex].options));
    }
  }, [currentIndex, questions]);

  // 将答错的题目写入错题本（重练模式使用）
  const recordWrongWordInBook = (question: QuizQuestion, selectedAnswer: string) => {
    const entry = buildQuizWrongWord(question, selectedAnswer);
    if (!entry) return;
    const dedupeKey = `${entry.word}::${entry.wrongType}`;
    if (recordedWrongKeysRef.current.has(dedupeKey)) return;
    recordedWrongKeysRef.current.add(dedupeKey);
    try {
      addWrongWord(entry);
    } catch (error) {
      console.warn('[QuizPage] Could not save wrong word to wrong book:', error);
    }
  };

  // 选择答案
  const handleSelectAnswer = (answer: string) => {
    if (isAnswered) return;
    setSelectedAnswer(answer);
    setIsAnswered(true);
    const currentQuestion = questions[currentIndex];
    const isCorrect = answer === currentQuestion.correctAnswer;
    if (isCorrect) {
      setCorrectCount(prev => prev + 1);
    } else {
      setWrongWords(prev => [...prev, currentQuestion.word]);
      recordWrongWordInBook(currentQuestion, answer);
    }
    try {
      const elapsedMs = Date.now() - questionStartedAtRef.current;
      submitAdaptiveQuizAnswer(adaptiveCandidate?.skillId, isCorrect, elapsedMs);
      // 根据最新掌握度挑选下一题的练习目标（不改变题库，仅用于回写与提示）。
      setAdaptiveCandidate(pickAdaptiveQuizQuestion());
    } catch (error) {
      console.warn('[QuizPage] Adaptive quiz update skipped:', error);
    }
  };

  // 下一题
  const handleNext = () => {
    if (currentIndex < questions.length - 1) {
      const nextIndex = currentIndex + 1;
      setCurrentIndex(nextIndex);
      setSelectedAnswer(null);
      setIsAnswered(false);
      questionStartedAtRef.current = Date.now();
      const settings = getVoiceSettings();
      if (settings.autoPlayInQuiz) {
        scheduleSpeak(questions[nextIndex].word, 300);
      }
    } else {
      // `correctCount` was already updated when the final question was answered,
      // so adding the last answer again would double-count it in history/XP.
      const finalCorrect = correctCount;
      const history: QuizHistory = {
        id: Date.now().toString(),
        date: new Date().toISOString(),
        totalQuestions: questions.length,
        correctAnswers: finalCorrect,
        wrongWords: wrongWords,
      };
      addToQuizHistory(history);
      try {
        const percentage = questions.length > 0 ? Math.round((finalCorrect / questions.length) * 100) : 0;
        let gained = addXp('completeQuiz').gained;
        if (percentage === 100) gained += addXp('perfectQuiz').gained;
        addNotification({
          type: 'achievement',
          title: t('quiz.completeTitle', '测试完成'),
          message: t('quiz.completeMsg', '本次正确率 {{p}}%，获得 {{xp}} XP', { p: percentage, xp: gained }),
        });
      } catch (error) {
        console.error('[QuizPage] Could not award XP or notify:', error);
        toast({
          description: t('quiz.rewardFailed', '测试已完成，但经验值/通知记录失败'),
          variant: 'warning',
        });
      }
      setQuizState('result');
    }
  };

  const handleRestart = () => {
    setQuizState('setup');
    setShowHistory(false);
  };

  const currentQuestion = questions[currentIndex];

  // 渲染设置页面
  if (quizState === 'setup') {
    return (
      <div className="min-h-screen bg-gray-50 dark:bg-gray-900">
        <Header title={t('quiz.title', '单词测试')} />
        <PageContainer width="default">
          <PageHeader
            title={showHistory ? t('quiz.history', '测试历史') : t('quiz.title', '单词测试')}
            subtitle={t('quiz.subtitle', '科学测评，精准定位薄弱词汇')}
            icon={showHistory ? <History className="w-5 h-5" /> : <Dumbbell className="w-5 h-5" />}
            actions={showHistory ? (
              <Button variant="soft" size="sm" onClick={() => setShowHistory(false)}>{t('common.back', '返回')}</Button>
            ) : quizHistory.length > 0 ? (
              <Button variant="outline" size="sm" icon={<History className="w-4 h-4" />} onClick={() => setShowHistory(true)}>{t('quiz.viewHistory', '历史记录')}</Button>
            ) : undefined}
          />

          {showHistory ? (
            quizHistory.length > 0 ? (
              <div className="space-y-3">
                {quizHistory.map((history) => (
                  <div key={history.id} className="bg-white dark:bg-gray-800 rounded-card p-4 shadow-e1 border border-gray-100 dark:border-gray-700 transition-shadow hover:shadow-md">
                    <div className="flex items-center justify-between mb-2">
                      <span className="text-sm text-text-muted">{new Date(history.date).toLocaleDateString('zh-CN')}</span>
                      <span className={`px-2 py-1 rounded-full text-xs font-medium ${
                        history.correctAnswers / history.totalQuestions >= 0.8 ? 'bg-green-100 text-green-700 dark:bg-green-900/30 dark:text-green-400'
                          : history.correctAnswers / history.totalQuestions >= 0.6 ? 'bg-amber-100 text-amber-700 dark:bg-amber-900/30 dark:text-amber-400'
                            : 'bg-red-100 text-red-700 dark:bg-red-900/30 dark:text-red-400'
                      }`}>
                        {history.correctAnswers}/{history.totalQuestions}
                      </span>
                    </div>
                    <div className="w-full bg-gray-200 dark:bg-gray-700 rounded-full h-2">
                      <div className="bg-indigo-600 h-2 rounded-full transition-all duration-500" style={{ width: `${(history.correctAnswers / history.totalQuestions) * 100}%` }} />
                    </div>
                  </div>
                ))}
              </div>
            ) : (
              <EmptyState
                icon={<ClipboardList className="w-12 h-12" />}
                title={t('quiz.emptyHistory', '暂无测试记录')}
                description={t('quiz.emptyHistoryDesc', '开始测试来查看您的历史记录')}
                action={{ label: t('quiz.backToSetup', '返回设置'), onClick: () => setShowHistory(false) }}
              />
            )
          ) : (
            <div className="bg-white dark:bg-gray-800 rounded-card p-6 shadow-e1 border border-gray-100 dark:border-gray-700 mb-6">
              <h2 className="text-xl font-bold text-gray-800 dark:text-gray-100 mb-6 text-center">{t('quiz.startTitle', '开始测试')}</h2>

              {/* 选择题数 */}
              <div className="mb-6">
                <label className="block text-sm font-medium text-gray-700 dark:text-text-muted mb-3">{t('quiz.countLabel', '选择题目数量')}</label>
                <div className="grid grid-cols-3 xl:grid-cols-4 gap-3">
                  {[20, 50, 100].map((count) => (
                    <Button
                      key={count}
                      onClick={() => setQuestionCount(count)}
                      variant={questionCount === count ? 'soft' : 'outline'}
                      className={`flex-col h-auto py-4 border-2 transition-all ${questionCount === count ? '!border-indigo-500' : 'border-transparent hover:border-gray-300'}`}
                    >
                      <span className="text-2xl font-bold xl:text-3xl">{count}</span>
                      <span className="text-xs text-text-muted">{t('quiz.questionsUnit', '道题')}</span>
                    </Button>
                  ))}
                </div>
              </div>

              {sourceId && (
                <p role="status" className="mb-4 rounded-lg bg-indigo-50 dark:bg-indigo-500/10 p-3 text-xs text-indigo-700 dark:text-indigo-300">
                  {t('quiz.sourceNote', '来源：{{id}}（来源不会改变题库，可在下方选择难度）', { id: sourceId })}
                </p>
              )}

              <p className="mb-4 rounded-lg bg-emerald-50 dark:bg-emerald-500/10 p-3 text-xs text-emerald-700 dark:text-emerald-300" role="status">
                {t('quiz.adaptiveInfo', '自适应练习：题库共 {{n}} 题，答题后会自动调整下一次的目标难度。', { n: adaptiveSummary.bankSize })}
                {adaptiveCandidate && (
                  <> {t('quiz.adaptiveTarget', '当前目标：{{difficulty}}', {
                    difficulty: t(`quiz.difficulty.${toQuizDifficulty(adaptiveCandidate.difficulty)}`, toQuizDifficulty(adaptiveCandidate.difficulty)),
                  })}</>
                )}
              </p>

              {/* 选择难度 */}
              <div className="mb-8">
                <label className="block text-sm font-medium text-gray-700 dark:text-text-muted mb-3">{t('quiz.levelLabel', '选择难度')}</label>
                <div className="grid grid-cols-2 xl:grid-cols-3 md:grid-cols-4 gap-2">
                  {[
                    { id: 'all', name: t('quiz.levelAll', '全部') },
                    { id: 'elementary', name: t('quiz.levelElementary', '小学') },
                    { id: 'junior', name: t('quiz.levelJunior', '初中') },
                    { id: 'senior', name: t('quiz.levelSenior', '高中') },
                  ].map((l) => (
                    <Button key={l.id} onClick={() => setLevel(l.id)} variant={level === l.id ? 'primary' : 'outline'} size="sm" className="transition-all">{l.name}</Button>
                  ))}
                </div>
              </div>

              {error ? (
                <CorpusErrorState error={error} onRetry={retry} label="题库" />
              ) : loading ? (
                <CorpusSkeleton label="题库" rows={2} />
              ) : (
                <Button variant="ghost" onClick={startQuiz} size="lg" fullWidth disabled={!quizModule} icon={<Play className="w-5 h-5" />} className="bg-gradient-to-r from-indigo-600 to-violet-600 hover:from-indigo-700 hover:to-violet-700 hover:shadow-lg">
                  {t('quiz.start', '开始测试')}
                </Button>
              )}
            </div>
          )}
        </PageContainer>
      </div>
    );
  }

  // 渲染测试页面
  if (quizState === 'playing') {
    return (
      <div className="min-h-screen bg-gray-50 dark:bg-gray-900">
        <Header showBack title={`${currentIndex + 1}/${questions.length}`} onBack={handleRestart} />
        <PageContainer width="default">
          {!currentQuestion ? <QuizSkeleton /> : (
            <>
              <PageHeader
                title={`${currentIndex + 1}/${questions.length}`}
                subtitle={t('quiz.progressSubtitle', '选择最符合的答案')}
                icon={<ListChecks className="w-5 h-5" />}
              />
              {adaptiveCandidate && (
                <p className="mb-4 text-center text-xs text-emerald-600 dark:text-emerald-400" role="status">
                  {t('quiz.adaptiveTarget', '当前目标：{{difficulty}}', {
                    difficulty: t(`quiz.difficulty.${toQuizDifficulty(adaptiveCandidate.difficulty)}`, toQuizDifficulty(adaptiveCandidate.difficulty)),
                  })}
                </p>
              )}
              {/* 进度条 */}
              <div className="mb-6">
                <div className="w-full bg-gray-200 dark:bg-gray-700 rounded-full h-2">
                  <div className="bg-indigo-600 h-2 rounded-full transition-all duration-300" style={{ width: `${((currentIndex + 1) / questions.length) * 100}%` }} />
                </div>
              </div>

              {/* 单词卡片 */}
              <div className="bg-white dark:bg-gray-800 rounded-card p-6 shadow-e1 border border-gray-100 dark:border-gray-700 mb-6">
                <div className="text-center">
                  <div className="text-4xl font-bold text-gray-800 dark:text-gray-100 mb-2">{currentQuestion.word}</div>
                  {currentQuestion.phonetic && <div className="text-lg text-text-muted">{currentQuestion.phonetic}</div>}
                </div>
                <div className="flex justify-center mt-4">
                  <Button
                    onClick={playWordAudio}
                    variant="soft"
                    size="lg"
                    className={`rounded-full !px-4 ${isSpeaking ? 'animate-pulse' : ''}`}
                    aria-label={t('quiz.playAudio', '播放读音')}
                    title={t('quiz.playAudio', '播放读音')}
                    icon={<Volume2 className="w-6 h-6" />}
                  />
                </div>
              </div>

              {/* 选项 */}
              <div className="space-y-3">
                {shuffledOptions.map((option, index) => {
                  const isSelected = selectedAnswer === option;
                  const isCorrect = option === currentQuestion.correctAnswer;
                  let optionClass = 'w-full justify-start h-auto min-h-14 p-4 border-2 transition-all ';
                  if (!isAnswered) {
                    optionClass += isSelected ? '!border-indigo-500 !bg-indigo-50 dark:!bg-indigo-900/30 !text-indigo-700' : '!border-gray-200 hover:!border-indigo-300 !bg-white dark:!bg-gray-800';
                  } else if (isCorrect) {
                    optionClass += '!border-green-500 !bg-green-50 dark:!bg-green-900/30 !text-green-700';
                  } else if (isSelected) {
                    optionClass += '!border-red-500 !bg-red-50 dark:!bg-red-900/30 !text-red-700';
                  } else {
                    optionClass += '!border-gray-200 !bg-gray-50 !text-text-muted';
                  }
                  return (
                    <Button key={option} onClick={() => handleSelectAnswer(option)} disabled={isAnswered} variant="outline" className={optionClass}>
                      <span className="w-8 h-8 rounded-full bg-gray-200 dark:bg-gray-700 flex items-center justify-center text-sm font-bold shrink-0">
                        {String.fromCharCode(65 + index)}
                      </span>
                      <span className="flex-1 text-left">{option}</span>
                      {isAnswered && isCorrect && <CheckCircle className="w-5 h-5 ml-auto text-green-500 shrink-0" />}
                      {isAnswered && isSelected && !isCorrect && <XCircle className="w-5 h-5 ml-auto text-red-500 shrink-0" />}
                    </Button>
                  );
                })}
              </div>

              {/* 下一题按钮 */}
              {isAnswered && (
                <Button variant="ghost" onClick={handleNext} size="lg" fullWidth className="mt-6">
                  {currentIndex < questions.length - 1 ? t('quiz.next', '下一题') : t('quiz.seeResult', '查看结果')}
                </Button>
              )}
            </>
          )}
        </PageContainer>
      </div>
    );
  }

  // 渲染结果页面
  if (quizState === 'result') {
    const score = correctCount;
    const percentage = Math.round((score / questions.length) * 100);

    return (
      <div className="min-h-screen bg-gray-50 dark:bg-gray-900">
        <Header title={t('quiz.resultTitle', '测试结果')} />
        <PageContainer width="default">
          <PageHeader
            title={t('quiz.resultTitle', '测试结果')}
            subtitle={t('quiz.resultSubtitle', '每一次测试都是进步的见证')}
            icon={<ListChecks className="w-5 h-5" />}
          />
          <div className="bg-white dark:bg-gray-800 rounded-card p-6 shadow-e1 border border-gray-100 dark:border-gray-700 text-center">
            {/* 分数 */}
            <div className="mb-6">
              <div className={`text-5xl font-bold mb-2 ${percentage >= 80 ? 'text-green-500' : percentage >= 60 ? 'text-amber-500' : 'text-red-500'}`}>
                {score}/{questions.length}
              </div>
              <div className="text-text-muted" aria-live="polite">{t('quiz.accuracy', '正确率')}{percentage}%</div>
            </div>

            {/* 评价 */}
            <div className="mb-8">
              {percentage >= 80 && (
                <><ThumbsUp className="w-8 h-8 mx-auto mb-2 text-green-500" /><div className="text-green-600 dark:text-green-400 font-medium">{t('quiz.praiseHigh', '太棒了！继续保持！')}</div></>
              )}
              {percentage >= 60 && percentage < 80 && (
                <><Smile className="w-8 h-8 mx-auto mb-2 text-amber-500" /><div className="text-amber-600 dark:text-amber-400 font-medium">{t('quiz.praiseMid', '不错哦！再接再厉！')}</div></>
              )}
              {percentage < 60 && (
                <><Dumbbell className="w-8 h-8 mx-auto mb-2 text-red-500" /><div className="text-red-600 dark:text-red-400 font-medium">{t('quiz.praiseLow', '需要加油！多背单词！')}</div></>
              )}
            </div>

            {/* 错词列表 */}
            {wrongWords.length > 0 && (
              <div className="mb-8 text-left">
                <h3 className="text-sm font-medium text-gray-700 dark:text-text-muted mb-3">{t('quiz.wrongWords', '错误单词')}：</h3>
                <div className="flex flex-wrap gap-2">
                  {wrongWords.map((word) => (
                    <span key={word} className="px-3 py-1 bg-red-100 dark:bg-red-900/30 text-red-700 dark:text-red-400 rounded-full text-sm">{word}</span>
                  ))}
                </div>
              </div>
            )}

            {/* 按钮 */}
            <div className="space-y-3">
              <Button variant="ghost" onClick={startQuiz} size="lg" fullWidth icon={<RotateCcw className="w-5 h-5" />}>{t('quiz.retest', '再测一次')}</Button>
              <Button onClick={handleRestart} size="lg" fullWidth variant="outline" icon={<Home className="w-5 h-5" />}>{t('quiz.backHome', '返回首页')}</Button>
            </div>
          </div>
        </PageContainer>
      </div>
    );
  }

  return null;
};

export default QuizPage;
