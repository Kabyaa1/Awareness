import type {
  EnvCheckItem,
  EnvValidationResult,
  Locale,
  PublicEnvConfig,
} from '../types/env';

/** Placeholder token substrings that indicate an unconfigured template value. */
const PLACEHOLDER_PATTERNS = [
  'YOUR_PROJECT_REF',
  'YOUR_SUPABASE_PUBLISHABLE_OR_ANON_KEY',
  'MY_APP_URL',
  'MY_GEMINI_API_KEY',
];

/** Normalizes any locale input string to either English or Nepali. */
export function normalizeLocale(raw: unknown): Locale {
  if (typeof raw === 'string' && raw.trim().toLowerCase().startsWith('ne')) {
    return 'ne';
  }
  return 'en';
}

/** Detects whether a value is blank or still matches an example template placeholder. */
function isPlaceholderOrEmpty(value: string | undefined): boolean {
  if (!value) {
    return true;
  }
  const trimmed = value.trim();
  if (!trimmed) {
    return true;
  }
  const upper = trimmed.toUpperCase();
  return PLACEHOLDER_PATTERNS.some((pattern) => upper.includes(pattern));
}

/** Verifies whether a candidate URL is valid and uses HTTPS outside localhost development. */
function isSafePublicUrl(raw: string): { valid: boolean; reason?: string } {
  try {
    const parsed = new URL(raw);
    const isLocalHost =
      parsed.hostname === 'localhost' || parsed.hostname === '127.0.0.1';
    if (parsed.protocol === 'https:') {
      return { valid: true };
    }
    if (parsed.protocol === 'http:' && isLocalHost) {
      return { valid: true };
    }
    return {
      valid: false,
      reason: 'Public URLs must use HTTPS outside local development.',
    };
  } catch {
    return { valid: false, reason: 'Value is not a valid absolute URL.' };
  }
}

/** Checks for accidental exposure of privileged Supabase secret key formats in the browser. */
function looksLikeSecretKey(value: string): boolean {
  const normalized = value.trim().toLowerCase();
  return (
    normalized.startsWith('sb_secret_') ||
    normalized.includes('service_role')
  );
}

