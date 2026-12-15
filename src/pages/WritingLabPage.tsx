import React, { useEffect, useMemo, useRef, useState } from 'react';
import { useTranslation } from 'react-i18next';
import {
  AlertTriangle,
  CheckCircle2,
  ArrowLeft,
  BarChart3,
  BookOpen,
  ChevronRight,
  FileText,
  Lightbulb,
  PenTool,
  X,
  Library,
  Search,
} from 'lucide-react';
import Header from '../components/Header';
import PageContainer from '../components/ui/PageContainer';
import PageHeader from '../components/ui/PageHeader';
import EmptyState from '../components/ui/EmptyState';
import Skeleton from '../components/skeletons/Skeleton';
import WritingFeedbackPanel from '../components/ui/WritingFeedbackPanel';
import { checkGrammar, getSuggestions } from '../services/writing/grammarChecker';
import { scoreWriting, type WritingScore } from '../services/ai/writingRubric';
import WritingFeedbackCard from '../components/ai/WritingFeedbackCard';
import Button from '../components/ui/Button';
import { useLazyCorpus } from '../hooks/useLazyCorpus';
import { CorpusErrorState, CorpusSkeleton } from './_CorpusState';
import type { WritingPrompt } from '../data/mega-writing-prompts';

type TabKey = 'practice' | 'prompts' | 'models' | 'mine';
type Difficulty = '初级' | '中级' | '高级';
type GrammarReport = ReturnType<typeof checkGrammar>;

const SEVERITY_STYLES: Record<'error' | 'warning' | 'info', string> = {
  error: 'bg-red-100 text-red-600 dark:bg-red-900/40 dark:text-red-300',
  warning: 'bg-amber-100 text-amber-600 dark:bg-amber-900/40 dark:text-amber-300',
  info: 'bg-indigo-100 text-indigo-600 dark:bg-indigo-900/40 dark:text-indigo-300',
};

const ISSUE_TYPE_LABELS: Record<string, string> = {
  spelling: '拼写',
  grammar: '语法',
  punctuation: '标点',
  style: '风格',
};

const CRITERIA: { key: 'grammar' | 'vocabulary' | 'coherence' | 'structure'; label: string }[] = [
  { key: 'grammar', label: '语法' },
  { key: 'vocabulary', label: '词汇' },
  { key: 'coherence', label: '连贯性' },
  { key: 'structure', label: '结构' },
];

interface WritingExercise {
  id: number;
  type: string;
  title: string;
  difficulty: Difficulty;
  wordRange: string;
  promptEn: string;
  promptZh: string;
}

interface ModelEssay {
  id: number;
  title: string;
  titleZh: string;
  level: string;
  wordCount: number;
  contentEn: string;
  contentZh: string;
}

const TAB_ITEMS: { key: TabKey; label: string; icon: React.FC<{ className?: string }> }[] = [
  { key: 'practice', label: '练习', icon: PenTool },
  { key: 'prompts', label: '题目库', icon: Library },
  { key: 'models', label: '范文', icon: BookOpen },
  { key: 'mine', label: '我的作文', icon: FileText },
];

const PROMPT_TYPE_LABELS: Record<string, string> = {
  'argumentative-essay': '议论文',
  'discussion-essay': '讨论文',
  'personal-narrative': '记叙文',
  'formal-report': '报告',
};

const promptToExercise = (prompt: WritingPrompt, index: number): WritingExercise => {
  const difficulty: Difficulty =
    prompt.level === 'B1' ? '初级' : prompt.level === 'B2' ? '中级' : '高级';
  const type =
    prompt.type === 'personal-narrative'
      ? '日记'
      : prompt.type === 'formal-report'
        ? '书信'
        : '命题作文';
  return {
    id: 1000 + index,
    type,
    title: prompt.title,
    difficulty,
    wordRange: String(prompt.wordLimit),
    promptEn: prompt.prompt,
    promptZh: prompt.promptZh,
  };
};

const TYPE_STYLES: Record<string, string> = {
  看图写话: 'bg-amber-100 text-amber-600 dark:bg-amber-900/40 dark:text-amber-300',
  命题作文: 'bg-indigo-100 text-indigo-600 dark:bg-indigo-900/40 dark:text-indigo-300',
  续写: 'bg-violet-100 text-violet-600 dark:bg-violet-900/40 dark:text-violet-300',
  日记: 'bg-green-100 text-green-600 dark:bg-green-900/40 dark:text-green-300',
  书信: 'bg-indigo-100 text-indigo-600 dark:bg-indigo-900/40 dark:text-indigo-300',
};

const DIFFICULTY_STYLES: Record<Difficulty, string> = {
  初级: 'bg-green-100 text-green-600 dark:bg-green-900/40 dark:text-green-300',
  中级: 'bg-amber-100 text-amber-600 dark:bg-amber-900/40 dark:text-amber-300',
  高级: 'bg-red-100 text-red-600 dark:bg-red-900/40 dark:text-red-300',
};

