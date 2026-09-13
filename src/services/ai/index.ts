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
export interface AIProviderConfig { type: 'openai' | 'anthropic' | 'azure' | 'mock'; apiKey?: string; model?: string; baseUrl?: string; }

export interface AIProvider {
  sendMessage(messages: Array<{ role: string; content: string }>, options?: { temperature?: number; maxTokens?: number }): Promise<{ role: string; content: string; timestamp: string }>;
}

export function createAIProvider(config: AIProviderConfig): AIProvider {
  // Mock provider for demo
  const mockResponses: Record<string, string> = {
    grammar: '**Grammar Explanation:**\nThe sentence uses the present perfect tense to describe an action that happened at an unspecified time in the past.\n\n**Structure:** Subject + has/have + past participle\n\n**Example:** She has visited Paris three times.\n\nThe present perfect connects past actions to the present moment.',
    vocabulary: '**Vocabulary:**\nThe word means "to make something more efficient or effective."\n\n**Synonyms:** optimize, enhance, improve\n**Antonyms:** worsen, degrade\n\n**Example:** We need to streamline our workflow to meet the deadline.',
    default: 'I\'m your AI learning assistant! I can help with grammar explanations, vocabulary definitions, writing feedback, and conversation practice. What would you like to learn about?',
  };

  return {
    async sendMessage(messages) {
      await new Promise(r => setTimeout(r, 800 + Math.random() * 1200));
      const lastMsg = messages[messages.length - 1]?.content.toLowerCase() || '';
      let response = mockResponses.default;
      if (lastMsg.includes('grammar') || lastMsg.includes('语法')) response = mockResponses.grammar;
      else if (lastMsg.includes('vocabulary') || lastMsg.includes('词汇') || lastMsg.includes('word')) response = mockResponses.vocabulary;
      else if (lastMsg.includes('write') || lastMsg.includes('essay') || lastMsg.includes('写')) {
        response = '**Writing Feedback:**\n\nYour writing shows good vocabulary usage. Here are suggestions:\n\n1. **Grammar:** Consider using more complex sentence structures\n2. **Vocabulary:** Try incorporating academic vocabulary\n3. **Coherence:** Add transition words between paragraphs\n4. **Structure:** Ensure each paragraph has a clear topic sentence\n\nOverall score: 75/100';
      } else if (lastMsg.includes('translate') || lastMsg.includes('翻译')) {
        response = '**Translation:**\nThe sentence translates to: "学习是一生的旅程，每一天都带来新的机会。"\n\nKey vocabulary: journey (旅程), opportunity (机会)';
      }
      return { role: 'assistant', content: response, timestamp: new Date().toISOString() };
    },
  };
}
