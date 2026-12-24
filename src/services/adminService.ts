import { AWARENESS_CATEGORIES, type CategoryId } from '../config/categories';
import { PREVIEW_CAMPAIGNS } from '../data/sampleCampaigns';
import { PREVIEW_ARTICLES, PREVIEW_POSTERS, PREVIEW_TAGS } from '../data/sampleContent';
import { PREVIEW_DISCUSSIONS } from './communityService';
import type {
  AdminAuditLogRecord,
  AdminAuditQueryParams,
  AdminOrganizationRecord,
  AdminOverviewMetrics,
  CategoryEngagementRow,
  CmsArticleFormInput,
  CmsPosterFormInput,
  CmsTagInput,
  ManagedCategoryRecord,
  ManagedCmsArticleRecord,
  ManagedCmsPosterRecord,
  ModerationHistoryRecord,
  PlatformSettingKey,
  PlatformSettingRecord,
  PublicPlatformSettings,
  ReportCategoryCountRow,
} from '../types/admin';
import type { AccountStatus, AuthActionResult, PlatformRole, VerificationStatus } from '../types/auth';
import type { CampaignRecord } from '../types/campaigns';
import type { ContentTag, PaginatedResult, PublicationStatus } from '../types/content';
import type { Locale } from '../types/env';
import {
  evaluateArticleTranslationStatus,
  evaluatePosterTranslationStatus,
  filterAndPaginateAuditLogs,
  parseCmsBlocksText,
  sanitizeAuditMetadata,
  serializeCmsBlocksToText,
  validateCmsArticleInput,
  validateCmsPosterInput,
  validateCmsTagInput,
  validatePlatformSettingValue,
} from '../utils/admin';
import { estimateReadingTime, validateUploadMetadata } from '../utils/content';
import { mapAuthErrorCode } from '../utils/rbac';
import { getSupabaseClient } from './supabase/client';

function resolveCategoryId(slug: string): CategoryId {
  return AWARENESS_CATEGORIES.find((cat) => cat.slug === slug)?.id ?? 'educationLiteracy';
}

function defaultPreviewOverviewMetrics(): AdminOverviewMetrics {
  const publicCampaigns = PREVIEW_CAMPAIGNS.filter((c) => c.status !== 'draft' && c.status !== 'cancelled');
  const orgNames = new Set(
    publicCampaigns
      .map((c) => c.organizationName?.trim())
      .filter((name): name is string => Boolean(name)),
  );
  const categoryEngagement: CategoryEngagementRow[] = AWARENESS_CATEGORIES.map((cat) => {
    const catCampaigns = publicCampaigns.filter((c) => c.categorySlug === cat.slug);
    return {
      categorySlug: cat.slug,
      publishedArticles: PREVIEW_ARTICLES.filter(
        (a) => a.status === 'published' && a.categorySlug === cat.slug,
      ).length,
      publishedPosters: PREVIEW_POSTERS.filter(
        (p) => p.status === 'published' && p.categorySlug === cat.slug,
      ).length,
      discussions: PREVIEW_DISCUSSIONS.filter(
        (d) => d.moderationStatus === 'published' && d.categorySlug === cat.slug,
      ).length,
      campaigns: catCampaigns.length,
      participations: catCampaigns.reduce(
        (acc, c) => acc + c.impactSummary.registeredParticipants,
        0,
      ),
    };
  });

  return {
    totalUsers: 0,
    suspendedUsers: 0,
    pendingVerifications: 0,
    verifiedOrganizations: 0,
    organizationsParticipatingInCampaigns: orgNames.size,
    publishedArticles: PREVIEW_ARTICLES.filter((a) => a.status === 'published').length,
    draftArticles: PREVIEW_ARTICLES.filter((a) => a.status !== 'published').length,
    publishedPosters: PREVIEW_POSTERS.filter((p) => p.status === 'published').length,
    totalDiscussions: PREVIEW_DISCUSSIONS.length,
    publishedDiscussions: PREVIEW_DISCUSSIONS.filter((d) => d.moderationStatus === 'published').length,
    activeCampaigns: PREVIEW_CAMPAIGNS.filter((c) => c.status === 'active' || c.status === 'upcoming').length,
    totalCampaignParticipations: publicCampaigns.reduce(
      (acc, c) => acc + c.impactSummary.registeredParticipants,
      0,
    ),
    verifiedCampaignParticipants: publicCampaigns.reduce(
      (acc, c) => acc + c.impactSummary.verifiedParticipants,
      0,
    ),
    pendingImpactVerifications: 0,
    openDiscussionReports: 0,
    totalAnonymousReports: 0,
    openAnonymousReports: 0,
    resolvedAnonymousReports: 0,
    anonymousReportsByCategory: [],
    categoryEngagement,
    source: 'preview',
  };
}

function parseCategoryEngagement(raw: unknown): CategoryEngagementRow[] {
  if (!Array.isArray(raw)) {
    return [];
  }
  return raw
    .filter((row): row is Record<string, unknown> => Boolean(row && typeof row === 'object'))
    .map((row) => ({
      categorySlug: String(row.categorySlug ?? ''),
      publishedArticles: Number(row.publishedArticles ?? 0),
      publishedPosters: Number(row.publishedPosters ?? 0),
      discussions: Number(row.discussions ?? 0),
      campaigns: Number(row.campaigns ?? 0),
      participations: Number(row.participations ?? 0),
    }));
}

