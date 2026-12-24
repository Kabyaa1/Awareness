import { describe, it } from 'node:test';
import assert from 'node:assert/strict';
import {
  canDownloadPoster,
  estimateReadingTime,
  filterPublishedOnly,
  isValidImageSrc,
  paginateItems,
  stripHtmlTags,
  validateUploadMetadata,
} from './content.ts';
import {
  queryPreviewArticles,
  queryPreviewPosters,
} from '../services/contentService.ts';
import type { ContentArticleRecord, ContentPosterRecord } from '../types/content.ts';

describe('content utilities', () => {
  it('estimates reading time for English, Devanagari, and empty blocks', () => {
    assert.equal(estimateReadingTime([]), 1);

    const englishWords = Array.from({ length: 360 }, () => 'reading').join(' ');
    assert.equal(
      estimateReadingTime([{ type: 'paragraph', text: englishWords }], 180),
      2,
    );

    const nepaliWords = Array.from({ length: 200 }, () => 'साक्षरता').join(' ');
    assert.equal(
      estimateReadingTime([
        { type: 'heading', level: 2, text: 'शीर्षक' },
        { type: 'paragraph', text: nepaliWords },
      ]),
      2,
    );
  });

  it('validates image sources strictly blocking unsafe protocols and HTTP', () => {
    assert.equal(isValidImageSrc('/src/assets/images/example.jpg'), true);
    assert.equal(isValidImageSrc('https://cdn.example.org/poster.webp'), true);
    assert.equal(isValidImageSrc('http://cdn.example.org/poster.webp'), false);
    assert.equal(isValidImageSrc('javascript:alert(1)'), false);
    assert.equal(isValidImageSrc('//evil.example.org/x.png'), false);
    assert.equal(isValidImageSrc('   '), false);
    assert.equal(isValidImageSrc(null), false);
  });

  it('validates upload MIME allowlist, file size limits, and empty files', () => {
    assert.deepEqual(validateUploadMetadata('image/jpeg', 1024, 'poster'), {
      valid: true,
    });
    assert.deepEqual(validateUploadMetadata('application/pdf', 2048, 'poster'), {
      valid: true,
    });
    assert.deepEqual(validateUploadMetadata('application/pdf', 2048, 'articleMedia'), {
      valid: false,
      reason: 'invalidType',
    });
    assert.deepEqual(validateUploadMetadata('image/svg+xml', 500, 'poster'), {
      valid: false,
      reason: 'invalidType',
    });
    assert.deepEqual(validateUploadMetadata('image/png', 0, 'poster'), {
      valid: false,
      reason: 'emptyFile',
    });
    assert.deepEqual(
      validateUploadMetadata('image/png', 6 * 1024 * 1024, 'articleMedia'),
      {
        valid: false,
        reason: 'tooLarge',
      },
    );
  });

  it('strips raw HTML tags safely', () => {
    assert.equal(
      stripHtmlTags('<p>Hello <strong>Nepal</strong><script>x()</script></p>'),
      'Hello Nepalx()',
    );
  });

  it('filters out draft, review, archived, and un-timestamped records', () => {
    const records = [
      { id: '1', status: 'published', publishedAt: '2026-11-01T00:00:00Z' },
      { id: '2', status: 'draft', publishedAt: '2026-11-01T00:00:00Z' },
      { id: '3', status: 'review', publishedAt: '2026-11-01T00:00:00Z' },
      { id: '4', status: 'archived', publishedAt: '2026-11-01T00:00:00Z' },
      { id: '5', status: 'published', publishedAt: null },
    ];
    assert.deepEqual(
      filterPublishedOnly(records).map((r) => r.id),
      ['1'],
    );
  });

  it('enforces download gating on posters', () => {
    const basePoster: ContentPosterRecord = {
      id: 'p1',
      slug: 'sample',
      categorySlug: 'education-literacy',
      tagSlugs: [],
      title: { en: 'Sample', ne: 'नमूना' },
      description: { en: 'Desc', ne: 'विवरण' },
      altText: { en: 'Alt', ne: 'वैकल्पिक' },
      imagePath: '/poster.jpg',
      thumbnailPath: '/poster.jpg',
      mimeType: 'image/jpeg',
      fileSizeBytes: 1200,
      aspectRatio: '4:3',
      localeCode: 'bilingual',
      allowPublicDownload: true,
      status: 'published',
      publishedAt: '2026-11-01T00:00:00Z',
      isPreviewSample: true,
    };

    assert.equal(canDownloadPoster(basePoster), true);
    assert.equal(canDownloadPoster({ ...basePoster, allowPublicDownload: false }), false);
    assert.equal(canDownloadPoster({ ...basePoster, status: 'draft' }), false);
    assert.equal(canDownloadPoster({ ...basePoster, imagePath: 'http://insecure/p.jpg' }), false);
  });

  it('clamps pagination bounds and computes navigation flags accurately', () => {
    const items = ['a', 'b', 'c', 'd', 'e'];
    const p1 = paginateItems(items, 1, 2, 'preview');
    assert.deepEqual(p1.items, ['a', 'b']);
    assert.equal(p1.totalPages, 3);
    assert.equal(p1.hasPrev, false);
    assert.equal(p1.hasNext, true);

    const pOver = paginateItems(items, 99, 2, 'preview');
    assert.equal(pOver.page, 3);
    assert.deepEqual(pOver.items, ['e']);
    assert.equal(pOver.hasPrev, true);
    assert.equal(pOver.hasNext, false);

    const pUnder = paginateItems(items, 0, 2, 'preview');
    assert.equal(pUnder.page, 1);
  });
});

