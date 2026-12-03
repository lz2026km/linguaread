import PageContainer from '../components/ui/PageContainer';
import PageHeader from '../components/ui/PageHeader';
import Button from '../components/ui/Button';
import React, { useMemo, useState } from 'react';
import { Bot, BookOpenText, MessagesSquare, Target, Wallet, Mic2, Filter } from 'lucide-react';
import Header from '../components/Header';
import {
  PROMPT_TEMPLATES,
  fillTemplate,
  getConversationSummaries,
  deleteConversation,
  loadConversation,
  createConversation,
  addTurn,
  saveConversation,
  getUsageStats,
  loadUsage,
  estimateCost,
  clearUsage,
} from '../services/ai/index';
import type { PromptTemplate, ConversationContext } from '../services/ai/index';
import {
  getMasteryReport,
  recordAttempt,
  selectNextQuestion,
  resetAdaptiveState,
  type Skill,
} from '../services/ai/adaptiveEngine';
import { analyzePronunciation, getPhoneticInfo, generatePronunciationQuiz } from '../services/ai/pronunciationAnalyzer';
import { analyzeText, getCorrectionsBySeverity } from '../services/ai/correctionEngine';
import { conversationScenarios, getScenariosByDifficulty } from '../services/ai/tutorScenarios';
import { createAIProvider, type AIProviderConfig } from '../services/ai/index';
import { useToast } from '../components/ui/useToast';

type Tab = 'templates' | 'conversations' | 'adaptive' | 'usage' | 'ipa' | 'corrections';

const TABS: Array<{ id: Tab; label: string; icon: React.ElementType }> = [
  { id: 'templates', label: '提示词', icon: BookOpenText },
  { id: 'conversations', label: '会话', icon: MessagesSquare },
  { id: 'adaptive', label: '掌握度', icon: Target },
  { id: 'usage', label: '用量', icon: Wallet },
  { id: 'ipa', label: 'IPA', icon: Mic2 },
  { id: 'corrections', label: '纠错', icon: Filter },
];

// Demo skill graph used only by the adaptive-workbench preview. Real mastery
// data comes from recordAttempt in the local adaptive engine.
const DEMO_SKILLS: Skill[] = [
  { id: 'grammar-tenses', name: 'Tenses', nameZh: '时态', category: 'grammar', difficulty: 3, prerequisites: [] },
  { id: 'grammar-conditionals', name: 'Conditionals', nameZh: '虚拟语气', category: 'grammar', difficulty: 6, prerequisites: ['grammar-tenses'] },
  { id: 'vocab-academic', name: 'Academic Vocab', nameZh: '学术词汇', category: 'vocabulary', difficulty: 5, prerequisites: [] },
  { id: 'reading-inference', name: 'Inference', nameZh: '阅读推断', category: 'reading', difficulty: 7, prerequisites: ['vocab-academic'] },
];

const IPA_SAMPLES = ['θ', 'ð', 'ʃ', 'ʒ', 'ŋ', 'æ', 'ʌ', 'ɜː'];

