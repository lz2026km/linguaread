/**
 * Experiment / feature-flag preview bridge.
 *
 * Wire this into ExperimentAdminPage (owned by another workstream) to preview
 * A/B variants. Also mounted in StatsPage so getVariant/isFeatureEnabled have
 * live call sites.
 */
import React from 'react';
import { getVariant, isInExperiment } from '../../services/experiments/abTesting';
import { isFeatureEnabled, getFeatureFlag } from '../../services/featureFlags/featureFlags';

const ExperimentPreviewBridge: React.FC = () => {
  const variant = getVariant('home-dashboard-layout', 'classic');
  const flagEnabled = isFeatureEnabled('new-home-dashboard', false);
  const flagValue = getFeatureFlag('dashboard-density', 'comfortable');

  return (
    <details data-testid="experiment-preview-bridge" className="rounded-card border border-gray-100 dark:border-gray-700 bg-white dark:bg-gray-800 p-4">
      <summary className="cursor-pointer text-sm font-semibold text-gray-900 dark:text-white">
        Experiment preview
      </summary>
      <dl className="mt-3 space-y-1 text-xs">
        <dt className="text-text-muted">Home layout variant</dt>
        <dd className="font-medium">{variant}</dd>
        <dt className="text-text-muted">In dashboard experiment</dt>
        <dd className="font-medium">{String(isInExperiment('home-dashboard-layout'))}</dd>
        <dt className="text-text-muted">Feature enabled</dt>
        <dd className="font-medium">{String(flagEnabled)}</dd>
        <dt className="text-text-muted">Density</dt>
        <dd className="font-medium">{String(flagValue)}</dd>
      </dl>
    </details>
  );
};

export default ExperimentPreviewBridge;
