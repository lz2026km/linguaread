import PageContainer from '../components/ui/PageContainer';
import PageHeader from '../components/ui/PageHeader';
import Button from '../components/ui/Button';
import React, { useEffect, useState } from 'react';
import { Bot, KeyRound, ShieldCheck, CheckCircle2, AlertTriangle } from 'lucide-react';
import Header from '../components/Header';
import { createAIProvider, checkContent, type AIProviderConfig } from '../services/ai/index';
import { PROMPT_TEMPLATES, fillTemplate } from '../services/ai/promptTemplates';
import { useToast } from '../components/ui/useToast';

const SETTINGS_KEY = 'linguaread_ai_settings';

const DEFAULT_CONFIG: AIProviderConfig & { apiKey: string } = {
  type: 'mock',
  apiKey: '',
  model: 'local-rules',
  baseUrl: '',
};

const MODELS: Record<string, string[]> = {
  openai: ['gpt-4o', 'gpt-4o-mini', 'gpt-4-turbo'],
  anthropic: ['claude-3-5-sonnet', 'claude-3-haiku'],
  azure: ['gpt-4', 'gpt-35-turbo'],
  mock: ['local-rules', 'mock-model'],
};

let configLoadFailed = false;

function loadConfig(): AIProviderConfig & { apiKey: string } {
  try {
    const raw = localStorage.getItem(SETTINGS_KEY);
    if (raw) return { ...DEFAULT_CONFIG, ...JSON.parse(raw) };
  } catch (error) {
    console.error('[AISettings] Corrupt saved AI config, using defaults:', error);
    configLoadFailed = true;
  }
  return DEFAULT_CONFIG;
}