function parseAnonymousReportCounts(raw: unknown): ReportCategoryCountRow[] {
  if (!Array.isArray(raw)) {
    return [];
  }
  return raw
    .filter((row): row is Record<string, unknown> => Boolean(row && typeof row === 'object'))
    .map((row) => ({
      categorySlug: String(row.categorySlug ?? ''),
      total: Number(row.total ?? 0),
      openCount: Number(row.openCount ?? 0),
      resolvedCount: Number(row.resolvedCount ?? 0),
    }));
}

/** Fetches server-aggregated platform KPI metrics via guarded RPC (zero PII or private narratives exposed). */
export async function fetchAdminOverviewMetrics(): Promise<AdminOverviewMetrics> {
  const client = getSupabaseClient();
  if (!client) {
    return defaultPreviewOverviewMetrics();
  }
  try {
    const { data, error } = await client.rpc('admin_get_overview_metrics');
    if (error || !data || typeof data !== 'object') {
      return defaultPreviewOverviewMetrics();
    }
    const raw = data as Record<string, unknown>;
    return {
      totalUsers: Number(raw.totalUsers ?? 0),
      suspendedUsers: Number(raw.suspendedUsers ?? 0),
      pendingVerifications: Number(raw.pendingVerifications ?? 0),
      verifiedOrganizations: Number(raw.verifiedOrganizations ?? 0),
      organizationsParticipatingInCampaigns: Number(raw.organizationsParticipatingInCampaigns ?? 0),
      publishedArticles: Number(raw.publishedArticles ?? 0),
      draftArticles: Number(raw.draftArticles ?? 0),
      publishedPosters: Number(raw.publishedPosters ?? 0),
      totalDiscussions: Number(raw.totalDiscussions ?? 0),
      publishedDiscussions: Number(raw.publishedDiscussions ?? 0),
      activeCampaigns: Number(raw.activeCampaigns ?? 0),
      totalCampaignParticipations: Number(raw.totalCampaignParticipations ?? 0),
      verifiedCampaignParticipants: Number(raw.verifiedCampaignParticipants ?? 0),
      pendingImpactVerifications: Number(raw.pendingImpactVerifications ?? 0),
      openDiscussionReports: Number(raw.openDiscussionReports ?? 0),
      totalAnonymousReports: Number(raw.totalAnonymousReports ?? 0),
      openAnonymousReports: Number(raw.openAnonymousReports ?? 0),
      resolvedAnonymousReports: Number(raw.resolvedAnonymousReports ?? 0),
      anonymousReportsByCategory: parseAnonymousReportCounts(raw.anonymousReportsByCategory),
      categoryEngagement: parseCategoryEngagement(raw.categoryEngagement),
      source: 'supabase',
    };
  } catch {
    return defaultPreviewOverviewMetrics();
  }
}

/** Default fail-safe values for public-facing operational platform flags. */
export const DEFAULT_PUBLIC_PLATFORM_SETTINGS: PublicPlatformSettings = {
  allowRegistrations: true,
  allowCommunityDiscussions: true,
  showImpactEstimatedReach: true,
  maintenanceBannerEnabled: false,
  platformNoticeEn: '',
  platformNoticeNe: '',
};

/** Reads public-facing non-secret operational flags configured by Super Admins. */
export async function fetchPublicPlatformSettings(): Promise<PublicPlatformSettings> {
  const client = getSupabaseClient();
  if (!client) {
    return DEFAULT_PUBLIC_PLATFORM_SETTINGS;
  }
  try {
    const { data, error } = await client
      .from('platform_settings')
      .select('key, value_json')
      .eq('is_public', true);
    if (error || !data) {
      return DEFAULT_PUBLIC_PLATFORM_SETTINGS;
    }
    const next: PublicPlatformSettings = { ...DEFAULT_PUBLIC_PLATFORM_SETTINGS };
    for (const row of data) {
      const key = String(row.key);
      const val = row.value_json;
      if (key === 'allow_registrations' && typeof val === 'boolean') {
        next.allowRegistrations = val;
      } else if (key === 'allow_community_discussions' && typeof val === 'boolean') {
        next.allowCommunityDiscussions = val;
      } else if (key === 'show_impact_estimated_reach' && typeof val === 'boolean') {
        next.showImpactEstimatedReach = val;
      } else if (key === 'maintenance_banner_enabled' && typeof val === 'boolean') {
        next.maintenanceBannerEnabled = val;
      } else if (key === 'platform_notice_en' && typeof val === 'string') {
        next.platformNoticeEn = val;
      } else if (key === 'platform_notice_ne' && typeof val === 'string') {
        next.platformNoticeNe = val;
      }
    }
    return next;
  } catch {
    return DEFAULT_PUBLIC_PLATFORM_SETTINGS;
  }
}

/** Updates a target user's account status or Super-Admin child-protection clearance via guarded RPC. */
export async function updateUserAccountGovernance(params: {
  targetUserId: string;
  accountStatus?: AccountStatus;
  canHandleChildProtection?: boolean;
  reason?: string;
}): Promise<AuthActionResult> {
  const client = getSupabaseClient();
  if (!client) {
    return { ok: false, errorCode: 'serviceUnavailable' };
  }
  try {
    const { error } = await client.rpc('admin_update_user_governance', {
      p_target_user_id: params.targetUserId,
      p_account_status: params.accountStatus ?? null,
      p_can_handle_child_protection:
        typeof params.canHandleChildProtection === 'boolean'
          ? params.canHandleChildProtection
          : null,
      p_reason: params.reason?.trim() || null,
    });
    if (error) {
      return { ok: false, errorCode: mapAuthErrorCode(error.message), message: error.message };
    }
    return { ok: true };
  } catch {
    return { ok: false, errorCode: 'networkError' };
  }
}

