import type { ArticleSortOrder } from '../config/content';
import type { BilingualText } from './domain';
import type { Locale } from './env';

/** Lifecycle states controlling whether content is publicly visible. */
export type PublicationStatus = 'draft' | 'review' | 'published' | 'archived';

/** Structured safe rich-text block rendered declaratively without raw HTML injection. */
export type ArticleContentBlock =
  | { type: 'heading'; level: 2 | 3; text: string }
  | { type: 'paragraph'; text: string }
  | { type: 'quote'; text: string; attribution?: string }
  | { type: 'list'; ordered: boolean; items: string[] }
  | { type: 'image'; src: string; alt: string; caption?: string };

/** Reusable bilingual tag attached to articles and educational posters. */
export interface ContentTag {
  id: string;
  slug: string;
  label: BilingualText;
}

/** Translated article content for one supported language. */
export interface ArticleTranslation {
  locale: Locale;
  title: string;
  summary: string;
  blocks: ArticleContentBlock[];
  readingTimeMinutes: number;
}

/** Complete public article record combining base metadata and bilingual translations. */
export interface ContentArticleRecord {
  id: string;
  slug: string;
  categorySlug: string;
  tagSlugs: string[];
  authorName: string;
  authorRole: BilingualText;
  isFeatured: boolean;
  coverImagePath: string | null;
  coverImageAlt: BilingualText | null;
  status: PublicationStatus;
  publishedAt: string | null;
  translations: Partial<Record<Locale, ArticleTranslation>>;
  isPreviewSample?: boolean;
  isInitialSample?: boolean;
}

/** Complete educational poster record with download permission controls. */
export interface ContentPosterRecord {
  id: string;
  slug: string;
  categorySlug: string;
  tagSlugs: string[];
  title: BilingualText;
  description: BilingualText;
  altText: BilingualText;
  imagePath: string;
  thumbnailPath: string;
  mimeType: 'image/jpeg' | 'image/png' | 'image/webp' | 'application/pdf';
  fileSizeBytes: number;
  aspectRatio: string;
  localeCode: 'en' | 'ne' | 'bilingual';
  allowPublicDownload: boolean;
  status: PublicationStatus;
  publishedAt: string | null;
  isPreviewSample?: boolean;
}

/** Generic pagination envelope returned by listing endpoints and helpers. */
export interface PaginatedResult<T> {
  items: T[];
  page: number;
  pageSize: number;
  totalItems: number;
  totalPages: number;
  hasPrev: boolean;
  hasNext: boolean;
  source: 'supabase' | 'preview';
}

/** Filter parameters accepted by article and poster listing queries. */
export interface ContentQueryParams {
  categorySlug?: string;
  tagSlug?: string;
  search?: string;
  featuredOnly?: boolean;
  sortOrder?: ArticleSortOrder;
  page?: number;
  pageSize?: number;
}

/** Validation outcome for future editorial file uploads. */
export interface UploadValidationResult {
  valid: boolean;
  reason?: 'invalidType' | 'tooLarge' | 'emptyFile';
}
