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

const themes: { id: Theme; label: string; icon: LucideIcon }[] = [
  { id: 'dark', label: 'Dark', icon: Moon },
  { id: 'light', label: 'Light', icon: Sun },
  { id: 'system', label: 'System', icon: Monitor },
];

const accentColors: { id: AccentColor; label: string; color: string }[] = [
  { id: 'blue', label: 'Blue', color: '#4f46e5' },
  { id: 'purple', label: 'Purple', color: '#7c3aed' },
  { id: 'emerald', label: 'Emerald', color: '#10B981' },
  { id: 'amber', label: 'Amber', color: '#F59E0B' },
  { id: 'rose', label: 'Rose', color: '#F43F5E' },
];

const fontSizes: { id: FontSize; label: string; size: string }[] = [
  { id: 'small', label: 'Small', size: '14px' },
  { id: 'medium', label: 'Medium', size: '16px' },
  { id: 'large', label: 'Large', size: '18px' },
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
      toast({ description: t('settings.appearance.saved', 'Appearance settings saved'), variant: 'success' });
    } catch {
      toast({ description: t('settings.appearance.saveError', 'Could not save appearance settings'), variant: 'error' });
    }
  };

  return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-900 text-gray-800 dark:text-white pt-20">
      <Header showBack title={t('settings.appearancePageTitle', '外观设置')} />

      <PageContainer width="default" className="space-y-6">
        <PageHeader
          title={t('settings.appearance.titlePage', 'Appearance')}
          subtitle={t('settings.appearance.subtitle', '打造最舒适的学习界面')}
          icon={<Palette className="w-5 h-5" />}
        />
        {/* Theme */}
        <div className="bg-white dark:bg-gray-800 rounded-2xl border border-gray-200 dark:border-gray-700 p-4">
          <h3 className="font-semibold text-gray-800 dark:text-white mb-3">{t('settings.appearance.theme', 'Theme')}</h3>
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
                <span className="text-sm text-gray-800 dark:text-white">{theme.label}</span>
              </motion.button>
            ))}
          </div>
        </div>

        {/* Accent Color */}
        <div className="bg-white dark:bg-gray-800 rounded-2xl border border-gray-200 dark:border-gray-700 p-4">
          <h3 className="font-semibold text-gray-800 dark:text-white mb-3">{t('settings.appearance.accentColor', 'Accent Color')}</h3>
          <div className="flex gap-3">
            {accentColors.map((color) => (
              <motion.button
                key={color.id}
                whileTap={{ scale: 0.9 }}
                onClick={() => updatePref('accentColor', color.id)}
                aria-label={color.label}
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
          <h3 className="font-semibold text-gray-800 dark:text-white mb-3">{t('settings.appearance.fontSize', 'Font Size')}</h3>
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
                <span className="text-xs text-gray-500 dark:text-gray-300 block mt-1">{font.label}</span>
              </motion.button>
            ))}
          </div>
        </div>

        {/* Toggles */}
        <div className="bg-white dark:bg-gray-800 rounded-2xl border border-gray-200 dark:border-gray-700 p-4 space-y-4">
          <div className="flex items-center justify-between">
            <div>
              <p className="font-medium text-gray-800 dark:text-white">{t('settings.appearance.animations', 'Animations')}</p>
              <p className="text-xs text-gray-500 dark:text-gray-300">{t('settings.appearance.animationsDesc', 'Enable smooth transitions and animations')}</p>
            </div>
            <Button variant="ghost"
              onClick={() => updatePref('animations', !prefs.animations)}
              role="switch"
              aria-checked={prefs.animations}
              aria-label={t('settings.appearance.animations', 'Animations')}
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
              <p className="font-medium text-gray-800 dark:text-white">{t('settings.appearance.compactMode', 'Compact Mode')}</p>
              <p className="text-xs text-gray-500 dark:text-gray-300">{t('settings.appearance.compactModeDesc', 'Reduce spacing for more content on screen')}</p>
            </div>
            <Button variant="ghost"
              onClick={() => updatePref('compactMode', !prefs.compactMode)}
              role="switch"
              aria-checked={prefs.compactMode}
              aria-label={t('settings.appearance.compactMode', 'Compact Mode')}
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
          {t('settings.appearance.save', 'Save Changes')}
        </Button>
      </PageContainer>
    </div>
  );
}
