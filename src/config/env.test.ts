import test from 'node:test';
import assert from 'node:assert/strict';
import { normalizeLocale, validateEnv } from './env';

test('normalizeLocale maps Nepali prefixes and defaults to English', () => {
  assert.equal(normalizeLocale('ne'), 'ne');
  assert.equal(normalizeLocale('ne-NP'), 'ne');
  assert.equal(normalizeLocale('EN'), 'en');
  assert.equal(normalizeLocale(undefined), 'en');
  assert.equal(normalizeLocale('fr'), 'en');
});

test('validateEnv runs safely with unconfigured placeholders and emits warnings', () => {
  const result = validateEnv({
    VITE_SUPABASE_URL: 'https://YOUR_PROJECT_REF.supabase.co',
    VITE_SUPABASE_PUBLISHABLE_KEY: 'YOUR_SUPABASE_PUBLISHABLE_OR_ANON_KEY',
    VITE_DEFAULT_LOCALE: 'en',
  });
  assert.equal(result.isSupabaseConfigured, false);
  assert.equal(result.isValid, true);
  assert.equal(result.errors.length, 0);
  assert.ok(result.warnings.length >= 2);
});

test('validateEnv accepts valid HTTPS Supabase URL and publishable key', () => {
  const result = validateEnv({
    VITE_SUPABASE_URL: 'https://civicportal.supabase.co',
    VITE_SUPABASE_PUBLISHABLE_KEY: 'sb_publishable_demo_token_value',
    VITE_APP_URL: 'https://civic.nepal.org',
    VITE_DEFAULT_LOCALE: 'ne',
  });
  assert.equal(result.isSupabaseConfigured, true);
  assert.equal(result.isValid, true);
  assert.equal(result.config.defaultLocale, 'ne');
  assert.equal(result.errors.length, 0);
});

test('validateEnv rejects secret service-role keys exposed in browser variables', () => {
  const result = validateEnv({
    VITE_SUPABASE_URL: 'https://civicportal.supabase.co',
    VITE_SUPABASE_PUBLISHABLE_KEY: 'sb_secret_should_never_be_public',
  });
  assert.equal(result.isSupabaseConfigured, false);
  assert.equal(result.isValid, false);
  assert.equal(result.errors.length, 1);
});

test('validateEnv rejects insecure HTTP non-localhost Supabase URLs', () => {
  const result = validateEnv({
    VITE_SUPABASE_URL: 'http://civicportal.nepal.org',
    VITE_SUPABASE_PUBLISHABLE_KEY: 'sb_publishable_demo_token_value',
  });
  assert.equal(result.isSupabaseConfigured, false);
  assert.equal(result.isValid, false);
  assert.equal(result.errors.length, 1);
});
