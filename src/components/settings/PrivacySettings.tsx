import React, { useState, useCallback } from 'react';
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

  const RETENTION_OPTIONS = [
    { label: '30 days', value: 30 },
    { label: '90 days', value: 90 },
    { label: '1 year', value: 365 },
    { label: 'Forever', value: 99999 },
  ];

  return (
    <div className="space-y-4">
      <div className="flex items-center gap-2 mb-4">
        <Shield className="w-5 h-5 text-indigo-500" />
        <h3 className="text-lg font-semibold text-gray-900 dark:text-white">
          Privacy Settings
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
                Analytics Opt-in
              </p>
              <p className="text-xs text-text-muted">
                Help improve the app by sharing anonymous usage data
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
              Cookie Preferences
            </p>
            <p className="text-xs text-text-muted">
              Manage how cookies are used
            </p>
          </div>
        </div>
        <div className="flex gap-2">
          {['Essential Only', 'Functional', 'All'].map((pref) => (
            <Button variant="ghost"
              key={pref}
              onClick={() => {
                setLocalSettings((prev) => ({ ...prev, cookiePreferences: pref }));
                setSaved(false);
              }}
              className={`flex-1 px-3 py-2 text-xs font-medium rounded-lg transition-colors ${
                localSettings.cookiePreferences === pref
                  ? 'bg-indigo-50 dark:bg-indigo-900/30 text-indigo-600 dark:text-indigo-400 border border-indigo-200 dark:border-indigo-600'
                  : 'bg-gray-100 dark:bg-gray-700 text-gray-600 dark:text-text-muted border border-transparent hover:bg-gray-200 dark:hover:bg-gray-600'
              }`}
            >
              {pref}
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
              Data Retention
            </p>
            <p className="text-xs text-text-muted">
              How long to keep your activity data
            </p>
          </div>
        </div>
        <div className="grid grid-cols-2 gap-2">
          {RETENTION_OPTIONS.map((opt) => (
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
        {saved ? 'Saved!' : 'Save Privacy Settings'}
      </Button>

      {/* Delete Account */}
      <div className="p-4 bg-red-50 dark:bg-red-900/10 rounded-control border border-red-200 dark:border-red-800/30">
        <div className="flex items-start gap-3">
          <AlertTriangle className="w-5 h-5 text-red-500 shrink-0 mt-0.5" />
          <div className="flex-1">
            <p className="text-sm font-medium text-red-700 dark:text-red-400">
              Delete Account
            </p>
            <p className="text-xs text-red-600/70 dark:text-red-400/70 mt-0.5">
              Permanently delete your account and all associated data.
            </p>
            <Button variant="danger"
              onClick={() => setShowDeleteConfirm(true)}
              className="mt-3 flex items-center gap-1.5 px-3 py-2 text-xs font-medium text-white bg-red-500 hover:bg-red-600 rounded-lg transition-colors"
            >
              <Trash2 className="w-3.5 h-3.5" />
              Delete Account
            </Button>
          </div>
        </div>
      </div>

      <ConfirmDialog
        open={showDeleteConfirm}
        onOpenChange={setShowDeleteConfirm}
        title="Delete Account?"
        description="This action is permanent and cannot be undone. All your data will be erased."
        onConfirm={() => {
          onDeleteAccount?.();
          setShowDeleteConfirm(false);
        }}
        confirmText="Delete Account"
        variant="danger"
      />
    </div>
  );
}
