import { describe, test, expect } from 'vitest';
import { createAIProvider } from '../index';

describe('createAIProvider', () => {
  test('creates mock provider for mock type', () => {
    const provider = createAIProvider({ type: 'mock' });
    expect(provider).toBeDefined();
    expect(typeof provider.sendMessage).toBe('function');
  });

  test('creates mock provider for unknown type as fallback', () => {
    const provider = createAIProvider({ type: 'unknown' as any });
    expect(provider).toBeDefined();
    expect(typeof provider.sendMessage).toBe('function');
  });

  test('returned provider sendMessage resolves', async () => {
    const provider = createAIProvider({ type: 'mock' });
    const response = await provider.sendMessage([{ role: 'user', content: 'hello' }]);
    expect(response.role).toBe('assistant');
    expect(response.content).toBeTruthy();
    expect(response.timestamp).toBeTruthy();
  });
});