const AISettingsPage: React.FC = () => {
  const [config, setConfig] = useState(loadConfig);
  const [safetyText, setSafetyText] = useState('');
  const [message, setMessage] = useState('');
  const [testing, setTesting] = useState(false);
  const [templateId, setTemplateId] = useState(PROMPT_TEMPLATES[0]?.id ?? '');
  const [templateInput, setTemplateInput] = useState('');
  const { toast } = useToast();

  useEffect(() => {
    if (configLoadFailed) {
      configLoadFailed = false;
      toast({ description: '已保存的 AI 配置损坏，已恢复默认值', variant: 'warning' });
    }
  }, [toast]);

  const save = () => {
    try {
      localStorage.setItem(SETTINGS_KEY, JSON.stringify(config));
      setMessage('AI 配置已保存到本地');
    } catch {
      setMessage('保存失败：本地存储不可用');
    }
  };

  const testConnection = async () => {
    setTesting(true);
    setMessage(providerIsLocal ? '正在检查本地引擎…' : '正在测试外部模型连接…');
    try {
      const provider = createAIProvider(config);
      const reply = await provider.sendMessage([{ role: 'user', content: '请解释语法' }], { maxTokens: 80 });
      setMessage(provider.isRealProvider
        ? `外部模型连接成功：${reply.content.slice(0, 80)}`
        : `本地引擎可用：${reply.content.slice(0, 80)}（未配置外部模型，未发起网络请求）`);
    } catch (error) {
      setMessage(providerIsLocal
        ? `本地引擎检查失败：${String(error)}`
        : `外部模型连接失败：${String(error)}；可改用本地引擎`);
    } finally {
      setTesting(false);
    }
  };

  // A real network call only happens with a runtime-supplied key and a
  // non-local provider type. Everything else runs the on-device engine.
  const providerIsLocal = config.type === 'mock' || !config.apiKey?.trim();
  const safetyCheck = checkContent(safetyText);
  const selectedTemplate = PROMPT_TEMPLATES.find(template => template.id === templateId) ?? PROMPT_TEMPLATES[0];
  const promptPreview = selectedTemplate && templateInput.trim()
    ? fillTemplate(selectedTemplate, templateInput)
    : null;

  return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-900 pb-20">
      <Header showBack title="AI 设置" />
      <PageContainer width="default" className="space-y-5">
        <PageHeader title="AI 服务设置" subtitle="模型提供方、API Key 与内容安全" icon={<Bot className="w-5 h-5 text-indigo-600" />} />

        <section className="grid gap-3 sm:grid-cols-2" aria-label="引擎状态">
          <div className="rounded-2xl border border-emerald-200 bg-emerald-50 p-4 dark:border-emerald-800 dark:bg-emerald-900/20">
            <h2 className="flex items-center gap-2 text-sm font-semibold text-emerald-800 dark:text-emerald-200">
              <CheckCircle2 className="h-4 w-4" />本地引擎 · 已可用
            </h2>
            <p className="mt-2 text-xs leading-relaxed text-emerald-700 dark:text-emerald-300">
              语法规则、短语表和写作检查都在浏览器内运行，无需联网。聊天、AI 导师和助手在未配置密钥时都使用这套引擎，并会在回答中标注依据。
            </p>
          </div>
          <div className="rounded-2xl border border-amber-200 bg-amber-50 p-4 dark:border-amber-800 dark:bg-amber-900/20">
            <h2 className="flex items-center gap-2 text-sm font-semibold text-amber-800 dark:text-amber-200">
              <AlertTriangle className="h-4 w-4" />外部模型 · 演示 / 未配置
            </h2>
            <p className="mt-2 text-xs leading-relaxed text-amber-700 dark:text-amber-300">
              只有选择外部提供方并填入运行时 API Key 才会发起网络请求。当前未配置时不会调用任何远程模型，相关入口按演示处理。
            </p>
          </div>
        </section>

        {message && (
          <p className={`rounded-lg p-3 text-sm ${message.includes('失败') ? 'bg-red-50 dark:bg-red-900/20 text-red-700 dark:text-red-300' : 'bg-green-50 dark:bg-green-900/20 text-green-700 dark:text-green-300'}`}>
            {message}
          </p>
        )}

        <section className="bg-white dark:bg-gray-800 rounded-2xl p-4 shadow-sm border border-gray-100 dark:border-gray-700 space-y-3">
          <h2 className="font-semibold text-gray-800 dark:text-white flex items-center gap-2">
            <KeyRound className="w-4 h-4 text-amber-500" />提供方与模型
          </h2>
          <div className="grid sm:grid-cols-2 gap-3">
            <label className="text-xs text-gray-600 dark:text-gray-300">
              提供方
              <select value={config.type}
                onChange={e => setConfig(prev => ({
                  ...prev,
                  type: e.target.value as AIProviderConfig['type'],
                  model: MODELS[e.target.value]?.[0] || '',
                }))}
                className="mt-1 w-full px-3 py-2 rounded-lg border border-gray-200 dark:border-gray-600 bg-gray-50 dark:bg-gray-700 text-sm">
                <option value="mock">本地引擎（默认 · 无需联网）</option>
                <option value="openai">OpenAI</option>
                <option value="anthropic">Anthropic</option>
                <option value="azure">Azure OpenAI</option>
              </select>
            </label>
            <label className="text-xs text-gray-600 dark:text-gray-300">
              模型
              <select value={config.model}
                onChange={e => setConfig(prev => ({ ...prev, model: e.target.value }))}
                className="mt-1 w-full px-3 py-2 rounded-lg border border-gray-200 dark:border-gray-600 bg-gray-50 dark:bg-gray-700 text-sm">
                {(MODELS[config.type] || []).map(model => <option key={model} value={model}>{model}</option>)}
              </select>
            </label>
          </div>
          <label className="block text-xs text-gray-600 dark:text-gray-300">
            API Key（仅保存在本机 localStorage）
            <input type="password" value={config.apiKey || ''}
              onChange={e => setConfig(prev => ({ ...prev, apiKey: e.target.value }))}
              placeholder="留空即只使用本地引擎"
              className="mt-1 w-full px-3 py-2 rounded-lg border border-gray-200 dark:border-gray-600 bg-gray-50 dark:bg-gray-700 text-sm" />
            <span className="mt-1 block text-[11px] text-gray-500 dark:text-gray-400">
              应用不会从构建环境变量读取密钥；留空不会发起任何外部 AI 请求。
            </span>
          </label>
          <label className="block text-xs text-gray-600 dark:text-gray-300">
            Base URL / Endpoint（可选）
            <input value={config.baseUrl || config.endpoint || ''}
              onChange={e => setConfig(prev => ({ ...prev, baseUrl: e.target.value }))}
              placeholder="https://api.example.com/v1"
              className="mt-1 w-full px-3 py-2 rounded-lg border border-gray-200 dark:border-gray-600 bg-gray-50 dark:bg-gray-700 text-sm" />
          </label>
          <div className="flex gap-2 pt-1">
            <Button variant="ghost" size="sm" onClick={save} className="px-4 py-2 rounded-lg bg-indigo-600 text-white text-sm">保存配置</Button>
            <Button variant="ghost" size="sm" onClick={() => void testConnection()} disabled={testing}
              className="px-4 py-2 rounded-lg bg-gray-100 dark:bg-gray-700 text-sm disabled:opacity-50">
              {testing ? '测试中…' : '测试连接'}
            </Button>
          </div>
        </section>

        <section className="bg-white dark:bg-gray-800 rounded-2xl p-4 shadow-sm border border-gray-100 dark:border-gray-700 space-y-3">
          <h2 className="font-semibold text-gray-800 dark:text-white flex items-center gap-2">
            <Bot className="w-4 h-4 text-violet-500" />提示词模板（promptTemplates）
          </h2>
          <label className="block text-xs text-gray-600 dark:text-gray-300">
            模板
            <select value={templateId} onChange={e => setTemplateId(e.target.value)}
              className="mt-1 w-full px-3 py-2 rounded-lg border border-gray-200 dark:border-gray-600 bg-gray-50 dark:bg-gray-700 text-sm">
              {PROMPT_TEMPLATES.map(template => (
                <option key={template.id} value={template.id}>{template.name}</option>
              ))}
            </select>
          </label>
          <label className="block text-xs text-gray-600 dark:text-gray-300">
            输入
            <textarea value={templateInput} onChange={e => setTemplateInput(e.target.value)}
              placeholder="输入要填充模板的内容…"
              className="mt-1 w-full h-20 px-3 py-2 rounded-lg border border-gray-200 dark:border-gray-600 bg-gray-50 dark:bg-gray-700 text-sm" />
          </label>
          {promptPreview && (
            <pre className="max-h-40 overflow-auto rounded-lg bg-gray-50 dark:bg-gray-900 p-2 text-[11px] whitespace-pre-wrap">
              {promptPreview.system}
              {'\n\n'}
              {promptPreview.user}
            </pre>
          )}
        </section>

        <section className="bg-white dark:bg-gray-800 rounded-2xl p-4 shadow-sm border border-gray-100 dark:border-gray-700">
          <h2 className="font-semibold text-gray-800 dark:text-white flex items-center gap-2 mb-3">
            <ShieldCheck className="w-4 h-4 text-emerald-500" />内容安全检查
          </h2>          <textarea value={safetyText} onChange={e => setSafetyText(e.target.value)}
            placeholder="输入待检测文本…"
            className="w-full h-28 px-3 py-2 rounded-lg border border-gray-200 dark:border-gray-600 bg-gray-50 dark:bg-gray-700 text-sm" />
          {safetyText.trim() && (
            <div className={`mt-2 flex items-center gap-2 text-sm ${safetyCheck.safe ? 'text-green-600' : 'text-red-600'}`}>
              {safetyCheck.safe ? <CheckCircle2 className="w-4 h-4" /> : <AlertTriangle className="w-4 h-4" />}
              {safetyCheck.safe ? '内容安全' : `已拦截：${safetyCheck.reason || safetyCheck.category || '不合规内容'}`}
            </div>
          )}
        </section>
      </PageContainer>
    </div>
  );
};

export default AISettingsPage;
