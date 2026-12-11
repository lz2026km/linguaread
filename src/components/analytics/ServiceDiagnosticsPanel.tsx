/**
 * Visual surface for the service wiring registry. Mounted in StatsPage so the
 * previously dead service APIs are exercised in the running app.
 */
import React, { useMemo } from 'react';
import { useTranslation } from 'react-i18next';
import '../../i18n';
import { collectServiceDiagnostics } from '../../services/serviceDiagnostics';

const ServiceDiagnosticsPanel: React.FC = () => {
  const { t } = useTranslation();
  const diagnostics = useMemo(() => collectServiceDiagnostics(), []);
  return (
    <details data-testid="service-diagnostics-panel" className="rounded-card border border-gray-100 dark:border-gray-700 bg-white dark:bg-gray-800 p-4">
      <summary className="cursor-pointer text-sm font-semibold text-gray-900 dark:text-white">
        {t('analysis.serviceIntegrations', { count: Object.keys(diagnostics).length })}
      </summary>
      <dl className="mt-3 grid grid-cols-2 gap-x-4 gap-y-1 text-xs">
        {Object.entries(diagnostics).map(([key, value]) => (
          <React.Fragment key={key}>
            <dt className="text-text-muted truncate">{key}</dt>
            <dd className="font-medium text-gray-800 dark:text-gray-100 truncate">{String(value)}</dd>
          </React.Fragment>
        ))}
      </dl>
    </details>
  );
};

export default ServiceDiagnosticsPanel;