/** Lists all organization profiles with verification & suspension governance metadata. */
export async function listAdminOrganizations(): Promise<AuthActionResult<AdminOrganizationRecord[]>> {
  const client = getSupabaseClient();
  if (!client) {
    return { ok: false, errorCode: 'serviceUnavailable', data: [] };
  }
  try {
    const { data, error } = await client
      .from('organization_profiles')
      .select('*')
      .order('updated_at', { ascending: false });

    if (error || !data) {
      return { ok: false, errorCode: mapAuthErrorCode(error?.message), data: [] };
    }

    const mapped: AdminOrganizationRecord[] = data.map((row) => ({
      id: String(row.id),
      ownerUserId: String(row.owner_user_id),
      name: String(row.name ?? ''),
      registrationNumber: String(row.registration_number ?? ''),
      province: String(row.province ?? ''),
      district: String(row.district ?? ''),
      contactEmail: String(row.contact_email ?? ''),
      websiteUrl: row.website_url ? String(row.website_url) : null,
      missionSummary: String(row.mission_summary ?? ''),
      verificationStatus: row.verification_status as VerificationStatus,
      verifiedAt: row.verified_at ? String(row.verified_at) : null,
      createdAt: String(row.created_at ?? ''),
      updatedAt: String(row.updated_at ?? ''),
      isSuspended: Boolean(row.is_suspended),
      suspendedAt: row.suspended_at ? String(row.suspended_at) : null,
      suspensionReason: row.suspension_reason ? String(row.suspension_reason) : null,
    }));

    return { ok: true, data: mapped };
  } catch {
    return { ok: false, errorCode: 'networkError', data: [] };
  }
}

/** Executes an audited organization governance action (approve, reject, suspend, reinstate, or edit profile). */
export async function manageAdminOrganization(params: {
  orgId: string;
  action: 'approve' | 'reject' | 'suspend' | 'reinstate' | 'update_profile';
  reason?: string;
  profile?: {
    name: string;
    province: string;
    district: string;
    contactEmail: string;
    websiteUrl: string;
    missionSummary: string;
  };
}): Promise<AuthActionResult> {
  const client = getSupabaseClient();
  if (!client) {
    return { ok: false, errorCode: 'serviceUnavailable' };
  }
  try {
    const { error } = await client.rpc('admin_manage_organization', {
      p_org_id: params.orgId,
      p_action: params.action,
      p_reason: params.reason?.trim() || null,
      p_name: params.profile?.name.trim() || null,
      p_province: params.profile?.province.trim() || null,
      p_district: params.profile?.district.trim() || null,
      p_contact_email: params.profile?.contactEmail.trim() || null,
      p_website_url: params.profile ? params.profile.websiteUrl.trim() : null,
      p_mission_summary: params.profile?.missionSummary.trim() || null,
    });
    if (error) {
      return { ok: false, errorCode: mapAuthErrorCode(error.message), message: error.message };
    }
    return { ok: true };
  } catch {
    return { ok: false, errorCode: 'networkError' };
  }
}

/** Lists campaigns organized by a specific organization for admin inspection. */
export async function listOrganizationCampaigns(
  orgId: string,
): Promise<Array<Pick<CampaignRecord, 'id' | 'slug' | 'status' | 'startDate' | 'endDate' | 'locationProvince'> & { title: string }>> {
  const client = getSupabaseClient();
  if (!client) {
    return [];
  }
  try {
    const { data, error } = await client
      .from('campaigns')
      .select('id, slug, status, start_date, end_date, location_province, campaign_translations(locale, title)')
      .eq('organization_id', orgId)
      .order('start_date', { ascending: false });

    if (error || !data) {
      return [];
    }

    return data.map((row) => {
      const trs = (row.campaign_translations ?? []) as Array<{ locale: Locale; title: string }>;
      const enTitle = trs.find((t) => t.locale === 'en')?.title ?? trs[0]?.title ?? String(row.slug);
      return {
        id: String(row.id),
        slug: String(row.slug),
        status: row.status as CampaignRecord['status'],
        startDate: String(row.start_date),
        endDate: String(row.end_date),
        locationProvince: String(row.location_province),
        title: enTitle,
      };
    });
  } catch {
    return [];
  }
}

