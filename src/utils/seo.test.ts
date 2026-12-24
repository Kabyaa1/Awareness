import { describe, it } from 'node:test';
import assert from 'node:assert/strict';
import { dictionaries } from '../i18n/helpers.ts';
import {
  isNoindexRoute,
  normalizeSeoPath,
  resolveRouteSeo,
  serializeJsonLd,
} from './seo.ts';

describe('Phase 8 bilingual SEO metadata, robots, and JSON-LD', () => {
  it('marks private dashboards, auth pages, and confirmation receipts as noindex, nofollow', () => {
    const privateRoutes = [
      '/login',
      '/register',
      '/forgot-password',
      '/reset-password',
      '/verify-email',
      '/dashboard',
      '/profile',
      '/organization',
      '/creator',
      '/moderation',
      '/manage/campaigns',
      '/admin',
      '/admin/reports',
      '/admin/users',
      '/admin/settings',
      '/report/confirmation',
      '/status',
    ];

    for (const path of privateRoutes) {
      assert.equal(isNoindexRoute(path), true, `Expected ${path} to be noindex`);
      const resolved = resolveRouteSeo({
        pathname: path,
        locale: 'en',
        t: dictionaries.en,
        siteOrigin: 'https://civic.example.org.np',
      });
      assert.equal(resolved.robots, 'noindex, nofollow');
      assert.deepEqual(resolved.jsonLd, []);
    }
  });

  it('produces unique English and Nepali titles, canonical URLs, and hreflang alternates for public routes', () => {
    const routes = ['/', '/about', '/categories', '/articles', '/posters', '/campaigns', '/donate', '/impact', '/community', '/report'];
    const enTitles = new Set<string>();
    const neTitles = new Set<string>();

    for (const path of routes) {
      const enMeta = resolveRouteSeo({
        pathname: path,
        locale: 'en',
        t: dictionaries.en,
        siteOrigin: 'https://civic.example.org.np/',
      });
      const neMeta = resolveRouteSeo({
        pathname: path,
        locale: 'ne',
        t: dictionaries.ne,
        siteOrigin: 'https://civic.example.org.np/',
      });

      assert.equal(enMeta.robots, 'index, follow');
      assert.equal(neMeta.robots, 'index, follow');
      assert.equal(enMeta.canonicalUrl, `https://civic.example.org.np${normalizeSeoPath(path)}`);
      assert.equal(enMeta.alternates.length, 3);
      assert.equal(enMeta.alternates[1].hreflang, 'ne');
      assert.ok(enMeta.alternates[1].href.endsWith('?lang=ne'));
      assert.notEqual(enMeta.title, neMeta.title);
      enTitles.add(enMeta.title);
      neTitles.add(neMeta.title);
    }

    assert.equal(enTitles.size, routes.length);
    assert.equal(neTitles.size, routes.length);
  });

  it('marks unknown 404 routes as noindex and escapes HTML angle brackets in JSON-LD serialization', () => {
    const missing = resolveRouteSeo({
      pathname: '/nonexistent-path-123',
      locale: 'en',
      t: dictionaries.en,
    });
    assert.equal(missing.robots, 'noindex, nofollow');

    const serialized = serializeJsonLd({
      headline: '</script><script>alert(1)</script> & Safe Nepal',
    });
    assert.equal(serialized.includes('<'), false);
    assert.equal(serialized.includes('>'), false);
    assert.equal(serialized.includes('&'), false);
    assert.ok(serialized.includes('\\u003c/script\\u003e'));
  });
});
