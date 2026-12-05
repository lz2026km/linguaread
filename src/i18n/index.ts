import i18n from 'i18next';
import { initReactI18next } from 'react-i18next';
import zhCN from './locales/zh-CN';
import enUS from './locales/en-US';

const savedLang = localStorage.getItem('language') || 'zh-CN';

i18n.use(initReactI18next).init({
  resources: {
    'zh-CN': { translation: zhCN },
    'en-US': { translation: enUS },
  },
  lng: savedLang,
  fallbackLng: 'en-US',
  defaultNS: 'translation',
  interpolation: {
    escapeValue: false,
  },
  react: {
    useSuspense: true,
  },
});

i18n.on('languageChanged', (lng) => {
  localStorage.setItem('language', lng);
  document.documentElement.lang = lng;
});

// Data import can replace the persisted `language` key; re-apply it live.
if (typeof window !== 'undefined') {
  window.addEventListener('linguaread-data-imported', () => {
    const restored = localStorage.getItem('language');
    if (restored && restored !== i18n.language) {
      void i18n.changeLanguage(restored);
    }
  });
}

export default i18n;