/** Lists all CMS articles (draft, review, published, archived) with translation readiness indicators. */
export async function listManagedCmsArticles(): Promise<{
  items: ManagedCmsArticleRecord[];
  source: 'supabase' | 'preview';
}> {
  const previewItems: ManagedCmsArticleRecord[] = PREVIEW_ARTICLES.map((a) => {
    const en = a.translations.en;
    const ne = a.translations.ne;
    return {
      id: a.id,
      slug: a.slug,
      categorySlug: a.categorySlug,
      tagSlugs: a.tagSlugs,
      authorName: a.authorName,
      authorRoleEn: a.authorRole.en,
      authorRoleNe: a.authorRole.ne,
      isFeatured: a.isFeatured,
      isInitialSample: Boolean(a.isInitialSample),
      coverImagePath: a.coverImagePath,
      coverImageAltEn: a.coverImageAlt?.en ?? null,
      coverImageAltNe: a.coverImageAlt?.ne ?? null,
      status: a.status,
      publishedAt: a.publishedAt,
      scheduledPublishAt: null,
      updatedAt: a.publishedAt ?? '',
      translations: a.translations,
      translationSummary: evaluateArticleTranslationStatus(
        en ? { title: en.title, summary: en.summary, blockCount: en.blocks.length } : null,
        ne ? { title: ne.title, summary: ne.summary, blockCount: ne.blocks.length } : null,
      ),
    };
  });

  const client = getSupabaseClient();
  if (!client) {
    return { items: previewItems, source: 'preview' };
  }

  try {
    const { data, error } = await client
      .from('articles')
      .select(`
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
        scheduled_publish_at,
        updated_at,
        awareness_categories!inner(slug),
        article_translations(locale, title, summary, content_blocks, reading_time_minutes),
        article_tags(tags(slug))
      `)
      .order('updated_at', { ascending: false });

    if (error || !data) {
      return { items: previewItems, source: 'preview' };
    }

    const mapped: ManagedCmsArticleRecord[] = data.map((row) => {
      const catRel = row.awareness_categories as unknown as { slug?: string } | null;
      const tagRows = (row.article_tags ?? []) as Array<{ tags?: { slug?: string } | null }>;
      const trRows = (row.article_translations ?? []) as Array<{
        locale: Locale;
        title: string;
        summary: string;
        content_blocks: unknown;
        reading_time_minutes: number;
      }>;
      const translations: ManagedCmsArticleRecord['translations'] = {};
      for (const tr of trRows) {
        translations[tr.locale] = {
          title: tr.title,
          summary: tr.summary,
          blocks: Array.isArray(tr.content_blocks) ? tr.content_blocks : [],
          readingTimeMinutes: tr.reading_time_minutes ?? 1,
        };
      }
      const en = translations.en;
      const ne = translations.ne;
      return {
        id: String(row.id),
        slug: String(row.slug),
        categorySlug: String(catRel?.slug ?? 'education-literacy'),
        tagSlugs: tagRows.map((t) => t.tags?.slug).filter((s): s is string => Boolean(s)),
        authorName: String(row.author_name ?? ''),
        authorRoleEn: String(row.author_role_en ?? 'Editorial Team'),
        authorRoleNe: String(row.author_role_ne ?? 'सम्पादकीय समूह'),
        isFeatured: Boolean(row.is_featured),
        isInitialSample: Boolean(row.is_initial_sample),
        coverImagePath: row.cover_image_path ? String(row.cover_image_path) : null,
        coverImageAltEn: row.cover_image_alt_en ? String(row.cover_image_alt_en) : null,
        coverImageAltNe: row.cover_image_alt_ne ? String(row.cover_image_alt_ne) : null,
        status: row.status as PublicationStatus,
        publishedAt: row.published_at ? String(row.published_at) : null,
        scheduledPublishAt: row.scheduled_publish_at ? String(row.scheduled_publish_at) : null,
        updatedAt: String(row.updated_at ?? ''),
        translations,
        translationSummary: evaluateArticleTranslationStatus(
          en ? { title: en.title, summary: en.summary, blockCount: en.blocks.length } : null,
          ne ? { title: ne.title, summary: ne.summary, blockCount: ne.blocks.length } : null,
        ),
      };
    });

    return { items: mapped, source: 'supabase' };
  } catch {
    return { items: previewItems, source: 'preview' };
  }
}

/** Converts a ManagedCmsArticleRecord into editable CMS form state. */
export function articleToCmsFormInput(article: ManagedCmsArticleRecord): CmsArticleFormInput {
  return {
    id: article.id,
    slug: article.slug,
    categorySlug: article.categorySlug,
    tagSlugs: article.tagSlugs,
    authorName: article.authorName,
    authorRoleEn: article.authorRoleEn,
    authorRoleNe: article.authorRoleNe,
    isFeatured: article.isFeatured,
    coverImagePath: article.coverImagePath ?? '',
    coverImageAltEn: article.coverImageAltEn ?? '',
    coverImageAltNe: article.coverImageAltNe ?? '',
    status: article.status,
    scheduledPublishAt: article.scheduledPublishAt ? article.scheduledPublishAt.slice(0, 16) : '',
    titleEn: article.translations.en?.title ?? '',
    summaryEn: article.translations.en?.summary ?? '',
    bodyEnText: article.translations.en ? serializeCmsBlocksToText(article.translations.en.blocks) : '',
    titleNe: article.translations.ne?.title ?? '',
    summaryNe: article.translations.ne?.summary ?? '',
    bodyNeText: article.translations.ne ? serializeCmsBlocksToText(article.translations.ne.blocks) : '',
  };
}

