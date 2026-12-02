import React, { useEffect, useState } from 'react';
import { Accessibility, Volume2 } from 'lucide-react';
import { useApp } from '../../context/useApp';
import { useScreenReader } from '../a11y/useScreenReader';
import Button from '../ui/Button';


const STORAGE_KEY = 'linguaread_screen_reader_enabled';

/**
 * 屏幕阅读器增强开关。SettingsPage（其他 agent 拥有）可直接引入：
 *   import ScreenReaderToggle from '../components/settings/ScreenReaderToggle';
 *   <ScreenReaderToggle />
 */
const ScreenReaderToggle: React.FC = () => {
  const { darkMode } = useApp();
  const screenReader = useScreenReader();
  const [error, setError] = useState('');
  const [enabled, setEnabled] = useState(() => {
    try {
      return localStorage.getItem(STORAGE_KEY) === 'true';
    } catch (err) {
      console.error('[ScreenReaderToggle] Could not read saved setting:', err);
      return false;
    }
  });

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, String(enabled));
      document.documentElement.setAttribute('data-screen-reader', String(enabled));
    } catch (err) {
      console.error('[ScreenReaderToggle] Could not save setting:', err);
      setError('设置保存失败，仅在当前页面生效');
    }
  }, [enabled]);

  return (
    <div className={`flex items-center justify-between gap-3 rounded-control border p-4 ${
      darkMode ? 'bg-gray-800 border-gray-700' : 'bg-white border-gray-100'
    }`}>
      <div className="flex items-center gap-3">
        <Accessibility className="w-5 h-5 text-indigo-500" />
        <div>
          <p className={`text-sm font-medium ${darkMode ? 'text-white' : 'text-gray-800'}`}>屏幕阅读器增强</p>
          <p className={`text-xs ${darkMode ? 'text-text-muted' : 'text-text-muted'}`}>
            开启后为关键操作播报 ARIA 提示（当前环境 {screenReader.isSupported ? '支持' : '不支持'}）
          </p>
          {error && <p role="alert" className="mt-1 text-[11px] text-red-500">{error}</p>}
        </div>
      </div>
      <div className="flex items-center gap-2">
        <Button variant="ghost"
          onClick={() => {
            setEnabled(v => !v);
            screenReader.announcePolite('屏幕阅读器增强设置已更新');
          }}
          role="switch"
          aria-checked={enabled}
          className={`relative w-11 h-6 rounded-full transition-colors ${enabled ? 'bg-indigo-600' : 'bg-gray-300 dark:bg-gray-600'}`}
        >
          <span className={`absolute top-0.5 w-5 h-5 rounded-full bg-white transition-transform ${enabled ? 'translate-x-5' : 'translate-x-0.5'}`} />
        </Button>
        {enabled && (
          <Button variant="ghost" onClick={() => screenReader.announcePolite('这是一条测试播报')}
            aria-label="测试屏幕阅读器播报"
            className="p-1.5 rounded-lg bg-gray-100 dark:bg-gray-700">
            <Volume2 className="w-4 h-4 text-text-muted" />
          </Button>
        )}
      </div>
    </div>
  );
};

export default ScreenReaderToggle;
