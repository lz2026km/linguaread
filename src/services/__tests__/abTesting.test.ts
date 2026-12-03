import { describe, it, expect, beforeEach, afterEach } from 'vitest';
import {
  initExperiments,
  getVariant,
  isInExperiment,
  getAllAssignments,
  resetExperiment,
  trackExperimentExposure,
  trackExperimentConversion,
} from '../experiments/abTesting';
import { getEventCount } from '../analytics/eventBus';

const experiments = [
  {
    id: 'hero-copy',
    name: 'Hero copy test',
    enabled: true,
    variants: [
      { id: 'control', name: 'Control', weight: 50 },
      { id: 'variant-b', name: 'Variant B', weight: 50, config: { value: 'new-copy' } },
    ],
  },
];

describe('abTesting', () => {
  beforeEach(() => {
    localStorage.clear();
  });

  afterEach(() => {
    localStorage.clear();
  });

  it('assigns each user deterministically to one variant', () => {
    initExperiments(experiments, 'user-42');
    const first = getVariant<string>('hero-copy');
    expect(['control', 'new-copy']).toContain(first);

    initExperiments(experiments, 'user-42');
    expect(getVariant<string>('hero-copy')).toBe(first);
    expect(isInExperiment('hero-copy')).toBe(true);
  });

  it('returns the default for unknown or disabled experiments', () => {
    initExperiments([{ ...experiments[0], enabled: false }], 'user-1');
    expect(getVariant('hero-copy', 'fallback' as string)).toBe('fallback');
    expect(getVariant('missing', 'fallback' as string)).toBe('fallback');
  });

  it('lists assignments and resets a single experiment', () => {
    initExperiments(experiments, 'user-7');
    expect(getAllAssignments()).toHaveLength(1);

    resetExperiment('hero-copy');
    expect(getAllAssignments()).toHaveLength(0);
    expect(isInExperiment('hero-copy')).toBe(false);
  });

  it('records exposure and conversion events', () => {
    initExperiments(experiments, 'user-9');
    trackExperimentExposure('hero-copy');
    trackExperimentConversion('hero-copy', 3);

    expect(getEventCount('experiment_exposure')).toBe(1);
    expect(getEventCount('experiment_conversion')).toBe(1);
  });
});
