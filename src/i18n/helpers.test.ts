import test from 'node:test';
import assert from 'node:assert/strict';
import {
  collectTranslationKeys,
  dictionaries,
  formatMessage,
  resolveInitialLocale,
} from './helpers';

test('English and Nepali dictionaries share identical key structures', () => {
  const enKeys = collectTranslationKeys(dictionaries.en as unknown as Record<string, unknown>);
  const neKeys = collectTranslationKeys(dictionaries.ne as unknown as Record<string, unknown>);
  assert.deepEqual(enKeys, neKeys);
});

test('Nepali dictionary contains non-empty Unicode Devanagari translations', () => {
  assert.ok(dictionaries.ne.home.heroTitle.includes('नेपाल'));
  assert.ok(dictionaries.ne.meta.switchToNepali.includes('नेपाली'));
  assert.ok(dictionaries.ne.nav.designSystem.length > 0);
});

test('resolveInitialLocale handles valid persisted preferences and fallbacks', () => {
  assert.equal(resolveInitialLocale('ne', 'en'), 'ne');
  assert.equal(resolveInitialLocale('en', 'ne'), 'en');
  assert.equal(resolveInitialLocale('invalid', 'en'), 'en');
  assert.equal(resolveInitialLocale(null, 'ne'), 'ne');
});

test('formatMessage interpolates known placeholders safely', () => {
  assert.equal(
    formatMessage('Phase {number} · {label}', { number: 2, label: 'Articles' }),
    'Phase 2 · Articles',
  );
  assert.equal(formatMessage('Keep {missing}', {}), 'Keep {missing}');
});
