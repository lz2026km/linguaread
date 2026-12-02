import React, { useEffect } from 'react';
import { initSentry, setTag } from '../../services/error/sentryService';
import { initWebVitals } from '../../services/perf/webVitals';
import { validateAllDataFiles } from '../../services/quality/contentQualityGuard';
import { initSyncManager } from '../../services/offline/syncManager';
import { initCloudBackup } from '../../services/backup/cloudBackup';
import { initFeatureFlags } from '../../services/featureFlags/featureFlags';

/**
 * 运行时集成挂载点（无 UI）。App.tsx 由其他 agent 拥有，可在 App Provider 内加入：
 *   import RuntimeIntegrations from './components/analytics/RuntimeIntegrations';
 *   <RuntimeIntegrations />
 * 这样 Sentry / Web Vitals / 内容质量 / 离线同步 / 云备份 / 功能开关会在应用启动时初始化。
 */
const RuntimeIntegrations: React.FC = () => {
  useEffect(() => {
    setTag('app.version', '7.1.23');
    const dsn = (import.meta.env as Record<string, string | undefined>).VITE_SENTRY_DSN;
    if (dsn) {
      initSentry({
        dsn,
        environment: (import.meta.env as Record<string, string | undefined>).VITE_ENV || 'development',
        release: '7.1.23',
        tracesSampleRate: 0.1,
      });
    }
    initWebVitals();
    initFeatureFlags({ flags: {} });
    initSyncManager();
    initCloudBackup();
    try {
      validateAllDataFiles();
    } catch {
      // 质量守卫失败不应阻断应用启动
    }
  }, []);

  return null;
};

export default RuntimeIntegrations;
