import React, { useEffect } from 'react';
import { initSentry, setTag } from '../../services/error/sentryService';
import { initWebVitals } from '../../services/perf/webVitals';
import { initSyncManager } from '../../services/offline/syncManager';
import { initCloudBackup } from '../../services/backup/cloudBackup';
import { initFeatureFlags } from '../../services/featureFlags/featureFlags';
import { APP_VERSION } from '../../constants/version';

/**
 * 运行时集成挂载点（无 UI）。App.tsx 由其他 agent 拥有，可在 App Provider 内加入：
 *   import RuntimeIntegrations from './components/analytics/RuntimeIntegrations';
 *   <RuntimeIntegrations />
 * 这样 Sentry / Web Vitals / 内容质量 / 离线同步 / 云备份 / 功能开关会在应用启动时初始化。
 */
const RuntimeIntegrations: React.FC = () => {
  useEffect(() => {
    setTag('app.version', APP_VERSION);
    const dsn = (import.meta.env as Record<string, string | undefined>).VITE_SENTRY_DSN;
    if (dsn) {
      initSentry({
        dsn,
        environment: (import.meta.env as Record<string, string | undefined>).VITE_ENV || 'development',
        release: APP_VERSION,
        tracesSampleRate: 0.1,
      });
    }
    initWebVitals();
    initFeatureFlags({ flags: {} });
    initSyncManager();
    initCloudBackup();

    // The quality guard transitively imports the ~6 MB exam corpus. Validating
    // it on every route would preload that data for every visitor, so it now
    // runs only in development, after the page is interactive.
    if (import.meta.env.DEV) {
      const runValidation = () => {
        void import('../../services/quality/contentQualityGuard')
          .then(({ validateAllDataFiles }) => {
            validateAllDataFiles();
          })
          .catch((error) => {
            console.warn('[RuntimeIntegrations] Content quality validation failed:', error);
          });
      };
      const idle = (window as Window & { requestIdleCallback?: (cb: () => void) => number })
        .requestIdleCallback;
      if (typeof idle === 'function') idle(runValidation);
      else window.setTimeout(runValidation, 1500);
    }
  }, []);

  return null;
};

export default RuntimeIntegrations;
