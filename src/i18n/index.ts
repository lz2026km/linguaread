import i18n from 'i18next';
import { initReactI18next } from 'react-i18next';
import zhCN from './locales/zh-CN';

/**
 * Locale loading strategy
 * -----------------------
 * zh-CN is bundled eagerly (it is the default UI language and the fallback).
 * en-US is fetched on demand: on boot when it is the saved language, and on any
 * later language switch. This keeps the initial route from parsing both locale
 * dictionaries (~4500 keys each).
 */
const savedLang = localStorage.getItem('language') || 'zh-CN';

const localeLoaders = {
  'en-US': () => import('./locales/en-US'),
} as const;

type LazyLocale = keyof typeof localeLoaders;

const loadedLocales = new Set<string>(['zh-CN']);
const loadingLocales = new Map<string, Promise<void>>();

function normalizeLocale(lng: string): string {
  return lng.toLowerCase().startsWith('en') ? 'en-US' : 'zh-CN';
}

function isLazyLocale(lng: string): lng is LazyLocale {
  return lng in localeLoaders;
}

/** Load and register a locale bundle; concurrent callers share one import. */
export function loadLocale(lng: string): Promise<void> {
  const target = normalizeLocale(lng);
  if (loadedLocales.has(target) || !isLazyLocale(target)) return Promise.resolve();

  let pending = loadingLocales.get(target);
  if (!pending) {
    pending = localeLoaders[target]()
      .then((module) => {
        i18n.addResourceBundle(target, 'translation', module.default, true, true);
        loadedLocales.add(target);
      })
      .finally(() => {
        loadingLocales.delete(target);
      });
    loadingLocales.set(target, pending);
  }
  return pending;
}

void i18n.use(initReactI18next).init({
  resources: {
    'zh-CN': { translation: zhCN },
  },
  lng: savedLang,
  fallbackLng: ['en-US', 'zh-CN'],
  defaultNS: 'translation',
  interpolation: {
    escapeValue: false,
  },
  react: {
    // A missing lazy locale must render fallback keys instead of suspending
    // outside a Suspense boundary.
    useSuspense: false,
  },
});

i18n.on('languageChanged', (lng) => {
  localStorage.setItem('language', lng);
  document.documentElement.lang = lng;
  if (!loadedLocales.has(normalizeLocale(lng))) {
    void loadLocale(lng)
      .then(() => i18n.changeLanguage(lng))
      .catch((error) => {
        // A failed chunk load must not break the app: fallback keys still render.
        console.warn('[i18n] Failed to load locale', lng, error);
      });
  }
});

// Saved language was not the eagerly bundled one: hydrate it after init.
// `i18nReady` lets the entry point wait for the locale before first render.
export const i18nReady: Promise<void> = loadedLocales.has(normalizeLocale(savedLang))
  ? Promise.resolve()
  : loadLocale(savedLang).then(() => i18n.changeLanguage(savedLang)).then(() => undefined);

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
