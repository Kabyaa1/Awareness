import { getSupabaseClient } from './supabase/client';
import type {
  AwarenessArticle,
  AwarenessCampaign,
  CommunityDiscussion,
  EducationalPoster,
} from '../types/domain';

/** Discriminated state describing public content fetch readiness without fabricated fallbacks. */
export type PublicDataStatus = 'unconfigured' | 'empty' | 'ready' | 'error';

/** Public campaign view model including optional verified progress percentage. */
export interface PublicCampaignItem extends AwarenessCampaign {
  verifiedProgressPercent: number | null;
}

/** Verified aggregate platform counts returned solely from live backend queries. */
export interface VerifiedPlatformStats {
  publishedArticles: number | null;
  educationalPosters: number | null;
  activeCampaigns: number | null;
  approvedDiscussions: number | null;
}

/** Aggregated homepage snapshot fetched safely from published public sources. */
export interface PublicHomepageData {
  status: PublicDataStatus;
  featuredArticles: AwarenessArticle[];
  recentArticles: AwarenessArticle[];
  popularPosters: EducationalPoster[];
  activeCampaigns: PublicCampaignItem[];
  approvedDiscussions: CommunityDiscussion[];
  stats: VerifiedPlatformStats;
}

/** Empty baseline returned when Supabase is not yet connected or has no published rows. */
export function createEmptyHomepageData(
  status: Exclude<PublicDataStatus, 'ready'>,
): PublicHomepageData {
  return {
    status,
    featuredArticles: [],
    recentArticles: [],
    popularPosters: [],
    activeCampaigns: [],
    approvedDiscussions: [],
    stats: {
      publishedArticles: null,
      educationalPosters: null,
      activeCampaigns: null,
      approvedDiscussions: null,
    },
  };
}

/** Determines whether a numeric impact figure is genuinely verified and finite. */
export function isVerifiedMetric(value: unknown): value is number {
  return typeof value === 'number' && Number.isFinite(value) && value >= 0;
}

/** Clamps a verified campaign progress figure strictly into the 0–100 range. */
export function normalizeProgressPercent(value: unknown): number | null {
  if (!isVerifiedMetric(value)) {
    return null;
  }
  return Math.min(100, Math.max(0, Math.round(value)));
}

/** Fetches published public homepage data from Supabase only when configured. */
export async function fetchPublicHomepageData(): Promise<PublicHomepageData> {
  const client = getSupabaseClient();
  if (!client) {
    return createEmptyHomepageData('unconfigured');
  }

  try {
    const [articlesRes, postersRes, campaignsRes, discussionsRes] = await Promise.all([
      client
        .from('articles')
        .select('id, slug, title, summary, body_markdown, category, author_id, status, published_at, created_at, updated_at')
        .eq('status', 'published')
        .order('published_at', { ascending: false })
        .limit(6),
      client
        .from('posters')
        .select('id, title, description, category, storage_path, mime_type, aspect_ratio, locale, created_at')
        .order('created_at', { ascending: false })
        .limit(4),
      client
        .from('campaigns')
        .select('id, slug, title, objective, region, starts_on, ends_on, status, verified_progress_percent')
        .eq('status', 'active')
        .order('starts_on', { ascending: false })
        .limit(3),
      client
        .from('discussions')
        .select('id, topic, title, opening_statement, author_id, is_locked, reply_count, created_at, updated_at')
        .eq('is_approved', true)
        .order('updated_at', { ascending: false })
        .limit(3),
    ]);

    const allFailed =
      Boolean(articlesRes.error) &&
      Boolean(postersRes.error) &&
      Boolean(campaignsRes.error) &&
      Boolean(discussionsRes.error);
    if (allFailed) {
      return createEmptyHomepageData('empty');
    }

    const mappedArticles: AwarenessArticle[] = (articlesRes.data ?? []).map((row) => ({
      id: String(row.id),
      slug: String(row.slug),
      title: row.title,
      summary: row.summary,
      bodyMarkdown: row.body_markdown,
      category: String(row.category ?? ''),
      authorId: String(row.author_id ?? ''),
      status: 'published',
      publishedAt: row.published_at ?? null,
      createdAt: String(row.created_at ?? ''),
      updatedAt: String(row.updated_at ?? ''),
    }));

    const mappedPosters: EducationalPoster[] = (postersRes.data ?? []).map((row) => ({
      id: String(row.id),
      title: row.title,
      description: row.description,
      category: String(row.category ?? ''),
      storagePath: String(row.storage_path ?? ''),
      mimeType: String(row.mime_type ?? ''),
      aspectRatio: String(row.aspect_ratio ?? '3:4'),
      locale: row.locale ?? 'bilingual',
      createdAt: String(row.created_at ?? ''),
    }));

    const mappedCampaigns: PublicCampaignItem[] = (campaignsRes.data ?? []).map((row) => ({
      id: String(row.id),
      slug: String(row.slug),
      title: row.title,
      objective: row.objective,
      region: String(row.region ?? ''),
      startsOn: String(row.starts_on ?? ''),
      endsOn: row.ends_on ?? null,
      status: 'active',
      verifiedProgressPercent: normalizeProgressPercent(row.verified_progress_percent),
    }));

    const mappedDiscussions: CommunityDiscussion[] = (discussionsRes.data ?? []).map((row) => ({
      id: String(row.id),
      topic: String(row.topic ?? ''),
      title: row.title,
      openingStatement: String(row.opening_statement ?? ''),
      authorId: String(row.author_id ?? ''),
      isLocked: Boolean(row.is_locked),
      replyCount: isVerifiedMetric(row.reply_count) ? row.reply_count : 0,
      createdAt: String(row.created_at ?? ''),
      updatedAt: String(row.updated_at ?? ''),
    }));

    const hasAnyContent =
      mappedArticles.length > 0 ||
      mappedPosters.length > 0 ||
      mappedCampaigns.length > 0 ||
      mappedDiscussions.length > 0;

    return {
      status: hasAnyContent ? 'ready' : 'empty',
      featuredArticles: mappedArticles.slice(0, 2),
      recentArticles: mappedArticles.slice(2, 6),
      popularPosters: mappedPosters,
      activeCampaigns: mappedCampaigns,
      approvedDiscussions: mappedDiscussions,
      stats: {
        publishedArticles: articlesRes.error ? null : mappedArticles.length,
        educationalPosters: postersRes.error ? null : mappedPosters.length,
        activeCampaigns: campaignsRes.error ? null : mappedCampaigns.length,
        approvedDiscussions: discussionsRes.error ? null : mappedDiscussions.length,
      },
    };
  } catch {
    return createEmptyHomepageData('error');
  }
}
