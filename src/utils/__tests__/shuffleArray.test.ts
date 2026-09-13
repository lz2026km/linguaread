import { describe, it, expect } from 'vitest';

const shuffleArray = <T>(arr: T[]): T[] => [...arr].sort(() => Math.random() - 0.5);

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
});