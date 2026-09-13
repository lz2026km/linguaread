import { describe, it, expect } from 'vitest';

const formatTime = (seconds: number): string => {
  const m = Math.floor(seconds / 60);
  const s = seconds % 60;
  return `${m}:${String(s).padStart(2, '0')}`;
};

describe('formatTime', () => {
  it('formats zero seconds', () => expect(formatTime(0)).toBe('0:00'));
  it('formats 60 seconds', () => expect(formatTime(60)).toBe('1:00'));
  it('formats 90 seconds', () => expect(formatTime(90)).toBe('1:30'));
  it('formats 125 seconds', () => expect(formatTime(125)).toBe('2:05'));
});