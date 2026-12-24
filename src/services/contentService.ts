import { ARTICLES_PAGE_SIZE } from '../config/content';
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

/** Filters published articles locally using category, tag, featured, sort, and bilingual search criteria. */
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

  const ascending = params.sortOrder === 'oldest';
  filtered.sort((a, b) =>
    ascending
      ? (a.publishedAt ?? '').localeCompare(b.publishedAt ?? '')
      : (b.publishedAt ?? '').localeCompare(a.publishedAt ?? ''),
  );
  return paginateItems(
    filtered,
    params.page ?? 1,
    params.pageSize ?? ARTICLES_PAGE_SIZE,
    'preview',
  );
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

/** Maps a raw Supabase article join row into ContentArticleRecord. */
function mapSupabaseArticleRow(row: Record<string, unknown>): ContentArticleRecord {
  const catRelation = row.awareness_categories as unknown as { slug?: string } | null;
  const tagRows = (row.article_tags ?? []) as Array<{ tags?: { slug?: string } | null }>;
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
    tagSlugs: tagRows.map((t) => t.tags?.slug).filter((s): s is string => Boolean(s)),
    authorName: String(row.author_name ?? ''),
    authorRole: {
      en: String(row.author_role_en ?? ''),
      ne: String(row.author_role_ne ?? ''),
    },
    isFeatured: Boolean(row.is_featured),
    coverImagePath: (row.cover_image_path as string | null) ?? null,
    coverImageAlt:
      row.cover_image_alt_en && row.cover_image_alt_ne
        ? { en: String(row.cover_image_alt_en), ne: String(row.cover_image_alt_ne) }
        : null,
    status: 'published',
    publishedAt: (row.published_at as string | null) ?? null,
    translations,
    isPreviewSample: false,
    isInitialSample: Boolean(row.is_initial_sample),
  };
}