/** Creates or updates an article and its English/Nepali translations, tags, and schedule metadata. */
export async function upsertCmsArticle(
  userId: string,
  input: CmsArticleFormInput,
): Promise<{ ok: boolean; articleId?: string; fieldErrors?: Record<string, string>; error?: string }> {
  const fieldErrors = validateCmsArticleInput(input);
  if (Object.keys(fieldErrors).length > 0) {
    return { ok: false, fieldErrors, error: 'validationFailed' };
  }

  const client = getSupabaseClient();
  if (!client) {
    return { ok: false, error: 'backendRequired' };
  }

  try {
    const { data: catRow, error: catErr } = await client
      .from('awareness_categories')
      .select('id')
      .eq('slug', input.categorySlug)
      .single();

    if (catErr || !catRow) {
      return { ok: false, error: 'validationFailed' };
    }

    const scheduledIso = input.scheduledPublishAt.trim()
      ? new Date(input.scheduledPublishAt).toISOString()
      : null;

    const publishedAt =
      input.status === 'published'
        ? scheduledIso ?? new Date().toISOString()
        : null;

    const articlePayload = {
      slug: input.slug.trim(),
      primary_category_id: catRow.id,
      author_id: userId,
      author_name: input.authorName.trim(),
      author_role_en: input.authorRoleEn.trim() || 'Editorial Team',
      author_role_ne: input.authorRoleNe.trim() || 'सम्पादकीय समूह',
      is_featured: input.isFeatured,
      cover_image_path: input.coverImagePath.trim() || null,
      cover_image_alt_en: input.coverImageAltEn.trim() || null,
      cover_image_alt_ne: input.coverImageAltNe.trim() || null,
      status: input.status,
      published_at: publishedAt,
      scheduled_publish_at: scheduledIso,
    };

    let articleId = input.id;
    if (articleId) {
      const { error } = await client.from('articles').update(articlePayload).eq('id', articleId);
      if (error) {
        return { ok: false, error: error.message };
      }
    } else {
      const { data, error } = await client
        .from('articles')
        .insert(articlePayload)
        .select('id')
        .single();
      if (error || !data) {
        return { ok: false, error: error?.message ?? 'unknownError' };
      }
      articleId = String(data.id);
    }

    const translationsToUpsert: Array<Record<string, unknown>> = [];
    if (input.titleEn.trim() && input.summaryEn.trim()) {
      const enBlocks = parseCmsBlocksText(input.bodyEnText);
      translationsToUpsert.push({
        article_id: articleId,
        locale: 'en',
        title: input.titleEn.trim(),
        summary: input.summaryEn.trim(),
        content_blocks: enBlocks,
        reading_time_minutes: estimateReadingTime(enBlocks),
      });
    }
    if (input.titleNe.trim() && input.summaryNe.trim()) {
      const neBlocks = parseCmsBlocksText(input.bodyNeText);
      translationsToUpsert.push({
        article_id: articleId,
        locale: 'ne',
        title: input.titleNe.trim(),
        summary: input.summaryNe.trim(),
        content_blocks: neBlocks,
        reading_time_minutes: estimateReadingTime(neBlocks),
      });
    }

    if (translationsToUpsert.length > 0) {
      const { error: trErr } = await client
        .from('article_translations')
        .upsert(translationsToUpsert, { onConflict: 'article_id,locale' });
      if (trErr) {
        return { ok: false, error: trErr.message };
      }
    }

    await client.from('article_tags').delete().eq('article_id', articleId);
    if (input.tagSlugs.length > 0) {
      const { data: tagRows } = await client
        .from('tags')
        .select('id, slug')
        .in('slug', input.tagSlugs);
      if (tagRows && tagRows.length > 0) {
        await client.from('article_tags').insert(
          tagRows.map((t) => ({ article_id: articleId, tag_id: t.id })),
        );
      }
    }

    return { ok: true, articleId };
  } catch {
    return { ok: false, error: 'networkError' };
  }
}

/** Archives or deletes an article record in the CMS. */
export async function archiveOrDeleteCmsArticle(
  articleId: string,
  mode: 'archive' | 'delete',
): Promise<AuthActionResult> {
  const client = getSupabaseClient();
  if (!client) {
    return { ok: false, errorCode: 'serviceUnavailable' };
  }
  try {
    const { error } =
      mode === 'archive'
        ? await client.from('articles').update({ status: 'archived' }).eq('id', articleId)
        : await client.from('articles').delete().eq('id', articleId);
    if (error) {
      return { ok: false, errorCode: mapAuthErrorCode(error.message), message: error.message };
    }
    return { ok: true };
  } catch {
    return { ok: false, errorCode: 'networkError' };
  }
}

/** Lists all educational posters for CMS governance with translation completeness metadata. */
export async function listManagedCmsPosters(): Promise<{
  items: ManagedCmsPosterRecord[];
  source: 'supabase' | 'preview';
}> {
  const previewItems: ManagedCmsPosterRecord[] = PREVIEW_POSTERS.map((p) => ({
    id: p.id,
    slug: p.slug,
    categorySlug: p.categorySlug,
    tagSlugs: p.tagSlugs,
    titleEn: p.title.en,
    titleNe: p.title.ne,
    descriptionEn: p.description.en,
    descriptionNe: p.description.ne,
    altTextEn: p.altText.en,
    altTextNe: p.altText.ne,
    imagePath: p.imagePath,
    thumbnailPath: p.thumbnailPath,
    mimeType: p.mimeType,
    fileSizeBytes: p.fileSizeBytes,
    aspectRatio: p.aspectRatio,
    localeCode: p.localeCode,
    allowPublicDownload: p.allowPublicDownload,
    status: p.status,
    publishedAt: p.publishedAt,
    scheduledPublishAt: null,
    updatedAt: p.publishedAt ?? '',
    translationSummary: evaluatePosterTranslationStatus({
      titleEn: p.title.en,
      titleNe: p.title.ne,
      descriptionEn: p.description.en,
      descriptionNe: p.description.ne,
      altTextEn: p.altText.en,
      altTextNe: p.altText.ne,
    }),
  }));

  const client = getSupabaseClient();
  if (!client) {
    return { items: previewItems, source: 'preview' };
  }

  try {
    const { data, error } = await client
      .from('educational_posters')
      .select(`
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
        scheduled_publish_at,
        updated_at,
        awareness_categories!inner(slug),
        poster_tags(tags(slug))
      `)
      .order('updated_at', { ascending: false });

    if (error || !data) {
      return { items: previewItems, source: 'preview' };
    }

    const mapped: ManagedCmsPosterRecord[] = data.map((row) => {
      const catRel = row.awareness_categories as unknown as { slug?: string } | null;
      const tagRows = (row.poster_tags ?? []) as Array<{ tags?: { slug?: string } | null }>;
      const titleEn = String(row.title_en ?? '');
      const titleNe = String(row.title_ne ?? '');
      const descriptionEn = String(row.description_en ?? '');
      const descriptionNe = String(row.description_ne ?? '');
      const altTextEn = String(row.alt_text_en ?? '');
      const altTextNe = String(row.alt_text_ne ?? '');
      return {
        id: String(row.id),
        slug: String(row.slug),
        categorySlug: String(catRel?.slug ?? 'education-literacy'),
        tagSlugs: tagRows.map((t) => t.tags?.slug).filter((s): s is string => Boolean(s)),
        titleEn,
        titleNe,
        descriptionEn,
        descriptionNe,
        altTextEn,
        altTextNe,
        imagePath: String(row.storage_path ?? ''),
        thumbnailPath: String(row.thumbnail_path ?? row.storage_path ?? ''),
        mimeType: row.mime_type as ManagedCmsPosterRecord['mimeType'],
        fileSizeBytes: Number(row.file_size_bytes ?? 1024),
        aspectRatio: String(row.aspect_ratio ?? '4:3'),
        localeCode: (row.locale_code as ManagedCmsPosterRecord['localeCode']) ?? 'bilingual',
        allowPublicDownload: Boolean(row.allow_public_download),
        status: row.status as PublicationStatus,
        publishedAt: row.published_at ? String(row.published_at) : null,
        scheduledPublishAt: row.scheduled_publish_at ? String(row.scheduled_publish_at) : null,
        updatedAt: String(row.updated_at ?? ''),
        translationSummary: evaluatePosterTranslationStatus({
          titleEn,
          titleNe,
          descriptionEn,
          descriptionNe,
          altTextEn,
          altTextNe,
        }),
      };
    });

    return { items: mapped, source: 'supabase' };
  } catch {
    return { items: previewItems, source: 'preview' };
  }
}