describe('preview content queries', () => {
  it('excludes draft articles and supports category, tag, featured, and bilingual search', () => {
    const all = queryPreviewArticles({ page: 1, pageSize: 12 }, 'en');
    assert.equal(
      all.items.some((item: ContentArticleRecord) => item.slug === 'internal-unpublished-draft'),
      false,
    );
    assert.equal(all.totalItems, 4);

    const featured = queryPreviewArticles({ featuredOnly: true }, 'en');
    assert.equal(featured.totalItems, 2);
    assert.ok(featured.items.every((item) => item.isFeatured));

    const byCategory = queryPreviewArticles({ categorySlug: 'education-literacy' }, 'en');
    assert.equal(byCategory.totalItems, 1);
    assert.equal(byCategory.items[0].slug, 'building-everyday-literacy-at-home');

    const byTag = queryPreviewArticles({ tagSlug: 'climate' }, 'en');
    assert.equal(byTag.totalItems, 1);
    assert.equal(byTag.items[0].slug, 'community-climate-and-watershed-care');

    const nepaliSearch = queryPreviewArticles({ search: 'साक्षरता' }, 'ne');
    assert.equal(nepaliSearch.totalItems, 1);
    assert.equal(nepaliSearch.items[0].slug, 'building-everyday-literacy-at-home');
  });

  it('filters educational posters by category, tag, and bilingual search', () => {
    const all = queryPreviewPosters({ page: 1, pageSize: 12 });
    assert.equal(all.totalItems, 4);

    const byCategory = queryPreviewPosters({ categorySlug: 'child-rights' });
    assert.equal(byCategory.totalItems, 1);
    assert.equal(byCategory.items[0].slug, 'safe-childhood-community-pledge');

    const byTag = queryPreviewPosters({ tagSlug: 'climate' });
    assert.equal(byTag.totalItems, 1);
    assert.equal(byTag.items[0].allowPublicDownload, false);

    const bySearch = queryPreviewPosters({ search: 'नदी' });
    assert.equal(bySearch.totalItems, 1);
    assert.equal(bySearch.items[0].slug, 'protect-watersheds-preview-only');
  });
});
