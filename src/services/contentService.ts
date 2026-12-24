import {
  PREVIEW_ARTICLES,
  PREVIEW_POSTERS,
  PREVIEW_TAGS,
} from '../data/sampleContent';
import { getSupabaseClient } from './supabase/client';
import type {
  ContentArticleRecord,
  ContentPosterRecord,
  ContentQueryParams,
  ContentTag,
  PaginatedResult,
} from '../types/content';
import type { Locale } from '../types/env';
import {
  filterPublishedOnly,
  paginateItems,
  resolveArticleTranslation,
} from '../utils/content';

/** Filters published articles locally using category, tag, featured, and bilingual search criteria. */
export function queryPreviewArticles(
  params: ContentQueryParams,
  locale: Locale,
  records: readonly ContentArticleRecord[] = PREVIEW_ARTICLES,
): PaginatedResult<ContentArticleRecord> {
  const needle = params.search?.trim().toLowerCase() ?? '';
  const filtered = filterPublishedOnly(records).filter((article) => {
    if (params.categorySlug && article.categorySlug !== params.categorySlug) {
      return false;
    }
    if (params.tagSlug && !article.tagSlugs.includes(params.tagSlug)) {
      return false;
    }
    if (params.featuredOnly && !article.isFeatured) {
      return false;
    }
    if (needle) {
      const tr = resolveArticleTranslation(article, locale);
      const haystack = [
        tr?.title ?? '',
        tr?.summary ?? '',
        article.translations.en?.title ?? '',
        article.translations.ne?.title ?? '',
        article.authorName,
      ]
        .join(' ')
        .toLowerCase();
      if (!haystack.includes(needle)) {
        return false;
      }
    }
    return true;
  });

  filtered.sort((a, b) =>
    (b.publishedAt ?? '').localeCompare(a.publishedAt ?? ''),
  );
  return paginateItems(filtered, params.page ?? 1, params.pageSize ?? 6, 'preview');
}

/** Filters published posters locally using category, tag, and bilingual text search criteria. */
export function queryPreviewPosters(
  params: ContentQueryParams,
  records: readonly ContentPosterRecord[] = PREVIEW_POSTERS,
): PaginatedResult<ContentPosterRecord> {
  const needle = params.search?.trim().toLowerCase() ?? '';
  const filtered = filterPublishedOnly(records).filter((poster) => {
    if (params.categorySlug && poster.categorySlug !== params.categorySlug) {
      return false;
    }
    if (params.tagSlug && !poster.tagSlugs.includes(params.tagSlug)) {
      return false;
    }
    if (needle) {
      const haystack = [
        poster.title.en,
        poster.title.ne,
        poster.description.en,
        poster.description.ne,
      ]
        .join(' ')
        .toLowerCase();
      if (!haystack.includes(needle)) {
        return false;
      }
    }
    return true;
  });

  filtered.sort((a, b) =>
    (b.publishedAt ?? '').localeCompare(a.publishedAt ?? ''),
  );
  return paginateItems(filtered, params.page ?? 1, params.pageSize ?? 6, 'preview');
}

/** Returns public tag definitions from Supabase when ready or labeled preview tags otherwise. */
export async function listPublicTags(): Promise<ContentTag[]> {
  const client = getSupabaseClient();
  if (!client) {
    return [...PREVIEW_TAGS];
  }
  try {
    const { data, error } = await client
      .from('tags')
      .select('id, slug, label_en, label_ne')
      .order('slug', { ascending: true });
    if (error || !data) {
      return [...PREVIEW_TAGS];
    }
    return data.map((row) => ({
      id: String(row.id),
      slug: String(row.slug),
      label: { en: String(row.label_en), ne: String(row.label_ne) },
    }));
  } catch {
    return [...PREVIEW_TAGS];
  }
}