/** Creates or updates a bilingual educational poster record in the CMS. */
export async function upsertCmsPoster(
  input: CmsPosterFormInput,
): Promise<{ ok: boolean; posterId?: string; fieldErrors?: Record<string, string>; error?: string }> {
  const fieldErrors = validateCmsPosterInput(input);
  if (Object.keys(fieldErrors).length > 0) {
    return { ok: false, fieldErrors, error: 'validationFailed' };
  }

  const client = getSupabaseClient();
  if (!client) {
    return { ok: false, error: 'backendRequired' };
  }

  try {
    const { data: catRow, error: catErr } = await client
      .from('awareness_categories')
      .select('id')
      .eq('slug', input.categorySlug)
      .single();

    if (catErr || !catRow) {
      return { ok: false, error: 'validationFailed' };
    }

    const scheduledIso = input.scheduledPublishAt.trim()
      ? new Date(input.scheduledPublishAt).toISOString()
      : null;

    const payload = {
      slug: input.slug.trim(),
      category_id: catRow.id,
      title_en: input.titleEn.trim(),
      title_ne: input.titleNe.trim(),
      description_en: input.descriptionEn.trim(),
      description_ne: input.descriptionNe.trim(),
      alt_text_en: input.altTextEn.trim(),
      alt_text_ne: input.altTextNe.trim(),
      storage_path: input.imagePath.trim(),
      thumbnail_path: input.thumbnailPath.trim() || input.imagePath.trim(),
      mime_type: input.mimeType,
      file_size_bytes: Math.max(1, input.fileSizeBytes),
      aspect_ratio: input.aspectRatio.trim() || '4:3',
      locale_code: input.localeCode,
      allow_public_download: input.allowPublicDownload,
      status: input.status,
      published_at:
        input.status === 'published'
          ? scheduledIso ?? new Date().toISOString()
          : null,
      scheduled_publish_at: scheduledIso,
    };

    let posterId = input.id;
    if (posterId) {
      const { error } = await client.from('educational_posters').update(payload).eq('id', posterId);
      if (error) {
        return { ok: false, error: error.message };
      }
    } else {
      const { data, error } = await client
        .from('educational_posters')
        .insert(payload)
        .select('id')
        .single();
      if (error || !data) {
        return { ok: false, error: error?.message ?? 'unknownError' };
      }
      posterId = String(data.id);
    }

    await client.from('poster_tags').delete().eq('poster_id', posterId);
    if (input.tagSlugs.length > 0) {
      const { data: tagRows } = await client
        .from('tags')
        .select('id, slug')
        .in('slug', input.tagSlugs);
      if (tagRows && tagRows.length > 0) {
        await client.from('poster_tags').insert(
          tagRows.map((t) => ({ poster_id: posterId, tag_id: t.id })),
        );
      }
    }

    return { ok: true, posterId };
  } catch {
    return { ok: false, error: 'networkError' };
  }
}

/** Archives or deletes an educational poster record in the CMS. */
export async function archiveOrDeleteCmsPoster(
  posterId: string,
  mode: 'archive' | 'delete',
): Promise<AuthActionResult> {
  const client = getSupabaseClient();
  if (!client) {
    return { ok: false, errorCode: 'serviceUnavailable' };
  }
  try {
    const { error } =
      mode === 'archive'
        ? await client.from('educational_posters').update({ status: 'archived' }).eq('id', posterId)
        : await client.from('educational_posters').delete().eq('id', posterId);
    if (error) {
      return { ok: false, errorCode: mapAuthErrorCode(error.message), message: error.message };
    }
    return { ok: true };
  } catch {
    return { ok: false, errorCode: 'networkError' };
  }
}

