import Button from '../../components/ui/Button';
import { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import { useTranslation } from 'react-i18next';
import { Languages } from 'lucide-react';
import Header from '../../components/Header';
import PageContainer from '../../components/ui/PageContainer';
import PageHeader from '../../components/ui/PageHeader';
import { useToast } from '../../components/ui/useToast';

const languages = [
  { code: 'en', name: 'English', nativeName: 'English', flag: '🇺🇸' },
  { code: 'zh', name: 'Chinese', nativeName: '中文', flag: '🇨🇳' },
  { code: 'es', name: 'Spanish', nativeName: 'Español', flag: '🇪🇸' },
  { code: 'fr', name: 'French', nativeName: 'Français', flag: '🇫🇷' },
  { code: 'de', name: 'German', nativeName: 'Deutsch', flag: '🇩🇪' },
  { code: 'ja', name: 'Japanese', nativeName: '日本語', flag: '🇯🇵' },
  { code: 'ko', name: 'Korean', nativeName: '한국어', flag: '🇰🇷' },
  { code: 'pt', name: 'Portuguese', nativeName: 'Português', flag: '🇧🇷' },
  { code: 'it', name: 'Italian', nativeName: 'Italiano', flag: '🇮🇹' },
  { code: 'ru', name: 'Russian', nativeName: 'Русский', flag: '🇷🇺' },
  { code: 'ar', name: 'Arabic', nativeName: 'العربية', flag: '🇸🇦' },
  { code: 'hi', name: 'Hindi', nativeName: 'हिन्दी', flag: '🇮🇳' },
];

// Only zh-CN and en-US have complete translation bundles in src/i18n/locales.
// Showing other locales here would change i18n.language to a bundle that does
// not exist, leaving the UI in an untranslated state.
const SUPPORTED_UI_LOCALES = ['en', 'zh'];
const uiLanguages = languages.filter((lang) => SUPPORTED_UI_LOCALES.includes(lang.code));

const STORAGE_KEY = 'linguaread_language_settings';

interface LanguagePrefs {
  uiLanguage: string;
  targetLanguage: string;
}

function toI18nLanguage(code: string): string {
  return code === 'zh' ? 'zh-CN' : code === 'en' ? 'en-US' : `${code}-${code.toUpperCase()}`;
}

let prefsLoadFailed = false;

function loadPrefs(i18nLanguage: string): LanguagePrefs {
  const detected = (i18nLanguage || 'en').split('-')[0].toLowerCase();
  const fallback: LanguagePrefs = {
    uiLanguage: SUPPORTED_UI_LOCALES.includes(detected) ? detected : 'en',
    targetLanguage: 'es',
  };
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (raw) {
      const saved = JSON.parse(raw) as Partial<LanguagePrefs>;
      return {
        uiLanguage: SUPPORTED_UI_LOCALES.includes(saved.uiLanguage ?? '')
          ? saved.uiLanguage!
          : fallback.uiLanguage,
        targetLanguage: saved.targetLanguage || fallback.targetLanguage,
      };
    }
  } catch (error) {
    console.error('[LanguageSettings] Corrupt saved preferences, using defaults:', error);
    prefsLoadFailed = true;
  }
  return fallback;
}