/** Lists published articles using Supabase database-side pagination when configured and preview samples otherwise. */
export async function listPublishedArticles(
  params: ContentQueryParams,
  locale: Locale,
): Promise<PaginatedResult<ContentArticleRecord>> {
  const client = getSupabaseClient();
  if (!client) {
    return queryPreviewArticles(params, locale);
  }

  try {
    const requestedPage = Math.max(1, Math.floor(params.page ?? 1));
    const pageSize = Math.max(1, Math.min(24, Math.floor(params.pageSize ?? ARTICLES_PAGE_SIZE)));
    const ascending = params.sortOrder === 'oldest';
    const trimmedSearch = params.search?.trim() ?? '';

    let matchedSearchIds: string[] | null = null;
    let useClientSearchFallback = false;

    if (trimmedSearch) {
      const rpcRes = await client.rpc('match_published_article_ids', {
        search_term: trimmedSearch,
      });
      if (!rpcRes.error && Array.isArray(rpcRes.data)) {
        matchedSearchIds = rpcRes.data.map((item: unknown) => String(item));
        if (matchedSearchIds.length === 0) {
          return {
            items: [],
            page: 1,
            pageSize,
            totalItems: 0,
            totalPages: 1,
            hasPrev: false,
            hasNext: false,
            source: 'supabase',
          };
        }
      } else {
        useClientSearchFallback = true;
      }
    }

    const from = (requestedPage - 1) * pageSize;
    const to = from + pageSize - 1;
    const tagSelect = params.tagSlug
      ? 'article_tags!inner(tags!inner(slug))'
      : 'article_tags(tags(slug))';

    let query = client
      .from('articles')
      .select(
        `
          id,
          slug,
          author_name,
          author_role_en,
          author_role_ne,
          is_featured,
          is_initial_sample,
          cover_image_path,
          cover_image_alt_en,
          cover_image_alt_ne,
          status,
          published_at,
          awareness_categories!inner(slug),
          article_translations(locale, title, summary, content_blocks, reading_time_minutes),
          ${tagSelect}
        `,
        { count: 'exact' },
      )
      .eq('status', 'published')
      .order('published_at', { ascending });

    if (params.featuredOnly) {
      query = query.eq('is_featured', true);
    }
    if (params.categorySlug) {
      query = query.eq('awareness_categories.slug', params.categorySlug);
    }
    if (params.tagSlug) {
      query = query.eq('article_tags.tags.slug', params.tagSlug);
    }
    if (matchedSearchIds) {
      query = query.in('id', matchedSearchIds);
    }
    if (!useClientSearchFallback) {
      query = query.range(from, to);
    }

    const { data, error, count } = await query;
    if (error || !data) {
      return queryPreviewArticles(params, locale);
    }

    const mapped: ContentArticleRecord[] = data.map((row) =>
      mapSupabaseArticleRow(row as unknown as Record<string, unknown>),
    );

    if (useClientSearchFallback) {
      const needle = trimmedSearch.toLowerCase();
      const filtered = mapped.filter((article) => {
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
        return haystack.includes(needle);
      });
      return paginateItems(filtered, requestedPage, pageSize, 'supabase');
    }

    const totalItems = count ?? mapped.length;
    const totalPages = Math.max(1, Math.ceil(totalItems / pageSize));
    const clampedPage = Math.min(requestedPage, totalPages);

    if (requestedPage > totalPages && totalItems > 0) {
      return listPublishedArticles({ ...params, page: clampedPage, pageSize }, locale);
    }

    return {
      items: mapped,
      page: clampedPage,
      pageSize,
      totalItems,
      totalPages,
      hasPrev: clampedPage > 1,
      hasNext: clampedPage < totalPages,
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
    const { data: row, error } = await client
      .from('articles')
      .select(
        `
          id,
          slug,
          author_name,
          author_role_en,
          author_role_ne,
          is_featured,
          is_initial_sample,
          cover_image_path,
          cover_image_alt_en,
          cover_image_alt_ne,
          status,
          published_at,
          awareness_categories!inner(slug),
          article_translations(locale, title, summary, content_blocks, reading_time_minutes),
          article_tags(tags(slug))
        `,
      )
      .eq('status', 'published')
      .eq('slug', slug)
      .maybeSingle();

    if (error || !row) {
      const fallbackMatch = published.find((item) => item.slug === slug) ?? null;
      return {
        article: fallbackMatch,
        related: fallbackMatch
          ? published.filter((item) => item.slug !== fallbackMatch.slug).slice(0, 3)
          : [],
      };
    }

    const catRelation = row.awareness_categories as unknown as { slug?: string } | null;
    const tagRows = (row.article_tags ?? []) as Array<{ tags?: { slug?: string } | null }>;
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

    const match: ContentArticleRecord = {
      id: String(row.id),
      slug: String(row.slug),
      categorySlug: String(catRelation?.slug ?? ''),
      tagSlugs: tagRows.map((t) => t.tags?.slug).filter((s): s is string => Boolean(s)),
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
      isInitialSample: Boolean(row.is_initial_sample),
    };

    const relatedRes = await listPublishedArticles({ page: 1, pageSize: 6 }, locale);
    return {
      article: match,
      related: relatedRes.items.filter((item) => item.slug !== match.slug).slice(0, 3),
    };
  } catch {
    return { article: null, related: [] };
  }
}

/** Maps a raw Supabase educational_posters join row into ContentPosterRecord. */
function mapSupabasePosterRow(row: Record<string, unknown>): ContentPosterRecord {
  const catRelation = row.awareness_categories as unknown as { slug?: string } | null;
  const tagRows = (row.poster_tags ?? []) as Array<{ tags?: { slug?: string } | null }>;
  const mime = String(row.mime_type ?? 'image/jpeg');
  const safeMime: ContentPosterRecord['mimeType'] =
    mime === 'image/png' || mime === 'image/webp' || mime === 'application/pdf'
      ? mime
      : 'image/jpeg';
  const locCode = String(row.locale_code ?? 'bilingual');
  const safeLocaleCode: ContentPosterRecord['localeCode'] =
    locCode === 'en' || locCode === 'ne' ? locCode : 'bilingual';

  return {
    id: String(row.id),
    slug: String(row.slug),
    categorySlug: String(catRelation?.slug ?? 'education-literacy'),
    tagSlugs: tagRows.map((t) => t.tags?.slug).filter((s): s is string => Boolean(s)),
    title: {
      en: String(row.title_en ?? ''),
      ne: String(row.title_ne ?? ''),
    },
    description: {
      en: String(row.description_en ?? ''),
      ne: String(row.description_ne ?? ''),
    },
    altText: {
      en: String(row.alt_text_en ?? ''),
      ne: String(row.alt_text_ne ?? ''),
    },
    imagePath: String(row.storage_path ?? ''),
    thumbnailPath: String(row.thumbnail_path ?? row.storage_path ?? ''),
    mimeType: safeMime,
    fileSizeBytes: Number(row.file_size_bytes ?? 1024),
    aspectRatio: String(row.aspect_ratio ?? '4:3'),
    localeCode: safeLocaleCode,
    allowPublicDownload: Boolean(row.allow_public_download),
    status: 'published',
    publishedAt: (row.published_at as string | null) ?? null,
    isPreviewSample: false,
  };
}

/** Lists published educational posters with Supabase pagination, category/tag/search filtering, and preview fallback. */
export async function listPublishedPosters(
  params: ContentQueryParams,
): Promise<PaginatedResult<ContentPosterRecord>> {
  const client = getSupabaseClient();
  if (!client) {
    return queryPreviewPosters(params);
  }

  try {
    const requestedPage = Math.max(1, Math.floor(params.page ?? 1));
    const pageSize = Math.max(1, Math.min(24, Math.floor(params.pageSize ?? 6)));
    const trimmedSearch = params.search?.trim() ?? '';
    const tagSelect = params.tagSlug
      ? 'poster_tags!inner(tags!inner(slug))'
      : 'poster_tags(tags(slug))';

    let query = client
      .from('educational_posters')
      .select(
        `
          id,
          slug,
          title_en,
          title_ne,
          description_en,
          description_ne,
          alt_text_en,
          alt_text_ne,
          storage_path,
          thumbnail_path,
          mime_type,
          file_size_bytes,
          aspect_ratio,
          locale_code,
          allow_public_download,
          status,
          published_at,
          awareness_categories!inner(slug),
          ${tagSelect}
        `,
        { count: 'exact' },
      )
      .eq('status', 'published')
      .order('published_at', { ascending: false });

    if (params.categorySlug) {
      query = query.eq('awareness_categories.slug', params.categorySlug);
    }
    if (params.tagSlug) {
      query = query.eq('poster_tags.tags.slug', params.tagSlug);
    }
    if (!trimmedSearch) {
      const from = (requestedPage - 1) * pageSize;
      const to = from + pageSize - 1;
      query = query.range(from, to);
    }

    const { data, error, count } = await query;
    if (error || !data) {
      return queryPreviewPosters(params);
    }

    const mapped = data.map((row) =>
      mapSupabasePosterRow(row as unknown as Record<string, unknown>),
    );

    if (trimmedSearch) {
      const needle = trimmedSearch.toLowerCase();
      const filtered = mapped.filter((poster) => {
        const haystack = [
          poster.title.en,
          poster.title.ne,
          poster.description.en,
          poster.description.ne,
        ]
          .join(' ')
          .toLowerCase();
        return haystack.includes(needle);
      });
      return paginateItems(filtered, requestedPage, pageSize, 'supabase');
    }

    const totalItems = count ?? mapped.length;
    const totalPages = Math.max(1, Math.ceil(totalItems / pageSize));
    const clampedPage = Math.min(requestedPage, totalPages);

    if (requestedPage > totalPages && totalItems > 0) {
      return listPublishedPosters({ ...params, page: clampedPage, pageSize });
    }

    return {
      items: mapped,
      page: clampedPage,
      pageSize,
      totalItems,
      totalPages,
      hasPrev: clampedPage > 1,
      hasNext: clampedPage < totalPages,
      source: 'supabase',
    };
  } catch {
    return queryPreviewPosters(params);
  }
}

/** Fetches a single published poster strictly excluding unpublished entries. */
export async function getPublishedPosterBySlug(
  slug: string,
): Promise<ContentPosterRecord | null> {
  const published = filterPublishedOnly(PREVIEW_POSTERS);
  const client = getSupabaseClient();
  if (!client) {
    return published.find((poster) => poster.slug === slug) ?? null;
  }

  try {
    const { data: row, error } = await client
      .from('educational_posters')
      .select(
        `
          id,
          slug,
          title_en,
          title_ne,
          description_en,
          description_ne,
          alt_text_en,
          alt_text_ne,
          storage_path,
          thumbnail_path,
          mime_type,
          file_size_bytes,
          aspect_ratio,
          locale_code,
          allow_public_download,
          status,
          published_at,
          awareness_categories!inner(slug),
          poster_tags(tags(slug))
        `,
      )
      .eq('status', 'published')
      .eq('slug', slug)
      .maybeSingle();

    if (error || !row) {
      return published.find((poster) => poster.slug === slug) ?? null;
    }

    return mapSupabasePosterRow(row as unknown as Record<string, unknown>);
  } catch {
    return published.find((poster) => poster.slug === slug) ?? null;
  }
}
