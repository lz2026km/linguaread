import Button from '../../components/ui/Button';
import { useEffect, useMemo, useState } from 'react';
import { motion } from 'framer-motion';
import { useTranslation } from 'react-i18next';
import { Plug } from 'lucide-react';
import Header from '../../components/Header';
import PageContainer from '../../components/ui/PageContainer';
import PageHeader from '../../components/ui/PageHeader';
import { useToast } from '../../components/ui/useToast';
import { forceSyncNow, getSyncStatus } from '../../services/offline/syncManager';

const STORAGE_KEY = 'linguaread_connected_apps';

interface AppConnection {
  id: string;
  connected: boolean;
  lastSync?: string;
}

interface ConnectedApp extends AppConnection {
  name: string;
  icon: string;
  description: string;
  permissions: string[];
}

type Translate = (key: string, fallback: string) => string;

// Brand names stay unchanged; only the descriptive text is translated.
const buildApps = (t: Translate): ConnectedApp[] => [
  {
    id: 'google',
    name: 'Google',
    icon: '🔵',
    description: t('settings.apps.descGoogle', '使用 Google 登录并同步你的学习进度。'),
    connected: true,
    permissions: [
      t('settings.apps.permissionProfile', '个人资料'),
      t('settings.apps.permissionEmail', '邮箱'),
    ],
    lastSync: '2024-03-15T10:30:00',
  },
  {
    id: 'apple',
    name: 'Apple',
    icon: '🍎',
    description: t('settings.apps.descApple', '使用 Apple 登录，享受安全认证。'),
    connected: false,
    permissions: [
      t('settings.apps.permissionName', '姓名'),
      t('settings.apps.permissionEmail', '邮箱'),
    ],
  },
  {
    id: 'facebook',
    name: 'Facebook',
    icon: '📘',
    description: t('settings.apps.descFacebook', '连接后可与好友分享成就。'),
    connected: false,
    permissions: [t('settings.apps.permissionProfile', '个人资料')],
  },
  {
    id: 'spotify',
    name: 'Spotify',
    icon: '🎵',
    description: t('settings.apps.descSpotify', '聆听精选的 English 学习播放列表。'),
    connected: true,
    permissions: [t('settings.apps.permissionPlaylists', '播放列表')],
    lastSync: '2024-03-14T15:45:00',
  },
  {
    id: 'calendar-sync',
    name: 'Google Calendar',
    icon: '📅',
    description: t('settings.apps.descCalendar', '将课程安排与 Google Calendar 同步。'),
    connected: false,
    permissions: [t('settings.apps.permissionCalendarEvents', '日历事件')],
  },
  {
    id: 'notion',
    name: 'Notion',
    icon: '📝',
    description: t('settings.apps.descNotion', '将笔记和词汇导出到 Notion。'),
    connected: false,
    permissions: [t('settings.apps.permissionCreatePages', '创建页面')],
  },
];

const DEFAULT_CONNECTIONS: AppConnection[] = [
  { id: 'google', connected: true, lastSync: '2024-03-15T10:30:00' },
  { id: 'apple', connected: false },
  { id: 'facebook', connected: false },
  { id: 'spotify', connected: true, lastSync: '2024-03-14T15:45:00' },
  { id: 'calendar-sync', connected: false },
  { id: 'notion', connected: false },
];

// The available integrations are only local placeholders: the bundled OAuth
// service returns fixture profiles, not real third-party authorizations.
let appsLoadFailed = false;

function loadConnections(): AppConnection[] {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (raw) {
      const saved = JSON.parse(raw) as AppConnection[];
      if (Array.isArray(saved)) {
        return DEFAULT_CONNECTIONS.map((connection) => {
          const match = saved.find((s) => s.id === connection.id);
          return match
            ? { ...connection, connected: match.connected, lastSync: match.lastSync }
            : connection;
        });
      }
    }
  } catch (error) {
    console.error('[ConnectedApps] Corrupt saved app list, using defaults:', error);
    appsLoadFailed = true;
  }
  return DEFAULT_CONNECTIONS;
}

