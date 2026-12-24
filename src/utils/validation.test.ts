import test from 'node:test';
import assert from 'node:assert/strict';
import {
  sanitizeHref,
  validateEmail,
  validateMaxLength,
  validateRequired,
} from './validation';

test('validateRequired rejects whitespace and enforces minimum length', () => {
  assert.deepEqual(validateRequired('   '), { valid: false, error: 'required' });
  assert.deepEqual(validateRequired('abc', 5), { valid: false, error: 'tooShort' });
  assert.deepEqual(validateRequired('Nepal', 2), { valid: true });
});

test('validateEmail accepts valid emails and rejects malformed input', () => {
  assert.deepEqual(validateEmail(''), { valid: false, error: 'required' });
  assert.deepEqual(validateEmail('not-an-email'), {
    valid: false,
    error: 'invalidEmail',
  });
  assert.deepEqual(validateEmail('citizen@nepal.org'), { valid: true });
});

test('validateMaxLength guards upper character limits', () => {
  assert.deepEqual(validateMaxLength('abc', 5), { valid: true });
  assert.deepEqual(validateMaxLength('abcdef', 5), {
    valid: false,
    error: 'tooLong',
  });
});

test('sanitizeHref blocks javascript and protocol-relative URIs', () => {
  assert.equal(sanitizeHref('javascript:alert(1)'), '#');
  assert.equal(sanitizeHref('//evil.example/path'), '#');
  assert.equal(sanitizeHref('/design-system'), '/design-system');
  assert.equal(sanitizeHref('https://nepal.gov.np'), 'https://nepal.gov.np/');
});
