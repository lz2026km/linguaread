import React, { useEffect, useMemo, useRef, useState } from 'react';
import { useTranslation } from 'react-i18next';
import { Gamepad2, Volume2, CheckCircle, XCircle, RefreshCw, Star, Zap, Target, Brain, Flame, Trophy, Lightbulb } from 'lucide-react';
import Header from '../components/Header';
import PageContainer from '../components/ui/PageContainer';
import PageHeader from '../components/ui/PageHeader';
import Button from '../components/ui/Button';
import { shuffleArray } from '../utils/dedupe';

interface GameQuestion {
  word: string;
  options: string[];
  correctAnswer: string;
}

// 简单单词游戏题库
const gameQuestions: GameQuestion[] = [
  { word: 'apple', options: ['苹果', '香蕉', '橙子', '葡萄'], correctAnswer: '苹果' },
  { word: 'book', options: ['书', '笔', '桌子', '椅子'], correctAnswer: '书' },
  { word: 'cat', options: ['狗', '猫', '鸟', '鱼'], correctAnswer: '猫' },
  { word: 'dog', options: ['狗', '猫', '老鼠', '兔子'], correctAnswer: '狗' },
  { word: 'hello', options: ['再见', '你好', '谢谢', '对不起'], correctAnswer: '你好' },
  { word: 'water', options: ['火', '水', '土', '空气'], correctAnswer: '水' },
  { word: 'sun', options: ['月亮', '星星', '太阳', '云'], correctAnswer: '太阳' },
  { word: 'moon', options: ['月亮', '太阳', '星星', '天空'], correctAnswer: '月亮' },
  { word: 'tree', options: ['花', '草', '树', '叶子'], correctAnswer: '树' },
  { word: 'flower', options: ['树', '草', '花', '果实'], correctAnswer: '花' },
  { word: 'red', options: ['红色', '蓝色', '绿色', '黄色'], correctAnswer: '红色' },
  { word: 'blue', options: ['红色', '蓝色', '绿色', '黄色'], correctAnswer: '蓝色' },
  { word: 'happy', options: ['悲伤', '生气', '开心', '害怕'], correctAnswer: '开心' },
  { word: 'run', options: ['走', '跑', '跳', '飞'], correctAnswer: '跑' },
  { word: 'eat', options: ['喝', '吃', '说', '听'], correctAnswer: '吃' },
];

// 学习方法数据
const learningMethods = [
  {
    id: 'spelling' as GameType,
    title: '单词拼写游戏',
    description: '通过拼写单词来学习新词汇',
    icon: 'Gamepad2',
    color: 'bg-indigo-500',
  },
  {
    id: 'listening' as GameType,
    title: '听力训练',
    description: '听读并跟读单词和句子',
    icon: 'Volume2',
    color: 'bg-green-500',
  },
  {
    id: 'flashcard' as GameType,
    title: '记忆卡片',
    description: '使用闪卡记忆单词',
    icon: 'Star',
    color: 'bg-yellow-500',
  },
  {
    id: 'reaction' as GameType,
    title: '快速反应',
    description: '快速识别单词含义',
    icon: 'Zap',
    color: 'bg-violet-500',
  },
  {
    id: 'target' as GameType,
    title: '精准目标',
    description: '选择正确的翻译',
    icon: 'Target',
    color: 'bg-red-500',
  },
  {
    id: 'brain' as GameType,
    title: '思维训练',
    description: '综合英语思维训练',
    icon: 'Brain',
    color: 'bg-indigo-500',
  },
];

type GameType = 'spelling' | 'listening' | 'flashcard' | 'reaction' | 'target' | 'brain';

