import Button from '../../components/ui/Button';
import { useCallback, useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import { useTranslation } from 'react-i18next';
import { Moon, Sun, Monitor, type LucideIcon } from 'lucide-react';
import Header from '../../components/Header';
import PageContainer from '../../components/ui/PageContainer';
import PageHeader from '../../components/ui/PageHeader';
import { Palette } from 'lucide-react';
import { useApp } from '../../context/useApp';
import { useToast } from '../../components/ui/useToast';

type Theme = 'dark' | 'light' | 'system';
type AccentColor = 'blue' | 'purple' | 'emerald' | 'amber' | 'rose';
type FontSize = 'small' | 'medium' | 'large';

interface AppearancePrefs {
  theme: Theme;
  accentColor: AccentColor;
  fontSize: FontSize;
  animations: boolean;
  compactMode: boolean;
}

const STORAGE_KEY = 'linguaread_appearance';
/**
 * The selection ('dark' | 'light' | 'system') is kept separately from the
 * resolved boolean in `darkMode`. AppContext.setDarkMode remains the single
 * source of truth for the actual `.dark` class.
 */
const THEME_KEY = 'linguaread_theme_preference';

const themes: { id: Theme; icon: LucideIcon }[] = [
  { id: 'dark', icon: Moon },
  { id: 'light', icon: Sun },
  { id: 'system', icon: Monitor },
];

const accentColors: { id: AccentColor; color: string }[] = [
  { id: 'blue', color: '#4f46e5' },
  { id: 'purple', color: '#7c3aed' },
  { id: 'emerald', color: '#10B981' },
  { id: 'amber', color: '#F59E0B' },
  { id: 'rose', color: '#F43F5E' },
];

const fontSizes: { id: FontSize; size: string }[] = [
  { id: 'small', size: '14px' },
  { id: 'medium', size: '16px' },
  { id: 'large', size: '18px' },
];

const DEFAULT_PREFS: AppearancePrefs = {
  theme: 'dark',
  accentColor: 'blue',
  fontSize: 'medium',
  animations: true,
  compactMode: false,
};

function resolveInitialTheme(): Theme {
  try {
    if (localStorage.getItem('darkMode') === 'true') return 'dark';
  } catch {
    // ignore
  }
  return 'light';
}

// Set when saved preferences cannot be parsed so the page can show a toast
// after mount (a state updater cannot call toast during render).
let prefsLoadFailed = false;

function loadPrefs(): AppearancePrefs {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    const storedTheme = localStorage.getItem(THEME_KEY) as Theme | null;
    if (raw) {
      const saved = JSON.parse(raw) as Partial<AppearancePrefs> & { theme?: Theme };
      // Migration: older builds duplicated the theme inside this blob. The
      // theme now lives only in THEME_KEY + darkMode.
      if (!storedTheme && saved.theme) {
        localStorage.setItem(THEME_KEY, saved.theme);
      }
      const { theme: _legacyTheme, ...rest } = saved;
      return { ...DEFAULT_PREFS, ...rest, theme: storedTheme ?? saved.theme ?? resolveInitialTheme() };
    }
    return { ...DEFAULT_PREFS, theme: storedTheme ?? resolveInitialTheme() };
  } catch (error) {
    console.error('[AppearanceSettings] Corrupt saved preferences, using defaults:', error);
    prefsLoadFailed = true;
    return { ...DEFAULT_PREFS, theme: resolveInitialTheme() };
  }
}

function isDarkTheme(prefs: AppearancePrefs): boolean {
  return prefs.theme === 'dark' ||
    (prefs.theme === 'system' && window.matchMedia('(prefers-color-scheme: dark)').matches);
}

function applyAppearance(prefs: AppearancePrefs): void {
  const root = document.documentElement;
  const dark = isDarkTheme(prefs);
  // The `.dark` class is owned by AppContext.setDarkMode; this page must not
  // toggle it independently.
  root.dataset.theme = dark ? 'dark' : 'light';
  root.dataset.animations = prefs.animations ? 'on' : 'off';
  root.classList.toggle('no-animations', !prefs.animations);
  root.classList.toggle('compact-mode', prefs.compactMode);
  const accent = accentColors.find((c) => c.id === prefs.accentColor)?.color ?? '#4f46e5';
  // Map the swatch onto the primary design tokens (not a dead variable).
  root.style.setProperty('--accent-color', accent);
  root.style.setProperty('--color-primary', accent);
  root.style.setProperty('--brand-indigo', accent);
  root.style.fontSize = fontSizes.find((f) => f.id === prefs.fontSize)?.size ?? '16px';
  window.dispatchEvent(new CustomEvent('linguaread-appearance-change'));
}