/** Uploads an educational poster or article media asset safely into Supabase Storage. */
export async function uploadCmsMediaAsset(
  file: File,
  bucket: 'article-media' | 'awareness-posters',
  isPublished: boolean,
): Promise<{ ok: boolean; publicUrl?: string; mimeType?: string; sizeBytes?: number; error?: string }> {
  const target = bucket === 'awareness-posters' ? 'poster' : 'articleMedia';
  const validation = validateUploadMetadata(file.type, file.size, target);
  if (!validation.valid) {
    return { ok: false, error: validation.reason ?? 'invalidType' };
  }

  const client = getSupabaseClient();
  if (!client) {
    return { ok: false, error: 'backendRequired' };
  }

  const ext = file.name.split('.').pop()?.toLowerCase().replace(/[^a-z0-9]/g, '') || 'png';
  const safeName = `${Date.now()}-${Math.random().toString(36).slice(2, 8)}.${ext}`;
  const objectPath = `${isPublished ? 'published' : 'drafts'}/${safeName}`;

  try {
    const { error } = await client.storage.from(bucket).upload(objectPath, file, {
      upsert: false,
      contentType: file.type,
    });
    if (error) {
      return { ok: false, error: error.message };
    }
    const { data } = client.storage.from(bucket).getPublicUrl(objectPath);
    return {
      ok: true,
      publicUrl: data.publicUrl,
      mimeType: file.type,
      sizeBytes: file.size,
    };
  } catch {
    return { ok: false, error: 'networkError' };
  }
}

/** Lists awareness categories for administrative CMS metadata editing. */
export async function listManagedCategories(): Promise<ManagedCategoryRecord[]> {
  const fallback: ManagedCategoryRecord[] = AWARENESS_CATEGORIES.map((c, idx) => ({
    id: c.id,
    slug: c.slug,
    titleEn: c.slug,
    titleNe: c.slug,
    descriptionEn: '',
    descriptionNe: '',
    sortOrder: idx + 1,
    isActive: true,
  }));

  const client = getSupabaseClient();
  if (!client) {
    return fallback;
  }
  try {
    const { data, error } = await client
      .from('awareness_categories')
      .select('id, slug, title_en, title_ne, description_en, description_ne, sort_order, is_active')
      .order('sort_order', { ascending: true });
    if (error || !data) {
      return fallback;
    }
    return data.map((row) => ({
      id: String(row.id),
      slug: String(row.slug),
      titleEn: String(row.title_en ?? ''),
      titleNe: String(row.title_ne ?? ''),
      descriptionEn: String(row.description_en ?? ''),
      descriptionNe: String(row.description_ne ?? ''),
      sortOrder: Number(row.sort_order ?? 0),
      isActive: Boolean(row.is_active),
    }));
  } catch {
    return fallback;
  }
}

/** Updates an awareness category's bilingual labels, descriptions, and active visibility. */
export async function updateManagedCategory(
  category: ManagedCategoryRecord,
): Promise<AuthActionResult> {
  const client = getSupabaseClient();
  if (!client) {
    return { ok: false, errorCode: 'serviceUnavailable' };
  }
  try {
    const { error } = await client
      .from('awareness_categories')
      .update({
        title_en: category.titleEn.trim(),
        title_ne: category.titleNe.trim(),
        description_en: category.descriptionEn.trim(),
        description_ne: category.descriptionNe.trim(),
        is_active: category.isActive,
      })
      .eq('id', category.id);
    if (error) {
      return { ok: false, errorCode: mapAuthErrorCode(error.message), message: error.message };
    }
    return { ok: true };
  } catch {
    return { ok: false, errorCode: 'networkError' };
  }
}

/** Creates or updates a bilingual CMS tag. */
export async function upsertCmsTag(
  input: CmsTagInput,
): Promise<{ ok: boolean; fieldErrors?: Record<string, string>; error?: string }> {
  const fieldErrors = validateCmsTagInput(input);
  if (Object.keys(fieldErrors).length > 0) {
    return { ok: false, fieldErrors, error: 'validationFailed' };
  }
  const client = getSupabaseClient();
  if (!client) {
    return { ok: false, error: 'backendRequired' };
  }
  try {
    const payload = {
      slug: input.slug.trim(),
      label_en: input.labelEn.trim(),
      label_ne: input.labelNe.trim(),
    };
    const { error } = input.id
      ? await client.from('tags').update(payload).eq('id', input.id)
      : await client.from('tags').insert(payload);
    if (error) {
      return { ok: false, error: error.message };
    }
    return { ok: true };
  } catch {
    return { ok: false, error: 'networkError' };
  }
}

/** Deletes a CMS tag cleanly (cascade removes tag links). */
export async function deleteCmsTag(tagId: string): Promise<AuthActionResult> {
  const client = getSupabaseClient();
  if (!client) {
    return { ok: false, errorCode: 'serviceUnavailable' };
  }
  try {
    const { error } = await client.from('tags').delete().eq('id', tagId);
    if (error) {
      return { ok: false, errorCode: mapAuthErrorCode(error.message), message: error.message };
    }
    return { ok: true };
  } catch {
    return { ok: false, errorCode: 'networkError' };
  }
}

/** Lists moderation decision history rows for moderators and administrators. */
export async function listModerationActionHistory(): Promise<ModerationHistoryRecord[]> {
  const client = getSupabaseClient();
  if (!client) {
    return [];
  }
  try {
    const { data, error } = await client
      .from('moderation_actions')
      .select('id, actor_id, target_type, target_id, action, notes, created_at')
      .order('created_at', { ascending: false })
      .limit(100);
    if (error || !data) {
      return [];
    }
    const actorIds = Array.from(
      new Set(data.map((r) => (r.actor_id ? String(r.actor_id) : null)).filter((v): v is string => Boolean(v))),
    );
    const nameMap = new Map<string, string>();
    if (actorIds.length > 0) {
      const { data: profiles } = await client
        .from('user_profiles')
        .select('id, display_name')
        .in('id', actorIds);
      for (const p of profiles ?? []) {
        nameMap.set(String(p.id), String(p.display_name ?? 'Moderator'));
      }
    }
    return data.map((row) => ({
      id: String(row.id),
      actorId: row.actor_id ? String(row.actor_id) : null,
      actorName: row.actor_id ? nameMap.get(String(row.actor_id)) ?? 'Staff' : 'System',
      targetType: row.target_type as ModerationHistoryRecord['targetType'],
      targetId: String(row.target_id),
      action: String(row.action),
      notes: row.notes ? String(row.notes) : null,
      createdAt: String(row.created_at),
    }));
  } catch {
    return [];
  }
}

