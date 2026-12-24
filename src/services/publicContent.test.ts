import test from 'node:test';
import assert from 'node:assert/strict';
import {
  createEmptyHomepageData,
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