export default function AppearanceSettingsPage() {
  const { t } = useTranslation();
  const { darkMode, setDarkMode } = useApp();
  const { toast } = useToast();
  const [prefs, setPrefs] = useState<AppearancePrefs>(loadPrefs);

  const themeLabels: Record<Theme, string> = {
    dark: t('settings.appearance.themeDark', '深色'),
    light: t('settings.appearance.themeLight', '浅色'),
    system: t('settings.appearance.themeSystem', '跟随系统'),
  };
  const accentLabels: Record<AccentColor, string> = {
    blue: t('settings.appearance.accentBlue', '蓝色'),
    purple: t('settings.appearance.accentPurple', '紫色'),
    emerald: t('settings.appearance.accentEmerald', '翠绿'),
    amber: t('settings.appearance.accentAmber', '琥珀'),
    rose: t('settings.appearance.accentRose', '玫红'),
  };
  const fontLabels: Record<FontSize, string> = {
    small: t('settings.appearance.fontSmall', '小'),
    medium: t('settings.appearance.fontMedium', '中'),
    large: t('settings.appearance.fontLarge', '大'),
  };

  useEffect(() => {
    if (prefsLoadFailed) {
      prefsLoadFailed = false;
      toast({
        description: t('settings.appearance.loadError', '已保存的外观设置损坏，已恢复默认值'),
        variant: 'warning',
      });
    }
  }, [toast, t]);

  const updatePref = useCallback(<K extends keyof AppearancePrefs>(key: K, value: AppearancePrefs[K]) => {
    const next = { ...prefs, [key]: value };
    if (key === 'theme') {
      const nextDark = isDarkTheme(next);
      if (nextDark !== darkMode) setDarkMode(nextDark);
      localStorage.setItem(THEME_KEY, String(value));
    }
    setPrefs(next);
  }, [prefs, darkMode, setDarkMode]);

  // Apply preferences to the live document as soon as they change.
  useEffect(() => {
    applyAppearance(prefs);
  }, [prefs]);

  // Keep "System" theme in sync with the OS color scheme. The resolved theme
  // is routed through AppContext so darkMode remains the single source.
  useEffect(() => {
    if (prefs.theme !== 'system') return;
    const query = window.matchMedia('(prefers-color-scheme: dark)');
    const handleChange = () => {
      setDarkMode(query.matches);
      applyAppearance(prefs);
    };
    query.addEventListener('change', handleChange);
    return () => query.removeEventListener('change', handleChange);
  }, [prefs, setDarkMode]);

  const handleSave = () => {
    try {
      // Persist the appearance blob without a duplicated `theme` field.
      const { theme, ...rest } = prefs;
      localStorage.setItem(STORAGE_KEY, JSON.stringify(rest));
      localStorage.setItem(THEME_KEY, theme);
      toast({ description: t('settings.appearance.saved', '外观设置已保存'), variant: 'success' });
    } catch {
      toast({ description: t('settings.appearance.saveError', '外观设置保存失败'), variant: 'error' });
    }
  };

  return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-900 text-gray-800 dark:text-white pt-20">
      <Header showBack title={t('settings.appearancePageTitle', '外观设置')} />

      <PageContainer width="default" className="space-y-6">
        <PageHeader
          title={t('settings.appearance.titlePage', '外观')}
          subtitle={t('settings.appearance.subtitle', '打造最舒适的学习界面')}
          icon={<Palette className="w-5 h-5" />}
        />
        {/* Theme */}
        <div className="bg-white dark:bg-gray-800 rounded-2xl border border-gray-200 dark:border-gray-700 p-4">
          <h3 className="font-semibold text-gray-800 dark:text-white mb-3">{t('settings.appearance.theme', '主题')}</h3>
          <div className="grid grid-cols-3 gap-3">
            {themes.map((theme) => (
              <motion.button
                key={theme.id}
                whileTap={{ scale: 0.95 }}
                onClick={() => updatePref('theme', theme.id)}
                aria-pressed={prefs.theme === theme.id}
                className={`p-4 rounded-xl text-center transition-colors ${
                  prefs.theme === theme.id
                    ? 'bg-indigo-600/20 border border-indigo-500/50'
                    : 'bg-white dark:bg-gray-800/50 border border-gray-200 dark:border-gray-700 hover:bg-gray-50 dark:hover:bg-gray-700'
                }`}
              >
                <theme.icon className="w-6 h-6 mx-auto mb-1" />
                <span className="text-sm text-gray-800 dark:text-white">{themeLabels[theme.id]}</span>
              </motion.button>
            ))}
          </div>
        </div>

        {/* Accent Color */}
        <div className="bg-white dark:bg-gray-800 rounded-2xl border border-gray-200 dark:border-gray-700 p-4">
          <h3 className="font-semibold text-gray-800 dark:text-white mb-3">{t('settings.appearance.accentColor', '强调色')}</h3>
          <div className="flex gap-3">
            {accentColors.map((color) => (
              <motion.button
                key={color.id}
                whileTap={{ scale: 0.9 }}
                onClick={() => updatePref('accentColor', color.id)}
                aria-label={accentLabels[color.id]}
                aria-pressed={prefs.accentColor === color.id}
                className={`w-12 h-12 rounded-full transition-all ${
                  prefs.accentColor === color.id ? 'ring-2 ring-indigo-500 ring-offset-2 ring-offset-white dark:ring-offset-gray-900' : ''
                }`}
                style={{ backgroundColor: color.color }}
              />
            ))}
          </div>
        </div>

        {/* Font Size */}
        <div className="bg-white dark:bg-gray-800 rounded-2xl border border-gray-200 dark:border-gray-700 p-4">
          <h3 className="font-semibold text-gray-800 dark:text-white mb-3">{t('settings.appearance.fontSize', '字号')}</h3>
          <div className="grid grid-cols-3 gap-3">
            {fontSizes.map((font) => (
              <motion.button
                key={font.id}
                whileTap={{ scale: 0.95 }}
                onClick={() => updatePref('fontSize', font.id)}
                aria-pressed={prefs.fontSize === font.id}
                className={`p-3 rounded-xl text-center transition-colors ${
                  prefs.fontSize === font.id
                    ? 'bg-indigo-600/20 border border-indigo-500/50'
                    : 'bg-white dark:bg-gray-800/50 border border-gray-200 dark:border-gray-700 hover:bg-gray-50 dark:hover:bg-gray-700'
                }`}
              >
                <span className="text-gray-800 dark:text-white" style={{ fontSize: font.size }}>Aa</span>
                <span className="text-xs text-gray-500 dark:text-gray-300 block mt-1">{fontLabels[font.id]}</span>
              </motion.button>
            ))}
          </div>
        </div>

        {/* Toggles */}
        <div className="bg-white dark:bg-gray-800 rounded-2xl border border-gray-200 dark:border-gray-700 p-4 space-y-4">
          <div className="flex items-center justify-between">
            <div>
              <p className="font-medium text-gray-800 dark:text-white">{t('settings.appearance.animations', '动画')}</p>
              <p className="text-xs text-gray-500 dark:text-gray-300">{t('settings.appearance.animationsDesc', '启用平滑过渡与动画效果')}</p>
            </div>
            <Button variant="ghost"
              onClick={() => updatePref('animations', !prefs.animations)}
              role="switch"
              aria-checked={prefs.animations}
              aria-label={t('settings.appearance.animations', '动画')}
              className={`w-12 h-6 !px-0 rounded-full transition-colors ${prefs.animations ? 'bg-indigo-600' : 'bg-gray-300 dark:bg-white/20'}`}
            >
              <motion.div
                animate={{ x: prefs.animations ? 24 : 2 }}
                className="w-5 h-5 bg-white rounded-full"
              />
            </Button>
          </div>

          <div className="flex items-center justify-between">
            <div>
              <p className="font-medium text-gray-800 dark:text-white">{t('settings.appearance.compactMode', '紧凑模式')}</p>
              <p className="text-xs text-gray-500 dark:text-gray-300">{t('settings.appearance.compactModeDesc', '缩小间距，在屏幕上显示更多内容')}</p>
            </div>
            <Button variant="ghost"
              onClick={() => updatePref('compactMode', !prefs.compactMode)}
              role="switch"
              aria-checked={prefs.compactMode}
              aria-label={t('settings.appearance.compactMode', '紧凑模式')}
              className={`w-12 h-6 !px-0 rounded-full transition-colors ${prefs.compactMode ? 'bg-indigo-600' : 'bg-gray-300 dark:bg-white/20'}`}
            >
              <motion.div
                animate={{ x: prefs.compactMode ? 24 : 2 }}
                className="w-5 h-5 bg-white rounded-full"
              />
            </Button>
          </div>
        </div>

        {/* Save */}
        <Button variant="ghost" size="lg" fullWidth onClick={handleSave}>
          {t('settings.appearance.save', '保存更改')}
        </Button>
      </PageContainer>
    </div>
  );
}