export default function LanguageSettingsPage() {
  const { t, i18n } = useTranslation();
  const { toast } = useToast();
  const [prefs, setPrefs] = useState<LanguagePrefs>(() => loadPrefs(i18n.language));

  useEffect(() => {
    if (prefsLoadFailed) {
      prefsLoadFailed = false;
      toast({
        description: t('settings.language.loadError', '已保存的语言设置损坏，已恢复默认值'),
        variant: 'warning',
      });
    }
  }, [toast, t]);

  const handleUILanguageChange = (code: string) => {
    setPrefs((prev) => ({ ...prev, uiLanguage: code }));
    void i18n.changeLanguage(toI18nLanguage(code));
  };

  const handleTargetLanguageChange = (code: string) => {
    setPrefs((prev) => ({ ...prev, targetLanguage: code }));
  };

  const handleSave = () => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(prefs));
      localStorage.setItem('language', toI18nLanguage(prefs.uiLanguage));
      toast({ description: t('settings.language.saved', 'Language settings saved'), variant: 'success' });
    } catch (error) {
      console.error('[LanguageSettings] Save failed:', error);
      toast({ description: t('settings.language.saveError', 'Could not save language settings'), variant: 'error' });
    }
  };

  return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-900 text-gray-800 dark:text-white pt-20">
      <Header showBack title={t('settings.languagePageTitle', '语言设置')} />

      <PageContainer width="default" className="space-y-6">
        <PageHeader
          title={t('settings.language.title', 'Language Settings')}
          subtitle={t('settings.language.subtitle', '选择界面语言与目标学习语言')}
          icon={<Languages className="w-5 h-5" />}
        />
        {/* UI Language */}
        <div className="bg-white dark:bg-gray-800 rounded-2xl border border-gray-200 dark:border-gray-700 p-4">
          <h3 className="font-semibold text-gray-800 dark:text-white mb-1">{t('settings.language.uiLanguage', 'App Language')}</h3>
          <p className="text-xs text-gray-500 dark:text-gray-300 mb-4">{t('settings.language.uiLanguageDesc', 'Choose the language for the app interface')}</p>
          <p className="text-[10px] text-gray-400 dark:text-gray-500 mb-3">
            {t('settings.language.supportedUiNote', '界面语言目前仅提供简体中文与 English；其他语言可作为学习目标语言。')}
          </p>

          <div className="grid grid-cols-2 gap-2">
            {uiLanguages.map((lang) => (
              <motion.button
                key={lang.code}
                whileTap={{ scale: 0.95 }}
                onClick={() => handleUILanguageChange(lang.code)}
                aria-pressed={prefs.uiLanguage === lang.code}
                className={`p-3 rounded-xl flex items-center gap-3 transition-colors ${
                  prefs.uiLanguage === lang.code
                    ? 'bg-indigo-50 dark:bg-indigo-600/20 border border-indigo-500/50'
                    : 'bg-white dark:bg-gray-800/50 border border-gray-200 dark:border-gray-700 hover:bg-gray-50 dark:hover:bg-gray-700'
                }`}
              >
                <span className="text-xl">{lang.flag}</span>
                <div className="text-left">
                  <p className="text-sm font-medium text-gray-800 dark:text-white">{lang.name}</p>
                  <p className="text-[10px] text-gray-500 dark:text-gray-300">{lang.nativeName}</p>
                </div>
              </motion.button>
            ))}
          </div>
        </div>

        {/* Target Language */}
        <div className="bg-white dark:bg-gray-800 rounded-2xl border border-gray-200 dark:border-gray-700 p-4">
          <h3 className="font-semibold text-gray-800 dark:text-white mb-1">{t('settings.language.targetLanguage', 'Learning Language')}</h3>
          <p className="text-xs text-gray-500 dark:text-gray-300 mb-4">{t('settings.language.targetLanguageDesc', 'Select the language you want to learn')}</p>

          <div className="grid grid-cols-2 gap-2">
            {languages.slice(1).map((lang) => (
              <motion.button
                key={lang.code}
                whileTap={{ scale: 0.95 }}
                onClick={() => handleTargetLanguageChange(lang.code)}
                aria-pressed={prefs.targetLanguage === lang.code}
                className={`p-3 rounded-xl flex items-center gap-3 transition-colors ${
                  prefs.targetLanguage === lang.code
                    ? 'bg-emerald-50 dark:bg-emerald-600/20 border border-emerald-500/50'
                    : 'bg-white dark:bg-gray-800/50 border border-gray-200 dark:border-gray-700 hover:bg-gray-50 dark:hover:bg-gray-700'
                }`}
              >
                <span className="text-xl">{lang.flag}</span>
                <div className="text-left">
                  <p className="text-sm font-medium text-gray-800 dark:text-white">{lang.name}</p>
                  <p className="text-[10px] text-gray-500 dark:text-gray-300">{lang.nativeName}</p>
                </div>
              </motion.button>
            ))}
          </div>
        </div>

        {/* Save */}
        <Button variant="ghost" size="lg" fullWidth className="rounded-xl" onClick={handleSave}>
          {t('settings.language.save', 'Save Changes')}
        </Button>
      </PageContainer>
    </div>
  );
}
