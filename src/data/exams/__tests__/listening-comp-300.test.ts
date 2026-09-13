import { describe, it, expect } from 'vitest';
import { listeningComp300 } from '../listening-comp-300';

describe('listeningComp300', () => {
  it('has questions', () => {
    expect(listeningComp300.length).toBeGreaterThan(0);
  });
  it('each question has transcript and options', () => {
    listeningComp300.forEach((q) => {
      expect(q.transcript).toBeTruthy();
      expect(q.options.length).toBeGreaterThanOrEqual(4);
      expect(q.correctAnswer).toBeGreaterThanOrEqual(0);
    });
  });
});