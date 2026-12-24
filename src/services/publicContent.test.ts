import test from 'node:test';
import assert from 'node:assert/strict';
import {
  createEmptyHomepageData,
  fetchPublicHomepageData,
  isVerifiedMetric,
  normalizeProgressPercent,
} from './publicContent';
import { AWARENESS_CATEGORIES, findCategoryBySlug } from '../config/categories';

test('createEmptyHomepageData never populates fake statistics or content', () => {
  const empty = createEmptyHomepageData('unconfigured');
  assert.equal(empty.status, 'unconfigured');
  assert.equal(empty.featuredArticles.length, 0);
  assert.equal(empty.activeCampaigns.length, 0);
  assert.equal(empty.stats.publishedArticles, null);
  assert.equal(empty.stats.educationalPosters, null);
  assert.equal(empty.stats.activeCampaigns, null);
  assert.equal(empty.stats.approvedDiscussions, null);
});

test('fetchPublicHomepageData synchronizes articles, posters, campaigns, discussions, resources, and stats in preview mode', async () => {
  const data = await fetchPublicHomepageData('en');
  assert.equal(data.status, 'ready');
  assert.equal(data.source, 'preview');
  assert.equal(data.featuredArticles.length, 2);
  assert.equal(data.recentArticles.length, 4);
  const featuredIds = new Set(data.featuredArticles.map((a) => a.id));
  assert.equal(
    data.recentArticles.some((a) => featuredIds.has(a.id)),
    false,
  );
  assert.equal(data.popularPosters.length, 4);
  assert.equal(data.importantResources.length, 4);
  assert.ok(data.importantResources.some((r) => r.kind === 'poster'));
  assert.ok(data.importantResources.some((r) => r.kind === 'guide'));
  assert.equal(data.activeCampaigns.length, 3);
  assert.equal(data.approvedDiscussions.length, 3);
  assert.equal(data.stats.publishedArticles, 50);
  assert.equal(data.stats.educationalPosters, 4);
  assert.equal(data.stats.activeCampaigns, 4);
  assert.equal(data.stats.approvedDiscussions, 3);
});

test('isVerifiedMetric rejects negatives, NaN, and non-numbers', () => {
  assert.equal(isVerifiedMetric(0), true);
  assert.equal(isVerifiedMetric(42), true);
  assert.equal(isVerifiedMetric(-1), false);
  assert.equal(isVerifiedMetric(Number.NaN), false);
  assert.equal(isVerifiedMetric('10'), false);
  assert.equal(isVerifiedMetric(null), false);
});

test('normalizeProgressPercent clamps valid values strictly to 0–100', () => {
  assert.equal(normalizeProgressPercent(63.6), 64);
  assert.equal(normalizeProgressPercent(150), 100);
  assert.equal(normalizeProgressPercent(-5), null);
  assert.equal(normalizeProgressPercent(undefined), null);
});

test('awareness category catalog exposes all five primary slugs cleanly', () => {
  assert.equal(AWARENESS_CATEGORIES.length, 5);
  assert.equal(findCategoryBySlug('education-literacy')?.id, 'educationLiteracy');
  assert.equal(findCategoryBySlug('womens-rights')?.id, 'womensRights');
  assert.equal(findCategoryBySlug('child-rights')?.id, 'childRights');
  assert.equal(findCategoryBySlug('environment-climate')?.id, 'environmentClimate');
  assert.equal(findCategoryBySlug('civic-rights')?.id, 'civicRights');
  assert.equal(findCategoryBySlug('missing'), undefined);
});
