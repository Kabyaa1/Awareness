import { canDownloadPoster } from '../utils/content';
import type { CampaignRecord } from '../types/campaigns';
import type { DiscussionRecord } from '../types/community';
import type { ContentArticleRecord, ContentPosterRecord } from '../types/content';
import type { Locale } from '../types/env';
import type { BilingualText } from '../types/domain';
import { listPublicCampaigns } from './campaignService';
import { listDiscussions } from './communityService';
import { listPublishedArticles, listPublishedPosters } from './contentService';

/** Discriminated state describing public content fetch readiness without fabricated fallbacks. */
export type PublicDataStatus = 'unconfigured' | 'empty' | 'ready' | 'error';

/** Data origin indicator distinguishing live Supabase records from the preview catalog. */
export type PublicDataSource = 'supabase' | 'preview';

/** Homepage campaign item backed by canonical CampaignRecord with optional verified progress percentage. */
export interface PublicCampaignSummary {
  id: string;
  slug: string;
  categorySlug: string;
  region: string;
  status: CampaignRecord['status'];
  title: BilingualText;
  objective: BilingualText;
  verifiedProgressPercent: number | null;
  registeredParticipants: number;
}

/** Curated important resource item derived from downloadable posters and key civic workflows. */
export interface PublicImportantResource {
  id: string;
  kind: 'poster' | 'guide';
  to: string;
  categoryLabel?: BilingualText;
  title: BilingualText;
  description: BilingualText;
}

/** Verified or synchronized catalog counts shown on the homepage impact band. */
export interface VerifiedPlatformStats {
  publishedArticles: number | null;
  educationalPosters: number | null;
  activeCampaigns: number | null;
  approvedDiscussions: number | null;
}

/** Aggregated homepage snapshot synchronized with the portal's canonical public services. */
export interface PublicHomepageData {
  status: PublicDataStatus;
  source: PublicDataSource;
  featuredArticles: ContentArticleRecord[];
  recentArticles: ContentArticleRecord[];
  popularPosters: ContentPosterRecord[];
  importantResources: PublicImportantResource[];
  activeCampaigns: PublicCampaignSummary[];
  approvedDiscussions: DiscussionRecord[];
  stats: VerifiedPlatformStats;
}