const EXERCISES: WritingExercise[] = [
  {
    id: 1,
    type: '看图写话',
    title: '我的一天',
    difficulty: '初级',
    wordRange: '80-100',
    promptEn: "Look at the picture of a student's daily routine. Write about his day from morning to night.",
    promptZh: '观察图片中学生的日常安排，按时间顺序描述他的一天。',
  },
  {
    id: 2,
    type: '命题作文',
    title: 'My Favorite Season',
    difficulty: '初级',
    wordRange: '100-120',
    promptEn: 'Write about your favorite season. Describe the weather, the activities and why you like it.',
    promptZh: '写一写你最喜欢的季节，描述天气、活动以及你喜欢它的原因。',
  },
  {
    id: 3,
    type: '续写',
    title: 'The Lost Dog',
    difficulty: '中级',
    wordRange: '120-150',
    promptEn: 'A little dog got lost in the park. Continue the story and give it a warm ending.',
    promptZh: '一只小狗在公园里走丢了，请续写这个故事，并给它一个温暖的结局。',
  },
  {
    id: 4,
    type: '日记',
    title: '一次难忘的旅行',
    difficulty: '初级',
    wordRange: '100-120',
    promptEn: 'Write a diary about a trip you will never forget.',
    promptZh: '用日记的形式记录一次让你难忘的旅行。',
  },
  {
    id: 5,
    type: '书信',
    title: '给笔友的一封信',
    difficulty: '中级',
    wordRange: '120-150',
    promptEn: 'Write a letter to your pen pal in another country. Introduce your city and ask about his or hers.',
    promptZh: '给你的外国笔友写一封信，介绍你所在的城市，并询问对方的情况。',
  },
  {
    id: 6,
    type: '命题作文',
    title: '科技改变了我的生活',
    difficulty: '高级',
    wordRange: '150-180',
    promptEn: 'How has technology changed your daily life? Give specific examples and share your opinion.',
    promptZh: '科技如何改变了你的日常生活？请举例说明并表达你的观点。',
  },
  {
    id: 7,
    type: '看图写话',
    title: '校园运动会',
    difficulty: '中级',
    wordRange: '100-120',
    promptEn: 'Look at the picture of a school sports meeting. Describe what the students are doing.',
    promptZh: '观察校园运动会的图片，描述同学们正在进行的活动。',
  },
  {
    id: 8,
    type: '命题作文',
    title: '保护环境，从我做起',
    difficulty: '高级',
    wordRange: '150-200',
    promptEn: 'What can students do to protect the environment? Write an essay with your suggestions.',
    promptZh: '学生可以为保护环境做些什么？写一篇文章提出你的建议。',
  },
  {
    id: 9,
    type: '续写',
    title: '未来的城市',
    difficulty: '中级',
    wordRange: '120-150',
    promptEn: 'Imagine the year 2100. Continue the story about a boy who wakes up in a future city.',
    promptZh: '想象 2100 年，续写一个男孩在未来城市中醒来的故事。',
  },
  {
    id: 10,
    type: '日记',
    title: '我的周末',
    difficulty: '初级',
    wordRange: '80-100',
    promptEn: 'Write a diary about last weekend. What did you do? How did you feel?',
    promptZh: '写一篇关于上周末的日记，记录你做了什么以及感受如何。',
  },
];

