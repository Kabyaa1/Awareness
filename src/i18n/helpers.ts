import type { Locale } from '../types/env';
import { en } from './en';
import { ne } from './ne';
import type { TranslationDictionary } from './types';

/** Storage key used to persist the user's preferred interface language safely. */
export const LOCALE_STORAGE_KEY = 'nsap_locale';

/** Lookup table mapping supported locale identifiers to complete dictionaries. */
export const dictionaries: Record<Locale, TranslationDictionary> = {
  en,
  ne,
};

/** Flattens a nested translation object into dotted key paths for parity checks. */
export function collectTranslationKeys(
  node: Record<string, unknown>,
  prefix = '',
): string[] {
  const keys: string[] = [];
  for (const [key, value] of Object.entries(node)) {
    const fullKey = prefix ? `${prefix}.${key}` : key;
    if (value && typeof value === 'object' && !Array.isArray(value)) {
      keys.push(...collectTranslationKeys(value as Record<string, unknown>, fullKey));
    } else {
      keys.push(fullKey);
    }
  }
  return keys.sort();
}

/** Resolves a stored or browser locale string to a supported Locale value. */
export function resolveInitialLocale(
  stored: string | null | undefined,
  fallback: Locale = 'en',
): Locale {
  if (stored === 'en' || stored === 'ne') {
    return stored;
  }
  return fallback;
}

/** Replaces simple curly-brace tokens in translated text without HTML parsing. */
export function formatMessage(
  template: string,
  values: Record<string, string | number>,
): string {
  return template.replace(/\{([a-zA-Z0-9_]+)\}/g, (_, token: string) => {
    const replacement = values[token];
    return replacement !== undefined ? String(replacement) : `{${token}}`;
  });
}
