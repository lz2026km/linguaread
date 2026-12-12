import { beforeEach, describe, expect, it } from 'vitest';
import { DEFAULT_PARAMETERS, getCardsForReview, initializeCard } from '../fsrs';
import { addCardsToSchedule, getTodayDeck } from '../scheduler';
import {
  DEFAULT_DAILY_LIMITS,
  getDailyLimits,
  LEECH_THRESHOLD,
  setDailyLimits,
} from '../unifiedDeck';
import { SRS_DEFAULTS } from '../../../constants/defaults';

const LIMITS_KEY = 'linguaread_unified_srs_limits_v1';

describe('SRS 默认值与兼容性', () => {
  beforeEach(() => {
    localStorage.clear();
  });

  it('每日限额缺键或损坏时回退到调优后的默认值', () => {
    expect(getDailyLimits()).toEqual({ newCards: 15, reviews: 80 });

    localStorage.setItem(LIMITS_KEY, '{bad-json');
    expect(getDailyLimits()).toEqual(DEFAULT_DAILY_LIMITS);

    localStorage.setItem(LIMITS_KEY, JSON.stringify({ newCards: -3, reviews: 'x' }));
    expect(getDailyLimits()).toEqual(DEFAULT_DAILY_LIMITS);
  });

  it('已保存的合法限额不会被默认值覆盖，部分字段仍回退', () => {
    localStorage.setItem(LIMITS_KEY, JSON.stringify({ newCards: 7 }));
    expect(getDailyLimits()).toEqual({ newCards: 7, reviews: SRS_DEFAULTS.dailyReviews });
  });

  it('恢复默认限额后再次读取得到推荐值', () => {
    setDailyLimits({ newCards: 40, reviews: 200 });
    expect(getDailyLimits()).toEqual({ newCards: 40, reviews: 200 });

    setDailyLimits(DEFAULT_DAILY_LIMITS);
    expect(getDailyLimits()).toEqual({ newCards: 15, reviews: 80 });
  });

  it('复习批量默认 15 张，可用显式数量覆盖', () => {
    const cards = Array.from({ length: 25 }, (_, index) => initializeCard(`word-${index}`));
    expect(getCardsForReview(cards)).toHaveLength(15);
    expect(getCardsForReview(cards, 5)).toHaveLength(5);
  });

  it('今日卡片默认批量与统一限额保持一致', () => {
    addCardsToSchedule(Array.from({ length: 25 }, (_, index) => ({ word: `deck-${index}` })));
    expect(getTodayDeck()).toHaveLength(SRS_DEFAULTS.reviewBatchSize);
    expect(getTodayDeck(3)).toHaveLength(3);
  });

  it('FSRS 参数来自统一登记表', () => {
    expect(DEFAULT_PARAMETERS.requestRetention).toBe(SRS_DEFAULTS.requestRetention);
    expect(DEFAULT_PARAMETERS.maximumInterval).toBe(SRS_DEFAULTS.maximumInterval);
    expect(DEFAULT_PARAMETERS.w).toEqual(SRS_DEFAULTS.w);
    expect(LEECH_THRESHOLD).toBe(SRS_DEFAULTS.leechThreshold);
  });
});