const MODEL_ESSAYS: ModelEssay[] = [
  {
    id: 1,
    title: 'The Power of Habit',
    titleZh: '习惯的力量',
    level: '中级',
    wordCount: 152,
    contentEn: `Everyone has habits, but few people realize how powerful they are. A good habit can change your life, while a bad one can slowly hold you back. I started reading for twenty minutes every night a year ago. At first, it felt difficult, and I wanted to give up. However, I told myself to keep going. After a month, reading became a natural part of my day. Now I have finished more than ten books, and my vocabulary has grown a lot. More importantly, I have learned to enjoy the process of learning itself. This experience taught me an important lesson: small actions, repeated every day, lead to big results. If you want to improve your English, start with a small habit. Thirty minutes of practice each day is enough. Choose a time that works for you and keep it every day. Stay patient, and you will be surprised by your progress.`,
    contentZh: `每个人都有习惯，但很少有人意识到习惯有多么强大。好习惯可以改变你的人生，而坏习惯则会慢慢拖你的后腿。一年前，我开始每天晚上阅读二十分钟。起初，这并不容易，我甚至想过放弃。然而，我告诉自己要坚持下去。一个月后，阅读成了我生活中自然而然的一部分。如今，我已经读完了十多本书，词汇量也增长了很多。更重要的是，我学会了享受学习本身的过程。这段经历教会了我重要的一课：每天重复的小小行动，会带来巨大的成果。如果你想提高英语水平，就从一个小习惯开始吧。每天练习三十分钟就足够了。选择一个适合你的时间，并每天坚持下去。保持耐心，你会为自己的进步感到惊讶。`,
  },
  {
    id: 2,
    title: 'A Letter to My Future Self',
    titleZh: '致未来的自己',
    level: '初级',
    wordCount: 153,
    contentEn: `Dear future me,

Hello! I am writing this letter on a quiet Sunday evening. Right now, I am a busy student who is working hard to learn English. I hope that when you read this, you have achieved many of your dreams. Are you working in a job you love? Have you traveled to the countries you always talked about? I want you to remember that every small effort counts. The nights when you felt tired but still studied are the reason for your success. Please never stop learning, and never be afraid of making mistakes. Also, remember to take care of your family and your health. Call your parents often, and keep in touch with your old friends. Whatever you are doing now, I hope you are happy and healthy. Finally, thank yourself for never giving up. I believe in you. Keep going, and enjoy the journey ahead.

Yours,
Your younger self`,
    contentZh: `亲爱的未来的我：

你好！我在一个安静的周日傍晚写下这封信。现在的我是一个忙碌的学生，正努力地学习英语。我希望当你读到这封信时，你已经实现了许多梦想。你是否从事着自己热爱的工作？你是否去过那些你一直念叨的国家？我想让你记住，每一份小小的努力都很重要。那些你感到疲惫却仍然坚持学习的夜晚，正是你成功的理由。请永远不要停止学习，也永远不要害怕犯错。同时，记得照顾好你的家人和你自己的健康。常给父母打电话，和老朋友保持联系。无论你现在在做什么，我希望你快乐且健康。最后，感谢那个从未放弃的自己。我相信你。继续前进，享受前方的旅程吧。

你年轻时的自己`,
  },
  {
    id: 3,
    title: 'Should Students Use AI to Learn?',
    titleZh: '学生应该用人工智能学习吗？',
    level: '高级',
    wordCount: 152,
    contentEn: `Artificial intelligence is changing the way students learn. Some people believe AI is a helpful tool, while others worry that it makes students lazy. In my opinion, AI can be very useful if we use it in the right way. First, AI can answer questions at any time. When I do not understand a grammar rule, I can ask an AI assistant, and it explains the rule clearly. Second, AI can create personalized exercises, so I can practice the skills I need most. It can also correct my mistakes quickly and patiently. However, we should not let AI do our homework for us. Learning requires thinking, and thinking requires effort. If students simply copy AI answers, they will learn nothing. Therefore, the key is balance. We should treat AI as a patient teacher, not a machine that takes over our work. With the right attitude, AI can help us become better learners.`,
    contentZh: `人工智能正在改变学生的学习方式。有些人认为人工智能是有用的工具，而另一些人则担心它会让学生变得懒惰。在我看来，如果我们使用得当，人工智能可以非常有用。首先，人工智能可以随时回答问题。当我不理解某条语法规则时，我可以向人工智能助手提问，它会清楚地解释这条规则。其次，人工智能可以生成个性化的练习，让我可以针对自己最需要提升的技能进行训练。它还能快速而耐心地纠正我的错误。然而，我们不应该让人工智能替我们做作业。学习需要思考，而思考需要付出努力。如果学生只是照抄人工智能的答案，他们将什么也学不到。因此，关键在于平衡。我们应该把人工智能当作一位耐心的老师，而不是一台代替我们工作的机器。只要态度正确，人工智能就能帮助我们成为更好的学习者。`,
  },
];

const countWords = (text: string): number => {
  const trimmed = text.trim();
  if (!trimmed) return 0;
  return trimmed.split(/\s+/).length;
};