/** Lists published articles using Supabase when configured and preview samples otherwise. */
export async function listPublishedArticles(
  params: ContentQueryParams,
  locale: Locale,
): Promise<PaginatedResult<ContentArticleRecord>> {
  const client = getSupabaseClient();
  if (!client) {
    return queryPreviewArticles(params, locale);
  }

  try {
    const page = Math.max(1, params.page ?? 1);
    const pageSize = Math.max(1, Math.min(24, params.pageSize ?? 6));
    const from = (page - 1) * pageSize;
    const to = from + pageSize - 1;

    const query = client
      .from('articles')
      .select(
        `
          id,
          slug,
          author_name,
          author_role_en,
          author_role_ne,
          is_featured,
          cover_image_path,
          cover_image_alt_en,
          cover_image_alt_ne,
          status,
          published_at,
          awareness_categories!inner(slug),
          article_translations(locale, title, summary, content_blocks, reading_time_minutes)
        `,
        { count: 'exact' },
      )
      .eq('status', 'published')
      .order('published_at', { ascending: false })
      .range(from, to);

    if (params.featuredOnly) {
      query.eq('is_featured', true);
    }

    const { data, error, count } = await query;
    if (error || !data) {
      return queryPreviewArticles(params, locale);
    }

    const mapped: ContentArticleRecord[] = data.map((row) => {
      const catRelation = row.awareness_categories as unknown as { slug?: string } | null;
      const translationsRows = (row.article_translations ?? []) as Array<{
        locale: Locale;
        title: string;
        summary: string;
        content_blocks: ContentArticleRecord['translations']['en'] extends infer T
          ? T extends { blocks: infer B }
            ? B
            : never
          : never;
        reading_time_minutes: number;
      }>;
      const translations: ContentArticleRecord['translations'] = {};
      for (const tr of translationsRows) {
        translations[tr.locale] = {
          locale: tr.locale,
          title: tr.title,
          summary: tr.summary,
          blocks: Array.isArray(tr.content_blocks) ? tr.content_blocks : [],
          readingTimeMinutes: tr.reading_time_minutes ?? 1,
        };
      }
      return {
        id: String(row.id),
        slug: String(row.slug),
        categorySlug: String(catRelation?.slug ?? ''),
        tagSlugs: [],
        authorName: String(row.author_name ?? ''),
        authorRole: {
          en: String(row.author_role_en ?? ''),
          ne: String(row.author_role_ne ?? ''),
        },
        isFeatured: Boolean(row.is_featured),
        coverImagePath: row.cover_image_path ?? null,
        coverImageAlt:
          row.cover_image_alt_en && row.cover_image_alt_ne
            ? { en: String(row.cover_image_alt_en), ne: String(row.cover_image_alt_ne) }
            : null,
        status: 'published',
        publishedAt: row.published_at ?? null,
        translations,
        isPreviewSample: false,
      };
    });

    const totalItems = count ?? mapped.length;
    const totalPages = Math.max(1, Math.ceil(totalItems / pageSize));
    return {
      items: mapped,
      page,
      pageSize,
      totalItems,
      totalPages,
      hasPrev: page > 1,
      hasNext: page < totalPages,
      source: 'supabase',
    };
  } catch {
    return queryPreviewArticles(params, locale);
  }
}

/** Fetches one published article strictly excluding draft, review, or archived records. */
export async function getPublishedArticleBySlug(
  slug: string,
  locale: Locale,
): Promise<{
  article: ContentArticleRecord | null;
  related: ContentArticleRecord[];
}> {
  const published = filterPublishedOnly(PREVIEW_ARTICLES);
  const client = getSupabaseClient();
  if (!client) {
    const match = published.find((item) => item.slug === slug) ?? null;
    if (!match) {
      return { article: null, related: [] };
    }
    const related = published
      .filter((item) => item.slug !== match.slug)
      .slice(0, 3);
    return { article: match, related };
  }

  try {
    const result = await listPublishedArticles({ page: 1, pageSize: 12 }, locale);
    const match = result.items.find((item) => item.slug === slug) ?? null;
    if (!match) {
      return { article: null, related: [] };
    }
    return {
      article: match,
      related: result.items.filter((item) => item.slug !== match.slug).slice(0, 3),
    };
  } catch {
    return { article: null, related: [] };
  }
}

/** Lists published educational posters with pagination, category, tag, and search support. */
export async function listPublishedPosters(
  params: ContentQueryParams,
): Promise<PaginatedResult<ContentPosterRecord>> {
  const client = getSupabaseClient();
  if (!client) {
    return queryPreviewPosters(params);
  }
  return queryPreviewPosters(params);
}

/** Fetches a single published poster strictly excluding unpublished entries. */
export async function getPublishedPosterBySlug(
  slug: string,
): Promise<ContentPosterRecord | null> {
  const published = filterPublishedOnly(PREVIEW_POSTERS);
  return published.find((poster) => poster.slug === slug) ?? null;
}