const WordGamePage: React.FC = () => {
  const { t } = useTranslation();
  const [selectedGame, setSelectedGame] = useState<GameType | null>(null);
  const [currentQuestion, setCurrentQuestion] = useState(0);
  const [score, setScore] = useState(0);
  const [showResult, setShowResult] = useState(false);
  const [gameStarted, setGameStarted] = useState(false);
  const [selectedAnswer, setSelectedAnswer] = useState<string | null>(null);
  const [streak, setStreak] = useState(0);
  // 下一题的延迟切换：卸载/重开时取消。
  const nextQuestionTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null);
  useEffect(() => () => {
    if (nextQuestionTimerRef.current) clearTimeout(nextQuestionTimerRef.current);
  }, []);

  // 开始游戏
  const startGame = (gameType: GameType) => {
    setSelectedGame(gameType);
    setCurrentQuestion(0);
    setScore(0);
    setShowResult(false);
    setGameStarted(true);
    setStreak(0);
    setSelectedAnswer(null);
  };

  // 选择答案
  const handleAnswer = (answer: string) => {
    if (showResult) return;

    setSelectedAnswer(answer);
    const question = gameQuestions[currentQuestion];

    if (answer === question.correctAnswer) {
      setScore((prev) => prev + 10);
      setStreak((prev) => prev + 1);
    } else {
      setStreak(0);
    }

    setShowResult(true);

    // 延迟进入下一题
    if (nextQuestionTimerRef.current) clearTimeout(nextQuestionTimerRef.current);
    nextQuestionTimerRef.current = setTimeout(() => {
      nextQuestionTimerRef.current = null;
      if (currentQuestion < gameQuestions.length - 1) {
        setCurrentQuestion(currentQuestion + 1);
        setShowResult(false);
        setSelectedAnswer(null);
      } else {
        // 游戏结束
        setGameStarted(false);
      }
    }, 1000);
  };

  // 重新开始
  const restartGame = () => {
    setGameStarted(false);
    setSelectedGame(null);
    setCurrentQuestion(0);
    setScore(0);
    setShowResult(false);
    setStreak(0);
    setSelectedAnswer(null);
  };

  const getIconComponent = (iconName: string) => {
    switch (iconName) {
      case 'Gamepad2': return <Gamepad2 className="w-8 h-8" />;
      case 'Volume2': return <Volume2 className="w-8 h-8" />;
      case 'Star': return <Star className="w-8 h-8" />;
      case 'Zap': return <Zap className="w-8 h-8" />;
      case 'Target': return <Target className="w-8 h-8" />;
      case 'Brain': return <Brain className="w-8 h-8" />;
      default: return <Gamepad2 className="w-8 h-8" />;
    }
  };

  // 选项只在题目变化时打乱一次；否则每次选择答案后的重渲染都会重排选项。
  const currentQuestionData = gameStarted && selectedGame ? gameQuestions[currentQuestion] : null;
  const shuffledOptions = useMemo(
    () => (currentQuestionData ? shuffleArray(currentQuestionData.options) : []),
    [currentQuestionData]
  );

  // 渲染游戏界面
  if (gameStarted && selectedGame && currentQuestionData) {
    const question = currentQuestionData;

    return (
      <div className="min-h-screen bg-gradient-to-b from-indigo-50/50 to-white">
        <Header title={t('wordGame.title', '单词小游戏')} />

        <PageContainer width="default">
          <PageHeader
            title={t('wordGame.title', '单词小游戏')}
            subtitle={t('wordGame.progressSubtitle', '边玩边学，轻松掌握单词')}
            icon={<Gamepad2 className="w-5 h-5" />}
            actions={<span className="rounded-full bg-indigo-50 dark:bg-indigo-900/30 text-indigo-600 dark:text-indigo-400 px-3 py-1 text-xs font-medium">{t('wordGame.score', '得分')} {score}</span>}
          />
          {/* 游戏进度 */}
          <div className="bg-white dark:bg-gray-800 rounded-control p-4 mb-4 shadow-e1 border border-transparent dark:border-gray-700">
            <div className="flex justify-between items-center mb-2">
              <span className="text-sm text-gray-600">题目 {currentQuestion + 1}/{gameQuestions.length}</span>
              <span className="text-sm text-gray-600">得分: {score}</span>
            </div>
            <div className="w-full bg-gray-200 rounded-full h-2">
              <div
                className="bg-indigo-600 h-2 rounded-full transition-all"
                style={{ width: `${((currentQuestion + 1) / gameQuestions.length) * 100}%` }}
              />
            </div>
            {streak > 1 && (
              <div className="mt-2 text-center">
                <span className="inline-flex items-center gap-1 text-sm text-orange-500 font-medium"><Flame className="w-4 h-4 fill-current" /> {t('wordGame.streak', '连击')}: {streak}</span>
              </div>
            )}
          </div>

          {/* 单词显示 */}
          <div className="bg-white dark:bg-gray-800 rounded-control p-8 mb-4 shadow-e1 text-center border border-transparent dark:border-gray-700">
            <h2 className="text-3xl font-bold text-indigo-600 mb-2">{question.word}</h2>
            <p className="text-text-muted">请选择正确的中文翻译</p>
          </div>

          {/* 选项 */}
          <div className="grid grid-cols-2 gap-3">
            {shuffledOptions.map((option) => {
              let buttonClass = 'bg-white dark:bg-gray-800 hover:bg-indigo-50 dark:hover:bg-gray-700 border-gray-200 dark:border-gray-600 text-gray-800 dark:text-gray-100';

              if (showResult) {
                if (option === question.correctAnswer) {
                  buttonClass = 'bg-green-100 border-green-500';
                } else if (option === selectedAnswer && option !== question.correctAnswer) {
                  buttonClass = 'bg-red-100 border-red-500';
                }
              }

              return (
                <Button variant="outline"
                  key={option}
                  onClick={() => handleAnswer(option)}
                  disabled={showResult}
                  className={`p-4 rounded-control border-2 transition-all text-lg font-medium ${buttonClass} ${
                    showResult ? 'cursor-default' : 'hover:border-indigo-500 hover:shadow-md'
                  }`}
                >
                  {option}
                  {showResult && option === question.correctAnswer && (
                    <CheckCircle className="inline-block ml-2 w-5 h-5 text-green-500" />
                  )}
                  {showResult && option === selectedAnswer && option !== question.correctAnswer && (
                    <XCircle className="inline-block ml-2 w-5 h-5 text-red-500" />
                  )}
                </Button>
              );
            })}
          </div>

          {/* 重新开始按钮 */}
          <Button variant="ghost"
            onClick={restartGame}
            className="w-full mt-6 py-3 bg-gray-100 text-gray-600 rounded-control hover:bg-gray-200 flex items-center justify-center gap-2"
          >
            <RefreshCw className="w-5 h-5" />
            重新开始
          </Button>
        </PageContainer>
      </div>
    );
  }

  // 游戏结果界面
  if (!gameStarted && selectedGame && score > 0) {
    return (
      <div className="min-h-screen bg-gradient-to-b from-indigo-50/50 to-white">
        <Header title={t('wordGame.resultTitle', '游戏结束')} />

        <PageContainer width="default">
          <PageHeader
            title={t('wordGame.resultTitle', '游戏结束')}
            subtitle={t('wordGame.resultSubtitle', '每一次挑战都让你更进一步')}
            icon={<Trophy className="w-5 h-5" />}
          />
          <div className="bg-white dark:bg-gray-800 rounded-card p-8 shadow-e1 text-center">
            <Trophy className="w-14 h-14 mx-auto mb-4 text-amber-500" />
            <div className="text-5xl font-bold text-indigo-600 mb-2">{score}</div>
            <p className="text-text-muted mb-6">最终得分</p>

            <div className="flex justify-center gap-4 mb-6">
              <div className="text-center">
                <div className="text-2xl font-bold text-green-500">{Math.round((score / (gameQuestions.length * 10)) * 100)}%</div>
                <div className="text-sm text-text-muted">正确率</div>
              </div>
              <div className="text-center">
                <div className="text-2xl font-bold text-orange-500">{streak}</div>
                <div className="text-sm text-text-muted">最高连击</div>
              </div>
            </div>

            <Button variant="ghost"
              onClick={() => startGame(selectedGame)}
              size="lg"
              fullWidth
              icon={<RefreshCw className="w-5 h-5" />}
            >
              {t('wordGame.playAgain', '再玩一次')}
            </Button>

            <Button onClick={restartGame} variant="outline" size="lg" fullWidth className="mt-3">
              {t('wordGame.backToList', '返回游戏列表')}
            </Button>
          </div>
        </PageContainer>
      </div>
    );
  }

  // 游戏选择界面
  return (
    <div className="min-h-screen bg-gradient-to-b from-indigo-50/50 to-white">
      <Header title={t('wordGame.title', '单词小游戏')} />

      <PageContainer width="wide">
        <PageHeader
          title={t('wordGame.title', '单词小游戏')}
          subtitle={t('wordGame.subtitle', '选择你喜欢的小游戏，在快乐中学习英语')}
          icon={<Gamepad2 className="w-5 h-5" />}
        />

        {/* 游戏列表 */}
        <div className="grid grid-cols-2 md:grid-cols-3 xl:grid-cols-6 gap-3 xl:gap-4">
          {learningMethods.map((method) => (
            <Button variant="outline"
              key={method.id}
              onClick={() => startGame(method.id)}
              className="bg-white dark:bg-gray-800 rounded-control p-4 shadow-e1 border border-gray-100 dark:border-gray-700 hover:border-indigo-300 hover:shadow-md transition-all text-left"
            >
              <div className={`w-12 h-12 ${method.color} rounded-lg flex items-center justify-center text-white mb-3`}>
                {getIconComponent(method.icon)}
              </div>
              <h3 className="font-semibold text-gray-800 mb-1">{method.title}</h3>
              <p className="text-xs text-text-muted">{method.description}</p>
            </Button>
          ))}
        </div>

        {/* 学习技巧 */}
        <div className="mt-6 bg-gradient-to-r from-indigo-500 to-violet-600 rounded-card p-4 text-white shadow-e1">
          <h3 className="font-semibold mb-2 flex items-center gap-1.5"><Lightbulb className="w-4 h-4" />{t('wordGame.tips', '学习小贴士')}</h3>
          <ul className="text-sm space-y-1 opacity-90">
            <li>• 每天坚持学习10个新单词</li>
            <li>• 复习比学习新单词更重要</li>
            <li>• 使用联想记忆法效果更好</li>
            <li>• 把单词应用到实际句子中</li>
          </ul>
        </div>
      </PageContainer>
    </div>
  );
};

export default WordGamePage;
