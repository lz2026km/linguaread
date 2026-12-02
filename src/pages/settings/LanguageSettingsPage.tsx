import Button from '../../components/ui/Button';
import { useState } from 'react';
import { motion } from 'framer-motion';
import { useTranslation } from 'react-i18next';
import { Languages } from 'lucide-react';
import Header from '../../components/Header';
import PageContainer from '../../components/ui/PageContainer';
import PageHeader from '../../components/ui/PageHeader';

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

export default function LanguageSettingsPage() {
  const { t, i18n } = useTranslation();
  const [uiLanguage, setUiLanguage] = useState(i18n.language || 'en');
  const [targetLanguage, setTargetLanguage] = useState('es');

  const handleUILanguageChange = (code: string) => {
    setUiLanguage(code);
    i18n.changeLanguage(code);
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
          <p className="text-xs text-gray-500 dark:text-gray-400 mb-4">{t('settings.language.uiLanguageDesc', 'Choose the language for the app interface')}</p>

          <div className="grid grid-cols-2 gap-2">
            {languages.map(lang => (
              <motion.button
                key={lang.code}
                whileTap={{ scale: 0.95 }}
                onClick={() => handleUILanguageChange(lang.code)}
                className={`p-3 rounded-xl flex items-center gap-3 transition-colors ${
                  uiLanguage === lang.code
                    ? 'bg-indigo-50 dark:bg-indigo-600/20 border border-indigo-500/50'
                    : 'bg-white dark:bg-gray-800/50 border border-gray-200 dark:border-gray-700 hover:bg-gray-50 dark:hover:bg-gray-700'
                }`}
              >
                <span className="text-xl">{lang.flag}</span>
                <div className="text-left">
                  <p className="text-sm font-medium text-gray-800 dark:text-white">{lang.name}</p>
                  <p className="text-[10px] text-gray-500 dark:text-gray-400">{lang.nativeName}</p>
                </div>
              </motion.button>
            ))}
          </div>
        </div>

        {/* Target Language */}
        <div className="bg-white dark:bg-gray-800 rounded-2xl border border-gray-200 dark:border-gray-700 p-4">
          <h3 className="font-semibold text-gray-800 dark:text-white mb-1">{t('settings.language.targetLanguage', 'Learning Language')}</h3>
          <p className="text-xs text-gray-500 dark:text-gray-400 mb-4">{t('settings.language.targetLanguageDesc', 'Select the language you want to learn')}</p>

          <div className="grid grid-cols-2 gap-2">
            {languages.slice(1).map(lang => (
              <motion.button
                key={lang.code}
                whileTap={{ scale: 0.95 }}
                onClick={() => setTargetLanguage(lang.code)}
                className={`p-3 rounded-xl flex items-center gap-3 transition-colors ${
                  targetLanguage === lang.code
                    ? 'bg-emerald-50 dark:bg-emerald-600/20 border border-emerald-500/50'
                    : 'bg-white dark:bg-gray-800/50 border border-gray-200 dark:border-gray-700 hover:bg-gray-50 dark:hover:bg-gray-700'
                }`}
              >
                <span className="text-xl">{lang.flag}</span>
                <div className="text-left">
                  <p className="text-sm font-medium text-gray-800 dark:text-white">{lang.name}</p>
                  <p className="text-[10px] text-gray-500 dark:text-gray-400">{lang.nativeName}</p>
                </div>
              </motion.button>
            ))}
          </div>
        </div>

        {/* Save */}
        <Button size="lg" fullWidth className="rounded-xl">
          {t('settings.language.save', 'Save Changes')}
        </Button>
      </PageContainer>
    </div>
  );
}
