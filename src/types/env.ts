/** Supported interface locales for the bilingual platform. */
export type Locale = 'en' | 'ne';

/** Public environment variable configuration exposed to the browser bundle. */
export interface PublicEnvConfig {
  supabaseUrl: string | null;
  supabasePublishableKey: string | null;
  appUrl: string | null;
  defaultLocale: Locale;
}

/** Diagnostic entry describing the state of one environment variable. */
export interface EnvCheckItem {
  key: string;
  labelKey: 'supabaseUrl' | 'supabasePublishableKey' | 'appUrl' | 'defaultLocale';
  present: boolean;
  valid: boolean;
  severity: 'ok' | 'warning' | 'error';
  message: string;
}

/** Aggregated result returned by environment configuration validation. */
export interface EnvValidationResult {
  config: PublicEnvConfig;
  isSupabaseConfigured: boolean;
  isValid: boolean;
  warnings: string[];
  errors: string[];
  checks: EnvCheckItem[];
}
