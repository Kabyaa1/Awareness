import { ARTICLES_PAGE_SIZE } from '../config/content';
import type {
  ArticleContentBlock,
  ContentArticleRecord,
  ContentPosterRecord,
  PaginatedResult,
  UploadValidationResult,
} from '../types/content';
import type { Locale } from '../types/env';

/** Allowed upload MIME types matching Supabase Storage bucket constraints. */
const ALLOWED_UPLOAD_TYPES: Record<'poster' | 'articleMedia', readonly string[]> = {
  poster: ['image/jpeg', 'image/png', 'image/webp', 'application/pdf'],
  articleMedia: ['image/jpeg', 'image/png', 'image/webp'],
};

/** Maximum allowed upload sizes in bytes matching storage bucket policies. */
const MAX_UPLOAD_BYTES: Record<'poster' | 'articleMedia', number> = {
  poster: 10 * 1024 * 1024,
  articleMedia: 5 * 1024 * 1024,
};

/** Estimates reading time in whole minutes across Latin and Devanagari text blocks. */
export function estimateReadingTime(
  blocks: readonly ArticleContentBlock[],
  wordsPerMinute = 180,
): number {
  let wordCount = 0;
  for (const block of blocks) {
    if (block.type === 'paragraph' || block.type === 'heading') {
      wordCount += countWords(block.text);
    } else if (block.type === 'quote') {
      wordCount += countWords(block.text) + countWords(block.attribution ?? '');
    } else if (block.type === 'list') {
      for (const item of block.items) {
        wordCount += countWords(item);
      }
    } else if (block.type === 'image') {
      wordCount += countWords(block.caption ?? '');
    }
  }
  return Math.max(1, Math.ceil(wordCount / Math.max(60, wordsPerMinute)));
}

/** Splits Unicode text on whitespace safely without stripping Devanagari characters. */
function countWords(text: string): number {
  const trimmed = text.trim();
  if (!trimmed) {
    return 0;
  }
  return trimmed.split(/\s+/).length;
}

/** Validates whether an image URL uses a safe root-relative or HTTPS scheme. */
export function isValidImageSrc(raw: string | null | undefined): boolean {
  if (!raw) {
    return false;
  }
  const trimmed = raw.trim();
  if (!trimmed) {
    return false;
  }
  if (trimmed.startsWith('/') && !trimmed.startsWith('//')) {
    return true;
  }
  try {
    const parsed = new URL(trimmed);
    return parsed.protocol === 'https:';
  } catch {
    return false;
  }
}

/** Strips HTML tags from plain text strings as an extra defense-in-depth safeguard. */
export function stripHtmlTags(input: string): string {
  return input.replace(/<[^>]*>/g, '').trim();
}

/** Validates candidate file upload metadata against storage bucket MIME and size limits. */
export function validateUploadMetadata(
  mimeType: string,
  sizeBytes: number,
  target: 'poster' | 'articleMedia',
): UploadValidationResult {
  if (sizeBytes <= 0 || !Number.isFinite(sizeBytes)) {
    return { valid: false, reason: 'emptyFile' };
  }
  if (!ALLOWED_UPLOAD_TYPES[target].includes(mimeType.toLowerCase())) {
    return { valid: false, reason: 'invalidType' };
  }
  if (sizeBytes > MAX_UPLOAD_BYTES[target]) {
    return { valid: false, reason: 'tooLarge' };
  }
  return { valid: true };
}

/** Enforces public visibility so draft, review, and archived records never reach public views. */
export function filterPublishedOnly<T extends { status: string; publishedAt: string | null }>(
  records: readonly T[],
): T[] {
  return records.filter(
    (record) => record.status === 'published' && Boolean(record.publishedAt),
  );
}

/** Checks whether a poster asset may be downloaded publicly by unauthenticated visitors. */
export function canDownloadPoster(poster: ContentPosterRecord): boolean {
  return (
    poster.status === 'published' &&
    Boolean(poster.publishedAt) &&
    poster.allowPublicDownload &&
    isValidImageSrc(poster.imagePath)
  );
}

/** Resolves an article translation preferring the active locale and falling back cleanly. */
export function resolveArticleTranslation(
  article: ContentArticleRecord,
  locale: Locale,
) {
  return article.translations[locale] ?? article.translations.en ?? article.translations.ne ?? null;
}

/** Placeholder editorial label stripped from public article cards. */
const PLACEHOLDER_AUTHOR_LABELS = new Set(['preview editorial desk']);

/** Returns a clean author label for public article cards or null for empty/placeholder labels. */
export function resolvePublicAuthorLabel(
  authorName: string | null | undefined,
): string | null {
  if (!authorName) {
    return null;
  }
  const trimmed = authorName.trim();
  if (!trimmed || PLACEHOLDER_AUTHOR_LABELS.has(trimmed.toLowerCase())) {
    return null;
  }
  return trimmed;
}

/** Slices an ordered collection into a normalized paginated envelope. */
export function paginateItems<T>(
  items: readonly T[],
  requestedPage = 1,
  requestedPageSize = ARTICLES_PAGE_SIZE,
  source: 'supabase' | 'preview' = 'preview',
): PaginatedResult<T> {
  const pageSize = Math.max(1, Math.min(24, Math.floor(requestedPageSize)));
  const totalItems = items.length;
  const totalPages = Math.max(1, Math.ceil(totalItems / pageSize));
  const page = Math.max(1, Math.min(totalPages, Math.floor(requestedPage)));
  const start = (page - 1) * pageSize;

  return {
    items: items.slice(start, start + pageSize),
    page,
    pageSize,
    totalItems,
    totalPages,
    hasPrev: page > 1,
    hasNext: page < totalPages,
    source,
  };
}

/** Formats publication dates cleanly according to the active locale. */
export function formatPublishedDate(
  isoDate: string | null,
  locale: Locale,
): string {
  if (!isoDate) {
    return '';
  }
  const parsed = new Date(isoDate);
  if (Number.isNaN(parsed.getTime())) {
    return '';
  }
  try {
    return new Intl.DateTimeFormat(locale === 'ne' ? 'ne-NP' : 'en-NP', {
      year: 'numeric',
      month: 'long',
      day: 'numeric',
    }).format(parsed);
  } catch {
    return parsed.toISOString().slice(0, 10);
  }
}

/** Formats file sizes into compact human-readable KB or MB units. */
export function formatFileSize(bytes: number): string {
  if (!Number.isFinite(bytes) || bytes <= 0) {
    return '0 KB';
  }
  if (bytes < 1024 * 1024) {
    return `${Math.max(1, Math.round(bytes / 1024))} KB`;
  }
  return `${(bytes / (1024 * 1024)).toFixed(1)} MB`;
}
