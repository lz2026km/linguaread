import { describe, it, expect, beforeEach, afterEach } from 'vitest';
import {
  initFeatureFlags,
  isFeatureEnabled,
  getFeatureFlag,
  setFeatureFlagOverride,
  clearFeatureFlagOverride,
  getAllFeatureFlags,
  destroyFeatureFlags,
} from '../featureFlags/featureFlags';

describe('featureFlags', () => {
  beforeEach(() => {
    localStorage.clear();
    destroyFeatureFlags();
  });

  afterEach(() => {
    destroyFeatureFlags();
    localStorage.clear();
  });

  it('reads registered flags with type coercion', () => {
    initFeatureFlags({ flags: { darkMode: true, label: 'x', count: 2 } });
    expect(isFeatureEnabled('darkMode')).toBe(true);
    expect(isFeatureEnabled('label')).toBe(false);
    expect(isFeatureEnabled('count')).toBe(true);
    expect(getFeatureFlag('label', 'fallback')).toBe('x');
    expect(getFeatureFlag('missing', 'fallback')).toBe('fallback');
  });

  it('applies and clears overrides', () => {
    initFeatureFlags({ flags: { beta: false } });
    expect(isFeatureEnabled('beta')).toBe(false);

    setFeatureFlagOverride('beta', true);
    expect(isFeatureEnabled('beta')).toBe(true);
    expect(getAllFeatureFlags().beta).toBe(true);

    clearFeatureFlagOverride('beta');
    expect(isFeatureEnabled('beta', false)).toBe(false);
  });

  it('persists flags across initialisation', () => {
    initFeatureFlags({ flags: { saved: true } });
    initFeatureFlags({ flags: {} });
    expect(isFeatureEnabled('saved')).toBe(true);
  });
});