const WritingLabPage: React.FC = () => {
  const { t } = useTranslation();
  const [activeTab, setActiveTab] = useState<TabKey>('practice');
  const [activeExercise, setActiveExercise] = useState<WritingExercise | null>(null);
  const [draft, setDraft] = useState('');
  const [submitted, setSubmitted] = useState(false);
  const [openEssay, setOpenEssay] = useState<ModelEssay | null>(null);
  const [grammarReport, setGrammarReport] = useState<GrammarReport | null>(null);
  const [rubricScore, setRubricScore] = useState<WritingScore | null>(null);
  const [checkError, setCheckError] = useState('');
  const [checking, setChecking] = useState(false);
  const [promptType, setPromptType] = useState('all');
  const [promptLevel, setPromptLevel] = useState('all');
  const [promptSearch, setPromptSearch] = useState('');
  const [promptLimit, setPromptLimit] = useState(20);

  // 写作题目库按需加载，练习/范文等不依赖它的栏目立即可用。
  const { data: promptModule, loading: promptsLoading, error: promptsError, retry: retryPrompts } = useLazyCorpus(
    'writingPrompts',
    () => import('../data/mega-writing-prompts'),
  );
  const writingPrompts = useMemo(() => promptModule?.writingPrompts ?? [], [promptModule]);

  // 批改结果的延迟回调：组件卸载时取消，避免对已卸载组件 setState。
  const checkTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null);
  useEffect(() => () => {
    if (checkTimerRef.current) clearTimeout(checkTimerRef.current);
  }, []);

  const wordCount = countWords(draft);

  const promptTypes = useMemo(
    () => Array.from(new Set(writingPrompts.map((prompt) => prompt.type))),
    [writingPrompts]
  );
  const promptLevels = useMemo(
    () => Array.from(new Set(writingPrompts.map((prompt) => prompt.level))),
    [writingPrompts]
  );
  const filteredPrompts = useMemo(() => {
    const keyword = promptSearch.trim().toLowerCase();
    return writingPrompts.filter((prompt) => {
      if (promptType !== 'all' && prompt.type !== promptType) return false;
      if (promptLevel !== 'all' && prompt.level !== promptLevel) return false;
      if (!keyword) return true;
      return (
        prompt.title.toLowerCase().includes(keyword) ||
        prompt.topic.toLowerCase().includes(keyword) ||
        prompt.topicZh.includes(promptSearch.trim()) ||
        prompt.promptZh.includes(promptSearch.trim())
      );
    });
  }, [writingPrompts, promptType, promptLevel, promptSearch]);
  const visiblePrompts = filteredPrompts.slice(0, promptLimit);

  const startWriting = (exercise: WritingExercise) => {
    setActiveExercise(exercise);
    setDraft('');
    setSubmitted(false);
    setGrammarReport(null);
    setRubricScore(null);
    setCheckError('');
  };

  const cancelWriting = () => {
    setActiveExercise(null);
    setDraft('');
    setSubmitted(false);
    setGrammarReport(null);
    setRubricScore(null);
    setCheckError('');
  };

  const submitWriting = () => {
    if (wordCount === 0) return;
    setCheckError('');
    setGrammarReport(null);
    setRubricScore(null);
    setChecking(true);
    if (checkTimerRef.current) clearTimeout(checkTimerRef.current);
    checkTimerRef.current = setTimeout(() => {
      checkTimerRef.current = null;
      try {
        setGrammarReport(checkGrammar(draft));
        setRubricScore(scoreWriting(draft));
      } catch {
        setCheckError(t('writing.checkError', '批改服务暂不可用，请稍后重试'));
      }
      setChecking(false);
      setSubmitted(true);
    }, 350);
  };

  return (
    <div className="min-h-screen bg-gradient-to-b from-indigo-50/50 to-white dark:from-gray-900 dark:to-gray-800">
      <Header title={t('writing.title', '写作实验室')} />

      <PageContainer width="default" className="xl:px-12">
        <PageHeader
          title={t('writing.title', '写作实验室')}
          subtitle={t('writing.subtitle', '智能批改 · 范文参考 · 写作进阶')}
          icon={<PenTool className="w-5 h-5" />}
        />
        <p className="mb-5 inline-block rounded-full bg-amber-100 px-3 py-0.5 text-xs font-medium text-amber-700 dark:bg-amber-900/30 dark:text-amber-300">
          本地规则批改：语法、词汇与结构评分由浏览器内规则计算，不调用真实 AI
        </p>
        <div className="flex bg-white dark:bg-gray-800 rounded-card p-1 shadow-e1 border border-gray-100 dark:border-gray-700 mb-5 transition-shadow hover:shadow-md" role="tablist" aria-label={t('writing.tabsLabel', '写作栏目')}>
          {TAB_ITEMS.map((tab) => {
            const Icon = tab.icon;
            const isActive = activeTab === tab.key;
            return (
              <Button
                key={tab.key}
                role="tab"
                aria-selected={isActive}
                onClick={() => setActiveTab(tab.key)}
                variant={isActive ? 'soft' : 'ghost'}
                size="sm"
                icon={<Icon className="w-4 h-4" />}
                className="flex-1 rounded-control transition-all"
              >
                {tab.label}
              </Button>
            );
          })}
        </div>

        {checking && (
          <div className="space-y-3 mb-5" aria-live="polite">
            <Skeleton className="h-6 w-1/3" />
            <Skeleton className="h-28 w-full rounded-control" />
            <Skeleton className="h-4 w-2/3" />
          </div>
        )}

        {activeTab === 'practice' && !activeExercise && (
          <div className="space-y-3">
            <p className="text-sm text-text-muted">
              共 {EXERCISES.length} 个写作练习
            </p>
            {EXERCISES.map((exercise) => (
              <div
                key={exercise.id}
                className="bg-white dark:bg-gray-800 rounded-card p-4 border border-gray-100 dark:border-gray-700 shadow-e1 transition-shadow hover:shadow-md"
              >
                <div className="flex flex-wrap items-center gap-2 mb-2">
                  <span
                    className={`text-xs px-2 py-0.5 rounded-full ${TYPE_STYLES[exercise.type]}`}
                  >
                    {exercise.type}
                  </span>
                  <span
                    className={`text-xs px-2 py-0.5 rounded-full ${DIFFICULTY_STYLES[exercise.difficulty]}`}
                  >
                    {exercise.difficulty}
                  </span>
                  <span className="ml-auto text-xs text-text-muted">
                    {exercise.wordRange} 词
                  </span>
                </div>
                <h3 className="font-semibold text-gray-800 dark:text-gray-100 mb-1">
                  {exercise.title}
                </h3>
                <p className="text-sm text-text-muted mb-3">
                  {exercise.promptZh}
                </p>
                <Button variant="ghost" onClick={() => startWriting(exercise)} size="sm" className="w-full sm:w-auto">
                  {t('writing.startWriting', '开始写作')}
                </Button>
              </div>
            ))}
          </div>
        )}

        {activeTab === 'practice' && activeExercise && (
          <div className="bg-white dark:bg-gray-800 rounded-card p-4 sm:p-5 border border-gray-100 dark:border-gray-700 shadow-e1 transition-shadow hover:shadow-md">
            {submitted ? (
              <div className="space-y-4">
                <div className="text-center py-6" role="status" aria-live="polite">
                  <CheckCircle2 className="w-12 h-12 mx-auto mb-3 text-indigo-500 dark:text-indigo-400" />
                  <h3 className="text-lg font-semibold text-gray-800 dark:text-gray-100 mb-1">
                    {t('writing.submitSuccess', '提交成功，已完成本地规则批改')}
                  </h3>
                  <p className="text-sm text-text-muted">
                    下面是本次作文的语法检查与写作评分
                  </p>
                </div>

                {checkError && (
                  <div className="p-4 rounded-control border bg-amber-50 dark:bg-amber-900/20 border-amber-200 dark:border-amber-800 text-sm text-amber-700 dark:text-amber-300">
                    {checkError}
                  </div>
                )}

                {grammarReport && (
                  <div className="p-4 rounded-control border bg-white dark:bg-gray-800 border-gray-200 dark:border-gray-700">
                    <div className="flex items-center gap-2 mb-2">
                      <AlertTriangle className="w-5 h-5 text-amber-500" />
                      <h3 className="font-semibold text-gray-800 dark:text-gray-100">语法问题</h3>
                      <span className="ml-auto text-sm text-text-muted">
                        语法得分 {grammarReport.score}
                      </span>
                    </div>
                    <p className="text-sm text-gray-600 dark:text-text-muted mb-3">
                      {grammarReport.summaryZh}
                    </p>
                    {grammarReport.issues.length === 0 ? (
                      <p className="text-sm text-green-600 dark:text-green-400">未发现明显语法问题</p>
                    ) : (
                      <ul className="space-y-2 max-h-72 overflow-y-auto pr-1">
                        {grammarReport.issues.map((issue, index) => (
                          <li
                            key={`${issue.start}-${issue.end}-${index}`}
                            className="p-2.5 rounded-lg bg-gray-50 dark:bg-gray-900/50 border border-gray-100 dark:border-gray-700"
                          >
                            <div className="flex items-center gap-2 mb-1">
                              <span className={`text-xs px-2 py-0.5 rounded-full ${SEVERITY_STYLES[issue.severity]}`}>
                                {ISSUE_TYPE_LABELS[issue.type] ?? issue.type}
                              </span>
                              <span className="text-xs text-text-muted">
                                位置 {issue.start}-{issue.end}
                              </span>
                            </div>
                            <p className="text-sm text-gray-700 dark:text-gray-200">{issue.messageZh}</p>
                            <p className="text-xs text-text-muted mt-0.5">
                              建议：
                              <span className="font-medium text-indigo-600 dark:text-indigo-400">
                                {issue.suggestion || '—'}
                              </span>
                            </p>
                          </li>
                        ))}
                      </ul>
                    )}
                  </div>
                )}

                {rubricScore && (
                  <div className="p-4 rounded-control border bg-white dark:bg-gray-800 border-gray-200 dark:border-gray-700">
                    <div className="flex items-center gap-2 mb-3">
                      <BarChart3 className="w-5 h-5 text-indigo-500" />
                      <h3 className="font-semibold text-gray-800 dark:text-gray-100">写作评分</h3>
                      <span className="ml-auto text-sm text-text-muted">
                        综合 {rubricScore.overall}/100
                      </span>
                    </div>
                    <div className="space-y-3">
                      {CRITERIA.map(({ key, label }) => {
                        const criterion = rubricScore[key];
                        return (
                          <div key={key}>
                            <div className="flex justify-between text-sm mb-1">
                              <span className="text-gray-600 dark:text-text-muted">{label}</span>
                              <span className="font-medium text-gray-800 dark:text-gray-100">
                                {criterion.score}
                                <span className="text-text-muted font-normal">/{criterion.maxScore}</span>
                              </span>
                            </div>
                            <div className="h-2 rounded-full bg-gray-100 dark:bg-gray-700 overflow-hidden">
                              <div
                                className="h-full rounded-full bg-indigo-500 transition-all"
                                style={{ width: `${criterion.percentage}%` }}
                              />
                            </div>
                          </div>
                        );
                      })}
                    </div>
                    {[...getSuggestions(draft), ...rubricScore.suggestions].length > 0 && (
                      <div className="mt-4 p-3 rounded-control bg-indigo-50 dark:bg-indigo-900/20 border border-indigo-100 dark:border-indigo-800">
                        <h4 className="text-sm font-semibold text-indigo-800 dark:text-indigo-200 mb-2 flex items-center gap-1.5">
                          <Lightbulb className="w-4 h-4" /> 改进建议
                        </h4>
                        <ul className="text-sm text-indigo-700 dark:text-indigo-300 space-y-1 list-disc pl-5">
                          {[...getSuggestions(draft), ...rubricScore.suggestions].map((suggestion, index) => (
                            <li key={`${index}-${suggestion.slice(0, 16)}`}>{suggestion}</li>
                          ))}
                        </ul>
                      </div>
                    )}
                  </div>
                )}

                {grammarReport && rubricScore && (
                  <WritingFeedbackCard
                    text={draft}
                    report={grammarReport}
                    score={rubricScore}
                    extraSuggestions={getSuggestions(draft)}
                  />
                )}

                <WritingFeedbackPanel
                  text={draft}
                  onReset={() => {
                    setDraft('');
                    setSubmitted(false);
                    setGrammarReport(null);
                    setRubricScore(null);
                    setCheckError('');
                  }}
                />

                <div className="flex flex-col sm:flex-row items-center justify-center gap-3">
                  <Button variant="ghost"
                    onClick={() => {
                      setDraft('');
                      setSubmitted(false);
                      setGrammarReport(null);
                      setRubricScore(null);
                      setCheckError('');
                    }}
                    className="w-full sm:w-auto"
                  >
                    {t('writing.writeAnother', '再写一篇')}
                  </Button>
                  <Button
                    onClick={cancelWriting}
                    variant="outline"
                    className="w-full sm:w-auto"
                  >
                    {t('writing.backToList', '返回练习列表')}
                  </Button>
                </div>
              </div>
            ) : (
              <>
                <div className="flex items-start justify-between gap-3 mb-4">
                  <div className="min-w-0">
                    <div className="flex flex-wrap items-center gap-2 mb-2">
                      <span
                        className={`text-xs px-2 py-0.5 rounded-full ${TYPE_STYLES[activeExercise.type]}`}
                      >
                        {activeExercise.type}
                      </span>
                      <span
                        className={`text-xs px-2 py-0.5 rounded-full ${DIFFICULTY_STYLES[activeExercise.difficulty]}`}
                      >
                        {activeExercise.difficulty}
                      </span>
                      <span className="text-xs text-text-muted">
                        要求 {activeExercise.wordRange} 词
                      </span>
                    </div>
                    <h2 className="text-lg font-semibold text-gray-800 dark:text-gray-100 truncate">
                      {activeExercise.title}
                    </h2>
                  </div>
                  <Button
                    onClick={cancelWriting}
                    aria-label={t('writing.cancelWriting', '取消写作')}
                    variant="ghost"
                    size="sm"
                    icon={<X className="w-4 h-4" />}
                    className="rounded-full !px-2 flex-shrink-0"
                  />
                </div>

                <div className="p-3 rounded-control bg-indigo-50 dark:bg-indigo-900/20 border border-indigo-100 dark:border-indigo-800 mb-4">
                  <p className="text-sm text-gray-700 dark:text-gray-200 leading-relaxed">
                    {activeExercise.promptEn}
                  </p>
                  <p className="text-xs text-text-muted mt-1.5">
                    {activeExercise.promptZh}
                  </p>
                </div>

                <textarea
                  value={draft}
                  onChange={(e) => setDraft(e.target.value)}
                  rows={10}
                  placeholder="用英语开始你的写作..."
                  className="w-full p-4 rounded-control border border-gray-200 dark:border-gray-700 bg-gray-50 dark:bg-gray-900/50 text-gray-800 dark:text-gray-100 text-sm leading-relaxed resize-none focus:outline-none focus:ring-2 focus:ring-indigo-500"
                />

                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 mt-3">
                  <span className="text-sm text-text-muted">
                    已写{' '}
                    <span className="font-semibold text-indigo-600 dark:text-indigo-400">
                      {wordCount}
                    </span>{' '}
                    词 · 要求 {activeExercise.wordRange} 词
                  </span>
                  <div className="flex items-center gap-2">
                    <Button onClick={cancelWriting} variant="outline" size="sm" className="flex-1 sm:flex-none">
                      {t('common.cancel', '取消')}
                    </Button>
                    <Button variant="ghost" onClick={submitWriting} disabled={wordCount === 0 || checking} loading={checking} size="sm" className="flex-1 sm:flex-none">
                      {t('writing.submit', '提交')}
                    </Button>
                  </div>
                </div>
              </>
            )}
          </div>
        )}

        {activeTab === 'prompts' && (
          <div className="space-y-3">
            <div className="relative">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-text-muted" aria-hidden="true" />
              <input
                type="search"
                value={promptSearch}
                onChange={(event) => {
                  setPromptSearch(event.target.value);
                  setPromptLimit(20);
                }}
                placeholder={t('writing.promptSearch', '搜索题目、话题或中文提示...')}
                aria-label={t('writing.promptSearch', '搜索写作题目')}
                className="w-full pl-10 pr-4 py-2.5 rounded-control border border-gray-200 dark:border-gray-700 bg-white dark:bg-gray-800 text-gray-800 dark:text-gray-100 text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500"
              />
            </div>

            <div className="flex flex-wrap gap-1.5" role="group" aria-label={t('writing.promptType', '题目类型')}>
              <Button size="xs" variant={promptType === 'all' ? 'primary' : 'ghost'} onClick={() => setPromptType('all')} className="!rounded-full">
                全部类型
              </Button>
              {promptTypes.map((type) => (
                <Button
                  key={type}
                  size="xs"
                  variant={promptType === type ? 'primary' : 'ghost'}
                  onClick={() => setPromptType(type)}
                  aria-pressed={promptType === type}
                  className="!rounded-full"
                >
                  {PROMPT_TYPE_LABELS[type] ?? type}
                </Button>
              ))}
            </div>

            <div className="flex flex-wrap gap-1.5" role="group" aria-label={t('writing.promptLevel', '难度')}>
              <Button size="xs" variant={promptLevel === 'all' ? 'primary' : 'ghost'} onClick={() => setPromptLevel('all')} className="!rounded-full">
                全部难度
              </Button>
              {promptLevels.map((level) => (
                <Button
                  key={level}
                  size="xs"
                  variant={promptLevel === level ? 'primary' : 'ghost'}
                  onClick={() => setPromptLevel(level)}
                  aria-pressed={promptLevel === level}
                  className="!rounded-full"
                >
                  {level}
                </Button>
              ))}
            </div>

            <p className="text-sm text-text-muted">
              {t('writing.promptCount', '共 {{count}} 个题目', { count: filteredPrompts.length })}
            </p>

            {promptsError ? (
              <CorpusErrorState error={promptsError} onRetry={retryPrompts} label="写作题目库" />
            ) : promptsLoading ? (
              <CorpusSkeleton label="写作题目库" rows={4} />
            ) : null}

            {visiblePrompts.map((prompt) => (
              <div
                key={prompt.id}
                className="bg-white dark:bg-gray-800 rounded-card p-4 border border-gray-100 dark:border-gray-700 shadow-e1 transition-shadow hover:shadow-md"
              >
                <div className="flex flex-wrap items-center gap-2 mb-2">
                  <span className="text-xs px-2 py-0.5 rounded-full bg-indigo-50 text-indigo-600 dark:bg-indigo-900/40 dark:text-indigo-300">
                    {PROMPT_TYPE_LABELS[prompt.type] ?? prompt.type}
                  </span>
                  <span className="text-xs px-2 py-0.5 rounded-full bg-amber-50 text-amber-600 dark:bg-amber-900/40 dark:text-amber-300">
                    {prompt.level}
                  </span>
                  <span className="text-xs px-2 py-0.5 rounded-full bg-gray-100 dark:bg-gray-700 text-gray-600 dark:text-gray-300">
                    {prompt.topicZh}
                  </span>
                  <span className="ml-auto text-xs text-text-muted">{prompt.wordLimit} 词</span>
                </div>
                <h3 className="font-semibold text-gray-800 dark:text-gray-100 mb-1">{prompt.title}</h3>
                <p className="text-sm text-text-muted mb-2">{prompt.promptZh}</p>
                <p className="text-xs text-text-muted/80 mb-3 line-clamp-2">{prompt.prompt}</p>
                <div className="flex flex-col sm:flex-row sm:items-center gap-2">
                  <p className="text-xs text-indigo-700 dark:text-indigo-300 bg-indigo-50 dark:bg-indigo-900/20 rounded-lg px-2.5 py-1.5 flex-1">
                    💡 {prompt.tips}
                  </p>
                  <Button
                    variant="ghost"
                    size="sm"
                    onClick={() => {
                      startWriting(promptToExercise(prompt, writingPrompts.indexOf(prompt)));
                      setActiveTab('practice');
                    }}
                  >
                    {t('writing.startWriting', '开始写作')}
                  </Button>
                </div>
              </div>
            ))}

            {visiblePrompts.length < filteredPrompts.length && (
              <div className="flex justify-center">
                <Button variant="outline" onClick={() => setPromptLimit((limit) => limit + 20)}>
                  {t('writing.loadMorePrompts', '加载更多题目')}
                </Button>
              </div>
            )}

            {!promptsLoading && !promptsError && filteredPrompts.length === 0 && (
              <EmptyState
                icon={<Search className="w-12 h-12" />}
                title={t('writing.noPrompts', '没有匹配的题目')}
                description={t('writing.noPromptsDesc', '试试更换类型、难度或搜索关键词')}
              />
            )}
          </div>
        )}

        {activeTab === 'models' && !openEssay && (
          <div className="space-y-3">
            <p className="text-sm text-text-muted">
              精选 {MODEL_ESSAYS.length} 篇范文，点击查看全文与译文
            </p>
            {MODEL_ESSAYS.map((essay) => (
              <Button
                key={essay.id}
                onClick={() => setOpenEssay(essay)}
                variant="outline"
                className="w-full h-auto justify-start p-4 text-left bg-white dark:bg-gray-800 rounded-card shadow-e1 hover:!border-indigo-300 dark:hover:!border-indigo-700 transition-colors"
              >
                <div className="flex items-center gap-3 w-full">
                  <div className="w-10 h-10 rounded-control bg-indigo-100 dark:bg-indigo-900/40 flex items-center justify-center flex-shrink-0">
                    <BookOpen className="w-5 h-5 text-indigo-600 dark:text-indigo-400" />
                  </div>
                  <div className="flex-1 min-w-0">
                    <h3 className="font-semibold text-gray-800 dark:text-gray-100 truncate">
                      {essay.title}
                    </h3>
                    <div className="flex items-center gap-2 mt-1">
                      <span className="text-xs px-2 py-0.5 rounded-full bg-indigo-50 text-indigo-600 dark:bg-indigo-900/40 dark:text-indigo-300">
                        {essay.level}
                      </span>
                      <span className="text-xs text-text-muted">
                        {essay.wordCount} 词
                      </span>
                    </div>
                  </div>
                  <ChevronRight className="w-5 h-5 text-text-muted dark:text-gray-600 flex-shrink-0" />
                </div>
              </Button>
            ))}
          </div>
        )}

        {activeTab === 'models' && openEssay && (
          <div className="bg-white dark:bg-gray-800 rounded-card p-4 sm:p-5 border border-gray-100 dark:border-gray-700 shadow-e1 transition-shadow hover:shadow-md">
            <Button
              onClick={() => setOpenEssay(null)}
              variant="ghost"
              size="sm"
              icon={<ArrowLeft className="w-4 h-4" />}
              className="mb-4"
            >
              {t('writing.backToModels', '返回范文列表')}
            </Button>

            <h2 className="text-xl font-bold text-gray-800 dark:text-gray-100">
              {openEssay.title}
            </h2>
            <p className="text-sm text-text-muted mb-2">{openEssay.titleZh}</p>
            <div className="flex items-center gap-2 mb-5">
              <span className="text-xs px-2 py-0.5 rounded-full bg-indigo-50 text-indigo-600 dark:bg-indigo-900/40 dark:text-indigo-300">
                {openEssay.level}
              </span>
              <span className="text-xs text-text-muted">
                {openEssay.wordCount} 词
              </span>
            </div>

            <div className="space-y-4">
              {openEssay.contentEn.split('\n\n').map((paragraph) => (
                <p
                  key={paragraph.slice(0, 24)}
                  className="text-sm sm:text-base text-gray-700 dark:text-gray-200 leading-7 whitespace-pre-line"
                >
                  {paragraph}
                </p>
              ))}
            </div>

            <div className="mt-6 p-4 rounded-control bg-gray-50 dark:bg-gray-900/50 border border-gray-100 dark:border-gray-700">
              <h3 className="text-sm font-semibold text-gray-700 dark:text-gray-200 mb-3">
                参考译文
              </h3>
              <div className="space-y-3">
                {openEssay.contentZh.split('\n\n').map((paragraph) => (
                  <p
                    key={paragraph.slice(0, 24)}
                    className="text-sm text-gray-600 dark:text-text-muted leading-7 whitespace-pre-line"
                  >
                    {paragraph}
                  </p>
                ))}
              </div>
            </div>
          </div>
        )}

        {activeTab === 'mine' && (
          <EmptyState
            icon={<FileText className="w-12 h-12" />}
            title={t('writing.noEssays', '还没有作文')}
            description={t('writing.noEssaysDesc', '开始你的第一篇写作吧')}
            action={{ label: t('writing.startWriting', '开始写作'), onClick: () => setActiveTab('practice') }}
          />
        )}
      </PageContainer>
    </div>
  );
};

export default WritingLabPage;
