import { useState } from 'react';
import { motion } from 'framer-motion';
import { useTranslation } from 'react-i18next';
import BackButton from '../../components/ui/BackButton';

interface ConnectedApp {
  id: string;
  name: string;
  icon: string;
  description: string;
  connected: boolean;
  permissions: string[];
  lastSync?: string;
}

const availableApps: ConnectedApp[] = [
  {
    id: 'google',
    name: 'Google',
    icon: '🔵',
    description: 'Sign in with Google and sync your progress.',
    connected: true,
    permissions: ['Profile info', 'Email'],
    lastSync: '2024-03-15T10:30:00',
  },
  {
    id: 'apple',
    name: 'Apple',
    icon: '🍎',
    description: 'Sign in with Apple for secure authentication.',
    connected: false,
    permissions: ['Name', 'Email'],
  },
  {
    id: 'facebook',
    name: 'Facebook',
    icon: '📘',
    description: 'Connect to share achievements with friends.',
    connected: false,
    permissions: ['Profile info'],
  },
  {
    id: 'spotify',
    name: 'Spotify',
    icon: '🎵',
    description: 'Listen to curated English learning playlists.',
    connected: true,
    permissions: ['Playlists'],
    lastSync: '2024-03-14T15:45:00',
  },
  {
    id: 'calendar-sync',
    name: 'Google Calendar',
    icon: '📅',
    description: 'Sync your lesson schedule with Google Calendar.',
    connected: false,
    permissions: ['Calendar events'],
  },
  {
    id: 'notion',
    name: 'Notion',
    icon: '📝',
    description: 'Export your notes and vocabulary to Notion.',
    connected: false,
    permissions: ['Create pages'],
  },
];

export default function ConnectedAppsPage() {
  const { t } = useTranslation();
  const [apps, setApps] = useState<ConnectedApp[]>(availableApps);

  const toggleConnection = (appId: string) => {
    setApps(prev => prev.map(app =>
      app.id === appId
        ? {
            ...app,
            connected: !app.connected,
            lastSync: !app.connected ? new Date().toISOString() : undefined,
          }
        : app
    ));
  };

  const connectedCount = apps.filter(a => a.connected).length;

  return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-900 text-gray-800 dark:text-white">
      <div className="sticky top-0 z-40 bg-white/80 dark:bg-gray-900/80 backdrop-blur-xl border-b border-gray-200 dark:border-gray-700">
        <div className="max-w-2xl mx-auto px-4 py-4">
          <BackButton fallback="/settings" />
          <h1 className="text-2xl font-bold bg-gradient-to-r from-blue-400 to-purple-500 bg-clip-text text-transparent">
            {t('settings.connectedApps.title', 'Connected Apps')}
          </h1>
          <p className="text-xs text-gray-500 dark:text-gray-400 mt-1">
            {connectedCount} {t('settings.connectedApps.connected', 'apps connected')}
          </p>
        </div>
      </div>

      <div className="max-w-2xl mx-auto px-4 py-6 space-y-4">
        {apps.map(app => (
          <motion.div
            key={app.id}
            className={`p-4 rounded-xl border bg-white dark:bg-gray-800 ${
              app.connected
                ? 'border-blue-500/30'
                : 'border-gray-200 dark:border-gray-700'
            }`}
          >
            <div className="flex items-start gap-4">
              <div className="text-3xl">{app.icon}</div>

              <div className="flex-1">
                <div className="flex items-center gap-2 mb-1">
                  <h3 className="font-medium text-gray-800 dark:text-white">{app.name}</h3>
                  {app.connected && (
                    <span className="px-2 py-0.5 bg-emerald-50 text-emerald-600 dark:bg-emerald-500/20 dark:text-emerald-400 rounded text-[10px]">
                      Connected
                    </span>
                  )}
                </div>

                <p className="text-xs text-gray-500 dark:text-gray-400 mb-2">{app.description}</p>

                <div className="flex flex-wrap gap-1 mb-3">
                  {app.permissions.map(perm => (
                    <span key={perm} className="px-2 py-0.5 bg-gray-50 dark:bg-gray-800/50 rounded text-[10px] text-gray-500 dark:text-gray-400">
                      {perm}
                    </span>
                  ))}
                </div>

                {app.connected && app.lastSync && (
                  <p className="text-[10px] text-gray-500 dark:text-gray-400 mb-2">
                    Last synced: {new Date(app.lastSync).toLocaleDateString()}
                  </p>
                )}

                <div className="flex gap-2">
                  <button
                    onClick={() => toggleConnection(app.id)}
                    className={`px-4 py-1.5 rounded-lg text-xs font-medium transition-colors ${
                      app.connected
                        ? 'bg-red-50 text-red-600 hover:bg-red-100 dark:bg-red-600/20 dark:text-red-400 dark:hover:bg-red-600/30'
                        : 'bg-blue-600 text-white hover:bg-blue-500'
                    }`}
                  >
                    {app.connected
                      ? t('settings.connectedApps.disconnect', 'Disconnect')
                      : t('settings.connectedApps.connect', 'Connect')
                    }
                  </button>

                  {app.connected && (
                    <button className="px-4 py-1.5 bg-gray-50 dark:bg-gray-800/50 text-gray-800 dark:text-white rounded-lg text-xs hover:bg-gray-100 dark:hover:bg-gray-700 transition-colors">
                      {t('settings.connectedApps.sync', 'Sync Now')}
                    </button>
                  )}
                </div>
              </div>
            </div>
          </motion.div>
        ))}

        {/* Info */}
        <div className="p-4 bg-white dark:bg-gray-800 rounded-xl border border-gray-200 dark:border-gray-700">
          <p className="text-xs text-gray-500 dark:text-gray-400">
            {t('settings.connectedApps.info', 'Connected apps can only access the permissions you explicitly grant. You can disconnect any app at any time.')}
          </p>
        </div>
      </div>
    </div>
  );
}
