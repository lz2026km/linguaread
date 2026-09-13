import { describe, test, expect, vi } from 'vitest';
import { createMockProvider } from '../mockProvider';
import { AIMessage } from '../types';

describe('mockProvider', () => {
  vi.useFakeTimers();

  test('createMockProvider returns provider with sendMessage', () => {
    const provider = createMockProvider();
    expect(provider).toBeDefined();
    expect(typeof provider.sendMessage).toBe('function');
  });

  test('sendMessage returns response for grammar question', async () => {
    const provider = createMockProvider();
    const messages: AIMessage[] = [
      { role: 'user', content: '请解释语法问题', timestamp: new Date().toISOString() },
    ];
    const promise = provider.sendMessage(messages);
    vi.advanceTimersByTime(2000);
    const response = await promise;

    expect(response.content).toContain('语法');
    expect(response.role).toBe('assistant');
  });

  test('sendMessage returns response for vocabulary question', async () => {
    const provider = createMockProvider();
    const messages: AIMessage[] = [
      { role: 'user', content: '如何背单词', timestamp: new Date().toISOString() },
    ];
    const promise = provider.sendMessage(messages);
    vi.advanceTimersByTime(2000);
    const response = await promise;

    expect(response.content).toContain('单词');
    expect(response.role).toBe('assistant');
  });

  test('sendMessage returns default response for unknown input', async () => {
    const provider = createMockProvider();
    const messages: AIMessage[] = [
      { role: 'user', content: 'randomxyz', timestamp: new Date().toISOString() },
    ];
    const promise = provider.sendMessage(messages);
    vi.advanceTimersByTime(2000);
    const response = await promise;

    expect(response.content).toContain('老刘爱英语');
    expect(response.role).toBe('assistant');
  });

  test('sendMessage includes timestamp', async () => {
    const provider = createMockProvider();
    const messages: AIMessage[] = [
      { role: 'user', content: 'hello', timestamp: new Date().toISOString() },
    ];
    const promise = provider.sendMessage(messages);
    vi.advanceTimersByTime(2000);
    const response = await promise;

    expect(response.timestamp).toBeDefined();
    expect(typeof response.timestamp).toBe('string');
    expect(new Date(response.timestamp).getTime()).not.toBeNaN();
  });

  test('sendMessage response has role assistant', async () => {
    const provider = createMockProvider();
    const messages: AIMessage[] = [
      { role: 'user', content: 'test', timestamp: new Date().toISOString() },
    ];
    const promise = provider.sendMessage(messages);
    vi.advanceTimersByTime(2000);
    const response = await promise;

    expect(response.role).toBe('assistant');
  });
});