/** Reads immutable administrative audit logs with client-side sanitization defense in depth. */
export async function listAdminAuditLogs(
  params: AdminAuditQueryParams,
): Promise<PaginatedResult<AdminAuditLogRecord>> {
  const client = getSupabaseClient();
  if (!client) {
    return filterAndPaginateAuditLogs([], params, 'preview');
  }
  try {
    const { data, error } = await client
      .from('admin_audit_logs')
      .select('id, actor_id, actor_role, action, target_table, target_id, summary, metadata, created_at')
      .order('created_at', { ascending: false })
      .limit(250);

    if (error || !data) {
      return filterAndPaginateAuditLogs([], params, 'supabase');
    }

    const actorIds = Array.from(
      new Set(data.map((r) => (r.actor_id ? String(r.actor_id) : null)).filter((v): v is string => Boolean(v))),
    );
    const nameMap = new Map<string, string>();
    if (actorIds.length > 0) {
      const { data: profiles } = await client
        .from('user_profiles')
        .select('id, display_name')
        .in('id', actorIds);
      for (const p of profiles ?? []) {
        nameMap.set(String(p.id), String(p.display_name ?? 'Administrator'));
      }
    }

    const records: AdminAuditLogRecord[] = data.map((row) => ({
      id: String(row.id),
      actorId: row.actor_id ? String(row.actor_id) : null,
      actorName: row.actor_id ? nameMap.get(String(row.actor_id)) ?? String(row.actor_id).slice(0, 8) : 'System',
      actorRole: (row.actor_role as PlatformRole | null) ?? null,
      action: String(row.action ?? ''),
      targetTable: String(row.target_table ?? ''),
      targetId: String(row.target_id ?? ''),
      summary: String(row.summary ?? ''),
      metadata: sanitizeAuditMetadata(
        row.metadata && typeof row.metadata === 'object' ? (row.metadata as Record<string, unknown>) : {},
      ),
      createdAt: String(row.created_at ?? ''),
    }));

    return filterAndPaginateAuditLogs(records, params, 'supabase');
  } catch {
    return filterAndPaginateAuditLogs([], params, 'supabase');
  }
}

/** Lists non-secret platform configuration settings controlled by Super Admins. */
export async function listPlatformSettings(): Promise<{
  items: PlatformSettingRecord[];
  source: 'supabase' | 'preview';
}> {
  const defaults: PlatformSettingRecord[] = [
    { key: 'allow_registrations', value: true, isPublic: true, updatedAt: '' },
    { key: 'allow_community_discussions', value: true, isPublic: true, updatedAt: '' },
    { key: 'require_discussion_moderation', value: false, isPublic: false, updatedAt: '' },
    { key: 'show_impact_estimated_reach', value: true, isPublic: true, updatedAt: '' },
    { key: 'maintenance_banner_enabled', value: false, isPublic: true, updatedAt: '' },
    { key: 'platform_notice_en', value: '', isPublic: true, updatedAt: '' },
    { key: 'platform_notice_ne', value: '', isPublic: true, updatedAt: '' },
  ];

  const client = getSupabaseClient();
  if (!client) {
    return { items: defaults, source: 'preview' };
  }
  try {
    const { data, error } = await client
      .from('platform_settings')
      .select('key, value_json, is_public, updated_at')
      .order('key', { ascending: true });

    if (error || !data) {
      return { items: defaults, source: 'preview' };
    }

    const byKey = new Map<string, PlatformSettingRecord>();
    for (const def of defaults) {
      byKey.set(def.key, def);
    }
    for (const row of data) {
      const key = String(row.key) as PlatformSettingKey;
      const val = row.value_json;
      byKey.set(key, {
        key,
        value: typeof val === 'boolean' || typeof val === 'string' ? val : String(val ?? ''),
        isPublic: Boolean(row.is_public),
        updatedAt: String(row.updated_at ?? ''),
      });
    }

    return { items: defaults.map((d) => byKey.get(d.key) ?? d), source: 'supabase' };
  } catch {
    return { items: defaults, source: 'preview' };
  }
}

/** Updates one allowlisted non-secret platform configuration setting (Super Admin only). */
export async function updatePlatformSetting(
  key: PlatformSettingKey,
  value: boolean | string,
): Promise<AuthActionResult> {
  if (!validatePlatformSettingValue(key, value)) {
    return { ok: false, errorCode: 'validationFailed' };
  }
  const client = getSupabaseClient();
  if (!client) {
    return { ok: false, errorCode: 'serviceUnavailable' };
  }
  try {
    const { error } = await client.rpc('admin_update_platform_setting', {
      p_key: key,
      p_value: value,
    });
    if (error) {
      return { ok: false, errorCode: mapAuthErrorCode(error.message), message: error.message };
    }
    return { ok: true };
  } catch {
    return { ok: false, errorCode: 'networkError' };
  }
}

export { PREVIEW_TAGS, resolveCategoryId };
export type { ContentTag };