export default function ConnectedAppsPage() {
  const { t } = useTranslation();
  const { toast } = useToast();
  const [connections, setConnections] = useState<AppConnection[]>(loadConnections);
  const [syncingId, setSyncingId] = useState<string | null>(null);

  const apps = useMemo(() => buildApps(t).map((app) => {
    const connection = connections.find((c) => c.id === app.id);
    return connection ? { ...app, connected: connection.connected, lastSync: connection.lastSync } : app;
  }), [t, connections]);

  // Surface corrupt saved data after mount instead of silently resetting.
  useEffect(() => {
    if (appsLoadFailed) {
      appsLoadFailed = false;
      toast({
        description: t('settings.apps.loadError', '已保存的连接应用数据损坏，已恢复默认列表'),
        variant: 'warning',
      });
    }
  }, [toast, t]);

  const saveApps = (next: AppConnection[]) => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(next.map(({ id, connected, lastSync }) => ({ id, connected, lastSync }))));
    } catch {
      toast({ description: t('settings.apps.persistError', '无法在本地保存连接应用'), variant: 'warning' });
    }
  };

  const toggleConnection = (appId: string, appName: string) => {
    // No real OAuth grant is performed here: the toggle only persists a local
    // preference, so say so rather than implying a live integration.
    toast({
      title: t('settings.apps.demoTitle', '演示连接'),
      description: t('settings.apps.demoDesc', '{{name}} 尚未接入真实授权，操作仅保存在本地。', { name: appName }),
      variant: 'info',
    });
    setConnections((prev) => {
      const next = prev.map((app) => (
        app.id === appId
          ? {
              ...app,
              connected: !app.connected,
              lastSync: !app.connected ? new Date().toISOString() : undefined,
            }
          : app
      ));
      saveApps(next);
      return next;
    });
  };

  const handleSync = async (appId: string, appName: string) => {
    setSyncingId(appId);
    try {
      if (!navigator.onLine) throw new Error(t('settings.apps.offline', '当前离线，联网后将恢复同步。'));
      await forceSyncNow();
      const status = getSyncStatus();
      if (status.failedItems > 0) {
        throw new Error(t('settings.apps.syncFailed', '部分项目同步失败，请重试。'));
      }
      const now = new Date().toISOString();
      setConnections((prev) => {
        const next = prev.map((app) => app.id === appId ? { ...app, lastSync: now } : app);
        saveApps(next);
        return next;
      });
      toast({ description: t('settings.apps.syncSuccess', '{{name}}：本地同步队列已完成（演示连接，未连接真实服务）', { name: appName }), variant: 'success' });
    } catch (error) {
      toast({
        description: error instanceof Error ? error.message : t('settings.apps.syncFailed', '同步失败，请重试。'),
        variant: 'error',
      });
    } finally {
      setSyncingId(null);
    }
  };

  const connectedCount = apps.filter(a => a.connected).length;

  return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-900 text-gray-800 dark:text-white pt-20">
      <Header showBack title={t('settings.appsPageTitle', '连接应用')} />

      <PageContainer width="default" className="space-y-4">
        <PageHeader
          title={t('settings.apps.title', '连接应用')}
          subtitle={t('settings.apps.subtitle', '共 {{count}} 个已连接应用', { count: connectedCount })}
          icon={<Plug className="w-5 h-5" />}
        />
        {apps.map(app => (
          <motion.div
            key={app.id}
            className={`p-4 rounded-xl border bg-white dark:bg-gray-800 ${
              app.connected
                ? 'border-indigo-500/30'
                : 'border-gray-200 dark:border-gray-700'
            }`}
          >
            <div className="flex items-start gap-4">
              <div className="text-3xl">{app.icon}</div>

              <div className="flex-1">
                <div className="flex items-center gap-2 mb-1">
                  <h3 className="font-medium text-gray-800 dark:text-white">{app.name}</h3>
                  <span className="px-1.5 py-0.5 bg-amber-50 text-amber-700 dark:bg-amber-500/20 dark:text-amber-300 rounded text-[10px]">
                    {t('settings.apps.demoBadge', '演示')}
                  </span>
                  {app.connected && (
                    <span className="px-2 py-0.5 bg-emerald-50 text-emerald-600 dark:bg-emerald-500/20 dark:text-emerald-400 rounded text-[10px]">
                      {t('settings.apps.connected', '已连接')}
                    </span>
                  )}
                </div>

                <p className="text-xs text-gray-500 dark:text-gray-300 mb-2">{app.description}</p>

                <div className="flex flex-wrap gap-1 mb-3">
                  {app.permissions.map(perm => (
                    <span key={perm} className="px-2 py-0.5 bg-gray-50 dark:bg-gray-800/50 rounded text-[10px] text-gray-500 dark:text-gray-300">
                      {perm}
                    </span>
                  ))}
                </div>

                {app.connected && app.lastSync && (
                  <p className="text-[10px] text-gray-500 dark:text-gray-300 mb-2">
                    {t('settings.apps.lastSynced', '上次同步：{{date}}', { date: new Date(app.lastSync).toLocaleDateString() })}
                  </p>
                )}

                <div className="flex gap-2">
                  <Button variant="ghost"
                    onClick={() => toggleConnection(app.id, app.name)}
                    className={`px-4 py-1.5 rounded-lg text-xs font-medium transition-colors ${
                      app.connected
                        ? 'bg-red-50 text-red-600 hover:bg-red-100 dark:bg-red-600/20 dark:text-red-400 dark:hover:bg-red-600/30'
                        : 'bg-indigo-600 text-white hover:bg-indigo-500'
                    }`}
                  >
                    {app.connected
                      ? t('settings.connectedApps.disconnect', '断开连接')
                      : t('settings.connectedApps.connect', '连接')
                    }
                  </Button>

                  {app.connected && (
                    <Button variant="ghost"
                      onClick={() => void handleSync(app.id, app.name)}
                      disabled={syncingId === app.id}
                      className="px-4 py-1.5 bg-gray-50 dark:bg-gray-800/50 text-gray-800 dark:text-white rounded-lg text-xs hover:bg-gray-100 dark:hover:bg-gray-700 transition-colors disabled:opacity-50"
                    >
                      {syncingId === app.id
                        ? t('settings.connectedApps.syncing', '同步中...')
                        : t('settings.connectedApps.sync', '同步本地队列（演示）')}
                    </Button>
                  )}
                </div>
              </div>
            </div>
          </motion.div>
        ))}

        {/* Info */}
        <div className="p-4 bg-white dark:bg-gray-800 rounded-2xl shadow-sm border border-gray-200 dark:border-gray-700">
          <p className="text-xs text-gray-500 dark:text-gray-300">
            {t('settings.connectedApps.info', '连接应用只能访问你明确授予的权限，你可以随时断开连接。')}
          </p>
        </div>
      </PageContainer>
    </div>
  );
}
