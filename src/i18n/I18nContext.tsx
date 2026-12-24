import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
  type ReactNode,
} from 'react';
import { appEnv } from '../config/env';
import type { Locale } from '../types/env';
import { en } from './en';
import { LOCALE_STORAGE_KEY, resolveInitialLocale } from './helpers';
import type { TranslationDictionary } from './types';

/** Public context shape provided to bilingual components throughout the app. */
interface I18nContextValue {
  locale: Locale;
  t: TranslationDictionary;
  setLocale: (next: Locale) => void;
  toggleLocale: () => void;
}

const I18nContext = createContext<I18nContextValue | null>(null);

/** Reads persisted language preference safely when localStorage is accessible. */
function readStoredLocale(): string | null {
  try {
    return window.localStorage.getItem(LOCALE_STORAGE_KEY);
  } catch {
    return null;
  }
}

/** Writes language preference safely without breaking restricted browser contexts. */
function persistLocale(locale: Locale): void {
  try {
    window.localStorage.setItem(LOCALE_STORAGE_KEY, locale);
  } catch {
    // Ignore storage quota or privacy-mode failures silently.
  }
}

/** Provides synchronized English and Nepali translations with code-split Nepali bundle loading. */
export function I18nProvider({ children }: { children: ReactNode }) {
  const [locale, setLocaleState] = useState<Locale>(() =>
    resolveInitialLocale(readStoredLocale(), appEnv.config.defaultLocale),
  );
  const [neDictionary, setNeDictionary] = useState<TranslationDictionary | null>(null);

  useEffect(() => {
    let active = true;
    if (locale === 'ne' && !neDictionary) {
      void import('./ne').then((mod) => {
        if (active) {
          setNeDictionary(mod.ne);
        }
      });
    }
    return () => {
      active = false;
    };
  }, [locale, neDictionary]);

  useEffect(() => {
    document.documentElement.lang = locale;
  }, [locale]);

  const setLocale = useCallback((next: Locale) => {
    setLocaleState(next);
    persistLocale(next);
  }, []);

  const toggleLocale = useCallback(() => {
    setLocaleState((current) => {
      const next: Locale = current === 'en' ? 'ne' : 'en';
      persistLocale(next);
      return next;
    });
  }, []);

  const activeDictionary = locale === 'ne' && neDictionary ? neDictionary : en;

  const value = useMemo<I18nContextValue>(
    () => ({
      locale,
      t: activeDictionary,
      setLocale,
      toggleLocale,
    }),
    [locale, activeDictionary, setLocale, toggleLocale],
  );

  return <I18nContext.Provider value={value}>{children}</I18nContext.Provider>;
}

/** Accesses active locale, translation dictionary, and switcher actions. */
export function useI18n(): I18nContextValue {
  const context = useContext(I18nContext);
  if (!context) {
    throw new Error('useI18n must be used within an I18nProvider.');
  }
  return context;
}
