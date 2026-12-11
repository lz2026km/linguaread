import { describe, it, expect } from 'vitest';
import { shuffleArray } from '../shuffle';

describe('shuffleArray', () => {
  it('returns same length', () => {
    const arr = [1, 2, 3, 4, 5];
    expect(shuffleArray(arr).length).toBe(5);
  });

  it('does not mutate original', () => {
    const arr = [1, 2, 3];
    const result = shuffleArray(arr);
    expect(arr).toEqual([1, 2, 3]);
    expect(result).not.toBe(arr);
  });

  it('contains same elements', () => {
    const arr = [1, 2, 3];
    expect(shuffleArray(arr).sort()).toEqual([1, 2, 3]);
  });

  it('produces varied orderings', () => {
    const arr = [1, 2, 3, 4, 5, 6, 7, 8];
    const orders = new Set<string>();
    for (let i = 0; i < 30; i += 1) orders.add(shuffleArray(arr).join(','));
    expect(orders.size).toBeGreaterThan(1);
  });
});
