'use client';

import {
  createContext,
  useContext,
  useState,
  useEffect,
  useCallback,
  type ReactNode,
} from 'react';
import { APP_CONFIG, type Language } from '@/lib/config';
import { TRANSLATIONS, type TranslationStrings } from '@/lib/i18n/translations';

const SETTINGS_KEY = 'cosmora_user_settings';
const LANG_KEY = 'cosmora_language';

interface LanguageContextValue {
  language: Language;
  setLanguage: (lang: Language) => void;
  t: TranslationStrings;
}

const LanguageContext = createContext<LanguageContextValue>({
  language: 'en',
  setLanguage: () => {},
  t: TRANSLATIONS.en,
});

function isValidLanguage(val: unknown): val is Language {
  return (
    typeof val === 'string' &&
    (APP_CONFIG.supportedLanguages as readonly string[]).includes(val)
  );
}

export function LanguageProvider({ children }: { children: ReactNode }) {
  const [language, setLanguageState] = useState<Language>('en');

  useEffect(() => {
    const timer = setTimeout(() => {
      try {
        const direct = localStorage.getItem(LANG_KEY);
        if (isValidLanguage(direct)) {
          setLanguageState(direct);
          document.documentElement.lang = direct;
          return;
        }
        const rawSettings = localStorage.getItem(SETTINGS_KEY);
        if (rawSettings) {
          const parsed = JSON.parse(rawSettings);
          if (isValidLanguage(parsed?.language)) {
            setLanguageState(parsed.language);
            document.documentElement.lang = parsed.language;
          }
        }
      } catch {
        // ignore storage errors
      }
    }, 0);
    return () => clearTimeout(timer);
  }, []);

  const setLanguage = useCallback((lang: Language) => {
    setLanguageState(lang);
    if (typeof document !== 'undefined') {
      document.documentElement.lang = lang;
    }
    try {
      localStorage.setItem(LANG_KEY, lang);
      const rawSettings = localStorage.getItem(SETTINGS_KEY);
      const existing = rawSettings ? JSON.parse(rawSettings) : {};
      localStorage.setItem(
        SETTINGS_KEY,
        JSON.stringify({ ...existing, language: lang })
      );
    } catch {
      // ignore storage errors
    }
  }, []);

  return (
    <LanguageContext.Provider
      value={{
        language,
        setLanguage,
        t: TRANSLATIONS[language],
      }}
    >
      {children}
    </LanguageContext.Provider>
  );
}

export function useLanguage() {
  return useContext(LanguageContext);
}