/** Empty baseline helper preserving strict non-fabricated defaults for error/empty boundaries. */
export function createEmptyHomepageData(
  status: Exclude<PublicDataStatus, 'ready'>,
): PublicHomepageData {
  return {
    status,
    source: 'preview',
    featuredArticles: [],
    recentArticles: [],
    popularPosters: [],
    importantResources: [],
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

function buildCampaignLocationLabel(campaign: CampaignRecord): string {
  if (campaign.locationDistrict) {
    return `${campaign.locationDistrict}, ${campaign.locationProvince}`;
  }
  return campaign.locationProvince || 'Nepal';
}

function buildImportantResources(
  posters: readonly ContentPosterRecord[],
): PublicImportantResource[] {
  const downloadablePosters = posters
    .filter((poster) => canDownloadPoster(poster))
    .slice(0, 2)
    .map<PublicImportantResource>((poster) => ({
      id: `res-poster-${poster.id}`,
      kind: 'poster',
      to: `/posters/${poster.slug}`,
      title: poster.title,
      description: poster.description,
    }));

  const civicGuides: PublicImportantResource[] = [
    {
      id: 'res-guide-report',
      kind: 'guide',
      to: '/report',
      title: {
        en: 'Anonymous Public Issue Reporting',
        ne: 'गोप्य सार्वजनिक समस्या उजुरी सेवा',
      },
      description: {
        en: 'Submit confidential civic, safety, or child-protection concerns without creating an account and track your case via reference code.',
        ne: 'खाता नखोली नै गोप्य रूपमा नागरिक, सुरक्षा वा बाल संरक्षणसम्बन्धी उजुरी दर्ता गरी सन्दर्भ कोडमार्फत स्थिति जाँच गर्नुहोस्।',
      },
    },
    {
      id: 'res-guide-impact',
      kind: 'guide',
      to: '/impact',
      title: {
        en: 'Campaign Impact & Transparency Ledger',
        ne: 'अभियान प्रभाव र पारदर्शिता विवरण',
      },
      description: {
        en: 'Inspect recorded campaign activities, verified attendance, and province-level participation metrics across Nepal.',
        ne: 'नेपालभरका अभियान गतिविधि, प्रमाणित उपस्थिति र प्रदेशअनुसारको सहभागिता विवरण हेर्नुहोस्।',
      },
    },
  ];

  return [...downloadablePosters, ...civicGuides].slice(0, 4);
}

/**
 * Fetches synchronized homepage data via the canonical Articles, Posters, Campaigns,
 * and Discussions services so `/` matches dedicated directory routes in both live and preview modes.
 */
export async function fetchPublicHomepageData(
  locale: Locale = 'en',
): Promise<PublicHomepageData> {
  try {
    const [featuredRes, recentRes, postersRes, campaignsRes, discussionsRes] =
      await Promise.all([
        listPublishedArticles(
          { featuredOnly: true, page: 1, pageSize: 2, sortOrder: 'newest' },
          locale,
        ),
        listPublishedArticles(
          { page: 1, pageSize: 8, sortOrder: 'newest' },
          locale,
        ),
        listPublishedPosters({ page: 1, pageSize: 4 }),
        listPublicCampaigns({ page: 1, pageSize: 12 }, locale),
        listDiscussions({ sort: 'recent', page: 1, pageSize: 3 }),
      ]);

    const featuredArticles =
      featuredRes.items.length > 0
        ? featuredRes.items.slice(0, 2)
        : recentRes.items.slice(0, 2);
    const featuredIds = new Set(featuredArticles.map((item) => item.id));
    const recentArticles = recentRes.items
      .filter((item) => !featuredIds.has(item.id))
      .slice(0, 4);

    const popularPosters = postersRes.items.slice(0, 4);

    const activeAndUpcoming = campaignsRes.items.filter(
      (c) => c.status === 'active' || c.status === 'upcoming',
    );
    const orderedCampaigns = [...activeAndUpcoming].sort((a, b) => {
      if (a.status === b.status) {
        return b.startDate.localeCompare(a.startDate);
      }
      return a.status === 'active' ? -1 : 1;
    });
    const displayCampaigns =
      orderedCampaigns.length > 0
        ? orderedCampaigns.slice(0, 3)
        : campaignsRes.items.slice(0, 3);

    const activeCampaigns: PublicCampaignSummary[] = displayCampaigns.map((c) => ({
      id: c.id,
      slug: c.slug,
      categorySlug: c.categorySlug,
      region: buildCampaignLocationLabel(c),
      status: c.status,
      title: {
        en: c.translations.en?.title ?? c.translations.ne?.title ?? c.slug,
        ne: c.translations.ne?.title ?? c.translations.en?.title ?? c.slug,
      },
      objective: {
        en: c.translations.en?.description ?? c.translations.ne?.description ?? '',
        ne: c.translations.ne?.description ?? c.translations.en?.description ?? '',
      },
      verifiedProgressPercent: normalizeProgressPercent(
        c.impactSummary.activityCompletionPercent,
      ),
      registeredParticipants: c.impactSummary.registeredParticipants,
    }));

    const approvedDiscussions = discussionsRes.items.slice(0, 3);
    const importantResources = buildImportantResources(popularPosters);

    const hasAnyContent =
      featuredArticles.length > 0 ||
      recentArticles.length > 0 ||
      popularPosters.length > 0 ||
      activeCampaigns.length > 0 ||
      approvedDiscussions.length > 0;

    const source: PublicDataSource =
      recentRes.source === 'supabase' ||
      postersRes.source === 'supabase' ||
      campaignsRes.source === 'supabase' ||
      discussionsRes.source === 'supabase'
        ? 'supabase'
        : 'preview';

    return {
      status: hasAnyContent ? 'ready' : 'empty',
      source,
      featuredArticles,
      recentArticles,
      popularPosters,
      importantResources,
      activeCampaigns,
      approvedDiscussions,
      stats: {
        publishedArticles: recentRes.totalItems,
        educationalPosters: postersRes.totalItems,
        activeCampaigns: activeAndUpcoming.length,
        approvedDiscussions: discussionsRes.totalItems,
      },
    };
  } catch {
    return createEmptyHomepageData('error');
  }
}
