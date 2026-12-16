import { describe, expect, it } from 'vitest';
import { homeDigestData } from '../../../data/generated/homeDigest';
import { getCompactHomeDigest } from '../homeCompactDigest';

describe('getCompactHomeDigest', () => {
  it('exposes real counts, course preview, exam levels and today quote/idiom from the compact index', () => {
    const digest = getCompactHomeDigest();

    expect(digest.articleCount).toBe(homeDigestData.articleCount);
    expect(digest.articleCount).toBeGreaterThan(0);
    const sumByLevel = Object.values(digest.articleCountByLevel).reduce((sum, count) => sum + count, 0);
    expect(sumByLevel).toBe(digest.articleCount);

    expect(digest.courseCount).toBe(homeDigestData.courseCount);
    expect(digest.courseCount).toBeGreaterThan(0);
    expect(digest.coursePreview.length).toBeGreaterThan(0);
    expect(digest.coursePreview.length).toBeLessThanOrEqual(4);
    expect(digest.coursePreview[0]).toEqual(
      expect.objectContaining({ id: expect.any(String), titleZh: expect.any(String), unitCount: expect.any(Number) }),
    );

    expect(digest.examLevels.length).toBeGreaterThan(0);
    expect(digest.examLevels.some((level) => level.count > 0)).toBe(true);

    expect(digest.quote?.text).toBeTruthy();
    expect(digest.quote?.author).toBeTruthy();
    expect(digest.idiom?.phrase).toBeTruthy();
    expect(digest.idiom?.meaning).toBeTruthy();
    expect(getCompactHomeDigest()).toBe(digest);
  });
});
