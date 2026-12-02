import { OpenAIProvider } from './providers/openaiProvider';
import { AnthropicProvider } from './providers/anthropicProvider';
import { AzureOpenAIProvider } from './providers/azureProvider';
import { createMockProvider } from './mockProvider';
import { filterResponse } from './safetyFilter';
import { isFeatureEnabled } from '../featureFlags/featureFlags';

export { OpenAIProvider, createOpenAIProvider } from './providers/openaiProvider';
export type { OpenAIConfig, ChatMessage as OpenAIChatMessage, ChatCompletionResponse as OpenAIChatResponse, StreamChunk as OpenAIStreamChunk } from './providers/openaiProvider';

export { AnthropicProvider, createAnthropicProvider } from './providers/anthropicProvider';
export type { AnthropicConfig } from './providers/anthropicProvider';

export { AzureOpenAIProvider, createAzureProvider } from './providers/azureProvider';
export type { AzureConfig } from './providers/azureProvider';

export {
  createConversation,
  addTurn,
  toChatMessages,
  getRecentContext,
  saveConversation,
  loadConversation,
  loadConversations,
  deleteConversation,
  clearConversations,
  getConversationSummaries,
} from './conversationContext';
export type { ConversationContext, ConversationTurn } from './conversationContext';

export {
  PROMPT_TEMPLATES,
  getPromptTemplate,
  fillTemplate,
  createGrammarPrompt,
  createVocabularyPrompt,
  createEssayFeedbackPrompt,
  createTranslationPrompt,
  createConversationPrompt,
} from './promptTemplates';
export type { PromptTemplate } from './promptTemplates';

export {
  trackUsage,
  loadUsage,
  getUsageStats,
  clearUsage,
  estimateCost,
} from './usageTracker';
export type { UsageRecord, UsageStats } from './usageTracker';

export {
  checkContent,
  filterResponse,
  isSafeQuery,
} from './safetyFilter';
export type { SafetyCheckResult } from './safetyFilter';

// AI Provider factory
export interface AIProviderConfig {
  type: 'openai' | 'anthropic' | 'azure' | 'mock';
  apiKey?: string;
  model?: string;
  baseUrl?: string;
  endpoint?: string;
}

export interface AIProvider {
  sendMessage(messages: Array<{ role: string; content: string }>, options?: { temperature?: number; maxTokens?: number }): Promise<{ role: string; content: string; timestamp: string }>;
}

type TypedChatMessage = { role: 'system' | 'user' | 'assistant'; content: string };

function toTypedChatMessages(messages: Array<{ role: string; content: string }>): TypedChatMessage[] {
  return messages.map(m => ({
    role: m.role === 'assistant' ? 'assistant' : m.role === 'system' ? 'system' : 'user',
    content: m.content,
  }));
}

function readEnv(key: string): string | undefined {
  try {
    const env = import.meta.env as unknown as Record<string, string | undefined>;
    return env[key];
  } catch {
    return undefined;
  }
}

function getEnvApiKey(type: AIProviderConfig['type']): string | undefined {
  if (type === 'openai') return readEnv('VITE_OPENAI_API_KEY');
  if (type === 'anthropic') return readEnv('VITE_ANTHROPIC_API_KEY');
  if (type === 'azure') return readEnv('VITE_AZURE_OPENAI_API_KEY');
  return undefined;
}

function buildRequester(
  type: AIProviderConfig['type'],
  apiKey: string,
  config: AIProviderConfig
): (messages: TypedChatMessage[]) => Promise<{ content: string }> {
  if (type === 'openai') {
    const provider = new OpenAIProvider({
      apiKey,
      model: config.model,
      baseUrl: config.baseUrl,
    });
    return messages => provider.chat(messages);
  }
  if (type === 'anthropic') {
    const provider = new AnthropicProvider({
      apiKey,
      model: config.model,
      baseUrl: config.baseUrl,
    });
    return messages => provider.chat(messages);
  }
  const provider = new AzureOpenAIProvider({
    apiKey,
    endpoint: config.endpoint || config.baseUrl,
    deploymentName: config.model,
  });
  return messages => provider.chat(messages);
}

function createMockAdapter(): AIProvider {
  const mock = createMockProvider();
  return {
    async sendMessage(messages, options) {
      const typed = toTypedChatMessages(messages)
        .filter(m => m.role !== 'system')
        .map(m => ({ role: m.role as 'user' | 'assistant', content: m.content, timestamp: new Date().toISOString() }));
      try {
        const res = await mock.sendMessage(typed, options);
        return { role: res.role, content: filterResponse(res.content), timestamp: res.timestamp };
      } catch {
        return {
          role: 'assistant',
          content: 'AI 服务暂不可用，请稍后再试。',
          timestamp: new Date().toISOString(),
        };
      }
    },
  };
}

export function createAIProvider(config: AIProviderConfig): AIProvider {
  const requestedType = config.type ?? 'mock';
  const flagEnabled = isFeatureEnabled('ai.realProviders', true);
  const apiKey = config.apiKey || getEnvApiKey(requestedType);
  const canUseReal = flagEnabled && requestedType !== 'mock' && !!apiKey;

  if (!canUseReal) {
    return createMockAdapter();
  }

  const requester = buildRequester(requestedType, apiKey, config);
  return {
    async sendMessage(messages) {
      const typed = toTypedChatMessages(messages);
      try {
        const res = await requester(typed);
        return {
          role: 'assistant',
          content: filterResponse(res.content),
          timestamp: new Date().toISOString(),
        };
      } catch {
        return createMockAdapter().sendMessage(messages);
      }
    },
  };
}
