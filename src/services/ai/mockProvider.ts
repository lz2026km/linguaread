import { answerLocalTutor } from './localTutorEngine';
import type { AIMessage, AIProvider, AISendOptions } from './types';

const sleep = (ms: number) => new Promise(resolve => setTimeout(resolve, ms));

/**
 * Backwards-compatible name kept for existing callers/tests. It no longer
 * returns canned demo text: every reply comes from the deterministic local
 * tutoring engine, with no network access.
 */
export function createMockProvider(): AIProvider {
  return {
    isRealProvider: false,
    async sendMessage(messages: AIMessage[], _options?: AISendOptions): Promise<AIMessage> {
      const lastUserMessage = [...messages].reverse().find(message => message.role === 'user');
      const answer = answerLocalTutor(lastUserMessage?.content ?? '');
      await sleep(300);
      return {
        role: 'assistant',
        content: answer.text,
        timestamp: new Date().toISOString(),
      };
    },
  };
}
