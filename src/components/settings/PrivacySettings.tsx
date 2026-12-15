import React, { useState, useCallback } from 'react';
import { useTranslation } from 'react-i18next';
import { motion } from 'framer-motion';
import {
  Shield,
  BarChart3,
  Cookie,
  Clock,
  Trash2,
  Save,
  AlertTriangle,
} from 'lucide-react';
import ConfirmDialog from '../ui/ConfirmDialog';
import Button from '../ui/Button';


interface PrivacySettingsProps {
  settings: {
    analyticsOptIn: boolean;
    cookiePreferences: string;
    dataRetentionDays: number;
  };
  onSave: (settings: PrivacySettingsProps['settings']) => void;
  onDeleteAccount?: () => void;
}

export default function PrivacySettings({
  settings,
  onSave,
  onDeleteAccount,
}: PrivacySettingsProps) {
  const { t } = useTranslation();
  const [localSettings, setLocalSettings] = useState({ ...settings });
  const [saved, setSaved] = useState(false);
  const [showDeleteConfirm, setShowDeleteConfirm] = useState(false);

  const handleToggle = useCallback((key: 'analyticsOptIn') => {
    setLocalSettings((prev) => ({ ...prev, [key]: !prev[key] }));
    setSaved(false);
  }, []);

  const handleRetentionChange = useCallback((days: number) => {
    setLocalSettings((prev) => ({ ...prev, dataRetentionDays: days }));
    setSaved(false);
  }, []);

  const handleSave = useCallback(() => {
    onSave(localSettings);
    setSaved(true);
    setTimeout(() => setSaved(false), 2000);
  }, [localSettings, onSave]);

  const ToggleSwitch = ({
    enabled,
    onToggle,
  }: {
    enabled: boolean;
    onToggle: () => void;
  }) => (
    <Button variant="ghost"
      onClick={onToggle}
      role="switch"
      aria-checked={enabled}
      className={`relative w-11 h-6 rounded-full transition-colors ${
        enabled ? 'bg-indigo-500' : 'bg-gray-300 dark:bg-gray-600'
      }`}
    >
      <motion.div
        animate={{ x: enabled ? 20 : 2 }}
        transition={{ type: 'spring', stiffness: 500, damping: 30 }}
        className="absolute top-1 w-4 h-4 bg-white rounded-full shadow-e1"
      />
    </Button>
  );

  const cookieOptions = [
    { label: t('settings.privacyPanel.cookieEssential', '仅必要'), value: 'Essential Only' },
    { label: t('settings.privacyPanel.cookieFunctional', '功能性'), value: 'Functional' },
    { label: t('settings.privacyPanel.cookieAll', '全部'), value: 'All' },
  ];

  const retentionOptions = [
    { label: t('settings.privacyPanel.retention30', '30 天'), value: 30 },
    { label: t('settings.privacyPanel.retention90', '90 天'), value: 90 },
    { label: t('settings.privacyPanel.retentionYear', '1 年'), value: 365 },
    { label: t('settings.privacyPanel.retentionForever', '永久'), value: 99999 },
  ];

  return (
    <div className="space-y-4">
      <div className="flex items-center gap-2 mb-4">
        <Shield className="w-5 h-5 text-indigo-500" />
        <h3 className="text-lg font-semibold text-gray-900 dark:text-white">
          {t('settings.privacyPanel.title', '隐私设置')}
        </h3>
      </div>

      {/* Analytics Opt-in */}
      <div className="p-4 bg-white dark:bg-gray-800 rounded-control border border-gray-200 dark:border-gray-700">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="p-2 rounded-lg bg-indigo-50 dark:bg-indigo-900/20">
              <BarChart3 className="w-4 h-4 text-indigo-500" />
            </div>
            <div>
              <p className="text-sm font-medium text-gray-900 dark:text-white">
                {t('settings.privacyPanel.analyticsOptIn', '参与数据分析')}
              </p>
              <p className="text-xs text-text-muted">
                {t('settings.privacyPanel.analyticsDesc', '分享匿名使用数据，帮助改进应用')}
              </p>
            </div>
          </div>
          <ToggleSwitch
            enabled={localSettings.analyticsOptIn}
            onToggle={() => handleToggle('analyticsOptIn')}
          />
        </div>
      </div>

      {/* Cookie Preferences */}
      <div className="p-4 bg-white dark:bg-gray-800 rounded-control border border-gray-200 dark:border-gray-700">
        <div className="flex items-center gap-3 mb-3">
          <div className="p-2 rounded-lg bg-amber-50 dark:bg-amber-900/20">
            <Cookie className="w-4 h-4 text-amber-500" />
          </div>
          <div>
            <p className="text-sm font-medium text-gray-900 dark:text-white">
              {t('settings.privacyPanel.cookiePrefs', 'Cookie 偏好设置')}
            </p>
            <p className="text-xs text-text-muted">
              {t('settings.privacyPanel.cookieDesc', '管理 Cookie 的使用方式')}
            </p>
          </div>
        </div>
        <div className="flex gap-2">
          {cookieOptions.map((pref) => (
            <Button variant="ghost"
              key={pref.value}
              onClick={() => {
                setLocalSettings((prev) => ({ ...prev, cookiePreferences: pref.value }));
                setSaved(false);
              }}
              className={`flex-1 px-3 py-2 text-xs font-medium rounded-lg transition-colors ${
                localSettings.cookiePreferences === pref.value
                  ? 'bg-indigo-50 dark:bg-indigo-900/30 text-indigo-600 dark:text-indigo-400 border border-indigo-200 dark:border-indigo-600'
                  : 'bg-gray-100 dark:bg-gray-700 text-gray-600 dark:text-text-muted border border-transparent hover:bg-gray-200 dark:hover:bg-gray-600'
              }`}
            >
              {pref.label}
            </Button>
          ))}
        </div>
      </div>

      {/* Data Retention */}
      <div className="p-4 bg-white dark:bg-gray-800 rounded-control border border-gray-200 dark:border-gray-700">
        <div className="flex items-center gap-3 mb-3">
          <div className="p-2 rounded-lg bg-green-50 dark:bg-green-900/20">
            <Clock className="w-4 h-4 text-green-500" />
          </div>
          <div>
            <p className="text-sm font-medium text-gray-900 dark:text-white">
              {t('settings.privacyPanel.dataRetention', '数据保留')}
            </p>
            <p className="text-xs text-text-muted">
              {t('settings.privacyPanel.dataRetentionDesc', '活动数据的保留时长')}
            </p>
          </div>
        </div>
        <div className="grid grid-cols-2 gap-2">
          {retentionOptions.map((opt) => (
            <Button variant="ghost"
              key={opt.value}
              onClick={() => handleRetentionChange(opt.value)}
              className={`px-3 py-2 text-xs font-medium rounded-lg transition-colors ${
                localSettings.dataRetentionDays === opt.value
                  ? 'bg-indigo-50 dark:bg-indigo-900/30 text-indigo-600 dark:text-indigo-400 border border-indigo-200 dark:border-indigo-600'
                  : 'bg-gray-100 dark:bg-gray-700 text-gray-600 dark:text-text-muted border border-transparent hover:bg-gray-200 dark:hover:bg-gray-600'
              }`}
            >
              {opt.label}
            </Button>
          ))}
        </div>
      </div>

      {/* Save */}
      <Button variant="ghost"
        onClick={handleSave}
        disabled={saved}
        className={`w-full flex items-center justify-center gap-2 px-4 py-2.5 text-sm font-medium rounded-control transition-colors ${
          saved
            ? 'bg-green-100 text-green-600 dark:bg-green-900/30 dark:text-green-400'
            : 'bg-indigo-500 text-white dark:text-white hover:bg-indigo-600'
        }`}
      >
        <Save className="w-4 h-4" />
        {saved ? t('settings.privacyPanel.saved', '已保存') : t('settings.privacyPanel.save', '保存隐私设置')}
      </Button>

      {/* Delete Account */}
      <div className="p-4 bg-red-50 dark:bg-red-900/10 rounded-control border border-red-200 dark:border-red-800/30">
        <div className="flex items-start gap-3">
          <AlertTriangle className="w-5 h-5 text-red-500 shrink-0 mt-0.5" />
          <div className="flex-1">
            <p className="text-sm font-medium text-red-700 dark:text-red-400">
              {t('settings.privacyPanel.deleteAccount', '删除账号')}
            </p>
            <p className="text-xs text-red-600/70 dark:text-red-400/70 mt-0.5">
              {t('settings.privacyPanel.deleteAccountDesc', '永久删除你的账号及所有关联数据。')}
            </p>
            <Button variant="danger"
              onClick={() => setShowDeleteConfirm(true)}
              className="mt-3 flex items-center gap-1.5 px-3 py-2 text-xs font-medium text-white bg-red-500 hover:bg-red-600 rounded-lg transition-colors"
            >
              <Trash2 className="w-3.5 h-3.5" />
              {t('settings.privacyPanel.deleteAccount', '删除账号')}
            </Button>
          </div>
        </div>
      </div>

      <ConfirmDialog
        open={showDeleteConfirm}
        onOpenChange={setShowDeleteConfirm}
        title={t('settings.privacyPanel.deleteTitle', '确定删除账号？')}
        description={t('settings.privacyPanel.deleteDesc', '此操作不可撤销，你的所有数据将被永久删除。')}
        onConfirm={() => {
          onDeleteAccount?.();
          setShowDeleteConfirm(false);
        }}
        confirmText={t('settings.privacyPanel.deleteConfirm', '删除账号')}
        variant="danger"
      />
    </div>
  );
}