/** Validates public environment variables from any key-value record without mutating globals. */
export function validateEnv(
  rawEnv: Record<string, string | undefined>,
): EnvValidationResult {
  const warnings: string[] = [];
  const errors: string[] = [];
  const checks: EnvCheckItem[] = [];

  const rawSupabaseUrl = rawEnv.VITE_SUPABASE_URL?.trim();
  let supabaseUrl: string | null = null;
  if (isPlaceholderOrEmpty(rawSupabaseUrl)) {
    const message =
      'Not configured yet. Add VITE_SUPABASE_URL before enabling backend features.';
    warnings.push(message);
    checks.push({
      key: 'VITE_SUPABASE_URL',
      labelKey: 'supabaseUrl',
      present: false,
      valid: false,
      severity: 'warning',
      message,
    });
  } else {
    const urlCheck = isSafePublicUrl(rawSupabaseUrl as string);
    if (!urlCheck.valid) {
      const message = urlCheck.reason ?? 'Invalid Supabase URL.';
      errors.push(`VITE_SUPABASE_URL: ${message}`);
      checks.push({
        key: 'VITE_SUPABASE_URL',
        labelKey: 'supabaseUrl',
        present: true,
        valid: false,
        severity: 'error',
        message,
      });
    } else {
      supabaseUrl = rawSupabaseUrl as string;
      checks.push({
        key: 'VITE_SUPABASE_URL',
        labelKey: 'supabaseUrl',
        present: true,
        valid: true,
        severity: 'ok',
        message: 'Valid public endpoint URL detected.',
      });
    }
  }

  const rawSupabaseKey = rawEnv.VITE_SUPABASE_PUBLISHABLE_KEY?.trim();
  let supabasePublishableKey: string | null = null;
  if (isPlaceholderOrEmpty(rawSupabaseKey)) {
    const message =
      'Not configured yet. Add VITE_SUPABASE_PUBLISHABLE_KEY (publishable or anon key only).';
    warnings.push(message);
    checks.push({
      key: 'VITE_SUPABASE_PUBLISHABLE_KEY',
      labelKey: 'supabasePublishableKey',
      present: false,
      valid: false,
      severity: 'warning',
      message,
    });
  } else if (looksLikeSecretKey(rawSupabaseKey as string)) {
    const message =
      'Rejected: secret or service-role keys must never be exposed in frontend code.';
    errors.push(`VITE_SUPABASE_PUBLISHABLE_KEY: ${message}`);
    checks.push({
      key: 'VITE_SUPABASE_PUBLISHABLE_KEY',
      labelKey: 'supabasePublishableKey',
      present: true,
      valid: false,
      severity: 'error',
      message,
    });
  } else {
    supabasePublishableKey = rawSupabaseKey as string;
    checks.push({
      key: 'VITE_SUPABASE_PUBLISHABLE_KEY',
      labelKey: 'supabasePublishableKey',
      present: true,
      valid: true,
      severity: 'ok',
      message: 'Public client key configured.',
    });
  }

  const rawAppUrl = rawEnv.VITE_APP_URL?.trim();
  let appUrl: string | null = null;
  if (isPlaceholderOrEmpty(rawAppUrl)) {
    const message = 'Optional deployment URL not set; relative routing remains active.';
    checks.push({
      key: 'VITE_APP_URL',
      labelKey: 'appUrl',
      present: false,
      valid: true,
      severity: 'ok',
      message,
    });
  } else {
    const urlCheck = isSafePublicUrl(rawAppUrl as string);
    if (!urlCheck.valid) {
      const message = urlCheck.reason ?? 'Invalid application URL.';
      warnings.push(`VITE_APP_URL: ${message}`);
      checks.push({
        key: 'VITE_APP_URL',
        labelKey: 'appUrl',
        present: true,
        valid: false,
        severity: 'warning',
        message,
      });
    } else {
      appUrl = rawAppUrl as string;
      checks.push({
        key: 'VITE_APP_URL',
        labelKey: 'appUrl',
        present: true,
        valid: true,
        severity: 'ok',
        message: 'Valid public application URL configured.',
      });
    }
  }

  const defaultLocale = normalizeLocale(rawEnv.VITE_DEFAULT_LOCALE);
  checks.push({
    key: 'VITE_DEFAULT_LOCALE',
    labelKey: 'defaultLocale',
    present: Boolean(rawEnv.VITE_DEFAULT_LOCALE?.trim()),
    valid: true,
    severity: 'ok',
    message: `Default language resolved to ${defaultLocale.toUpperCase()}.`,
  });

  const config: PublicEnvConfig = {
    supabaseUrl,
    supabasePublishableKey,
    appUrl,
    defaultLocale,
  };

  return {
    config,
    isSupabaseConfigured: Boolean(supabaseUrl && supabasePublishableKey),
    isValid: errors.length === 0,
    warnings,
    errors,
    checks,
  };
}

/** Reads Vite runtime public environment variables safely without referencing Node globals. */
export function getRuntimeEnv(): EnvValidationResult {
  const viteMeta = (import.meta as unknown as { env?: Record<string, string | undefined> }).env ?? {};
  return validateEnv({
    VITE_SUPABASE_URL: viteMeta.VITE_SUPABASE_URL,
    VITE_SUPABASE_PUBLISHABLE_KEY: viteMeta.VITE_SUPABASE_PUBLISHABLE_KEY,
    VITE_APP_URL: viteMeta.VITE_APP_URL,
    VITE_DEFAULT_LOCALE: viteMeta.VITE_DEFAULT_LOCALE,
  });
}

/** Singleton validation result computed once during application startup. */
export const appEnv = getRuntimeEnv();
