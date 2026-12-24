import { describe, it } from 'node:test';
import assert from 'node:assert/strict';
import { ARTICLES_PAGE_SIZE } from '../config/content.ts';
import {
  canDownloadPoster,
  estimateReadingTime,
  filterPublishedOnly,
  isValidImageSrc,
  paginateItems,
  resolvePublicAuthorLabel,
  stripHtmlTags,
  validateUploadMetadata,
} from './content.ts';
import {
  queryPreviewArticles,
  queryPreviewPosters,
} from '../services/contentService.ts';
import { PREVIEW_ARTICLES } from '../data/sampleContent.ts';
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

  it('strips placeholder "Preview Editorial Desk" author label while keeping real author names', () => {
    assert.equal(resolvePublicAuthorLabel('Preview Editorial Desk'), null);
    assert.equal(resolvePublicAuthorLabel('  preview editorial desk  '), null);
    assert.equal(resolvePublicAuthorLabel('   '), null);
    assert.equal(resolvePublicAuthorLabel(null), null);
    assert.equal(resolvePublicAuthorLabel('Suman Adhikari'), 'Suman Adhikari');
  });

  it('clamps pagination bounds and computes navigation flags accurately', () => {
    assert.equal(ARTICLES_PAGE_SIZE, 9);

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
  it('excludes draft articles and serves 50 bilingual sample articles (10 per category) paginated 9 per page', () => {
    const publishedOnly = filterPublishedOnly(PREVIEW_ARTICLES);
    assert.equal(publishedOnly.length, 50);
    assert.equal(
      publishedOnly.some((item: ContentArticleRecord) => item.slug === 'internal-unpublished-draft'),
      false,
    );

    const uniqueSlugs = new Set(publishedOnly.map((item) => item.slug));
    assert.equal(uniqueSlugs.size, 50);
    assert.ok(publishedOnly.every((item) => item.isInitialSample === true));
    assert.ok(
      publishedOnly.every(
        (item) =>
          item.authorName.trim().toLowerCase() !== 'preview editorial desk' &&
          Boolean(item.translations.en?.title) &&
          Boolean(item.translations.ne?.title) &&
          Boolean(item.translations.en?.summary) &&
          Boolean(item.translations.ne?.summary) &&
          (item.translations.en?.blocks.length ?? 0) >= 6 &&
          (item.translations.ne?.blocks.length ?? 0) >= 6,
      ),
    );

    const page1 = queryPreviewArticles({ page: 1 }, 'en');
    assert.equal(page1.pageSize, 9);
    assert.equal(page1.totalItems, 50);
    assert.equal(page1.totalPages, 6);
    assert.equal(page1.items.length, 9);
    assert.equal(page1.hasPrev, false);
    assert.equal(page1.hasNext, true);

    const page2 = queryPreviewArticles({ page: 2 }, 'en');
    assert.equal(page2.items.length, 9);
    assert.equal(page2.hasPrev, true);
    assert.equal(page2.hasNext, true);

    const page6 = queryPreviewArticles({ page: 6 }, 'en');
    assert.equal(page6.items.length, 5);
    assert.equal(page6.hasPrev, true);
    assert.equal(page6.hasNext, false);

    const oldestFirst = queryPreviewArticles({ page: 1, sortOrder: 'oldest' }, 'en');
    assert.notEqual(oldestFirst.items[0].slug, page1.items[0].slug);

    const expectedCategories = [
      'education-literacy',
      'womens-rights',
      'child-rights',
      'environment-climate',
      'civic-rights',
    ];
    for (const slug of expectedCategories) {
      const byCategory = queryPreviewArticles({ categorySlug: slug, page: 1 }, 'en');
      assert.equal(byCategory.totalItems, 10, `Expected 10 published articles in ${slug}`);
      assert.equal(byCategory.totalPages, 2);
      assert.equal(byCategory.items.length, 9);

      const catPage2 = queryPreviewArticles({ categorySlug: slug, page: 2 }, 'en');
      assert.equal(catPage2.items.length, 1);
    }

    const featured = queryPreviewArticles({ featuredOnly: true }, 'en');
    assert.equal(featured.totalItems, 2);
    assert.ok(featured.items.every((item) => item.isFeatured));

    const byTag = queryPreviewArticles({ tagSlug: 'climate', page: 1 }, 'en');
    assert.ok(byTag.totalItems >= 5);

    const nepaliSearch = queryPreviewArticles({ search: 'साक्षरता' }, 'ne');
    assert.ok(nepaliSearch.totalItems >= 1);
    assert.ok(
      nepaliSearch.items.some((item) => item.slug === 'building-everyday-literacy-at-home'),
    );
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