const AIWorkbenchPage: React.FC = () => {
  const [tab, setTab] = useState<Tab>('templates');
  const [selectedTemplate, setSelectedTemplate] = useState<PromptTemplate>(PROMPT_TEMPLATES[0]);
  const [templateInput, setTemplateInput] = useState('');
  const [customSystem, setCustomSystem] = useState(PROMPT_TEMPLATES[0]?.systemPrompt || '');
  const [conversations, setConversations] = useState(() => getConversationSummaries());
  const [activeConversation, setActiveConversation] = useState<ConversationContext | null>(null);
  const [message, setMessage] = useState('');
  const [version, setVersion] = useState(0);
  const [selectedIpa, setSelectedIpa] = useState(IPA_SAMPLES[0]);
  const [ipaQuiz] = useState(() => generatePronunciationQuiz(['through', 'think', 'measure', 'sing']));
  const [ipaAnswers, setIpaAnswers] = useState<Record<number, number>>({});
  const [correctionText, setCorrectionText] = useState('');
  const [severity, setSeverity] = useState<'all' | 'error' | 'warning' | 'suggestion'>('all');
  const [scenarioDifficulty, setScenarioDifficulty] = useState('all');
  const [sending, setSending] = useState(false);
  const { toast } = useToast();

  const mastery = useMemo(() => { void version; return getMasteryReport(); }, [version]);
  const usageStats = useMemo(() => { void version; return getUsageStats(); }, [version]);
  const usageRows = useMemo(() => { void version; return loadUsage().slice(0, 20); }, [version]);
  const filled = selectedTemplate ? fillTemplate(selectedTemplate, templateInput) : null;
  const pronunciation = useMemo(() => analyzePronunciation('through'), []);
  const ipaInfo = getPhoneticInfo(selectedIpa);
  const correctionResult = useMemo(() => analyzeText(correctionText), [correctionText]);
  const visibleCorrections = severity === 'all'
    ? correctionResult.corrections
    : getCorrectionsBySeverity(correctionResult.corrections, severity);
  const scenarios = scenarioDifficulty === 'all'
    ? conversationScenarios
    : getScenariosByDifficulty(scenarioDifficulty);

  const refresh = () => {
    setConversations(getConversationSummaries());
    setVersion(v => v + 1);
  };

  const sendMessage = async () => {
    if (!message.trim() || sending) return;
    const userText = message.trim();
    let conversation = activeConversation;
    if (!conversation) {
      conversation = createConversation(customSystem || selectedTemplate?.systemPrompt || '', 'AI 工作台会话');
    }
    addTurn(conversation, 'user', userText);
    setActiveConversation(conversation);
    setMessage('');
    setSending(true);
    try {
      // Reuse the provider configured on AISettingsPage instead of echoing.
      const raw = localStorage.getItem('linguaread_ai_settings');
      const config: AIProviderConfig = raw
        ? { ...(JSON.parse(raw) as AIProviderConfig) }
        : { type: 'mock' };
      const provider = createAIProvider(config);
      const reply = await provider.sendMessage(
        [{ role: 'system', content: customSystem || selectedTemplate?.systemPrompt || '' },
         { role: 'user', content: userText }],
        { maxTokens: 300 }
      );
      addTurn(conversation, 'assistant', provider.isRealProvider
        ? reply.content
        : `${reply.content}\n（演示：当前使用 Mock 提供方，可在 AI 设置中配置真实模型）`);
    } catch (error) {
      console.error('[AIWorkbench] AI request failed:', error);
      addTurn(conversation, 'assistant', 'AI 服务暂不可用，请稍后重试或在 AI 设置中检查配置。');
      toast({ description: 'AI 请求失败，已保留你的提问', variant: 'error' });
    } finally {
      saveConversation(conversation);
      setActiveConversation({ ...conversation });
      setSending(false);
      refresh();
    }
  };

  const panel = 'bg-white dark:bg-gray-800 rounded-2xl p-4 shadow-sm border border-gray-100 dark:border-gray-700';
  const chip = (active: boolean) => `px-3 py-1.5 rounded-full text-xs ${active ? 'bg-indigo-600 text-white' : 'bg-gray-100 dark:bg-gray-700 text-gray-600 dark:text-gray-300'}`;

  return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-900 pb-20">
      <Header showBack title="AI 工作台" />
      <PageContainer width="wide" className="space-y-5">
        <PageHeader title="AI 工作台" subtitle="提示词模板 · 会话 · 自适应掌握度 · 用量成本 · IPA · 纠错" icon={<Bot className="w-5 h-5 text-indigo-600" />} />

        <div className="flex gap-2 overflow-x-auto pb-1 scrollbar-hide">
          {TABS.map(item => {
            const Icon = item.icon;
            return (
              <Button variant="ghost" size="sm" key={item.id} onClick={() => setTab(item.id)}
                className={`flex items-center gap-1.5 whitespace-nowrap ${chip(tab === item.id)}`}>
                <Icon className="w-3.5 h-3.5" />{item.label}
              </Button>
            );
          })}
        </div>

        {tab === 'templates' && (
          <div className="grid lg:grid-cols-2 gap-4">
            <div className={`${panel} space-y-2 max-h-[520px] overflow-y-auto`}>
              <h2 className="font-semibold text-gray-800 dark:text-white">模板库（{PROMPT_TEMPLATES.length}）</h2>
              {PROMPT_TEMPLATES.map(template => (
                <Button variant="outline" size="sm" key={template.id} onClick={() => {
                  setSelectedTemplate(template);
                  setCustomSystem(template.systemPrompt);
                }} className={`w-full text-left rounded-xl p-3 border ${selectedTemplate?.id === template.id ? 'border-indigo-400 bg-indigo-50 dark:bg-indigo-900/20' : 'border-gray-100 dark:border-gray-700'}`}>
                  <p className="text-sm font-medium text-gray-800 dark:text-white">{template.name}</p>
                  <p className="text-xs text-gray-500 line-clamp-2">{template.systemPrompt}</p>
                </Button>
              ))}
            </div>
            <div className={`${panel} space-y-3`}>
              <h2 className="font-semibold text-gray-800 dark:text-white">模板编辑器</h2>
              <textarea value={customSystem} onChange={e => setCustomSystem(e.target.value)}
                className="w-full h-40 px-3 py-2 rounded-lg border border-gray-200 dark:border-gray-600 bg-gray-50 dark:bg-gray-700 text-xs" />
              <input value={templateInput} onChange={e => setTemplateInput(e.target.value)}
                placeholder="输入内容以填充用户提示词…"
                className="w-full px-3 py-2 rounded-lg border border-gray-200 dark:border-gray-600 bg-gray-50 dark:bg-gray-700 text-sm" />
              {filled && (
                <div className="rounded-xl bg-gray-50 dark:bg-gray-700/50 p-3 text-xs space-y-1">
                  <p><span className="font-semibold">System：</span>{customSystem.slice(0, 200)}</p>
                  <p><span className="font-semibold">User：</span>{filled.user.slice(0, 200)}</p>
                </div>
              )}
            </div>
          </div>
        )}

        {tab === 'conversations' && (
          <div className="grid lg:grid-cols-[260px_1fr] gap-4">
            <div className={panel}>
              <div className="flex items-center justify-between mb-2">
                <h2 className="font-semibold text-gray-800 dark:text-white">历史会话</h2>
                <Button variant="soft" size="sm" onClick={() => { setActiveConversation(null); refresh(); }} className="text-xs text-indigo-600">新建</Button>
              </div>
              {conversations.length === 0 && <p className="text-xs text-gray-500 py-6 text-center">暂无保存的会话</p>}
              <div className="space-y-2 max-h-[480px] overflow-y-auto">
                {conversations.map(summary => (
                  <div key={summary.id} className="flex items-center gap-1 rounded-lg border border-gray-100 dark:border-gray-700 p-2">
                    <Button variant="ghost" size="sm" onClick={() => setActiveConversation(loadConversation(summary.id))}
                      className="flex-1 text-left">
                      <p className="text-sm text-gray-800 dark:text-white truncate">{summary.title}</p>
                      <p className="text-[10px] text-gray-600 dark:text-gray-300">{summary.turnCount} 轮 · {new Date(summary.updatedAt).toLocaleDateString()}</p>
                    </Button>
                    <Button variant="ghost" size="sm" onClick={() => { deleteConversation(summary.id); refresh(); }} className="text-xs text-red-500">删</Button>
                  </div>
                ))}
              </div>
            </div>
            <div className={`${panel} space-y-3`}>
              <h2 className="font-semibold text-gray-800 dark:text-white">
                {activeConversation?.title || '新会话'}
              </h2>
              <div className="space-y-2 max-h-72 overflow-y-auto">
                {(activeConversation?.turns || []).map((turn, i) => (
                  <div key={`${turn.role}-${i}`} className={`rounded-xl p-3 text-sm ${turn.role === 'user' ? 'bg-indigo-50 dark:bg-indigo-900/20' : 'bg-gray-50 dark:bg-gray-700/50'}`}>
                    <p className="text-[10px] text-gray-600 dark:text-gray-300 mb-1">{turn.role}</p>
                    <p className="text-gray-800 dark:text-white">{turn.content}</p>
                  </div>
                ))}
              </div>
              <div className="flex gap-2">
                <input value={message} onChange={e => setMessage(e.target.value)}
                  onKeyDown={e => { if (e.key === 'Enter') void sendMessage(); }}
                  placeholder="发送消息…"
                  className="flex-1 px-3 py-2 rounded-lg border border-gray-200 dark:border-gray-600 bg-gray-50 dark:bg-gray-700 text-sm" />
                <Button variant="ghost" size="sm" onClick={() => void sendMessage()} disabled={sending} className="px-4 py-2 rounded-lg bg-indigo-600 text-white text-sm disabled:opacity-50">{sending ? '发送中…' : '发送'}</Button>
              </div>
            </div>
          </div>
        )}

        {tab === 'adaptive' && (
          <div className="space-y-4">
            <div className={panel}>
              <h2 className="font-semibold text-gray-800 dark:text-white mb-3">自适应掌握度</h2>
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 text-center text-sm">
                <div><p className="text-xl font-bold text-indigo-600">{(mastery.overallMastery * 100).toFixed(0)}%</p><p className="text-xs text-gray-500">总体掌握度</p></div>
                <div><p className="text-xl font-bold text-emerald-600">{mastery.totalAttempts}</p><p className="text-xs text-gray-500">练习次数</p></div>
                <div><p className="text-xl font-bold text-amber-600">{(mastery.accuracy * 100).toFixed(0)}%</p><p className="text-xs text-gray-500">正确率</p></div>
                <div><p className="text-xl font-bold text-violet-600">{mastery.learningVelocity.toFixed(2)}</p><p className="text-xs text-gray-500">学习速度</p></div>
              </div>
              <div className="mt-3 space-y-2">
                {mastery.skillsByMastery.map(skill => (
                  <div key={skill.skillId} className="flex items-center gap-3">
                    <span className="text-xs w-32 text-gray-600 dark:text-gray-300 truncate">{skill.skillId}</span>
                    <div className="flex-1 h-2 rounded-full bg-gray-100 dark:bg-gray-700">
                      <div className="h-full bg-indigo-500 rounded-full" style={{ width: `${skill.mastery * 100}%` }} />
                    </div>
                    <span className="text-xs text-gray-500">{(skill.mastery * 100).toFixed(0)}%</span>
                  </div>
                ))}
              </div>
              <p className="mt-3 text-xs text-gray-500">建议：{mastery.recommendations.slice(0, 3).join('；') || '暂无'}</p>
            </div>
            <div className={panel}>
              <div className="flex items-center justify-between">
                <h2 className="font-semibold text-gray-800 dark:text-white">自适应选题</h2>
                <Button variant="ghost" size="sm" onClick={() => { resetAdaptiveState(); refresh(); }} className="text-xs text-red-500">重置状态</Button>
              </div>
              <p className="mt-2 text-[11px] text-amber-600 dark:text-amber-400">
                演示技能图：下方“答对/答错”仅用于预览自适应算法，不代表真实答题记录。
              </p>
              {(() => {
                const next = selectNextQuestion(DEMO_SKILLS);
                return next ? (
                  <div className="mt-2 rounded-xl bg-indigo-50 dark:bg-indigo-900/20 p-3 text-sm">
                    <p className="font-medium text-indigo-700 dark:text-indigo-300">
                      推荐技能：{DEMO_SKILLS.find(s => s.id === next.skillId)?.nameZh} · 难度 {next.difficulty}
                    </p>
                    <div className="mt-2 flex gap-2">
                      <Button variant="ghost" size="sm" onClick={() => { recordAttempt(next.skillId, true, 8000, next.difficulty); refresh(); }}
                        className="px-3 py-1 rounded bg-green-600 text-white text-xs">答对</Button>
                      <Button variant="ghost" size="sm" onClick={() => { recordAttempt(next.skillId, false, 20000, next.difficulty); refresh(); }}
                        className="px-3 py-1 rounded bg-red-500 text-white text-xs">答错</Button>
                    </div>
                  </div>
                ) : <p className="text-xs text-gray-500 mt-2">暂无可用题目</p>;
              })()}
            </div>
          </div>
        )}

        {tab === 'usage' && (
          <div className="space-y-4">
            <div className={panel}>
              <div className="flex items-center justify-between">
                <h2 className="font-semibold text-gray-800 dark:text-white">AI 用量与成本</h2>
                <Button variant="ghost" size="sm" onClick={() => { clearUsage(); refresh(); }} className="text-xs text-red-500">清空记录</Button>
              </div>
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 mt-3 text-center text-sm">
                <div><p className="text-xl font-bold text-indigo-600">{usageStats.totalTokens}</p><p className="text-xs text-gray-500">总 Token</p></div>
                <div><p className="text-xl font-bold text-emerald-600">{usageStats.totalRequests}</p><p className="text-xs text-gray-500">总请求</p></div>
                <div><p className="text-xl font-bold text-amber-600">{usageStats.todayTokens}</p><p className="text-xs text-gray-500">今日 Token</p></div>
                <div><p className="text-xl font-bold text-violet-600">${estimateCost('openai', usageStats.totalTokens, 0).toFixed(4)}</p><p className="text-xs text-gray-500">估算成本</p></div>
              </div>
            </div>
            <div className={panel}>
              <h3 className="font-semibold text-gray-800 dark:text-white mb-2">最近调用</h3>
              {usageRows.length === 0 ? <p className="text-xs text-gray-500">暂无调用记录</p> : (
                <div className="space-y-1 text-xs">
                  {usageRows.map((row) => (
                    <div key={`${row.provider}-${row.model}-${row.timestamp}`} className="flex justify-between border-b border-gray-100 dark:border-gray-700 py-1">
                      <span className="text-gray-600 dark:text-gray-300">{row.provider} / {row.model}</span>
                      <span className="text-gray-500">{row.totalTokens} tokens · {new Date(row.timestamp).toLocaleString()}</span>
                    </div>
                  ))}
                </div>
              )}
            </div>
          </div>
        )}

        {tab === 'ipa' && (
          <div className="space-y-4">
            <div className={panel}>
              <h2 className="font-semibold text-gray-800 dark:text-white mb-3">IPA 音标 drill</h2>
              <div className="flex flex-wrap gap-2">
                {IPA_SAMPLES.map(symbol => (
                  <Button variant="ghost" size="sm" key={symbol} onClick={() => setSelectedIpa(symbol)} className={chip(selectedIpa === symbol)}>
                    /{symbol}/
                  </Button>
                ))}
              </div>
              {ipaInfo && (
                <div className="mt-3 rounded-xl bg-indigo-50 dark:bg-indigo-900/20 p-3 text-sm">
                  <p className="font-semibold text-indigo-700 dark:text-indigo-300">/{ipaInfo.ipa}/ · {ipaInfo.description}</p>
                  <p className="text-xs text-gray-600 dark:text-gray-300 mt-1">口型：{ipaInfo.mouthShape} · 舌位：{ipaInfo.tonguePosition}</p>
                  <p className="text-xs text-gray-500 mt-1">常见错误：{ipaInfo.commonErrors.join('；')}</p>
                </div>
              )}
              <p className="mt-3 text-xs text-gray-500">
                示例单词 through：{pronunciation.phoneticTranscription} · 难度 {pronunciation.difficultyScore}
              </p>
            </div>
            <div className={panel}>
              <h3 className="font-semibold text-gray-800 dark:text-white mb-2">音标选择练习</h3>
              <div className="space-y-3">
                {ipaQuiz.map((question, index) => (
                  <div key={question.word} className="rounded-lg border border-gray-100 dark:border-gray-700 p-3">
                    <p className="text-sm font-medium text-gray-800 dark:text-white">{question.word}</p>
                    <div className="flex flex-wrap gap-2 mt-2">
                      {question.options.map((option, optIndex) => (
                        <Button variant="ghost" size="sm" key={option}
                          onClick={() => setIpaAnswers(prev => ({ ...prev, [index]: optIndex }))}
                          className={`px-3 py-1 rounded-full text-xs ${
                            ipaAnswers[index] === optIndex
                              ? optIndex === question.correctIndex ? 'bg-green-600 text-white' : 'bg-red-500 text-white'
                              : chip(false)
                          }`}>
                          {option}
                        </Button>
                      ))}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        )}

        {tab === 'corrections' && (
          <div className="space-y-4">
            <div className={panel}>
              <h2 className="font-semibold text-gray-800 dark:text-white mb-3">纠错与场景难度筛选</h2>
              <textarea value={correctionText} onChange={e => setCorrectionText(e.target.value)}
                placeholder="输入英文文本进行纠错分析，例如：I are go to school teh day."
                className="w-full h-28 px-3 py-2 rounded-lg border border-gray-200 dark:border-gray-600 bg-gray-50 dark:bg-gray-700 text-sm" />
              <div className="flex flex-wrap gap-2 mt-2">
                {(['all', 'error', 'warning', 'suggestion'] as const).map(level => (
                  <Button variant="ghost" size="sm" key={level} onClick={() => setSeverity(level)} className={chip(severity === level)}>{level}</Button>
                ))}
              </div>
              <div className="mt-3 space-y-1">
                {visibleCorrections.slice(0, 12).map((correction, i) => (
                  <div key={`${correction.original}-${correction.corrected}-${i}`} className="rounded-lg bg-gray-50 dark:bg-gray-700/50 p-2 text-xs">
                    <span className="font-medium text-gray-800 dark:text-white">{correction.original} → {correction.corrected}</span>
                    <span className="text-gray-500 ml-2">{correction.explanation}</span>
                  </div>
                ))}
              </div>
            </div>
            <div className={panel}>
              <h3 className="font-semibold text-gray-800 dark:text-white mb-2">口语场景难度（{scenarios.length}）</h3>
              <div className="flex flex-wrap gap-2 mb-3">
                {['all', 'beginner', 'intermediate', 'advanced'].map(level => (
                  <Button variant="ghost" size="sm" key={level} onClick={() => setScenarioDifficulty(level)} className={chip(scenarioDifficulty === level)}>{level}</Button>
                ))}
              </div>
              <div className="grid sm:grid-cols-2 gap-2">
                {scenarios.slice(0, 12).map(scenario => (
                  <div key={scenario.id} className="rounded-lg border border-gray-100 dark:border-gray-700 p-2">
                    <p className="text-sm text-gray-800 dark:text-white">{scenario.icon} {scenario.titleKey}</p>
                    <p className="text-[10px] text-gray-500">{scenario.difficulty} · {scenario.category}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        )}
      </PageContainer>
    </div>
  );
};

export default AIWorkbenchPage;
