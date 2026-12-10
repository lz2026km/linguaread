import { describe, it, expect } from 'vitest';
import { shouldVirtualize, VIRTUALIZATION_THRESHOLD } from '../VirtualizedList';

describe('shouldVirtualize', () => {
  it('keeps short lists in the normal DOM flow', () => {
    expect(shouldVirtualize(VIRTUALIZATION_THRESHOLD, 120, 640)).toBe(false);
    expect(shouldVirtualize(10, 120, 640)).toBe(false);
  });

  it('virtualizes long content-heavy lists', () => {
    expect(shouldVirtualize(355, 132, 640)).toBe(true);
    expect(shouldVirtualize(2495, 60, 640)).toBe(true);
  });

  it('ignores invalid dimensions', () => {
    expect(shouldVirtualize(1000, 0, 640)).toBe(false);
    expect(shouldVirtualize(1000, 120, 0)).toBe(false);
  });
});
