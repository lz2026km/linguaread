import React, { useState, useCallback } from 'react';
import { useTranslation } from 'react-i18next';
import { motion } from 'framer-motion';
import {

  Accessibility,
  Type,
  AlignJustify,
  Monitor,
  Eye,
  Save,
} from 'lucide-react';
import Button from '../ui/Button';

interface AccessibilitySettingsProps {
  settings: {
    fontSize: number;
    lineHeight: number;
    reducedMotion: boolean;
    highContrast: boolean;
    screenReaderMode: boolean;
  };
  onSave: (settings: AccessibilitySettingsProps['settings']) => void;
}

export default function AccessibilitySettings({
  settings,
  onSave,
}: AccessibilitySettingsProps) {
  const { t } = useTranslation();
  const [localSettings, setLocalSettings] = useState({ ...settings });
  const [saved, setSaved] = useState(false);

  const handleSliderChange = useCallback(
    (key: 'fontSize' | 'lineHeight', value: number) => {
      setLocalSettings((prev) => ({ ...prev, [key]: value }));
      setSaved(false);
    },
    []
  );

  const handleToggle = useCallback((key: 'reducedMotion' | 'highContrast' | 'screenReaderMode') => {
    setLocalSettings((prev) => ({ ...prev, [key]: !prev[key] }));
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

  return (
    <div className="space-y-4">
      <div className="flex items-center gap-2 mb-4">
        <Accessibility className="w-5 h-5 text-indigo-500" />
        <h3 className="text-lg font-semibold text-gray-900 dark:text-white">
          {t('settings.a11y.title', '无障碍设置')}
        </h3>
      </div>

      {/* Font Size */}
      <div className="p-4 bg-white dark:bg-gray-800 rounded-control border border-gray-200 dark:border-gray-700">
        <div className="flex items-center gap-3 mb-3">
          <div className="p-2 rounded-lg bg-indigo-50 dark:bg-indigo-900/20">
            <Type className="w-4 h-4 text-indigo-500" />
          </div>
          <div>
            <p className="text-sm font-medium text-gray-900 dark:text-white">{t('settings.a11y.fontSize', '字号')}</p>
            <p className="text-xs text-text-muted">
              {t('settings.a11y.current', '当前：')}{localSettings.fontSize}px
            </p>
          </div>
        </div>
        <input
          type="range"
          min="12"
          max="24"
          step="1"
          aria-label={t('settings.a11y.fontSize', '字号')}
          value={localSettings.fontSize}
          onChange={(e) => handleSliderChange('fontSize', Number(e.target.value))}
          className="w-full h-2 bg-gray-200 dark:bg-gray-700 rounded-full appearance-none cursor-pointer accent-indigo-500"
        />
        <div className="flex justify-between mt-1 text-2xs text-text-muted">
          <span>12px</span>
          <span>24px</span>
        </div>
      </div>

      {/* Line Height */}
      <div className="p-4 bg-white dark:bg-gray-800 rounded-control border border-gray-200 dark:border-gray-700">
        <div className="flex items-center gap-3 mb-3">
          <div className="p-2 rounded-lg bg-green-50 dark:bg-green-900/20">
            <AlignJustify className="w-4 h-4 text-green-500" />
          </div>
          <div>
            <p className="text-sm font-medium text-gray-900 dark:text-white">{t('settings.a11y.lineHeight', '行高')}</p>
            <p className="text-xs text-text-muted">
              {t('settings.a11y.current', '当前：')}{localSettings.lineHeight.toFixed(1)}
            </p>
          </div>
        </div>
        <input
          type="range"
          min="1.2"
          max="2.4"
          step="0.1"
          aria-label={t('settings.a11y.lineHeight', '行高')}
          value={localSettings.lineHeight}
          onChange={(e) => handleSliderChange('lineHeight', Number(e.target.value))}
          className="w-full h-2 bg-gray-200 dark:bg-gray-700 rounded-full appearance-none cursor-pointer accent-indigo-500"
        />
        <div className="flex justify-between mt-1 text-2xs text-text-muted">
          <span>1.2</span>
          <span>2.4</span>
        </div>
      </div>

      {/* Reduced Motion */}
      <div className="p-4 bg-white dark:bg-gray-800 rounded-control border border-gray-200 dark:border-gray-700">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="p-2 rounded-lg bg-amber-50 dark:bg-amber-900/20">
              <Monitor className="w-4 h-4 text-amber-500" />
            </div>
            <div>
              <p className="text-sm font-medium text-gray-900 dark:text-white">
                {t('settings.a11y.reducedMotion', '减少动态效果')}
              </p>
              <p className="text-xs text-text-muted">
                {t('settings.a11y.reducedMotionDesc', '尽量减少应用内的动画效果')}
              </p>
            </div>
          </div>
          <ToggleSwitch
            enabled={localSettings.reducedMotion}
            onToggle={() => handleToggle('reducedMotion')}
          />
        </div>
      </div>

      {/* High Contrast */}
      <div className="p-4 bg-white dark:bg-gray-800 rounded-control border border-gray-200 dark:border-gray-700">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="p-2 rounded-lg bg-violet-50 dark:bg-violet-900/20">
              <Eye className="w-4 h-4 text-violet-500" />
            </div>
            <div>
              <p className="text-sm font-medium text-gray-900 dark:text-white">
                {t('settings.a11y.highContrast', '高对比度模式')}
              </p>
              <p className="text-xs text-text-muted">
                {t('settings.a11y.highContrastDesc', '提高对比度以提升可见性')}
              </p>
            </div>
          </div>
          <ToggleSwitch
            enabled={localSettings.highContrast}
            onToggle={() => handleToggle('highContrast')}
          />
        </div>
      </div>

      {/* Screen Reader Mode */}
      <div className="p-4 bg-white dark:bg-gray-800 rounded-control border border-gray-200 dark:border-gray-700">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="p-2 rounded-lg bg-indigo-50 dark:bg-indigo-900/20">
              <Accessibility className="w-4 h-4 text-indigo-500" />
            </div>
            <div>
              <p className="text-sm font-medium text-gray-900 dark:text-white">
                {t('settings.a11y.screenReader', '屏幕阅读器模式')}
              </p>
              <p className="text-xs text-text-muted">
                {t('settings.a11y.screenReaderDesc', '为屏幕阅读器优化布局')}
              </p>
            </div>
          </div>
          <ToggleSwitch
            enabled={localSettings.screenReaderMode}
            onToggle={() => handleToggle('screenReaderMode')}
          />
        </div>
      </div>

      {/* Save Button */}
      <Button variant="ghost"
        onClick={handleSave}
        disabled={saved}
        className={`w-full flex items-center justify-center gap-2 px-4 py-2.5 text-sm font-medium rounded-control transition-colors ${
          saved
            ? 'bg-green-100 text-green-600 dark:bg-green-900/30 dark:text-green-400'
            : 'bg-indigo-600 text-white dark:text-white hover:bg-indigo-700'
        }`}
      >
        <Save className="w-4 h-4" />
        {saved ? t('settings.a11y.saved', '已保存') : t('settings.a11y.save', '保存设置')}
      </Button>
    </div>
  );
}
