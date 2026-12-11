import { answerLocalTutor, type LocalTutorContext } from './localTutorEngine';

export interface LocalTutorProvider {
  sendMessage(
    messages: Array<{ role: string; content: string }>,
    options?: { temperature?: number; maxTokens?: number }
  ): Promise<{ role: string; content: string; timestamp: string }>;
  /** Always false: this adapter never performs a network request. */
  readonly isRealProvider: false;
}

/**
 * Adapts the deterministic local engine to the same message shape used by the
 * remote providers, so pages can keep their existing send/history flow.
 */
export function createLocalTutorProvider(baseContext: LocalTutorContext = {}): LocalTutorProvider {
  return {
    isRealProvider: false,
    async sendMessage(messages) {
      const typed = messages.map(message => ({
        role: message.role === 'assistant' ? 'assistant' : message.role === 'system' ? 'system' : 'user',
        content: message.content,
      }));
      const lastUserIndex = typed.findIndex((message, index) =>
        message.role === 'user' && !typed.slice(index + 1).some(later => later.role === 'user')
      );
      const lastUser = lastUserIndex >= 0 ? typed[lastUserIndex] : undefined;
      const history = typed
        .slice(0, lastUserIndex >= 0 ? lastUserIndex : typed.length)
        .filter(message => message.role === 'user' || message.role === 'assistant')
        .map(message => ({ role: message.role as 'user' | 'assistant', content: message.content }));

      const answer = answerLocalTutor(lastUser?.content ?? '', {
        ...baseContext,
        history: [...(baseContext.history ?? []), ...history].slice(-10),
      });
      return {
        role: 'assistant',
        content: answer.text,
        timestamp: new Date().toISOString(),
      };
    },
  };
}
