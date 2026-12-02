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
  /**
   * Capability flag: true only when a caller supplied an API key at runtime.
   * False means the mock provider is in use and no network AI call is made.
   */
  readonly isRealProvider: boolean;
}

type TypedChatMessage = { role: 'system' | 'user' | 'assistant'; content: string };

function toTypedChatMessages(messages: Array<{ role: string; content: string }>): TypedChatMessage[] {
  return messages.map(m => ({
    role: m.role === 'assistant' ? 'assistant' : m.role === 'system' ? 'system' : 'user',
    content: m.content,
  }));
}

/**
 * API keys are never read from `import.meta.env.VITE_*`: Vite inlines those
 * values into the client bundle at build time, exposing them to every visitor.
 * A key must be supplied by the caller at runtime (e.g. fetched from a server
 * proxy or entered in settings); otherwise we deliberately fall back to mock.
 */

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
    isRealProvider: false,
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
  // Runtime-supplied key only. No build-time environment reads: VITE_* values
  // are embedded in the bundle and must never hold secrets.
  const apiKey = config.apiKey?.trim();
  const canUseReal = flagEnabled && requestedType !== 'mock' && !!apiKey;

  if (!canUseReal) {
    if (import.meta.env.DEV && requestedType !== 'mock' && !apiKey) {
      console.warn('[ai] No runtime API key supplied; using the mock provider.');
    }
    return createMockAdapter();
  }

  const requester = buildRequester(requestedType, apiKey!, config);
  return {
    isRealProvider: true,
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
