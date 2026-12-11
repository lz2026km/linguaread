import PageContainer from '../components/ui/PageContainer';
import PageHeader from '../components/ui/PageHeader';
import { useTranslation } from 'react-i18next';
import Button from '../components/ui/Button';
import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Send, BookOpen, Lightbulb, RefreshCw, ShieldCheck, AlertTriangle, BarChart3, Sparkles } from 'lucide-react';
import Header from '../components/Header';
import { useApp } from '../context/useApp';
import { useToast } from '../components/ui/useToast';
import { checkGrammar, getSuggestions } from '../services/writing/grammarChecker';
import { scoreWriting, type WritingScore } from '../services/ai/writingRubric';
import WritingFeedbackCard from '../components/ai/WritingFeedbackCard';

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

const WRITING_PROMPTS = [
  { id: 1, prompt: 'Describe your favorite season and explain why you enjoy it.', promptZh: '描述你最喜欢的季节并解释为什么喜欢它。', level: 'beginner' },
  { id: 2, prompt: 'Write about a memorable experience from your childhood.', promptZh: '写一篇关于你童年难忘经历的文章。', level: 'beginner' },
  { id: 3, prompt: 'Do you think social media has a positive or negative impact on society? Explain your view.', promptZh: '你认为社交媒体对社会有积极还是消极的影响？解释你的观点。', level: 'intermediate' },
  { id: 4, prompt: 'Discuss the advantages and disadvantages of remote work.', promptZh: '讨论远程工作的优点和缺点。', level: 'intermediate' },
  { id: 5, prompt: 'Write an essay about the importance of lifelong learning.', promptZh: '写一篇关于终身学习重要性的文章。', level: 'advanced' },
  { id: 6, prompt: 'Analyze the impact of technology on education.', promptZh: '分析技术对教育的影响。', level: 'advanced' },
  { id: 7, prompt: 'Explain the concept of sustainable development.', promptZh: '解释可持续发展的概念。', level: 'intermediate' },
  { id: 8, prompt: 'Write about a cultural tradition that is important to you.', promptZh: '写一篇关于对你重要的文化传统的文章。', level: 'beginner' },
  { id: 9, prompt: 'Discuss the role of artificial intelligence in healthcare.', promptZh: '讨论人工智能在医疗保健中的作用。', level: 'advanced' },
  { id: 10, prompt: 'Describe your ideal future and how you plan to achieve it.', promptZh: '描述你的理想未来以及你计划如何实现它。', level: 'intermediate' },
];

