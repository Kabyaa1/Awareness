import test from 'node:test';
import assert from 'node:assert/strict';
import {
  resolveConfiguredContactEmail,
  resolveConfiguredSocialLinks,
} from './social';

test('resolveConfiguredSocialLinks returns only valid HTTPS URLs', () => {
  const links = resolveConfiguredSocialLinks({
    VITE_SOCIAL_FACEBOOK_URL: 'https://facebook.com/nepalcivic',
    VITE_SOCIAL_X_URL: 'http://insecure.example.com/nepal',
    VITE_SOCIAL_YOUTUBE_URL: 'javascript:alert(1)',
  });
  assert.deepEqual(links, [
    {
      id: 'facebook',
      label: 'Facebook',
      href: 'https://facebook.com/nepalcivic',
    },
  ]);
});

test('resolveConfiguredSocialLinks returns empty array when nothing is configured', () => {
  assert.deepEqual(resolveConfiguredSocialLinks({}), []);
});

test('resolveConfiguredContactEmail validates email syntax safely', () => {
  assert.equal(resolveConfiguredContactEmail({ VITE_CONTACT_EMAIL: 'info@nepalcivic.org' }), 'info@nepalcivic.org');
  assert.equal(resolveConfiguredContactEmail({ VITE_CONTACT_EMAIL: 'not-an-email' }), null);
  assert.equal(resolveConfiguredContactEmail({}), null);
});
