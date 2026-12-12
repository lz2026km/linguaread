import { describe, expect, it } from 'vitest';
import {
  LEARNING_REFERENCE_DEFAULTS,
  READER_DEFAULTS,
  SLEEP_TIMER_OPTIONS,
  SRS_DEFAULTS,
  STORAGE_VERSION,
  TTS_DEFAULTS,
  TTS_LIMITS,
  VOICE_REFERENCE_DEFAULTS,
} from '../defaults';

describe('constants/defaults（v7.1.39 参数调优）', () => {
  it('阅读排版落在舒适区间', () => {
    expect(READER_DEFAULTS.fontSize).toBe(18);
    expect(READER_DEFAULTS.lineHeight).toBeGreaterThanOrEqual(1.75);
    expect(READER_DEFAULTS.lineHeight).toBeLessThanOrEqual(1.85);
    expect(READER_DEFAULTS.contentWidth).toBeGreaterThanOrEqual(720);
    expect(READER_DEFAULTS.contentWidth).toBeLessThanOrEqual(780);
    expect(READER_DEFAULTS.translationFontSize).toBeGreaterThan(15);
  });

  it('朗读默认值温和：语速略慢于原值，定时默认关闭', () => {
    expect(TTS_DEFAULTS.speed).toBeLessThan(1);
    expect(TTS_DEFAULTS.speed).toBeGreaterThanOrEqual(TTS_LIMITS.minSpeed);
    expect(TTS_DEFAULTS.pitch).toBe(1);
    expect(TTS_DEFAULTS.sleepMinutes).toBe(0);
    expect(TTS_DEFAULTS.loopTarget).toBeGreaterThan(1);
    expect(SLEEP_TIMER_OPTIONS).toContain(30);
    expect(SLEEP_TIMER_OPTIONS[0]).toBe(0);
  });

  it('SRS 参数保守合理且权重完整', () => {
    expect(SRS_DEFAULTS.requestRetention).toBeGreaterThan(0.8);
    expect(SRS_DEFAULTS.requestRetention).toBeLessThanOrEqual(1);
    expect(SRS_DEFAULTS.maximumInterval).toBeLessThan(36500);
    expect(SRS_DEFAULTS.reviewBatchSize).toBeLessThan(20);
    expect(SRS_DEFAULTS.dailyNewCards).toBeLessThan(20);
    expect(SRS_DEFAULTS.dailyReviews).toBeLessThan(100);
    expect(SRS_DEFAULTS.leechThreshold).toBeLessThan(8);
    expect(SRS_DEFAULTS.w).toHaveLength(20);
    expect(SRS_DEFAULTS.w.every((value) => Number.isFinite(value))).toBe(true);
  });

  it('学习/检索参考项保持既有行为', () => {
    expect(LEARNING_REFERENCE_DEFAULTS.dailyGoalMinutes).toBe(15);
    expect(LEARNING_REFERENCE_DEFAULTS.dailyGoalWords).toBe(10);
    expect(LEARNING_REFERENCE_DEFAULTS.quizBatchSize).toBe(20);
    expect(LEARNING_REFERENCE_DEFAULTS.examPageSize).toBe(20);
    expect(LEARNING_REFERENCE_DEFAULTS.searchResultLimit).toBe(20);
    expect(LEARNING_REFERENCE_DEFAULTS.queryCacheTtlMs).toBe(60 * 1000);
    expect(LEARNING_REFERENCE_DEFAULTS.corpusCacheTtlMs).toBe(5 * 60 * 1000);
    expect(VOICE_REFERENCE_DEFAULTS.speechRate).toBe(0.8);
    expect(STORAGE_VERSION).toBe(7);
  });
});