const WritingAssistantPage: React.FC = () => {
  const { t } = useTranslation();
  const { darkMode } = useApp();
  const { toast } = useToast();
  const [text, setText] = useState('');
  const [feedback, setFeedback] = useState('');
  const [isAnalyzing, setIsAnalyzing] = useState(false);
  const [selectedPrompt, setSelectedPrompt] = useState<string | null>(null);
  const [grammarReport, setGrammarReport] = useState<GrammarReport | null>(null);
  const [rubricScore, setRubricScore] = useState<WritingScore | null>(null);
  const [isChecking, setIsChecking] = useState(false);
  const [checkError, setCheckError] = useState('');

  const handleSmartCheck = async () => {
    if (!text.trim()) {
      toast({ description: '请输入要批改的文本', variant: 'warning' });
      return;
    }
    setIsChecking(true);
    setCheckError('');
    setGrammarReport(null);
    setRubricScore(null);
    try {
      const grammar = checkGrammar(text);
      const rubric = scoreWriting(text);
      setGrammarReport(grammar);
      setRubricScore(rubric);
      toast({ description: '智能批改完成', variant: 'success' });
    } catch {
      setCheckError('批改服务暂不可用');
      toast({ description: '批改服务暂不可用', variant: 'error' });
    } finally {
      setIsChecking(false);
    }
  };


  const handleAnalyze = async () => {
    if (!text.trim()) {
      toast({ description: '请输入要分析的文本', variant: 'warning' });
      return;
    }
    setIsAnalyzing(true);
    try {
      // Use the real grammar/rubric services so the analysis reflects the
      // same checks as the "smart correction" panel.
      const grammar = checkGrammar(text);
      const rubric = scoreWriting(text);
      const suggestions = [...getSuggestions(text), ...rubric.suggestions];
      const wordCount = text.split(/\s+/).filter(Boolean).length;
      const sentenceCount = text.split(/[.!?]+/).filter(s => s.trim()).length;
      const feedbackText = [
        '**Writing Feedback**',
        '',
        `Word Count: ${wordCount}`,
        `Sentences: ${sentenceCount}`,
        `Grammar Score: ${grammar.score}/100`,
        `Overall Score: ${rubric.overall}/100`,
        `Estimated Reading Level: ${wordCount > 100 ? 'Advanced' : wordCount > 50 ? 'Intermediate' : 'Beginner'}`,
        '',
        '**Summary**',
        grammar.summaryZh,
        '',
        '**Suggestions**',
        ...(suggestions.length > 0 ? suggestions.slice(0, 8).map((s) => `- ${s}`) : ['- Keep up the good work!']),
      ].join('\n');
      setFeedback(feedbackText);
      toast({ description: '分析完成', variant: 'success' });
    } catch {
      toast({ description: '分析服务暂不可用，请稍后重试', variant: 'error' });
    } finally {
      setIsAnalyzing(false);
    }
  };

  const handlePromptSelect = (prompt: string) => {
    setSelectedPrompt(prompt);
    setText(prompt);
  };

  return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-900">
      <Header title="写作助手" />
      <PageContainer width="default">
        <PageHeader title={t('writingAssistant.title', '写作助手')} subtitle={t('writingAssistant.subtitle', '高效学习，每天进步一点点')} icon={<Sparkles className="w-5 h-5" />} />
        <p className="mb-4 inline-block rounded-full bg-amber-100 px-3 py-0.5 text-xs font-medium text-amber-700 dark:bg-amber-900/30 dark:text-amber-300">
          本地规则批改：语法与评分规则在浏览器内运行，不调用真实 AI 服务
        </p>

        {/* Writing Prompts */}
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="mb-6">
          <div className="flex items-center gap-2 mb-3">
            <Lightbulb className="w-5 h-5 text-amber-500" />
            <h2 className="text-lg font-semibold text-gray-800 dark:text-gray-100">写作提示</h2>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-3 xl:gap-4">
            {WRITING_PROMPTS.map((p) => (
              <Button variant="outline"
                key={p.id}
                onClick={() => handlePromptSelect(p.prompt)}
                className={`p-3 rounded-xl border text-left transition-all btn-press ${
                  selectedPrompt === p.prompt
                    ? 'border-indigo-500 bg-indigo-50'
                    : darkMode ? 'border-gray-700 bg-gray-800 hover:bg-gray-750' : 'border-gray-200 bg-white hover:bg-gray-50'
                }`}
              >
                <p className={`text-sm ${darkMode ? 'text-gray-200' : 'text-gray-700'}`}>{p.prompt}</p>
                <span className="text-xs text-gray-600 dark:text-gray-300 mt-1 block">{p.level}</span>
              </Button>
            ))}
          </div>
        </motion.div>

        {/* Editor */}
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.1 }} className="mb-6">
          <textarea
            value={text}
            onChange={(e) => setText(e.target.value)}
            placeholder="在此输入你的写作..."
            aria-label="写作内容"
            className={`w-full h-48 p-4 rounded-xl border resize-none focus:ring-2 focus:ring-indigo-500 focus:border-transparent transition-all ${
              darkMode ? 'bg-gray-800 border-gray-700 text-white' : 'bg-white border-gray-200 text-gray-800'
            }`}
          />
          <div className="flex justify-between items-center mt-2 gap-2">
            <span className="text-sm text-gray-500">{text.split(/\s+/).filter(Boolean).length} 词</span>
            <div className="flex items-center gap-2">
              <Button variant="ghost"
                onClick={handleAnalyze}
                disabled={isAnalyzing || !text.trim()}
                className="flex items-center gap-2 px-4 py-2 bg-indigo-600 text-white dark:text-white rounded-lg hover:bg-indigo-700 transition-colors disabled:opacity-50 btn-press"
              >
                {isAnalyzing ? <RefreshCw className="w-4 h-4 animate-spin" /> : <Send className="w-4 h-4" />}
                {isAnalyzing ? '分析中...' : '本地分析'}
              </Button>
              <Button variant="ghost"
                onClick={handleSmartCheck}
                disabled={isChecking || !text.trim()}
                className="flex items-center gap-2 px-4 py-2 bg-emerald-600 text-white dark:text-white rounded-lg hover:bg-emerald-700 transition-colors disabled:opacity-50 btn-press"
              >
                {isChecking ? <RefreshCw className="w-4 h-4 animate-spin" /> : <ShieldCheck className="w-4 h-4" />}
                {isChecking ? '批改中...' : '智能批改'}
              </Button>
            </div>
          </div>
        </motion.div>

        {/* Feedback */}
        {feedback && (
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="p-4 rounded-xl border bg-green-50 dark:bg-green-900/20 border-green-200 dark:border-green-800">
            <h3 className="font-semibold text-green-800 dark:text-green-200 mb-2 flex items-center gap-2">
              <BookOpen className="w-5 h-5" /> 本地反馈
            </h3>
            <div className="text-sm text-green-700 dark:text-green-300 whitespace-pre-wrap">{feedback}</div>
          </motion.div>
        )}

        {/* 智能批改结果 */}
        {checkError && (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="mt-4 p-4 rounded-xl border bg-amber-50 dark:bg-amber-900/20 border-amber-200 dark:border-amber-800 text-sm text-amber-700 dark:text-amber-300"
          >
            {checkError}
          </motion.div>
        )}

        {grammarReport && rubricScore && (
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="mt-4 space-y-4">
            {/* 语法问题列表 */}
            <div className="p-4 rounded-xl border bg-white dark:bg-gray-800 border-gray-200 dark:border-gray-700">
              <div className="flex items-center gap-2 mb-2">
                <AlertTriangle className="w-5 h-5 text-amber-500" />
                <h3 className="font-semibold text-gray-800 dark:text-gray-100">语法问题</h3>
                <span className="ml-auto text-sm text-gray-500 dark:text-gray-300">
                  语法得分 {grammarReport.score}
                </span>
              </div>
              <p className="text-sm text-gray-600 dark:text-gray-300 mb-3">{grammarReport.summaryZh}</p>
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
                        <span className="text-xs text-gray-600 dark:text-gray-300 dark:text-gray-500">
                          位置 {issue.start}-{issue.end}
                        </span>
                      </div>
                      <p className="text-sm text-gray-700 dark:text-gray-200">{issue.messageZh}</p>
                      <p className="text-xs text-gray-500 dark:text-gray-300 mt-0.5">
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

            {/* 写作评分 */}
            <div className="p-4 rounded-xl border bg-white dark:bg-gray-800 border-gray-200 dark:border-gray-700">
              <div className="flex items-center gap-2 mb-3">
                <BarChart3 className="w-5 h-5 text-indigo-500" />
                <h3 className="font-semibold text-gray-800 dark:text-gray-100">写作评分</h3>
              </div>
              <div className="flex items-center gap-4 mb-4">
                <div className="w-16 h-16 rounded-full bg-indigo-600 text-white flex items-center justify-center text-2xl font-bold flex-shrink-0">
                  {rubricScore.overall}
                </div>
                <p className="text-sm text-gray-500 dark:text-gray-300">综合得分（满分 100）</p>
              </div>
              <div className="space-y-3">
                {CRITERIA.map(({ key, label }) => {
                  const criterion = rubricScore[key];
                  return (
                    <div key={key}>
                      <div className="flex justify-between text-sm mb-1">
                        <span className="text-gray-600 dark:text-gray-300">{label}</span>
                        <span className="font-medium text-gray-800 dark:text-gray-100">
                          {criterion.score}
                          <span className="text-gray-600 dark:text-gray-300 dark:text-gray-500 font-normal">/{criterion.maxScore}</span>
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
            </div>

            {/* 改进建议 */}
            <div className="p-4 rounded-xl border bg-indigo-50 dark:bg-indigo-900/20 border-indigo-200 dark:border-indigo-800">
              <h3 className="font-semibold text-indigo-800 dark:text-indigo-200 mb-2 flex items-center gap-2">
                <Lightbulb className="w-5 h-5" /> 改进建议
              </h3>
              <ul className="text-sm text-indigo-700 dark:text-indigo-300 space-y-1 list-disc pl-5">
                {[...getSuggestions(text), ...rubricScore.suggestions].map((suggestion, index) => (
                  <li key={`${index}-${suggestion.slice(0, 16)}`}>{suggestion}</li>
                ))}
              </ul>
              {rubricScore.feedback.length > 0 && (
                <div className="mt-3 pt-3 border-t border-indigo-200 dark:border-indigo-800">
                  <p className="text-xs font-medium text-indigo-800 dark:text-indigo-200 mb-1">评语</p>
                  <ul className="text-sm text-indigo-700 dark:text-indigo-300 space-y-1 list-disc pl-5">
                    {rubricScore.feedback.map((item, index) => (
                      <li key={`${index}-${item.slice(0, 16)}`}>{item}</li>
                    ))}
                  </ul>
                </div>
              )}
            </div>
          </motion.div>
        )}

        {grammarReport && rubricScore && (
          <WritingFeedbackCard
            className="mt-4"
            text={text}
            report={grammarReport}
            score={rubricScore}
            extraSuggestions={getSuggestions(text)}
          />
        )}
      </PageContainer>
    </div>
  );
};

export default WritingAssistantPage;

