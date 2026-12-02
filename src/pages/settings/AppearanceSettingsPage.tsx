import Button from '../../components/ui/Button';
import { useState } from 'react';
import { motion } from 'framer-motion';
import { useTranslation } from 'react-i18next';
import { Moon, Sun, Monitor, type LucideIcon } from 'lucide-react';
import Header from '../../components/Header';
import PageContainer from '../../components/ui/PageContainer';
import PageHeader from '../../components/ui/PageHeader';
import { Palette } from 'lucide-react';

type Theme = 'dark' | 'light' | 'system';
type AccentColor = 'blue' | 'purple' | 'emerald' | 'amber' | 'rose';
type FontSize = 'small' | 'medium' | 'large';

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

export default function AppearanceSettingsPage() {
  const { t } = useTranslation();
  const [theme, setTheme] = useState<Theme>('dark');
  const [accentColor, setAccentColor] = useState<AccentColor>('blue');
  const [fontSize, setFontSize] = useState<FontSize>('medium');
  const [animations, setAnimations] = useState(true);
  const [compactMode, setCompactMode] = useState(false);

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
            {themes.map(t => (
              <motion.button
                key={t.id}
                whileTap={{ scale: 0.95 }}
                onClick={() => setTheme(t.id)}
                className={`p-4 rounded-xl text-center transition-colors ${
                  theme === t.id
                    ? 'bg-indigo-600/20 border border-indigo-500/50'
                    : 'bg-white dark:bg-gray-800/50 border border-gray-200 dark:border-gray-700 hover:bg-gray-50 dark:hover:bg-gray-700'
                }`}
              >
                <t.icon className="w-6 h-6 mx-auto mb-1" />
                <span className="text-sm text-gray-800 dark:text-white">{t.label}</span>
              </motion.button>
            ))}
          </div>
        </div>

        {/* Accent Color */}
        <div className="bg-white dark:bg-gray-800 rounded-2xl border border-gray-200 dark:border-gray-700 p-4">
          <h3 className="font-semibold text-gray-800 dark:text-white mb-3">{t('settings.appearance.accentColor', 'Accent Color')}</h3>
          <div className="flex gap-3">
            {accentColors.map(c => (
              <motion.button
                key={c.id}
                whileTap={{ scale: 0.9 }}
                onClick={() => setAccentColor(c.id)}
                aria-label={c.label}
                aria-pressed={accentColor === c.id}
                className={`w-12 h-12 rounded-full transition-all ${
                  accentColor === c.id ? 'ring-2 ring-indigo-500 ring-offset-2 ring-offset-white dark:ring-offset-gray-900' : ''
                }`}
                style={{ backgroundColor: c.color }}
              />
            ))}
          </div>
        </div>

        {/* Font Size */}
        <div className="bg-white dark:bg-gray-800 rounded-2xl border border-gray-200 dark:border-gray-700 p-4">
          <h3 className="font-semibold text-gray-800 dark:text-white mb-3">{t('settings.appearance.fontSize', 'Font Size')}</h3>
          <div className="grid grid-cols-3 gap-3">
            {fontSizes.map(f => (
              <motion.button
                key={f.id}
                whileTap={{ scale: 0.95 }}
                onClick={() => setFontSize(f.id)}
                className={`p-3 rounded-xl text-center transition-colors ${
                  fontSize === f.id
                    ? 'bg-indigo-600/20 border border-indigo-500/50'
                    : 'bg-white dark:bg-gray-800/50 border border-gray-200 dark:border-gray-700 hover:bg-gray-50 dark:hover:bg-gray-700'
                }`}
              >
                <span className="text-gray-800 dark:text-white" style={{ fontSize: f.size }}>Aa</span>
                <span className="text-xs text-gray-500 dark:text-gray-400 block mt-1">{f.label}</span>
              </motion.button>
            ))}
          </div>
        </div>

        {/* Toggles */}
        <div className="bg-white dark:bg-gray-800 rounded-2xl border border-gray-200 dark:border-gray-700 p-4 space-y-4">
          <div className="flex items-center justify-between">
            <div>
              <p className="font-medium text-gray-800 dark:text-white">{t('settings.appearance.animations', 'Animations')}</p>
              <p className="text-xs text-gray-500 dark:text-gray-400">{t('settings.appearance.animationsDesc', 'Enable smooth transitions and animations')}</p>
            </div>
            <Button
              onClick={() => setAnimations(!animations)}
              role="switch"
              aria-checked={animations}
              aria-label={t('settings.appearance.animations', 'Animations')}
              className={`w-12 h-6 !px-0 rounded-full transition-colors ${animations ? 'bg-indigo-600' : 'bg-gray-300 dark:bg-white/20'}`}
            >
              <motion.div
                animate={{ x: animations ? 24 : 2 }}
                className="w-5 h-5 bg-white rounded-full"
              />
            </Button>
          </div>

          <div className="flex items-center justify-between">
            <div>
              <p className="font-medium text-gray-800 dark:text-white">{t('settings.appearance.compactMode', 'Compact Mode')}</p>
              <p className="text-xs text-gray-500 dark:text-gray-400">{t('settings.appearance.compactModeDesc', 'Reduce spacing for more content on screen')}</p>
            </div>
            <Button
              onClick={() => setCompactMode(!compactMode)}
              role="switch"
              aria-checked={compactMode}
              aria-label={t('settings.appearance.compactMode', 'Compact Mode')}
              className={`w-12 h-6 !px-0 rounded-full transition-colors ${compactMode ? 'bg-indigo-600' : 'bg-gray-300 dark:bg-white/20'}`}
            >
              <motion.div
                animate={{ x: compactMode ? 24 : 2 }}
                className="w-5 h-5 bg-white rounded-full"
              />
            </Button>
          </div>
        </div>

        {/* Save */}
        <Button size="lg" fullWidth>
          {t('settings.appearance.save', 'Save Changes')}
        </Button>
      </PageContainer>
    </div>
  );
}
