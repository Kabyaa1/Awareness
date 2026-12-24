import { AWARENESS_CATEGORIES, findCategoryBySlug } from '../config/categories';
import { PREVIEW_CAMPAIGNS } from '../data/sampleCampaigns';
import type { OrganizationProfileRecord, PlatformRole } from '../types/auth';
import type {
  CampaignActivityRecord,
  CampaignFormInput,
  CampaignImpactRecord,
  CampaignImpactSummary,
  CampaignParticipationRecord,
  CampaignQueryParams,
  CampaignRecord,
  CampaignResourceLink,
  CampaignStatus,
  CampaignTranslation,
  CampaignUpdateRecord,
  ImpactMetricTier,
  ImpactMetricType,
  PlatformImpactDashboardData,
} from '../types/campaigns';
import type { PaginatedResult } from '../types/content';
import type { Locale } from '../types/env';
import {
  aggregatePlatformImpactDashboard,
  computeCampaignImpactSummary,
  queryPublicCampaigns,
  validateCampaignFormInput,
  validateCampaignImageFile,
  validateImpactMeasurementInput,
} from '../utils/campaigns';
import { getSupabaseClient } from './supabase/client';

/** Shape returned for authorized organizer participant roster lookups. */
export interface CampaignRosterMember {
  id: string;
  userId: string;
  fullName: string;
  status: 'registered' | 'withdrawn';
  attendanceVerified: boolean;
  joinedAt: string;
  notes: string | null;
}

const PUBLIC_STATUSES: readonly CampaignStatus[] = ['upcoming', 'active', 'completed'];

function mapSummaryRow(
  row: Record<string, unknown> | undefined,
  activities: readonly CampaignActivityRecord[],
  impactRecords: readonly CampaignImpactRecord[],
): CampaignImpactSummary {
  if (!row) {
    return computeCampaignImpactSummary(0, 0, activities, impactRecords);
  }
  const totalActivities = Number(row.total_activities ?? activities.length) || 0;
  const completedActivities =
    Number(row.completed_activities ?? activities.filter((a) => a.isCompleted).length) || 0;
  return {
    registeredParticipants: Number(row.registered_participants ?? 0) || 0,
    verifiedParticipants: Number(row.verified_participants ?? 0) || 0,
    totalActivities,
    completedActivities,
    activityCompletionPercent:
      totalActivities > 0 ? Math.round((completedActivities / totalActivities) * 100) : null,
    materialsDistributed: Number(row.materials_distributed ?? 0) || 0,
    verifiedMaterialsDistributed: Number(row.verified_materials_distributed ?? 0) || 0,
    recordedContributions: Number(row.recorded_contributions ?? 0) || 0,
    verifiedContributions: Number(row.verified_contributions ?? 0) || 0,
    estimatedReach: Number(row.estimated_reach ?? 0) || 0,
  };
}

function mapSupabaseCampaignRows(
  rows: Record<string, unknown>[],
  summaryByCampaignId: Map<string, Record<string, unknown>>,
): CampaignRecord[] {
  return rows.map((row) => {
    const id = String(row.id);
    const catRel = row.awareness_categories as { slug?: string } | null;
    const orgRel = row.organization_profiles as { name?: string } | null;
    const categorySlug = String(catRel?.slug ?? 'education-literacy');
    const categorySpec = findCategoryBySlug(categorySlug) ?? AWARENESS_CATEGORIES[0];

    const translations: Partial<Record<Locale, CampaignTranslation>> = {};
    const rawTranslations = Array.isArray(row.campaign_translations)
      ? (row.campaign_translations as Record<string, unknown>[])
      : [];
    for (const tr of rawTranslations) {
      const loc = tr.locale === 'ne' ? 'ne' : 'en';
      translations[loc] = {
        locale: loc,
        title: String(tr.title ?? ''),
        description: String(tr.description ?? ''),
        objectives: Array.isArray(tr.objectives) ? tr.objectives.map(String) : [],
        participationInfo: String(tr.participation_info ?? ''),
        coverImageAlt: String(tr.cover_image_alt ?? ''),
      };
    }

    const activities: CampaignActivityRecord[] = Array.isArray(row.campaign_activities)
      ? (row.campaign_activities as Record<string, unknown>[])
          .map((act) => ({
            id: String(act.id),
            campaignId: id,
            title: { en: String(act.title_en ?? ''), ne: String(act.title_ne ?? '') },
            description: {
              en: String(act.description_en ?? ''),
              ne: String(act.description_ne ?? ''),
            },
            activityDate: String(act.activity_date ?? ''),
            locationText: String(act.location_text ?? ''),
            isCompleted: Boolean(act.is_completed),
            materialsDistributedCount: Number(act.materials_distributed_count ?? 0) || 0,
            verifiedAttendanceCount: Number(act.verified_attendance_count ?? 0) || 0,
          }))
          .sort((a, b) => a.activityDate.localeCompare(b.activityDate))
      : [];

    const updates: CampaignUpdateRecord[] = Array.isArray(row.campaign_updates)
      ? (row.campaign_updates as Record<string, unknown>[])
          .map((upd) => ({
            id: String(upd.id),
            campaignId: id,
            title: { en: String(upd.title_en ?? ''), ne: String(upd.title_ne ?? '') },
            body: { en: String(upd.body_en ?? ''), ne: String(upd.body_ne ?? '') },
            publishedAt: String(upd.published_at ?? ''),
          }))
          .sort((a, b) => b.publishedAt.localeCompare(a.publishedAt))
      : [];

    const impactRecords: CampaignImpactRecord[] = Array.isArray(row.campaign_impact_records)
      ? (row.campaign_impact_records as Record<string, unknown>[])
          .map((rec) => ({
            id: String(rec.id),
            campaignId: id,
            metricType: String(rec.metric_type ?? 'materials_distributed') as ImpactMetricType,
            evidenceTier: String(rec.evidence_tier ?? 'actual_recorded') as ImpactMetricTier,
            numericValue: Number(rec.numeric_value ?? 0) || 0,
            unitLabel: {
              en: String(rec.unit_label_en ?? ''),
              ne: String(rec.unit_label_ne ?? ''),
            },
            sourceSummary: String(rec.source_summary ?? ''),
            verificationStatus: (rec.verification_status === 'verified' ||
            rec.verification_status === 'rejected'
              ? rec.verification_status
              : 'pending') as CampaignImpactRecord['verificationStatus'],
            recordedAt: String(rec.recorded_at ?? ''),
          }))
          .sort((a, b) => b.recordedAt.localeCompare(a.recordedAt))
      : [];

    const resources: CampaignResourceLink[] = [];
    const impactSummary = mapSummaryRow(summaryByCampaignId.get(id), activities, impactRecords);

    return {
      id,
      slug: String(row.slug ?? ''),
      categoryId: categorySpec.id,
      categorySlug,
      organizationId: row.organization_id ? String(row.organization_id) : null,
      organizationName: orgRel?.name ? String(orgRel.name) : null,
      createdBy: String(row.created_by ?? ''),
      coverImagePath: row.cover_image_path ? String(row.cover_image_path) : null,
      startDate: String(row.start_date ?? ''),
      endDate: String(row.end_date ?? ''),
      locationProvince: String(row.location_province ?? ''),
      locationDistrict: row.location_district ? String(row.location_district) : null,
      locationSummary: row.location_summary ? String(row.location_summary) : null,
      isOnline: Boolean(row.is_online),
      status: String(row.status ?? 'draft') as CampaignStatus,
      participationRequiresVerification: Boolean(row.participation_requires_verification),
      maxParticipants:
        typeof row.max_participants === 'number' ? row.max_participants : null,
      publishedAt: row.published_at ? String(row.published_at) : null,
      createdAt: String(row.created_at ?? ''),
      translations,
      resources,
      activities,
      updates,
      impactRecords,
      impactSummary,
      isPreviewSample: false,
    };
  });
}

const CAMPAIGN_SELECT_SQL = `
  id,
  slug,
  category_id,
  organization_id,
  created_by,
  cover_image_path,
  start_date,
  end_date,
  location_province,
  location_district,
  location_summary,
  is_online,
  status,
  participation_requires_verification,
  max_participants,
  published_at,
  created_at,
  awareness_categories!inner(slug),
  organization_profiles(name),
  campaign_translations(locale, title, description, objectives, participation_info, cover_image_alt),
  campaign_activities(id, title_en, title_ne, description_en, description_ne, activity_date, location_text, is_completed, materials_distributed_count, verified_attendance_count),
  campaign_updates(id, title_en, title_ne, body_en, body_ne, published_at),
  campaign_impact_records(id, metric_type, evidence_tier, numeric_value, unit_label_en, unit_label_ne, source_summary, verification_status, recorded_at)
`;

async function fetchAllPublicSupabaseCampaigns(): Promise<{
  campaigns: CampaignRecord[];
  source: 'supabase' | 'preview';
}> {
  const client = getSupabaseClient();
  if (!client) {
    return { campaigns: [...PREVIEW_CAMPAIGNS], source: 'preview' };
  }

  try {
    const [campaignsRes, summariesRes] = await Promise.all([
      client
        .from('campaigns')
        .select(CAMPAIGN_SELECT_SQL)
        .in('status', PUBLIC_STATUSES as string[])
        .order('start_date', { ascending: false }),
      client.rpc('get_campaign_impact_summaries'),
    ]);

    if (campaignsRes.error || !campaignsRes.data) {
      return { campaigns: [...PREVIEW_CAMPAIGNS], source: 'preview' };
    }

    const summaryMap = new Map<string, Record<string, unknown>>();
    if (Array.isArray(summariesRes.data)) {
      for (const s of summariesRes.data as Record<string, unknown>[]) {
        summaryMap.set(String(s.campaign_id), s);
      }
    }

    return {
      campaigns: mapSupabaseCampaignRows(
        campaignsRes.data as unknown as Record<string, unknown>[],
        summaryMap,
      ),
      source: 'supabase',
    };
  } catch {
    return { campaigns: [...PREVIEW_CAMPAIGNS], source: 'preview' };
  }
}

/** Lists public campaigns (`upcoming`, `active`, `completed`) with category, province, and search filtering. */
export async function listPublicCampaigns(
  params: CampaignQueryParams,
  locale: Locale,
): Promise<PaginatedResult<CampaignRecord>> {
  const { campaigns, source } = await fetchAllPublicSupabaseCampaigns();
  return queryPublicCampaigns(campaigns, params, locale, source);
}

/** Fetches a single public campaign by slug strictly excluding draft and cancelled records. */
export async function fetchCampaignBySlug(
  slug: string,
): Promise<{ campaign: CampaignRecord | null; source: 'supabase' | 'preview' }> {
  const client = getSupabaseClient();
  if (!client) {
    const match =
      PREVIEW_CAMPAIGNS.find(
        (item) => item.slug === slug && PUBLIC_STATUSES.includes(item.status),
      ) ?? null;
    return { campaign: match, source: 'preview' };
  }

  try {
    const [campaignRes, summariesRes] = await Promise.all([
      client
        .from('campaigns')
        .select(CAMPAIGN_SELECT_SQL)
        .eq('slug', slug)
        .in('status', PUBLIC_STATUSES as string[])
        .maybeSingle(),
      client.rpc('get_campaign_impact_summaries'),
    ]);

    if (campaignRes.error) {
      const previewMatch =
        PREVIEW_CAMPAIGNS.find(
          (item) => item.slug === slug && PUBLIC_STATUSES.includes(item.status),
        ) ?? null;
      return { campaign: previewMatch, source: 'preview' };
    }
    if (!campaignRes.data) {
      return { campaign: null, source: 'supabase' };
    }

    const summaryMap = new Map<string, Record<string, unknown>>();
    if (Array.isArray(summariesRes.data)) {
      for (const s of summariesRes.data as Record<string, unknown>[]) {
        summaryMap.set(String(s.campaign_id), s);
      }
    }

    const mapped = mapSupabaseCampaignRows(
      [campaignRes.data as unknown as Record<string, unknown>],
      summaryMap,
    );
    return { campaign: mapped[0] ?? null, source: 'supabase' };
  } catch {
    return { campaign: null, source: 'preview' };
  }
}

/** Returns platform-wide impact metrics strictly computed from non-draft, non-cancelled campaign records. */
export async function fetchPlatformImpactDashboard(): Promise<PlatformImpactDashboardData> {
  const { campaigns, source } = await fetchAllPublicSupabaseCampaigns();
  return aggregatePlatformImpactDashboard(campaigns, source);
}

/** Lists the signed-in citizen's private campaign participation history without exposing other users. */
export async function listOwnParticipations(
  userId: string,
): Promise<{ items: CampaignParticipationRecord[]; source: 'supabase' | 'preview' }> {
  const client = getSupabaseClient();
  if (!client) {
    return { items: [], source: 'preview' };
  }

  try {
    const { data, error } = await client
      .from('campaign_participations')
      .select(
        `
          id,
          campaign_id,
          user_id,
          status,
          attendance_verified,
          verified_at,
          joined_at,
          withdrawn_at,
          notes,
          campaigns!inner(
            slug,
            status,
            location_province,
            awareness_categories!inner(slug),
            campaign_translations(locale, title)
          )
        `,
      )
      .eq('user_id', userId)
      .order('joined_at', { ascending: false });

    if (error || !data) {
      return { items: [], source: 'preview' };
    }

    const items: CampaignParticipationRecord[] = data.map((row) => {
      const camp = row.campaigns as unknown as {
        slug: string;
        status: CampaignStatus;
        location_province: string;
        awareness_categories?: { slug?: string } | null;
        campaign_translations?: Array<{ locale: Locale; title: string }>;
      };
      const enTitle =
        camp?.campaign_translations?.find((t) => t.locale === 'en')?.title ??
        camp?.slug ??
        'Campaign';
      const neTitle =
        camp?.campaign_translations?.find((t) => t.locale === 'ne')?.title ?? enTitle;

      return {
        id: String(row.id),
        campaignId: String(row.campaign_id),
        campaignSlug: String(camp?.slug ?? ''),
        campaignTitle: { en: enTitle, ne: neTitle },
        campaignStatus: (camp?.status ?? 'active') as CampaignStatus,
        categorySlug: String(camp?.awareness_categories?.slug ?? ''),
        locationProvince: String(camp?.location_province ?? ''),
        userId: String(row.user_id),
        status: row.status === 'withdrawn' ? 'withdrawn' : 'registered',
        attendanceVerified: Boolean(row.attendance_verified),
        verifiedAt: row.verified_at ? String(row.verified_at) : null,
        joinedAt: String(row.joined_at ?? ''),
        withdrawnAt: row.withdrawn_at ? String(row.withdrawn_at) : null,
        notes: row.notes ? String(row.notes) : null,
      };
    });

    return { items, source: 'supabase' };
  } catch {
    return { items: [], source: 'preview' };
  }
}

/** Fetches the current user's participation state for one campaign. */
export async function fetchOwnCampaignParticipation(
  campaignId: string,
  userId: string,
): Promise<CampaignParticipationRecord | null> {
  const { items } = await listOwnParticipations(userId);
  return items.find((item) => item.campaignId === campaignId) ?? null;
}

/** Registers the authenticated citizen in an active or upcoming campaign via guarded RPC. */
export async function joinCampaign(
  campaignId: string,
  notes?: string,
): Promise<{ ok: boolean; error?: string }> {
  const client = getSupabaseClient();
  if (!client) {
    return { ok: false, error: 'backendRequired' };
  }
  try {
    const { error } = await client.rpc('join_campaign', {
      p_campaign_id: campaignId,
      p_notes: notes?.trim() || null,
    });
    if (error) {
      return { ok: false, error: error.message };
    }
    return { ok: true };
  } catch {
    return { ok: false, error: 'networkError' };
  }
}

/** Withdraws an existing active registration cleanly via guarded RPC. */
export async function withdrawCampaignParticipation(
  campaignId: string,
): Promise<{ ok: boolean; error?: string }> {
  const client = getSupabaseClient();
  if (!client) {
    return { ok: false, error: 'backendRequired' };
  }
  try {
    const { error } = await client.rpc('withdraw_campaign_participation', {
      p_campaign_id: campaignId,
    });
    if (error) {
      return { ok: false, error: error.message };
    }
    return { ok: true };
  } catch {
    return { ok: false, error: 'networkError' };
  }
}

/** Lists campaigns manageable by the signed-in admin, creator, or verified organization. */
export async function listManageableCampaigns(
  userId: string,
  role: PlatformRole | null,
): Promise<{ items: CampaignRecord[]; source: 'supabase' | 'preview' }> {
  const client = getSupabaseClient();
  if (!client) {
    return { items: [...PREVIEW_CAMPAIGNS], source: 'preview' };
  }

  try {
    const isAdmin = role === 'administrator' || role === 'super_admin';
    let query = client
      .from('campaigns')
      .select(CAMPAIGN_SELECT_SQL)
      .order('created_at', { ascending: false });

    if (!isAdmin) {
      query = query.eq('created_by', userId);
    }

    const [campRes, summariesRes] = await Promise.all([
      query,
      client.rpc('get_campaign_impact_summaries'),
    ]);

    if (campRes.error || !campRes.data) {
      return { items: [...PREVIEW_CAMPAIGNS], source: 'preview' };
    }

    const summaryMap = new Map<string, Record<string, unknown>>();
    if (Array.isArray(summariesRes.data)) {
      for (const s of summariesRes.data as Record<string, unknown>[]) {
        summaryMap.set(String(s.campaign_id), s);
      }
    }

    return {
      items: mapSupabaseCampaignRows(
        campRes.data as unknown as Record<string, unknown>[],
        summaryMap,
      ),
      source: 'supabase',
    };
  } catch {
    return { items: [...PREVIEW_CAMPAIGNS], source: 'preview' };
  }
}

/** Loads approved verified organization profiles owned by the user (or all for administrators). */
export async function listApprovedOrganizationsForCampaigns(
  userId: string,
  role: PlatformRole | null,
): Promise<OrganizationProfileRecord[]> {
  const client = getSupabaseClient();
  if (!client) {
    return [];
  }
  try {
    const isAdmin = role === 'administrator' || role === 'super_admin';
    let query = client
      .from('organization_profiles')
      .select('*')
      .eq('verification_status', 'approved')
      .order('name', { ascending: true });

    if (!isAdmin) {
      query = query.eq('owner_user_id', userId);
    }

    const { data, error } = await query;
    if (error || !data) {
      return [];
    }
    return data.map((row) => ({
      id: String(row.id),
      ownerUserId: String(row.owner_user_id),
      name: String(row.name),
      registrationNumber: String(row.registration_number),
      province: String(row.province),
      district: String(row.district),
      contactEmail: String(row.contact_email),
      websiteUrl: row.website_url ? String(row.website_url) : null,
      missionSummary: String(row.mission_summary),
      verificationStatus: 'approved',
      verifiedBy: row.verified_by ? String(row.verified_by) : null,
      verifiedAt: row.verified_at ? String(row.verified_at) : null,
      rejectionReason: null,
      createdAt: String(row.created_at),
      updatedAt: String(row.updated_at ?? row.created_at),
    }));
  } catch {
    return [];
  }
}

/** Uploads a validated campaign cover image to the campaign-media storage bucket. */
export async function uploadCampaignCoverImage(
  file: File,
  isPublicStatus: boolean,
): Promise<{ ok: boolean; publicUrl?: string; error?: string }> {
  const check = validateCampaignImageFile(file.type, file.size);
  if (!check.valid) {
    return { ok: false, error: check.reason };
  }
  const client = getSupabaseClient();
  if (!client) {
    return { ok: false, error: 'backendRequired' };
  }
  try {
    const ext = file.name.split('.').pop()?.toLowerCase().replace(/[^a-z0-9]/g, '') || 'jpg';
    const prefix = isPublicStatus ? 'published' : 'drafts';
    const objectPath = `${prefix}/${Date.now()}-${Math.random().toString(36).slice(2, 8)}.${ext}`;
    const { error } = await client.storage.from('campaign-media').upload(objectPath, file, {
      contentType: file.type,
      upsert: false,
    });
    if (error) {
      return { ok: false, error: error.message };
    }
    const { data } = client.storage.from('campaign-media').getPublicUrl(objectPath);
    return { ok: true, publicUrl: data.publicUrl };
  } catch {
    return { ok: false, error: 'networkError' };
  }
}

/** Creates or updates a campaign and its bilingual EN/NE translations in Supabase. */
export async function saveManagedCampaign(params: {
  campaignId?: string;
  userId: string;
  organizationId: string | null;
  input: CampaignFormInput;
}): Promise<{ ok: boolean; campaignId?: string; error?: string; fieldErrors?: Record<string, string> }> {
  const fieldErrors = validateCampaignFormInput(params.input);
  if (Object.keys(fieldErrors).length > 0) {
    return { ok: false, error: 'validationFailed', fieldErrors };
  }

  const client = getSupabaseClient();
  if (!client) {
    return { ok: false, error: 'backendRequired' };
  }

  try {
    const { data: catRow, error: catErr } = await client
      .from('awareness_categories')
      .select('id')
      .eq('slug', params.input.categorySlug)
      .single();

    if (catErr || !catRow) {
      return { ok: false, error: 'categoryNotFound' };
    }

    const payload = {
      slug: params.input.slug.trim(),
      category_id: catRow.id,
      organization_id: params.organizationId || null,
      cover_image_path: params.input.coverImagePath.trim() || null,
      start_date: params.input.startDate,
      end_date: params.input.endDate,
      location_province: params.input.isOnline
        ? params.input.locationProvince.trim() || 'Nationwide Online'
        : params.input.locationProvince.trim(),
      location_district: params.input.locationDistrict.trim() || null,
      location_summary: params.input.locationSummary.trim() || null,
      is_online: params.input.isOnline,
      status: params.input.status,
      participation_requires_verification: params.input.participationRequiresVerification,
      max_participants: params.input.maxParticipants.trim()
        ? Number(params.input.maxParticipants.trim())
        : null,
    };

    let targetId = params.campaignId;
    if (targetId) {
      const { error: updErr } = await client
        .from('campaigns')
        .update(payload)
        .eq('id', targetId);
      if (updErr) {
        return { ok: false, error: updErr.message };
      }
    } else {
      const { data: insRow, error: insErr } = await client
        .from('campaigns')
        .insert({ ...payload, created_by: params.userId })
        .select('id')
        .single();
      if (insErr || !insRow) {
        return { ok: false, error: insErr?.message ?? 'saveFailed' };
      }
      targetId = String(insRow.id);
    }

    const objectivesEn = params.input.objectivesEn
      .split('\n')
      .map((line) => line.trim())
      .filter(Boolean);
    const objectivesNe = params.input.objectivesNe
      .split('\n')
      .map((line) => line.trim())
      .filter(Boolean);

    const { error: trErr } = await client.from('campaign_translations').upsert(
      [
        {
          campaign_id: targetId,
          locale: 'en',
          title: params.input.titleEn.trim(),
          description: params.input.descriptionEn.trim(),
          objectives: objectivesEn,
          participation_info: params.input.participationInfoEn.trim(),
          cover_image_alt: params.input.coverImageAltEn.trim() || null,
        },
        {
          campaign_id: targetId,
          locale: 'ne',
          title: params.input.titleNe.trim(),
          description: params.input.descriptionNe.trim(),
          objectives: objectivesNe,
          participation_info: params.input.participationInfoNe.trim(),
          cover_image_alt: params.input.coverImageAltNe.trim() || null,
        },
      ],
      { onConflict: 'campaign_id,locale' },
    );

    if (trErr) {
      return { ok: false, error: trErr.message };
    }

    return { ok: true, campaignId: targetId };
  } catch {
    return { ok: false, error: 'networkError' };
  }
}

/** Records a new campaign activity milestone or event. */
export async function addCampaignActivity(
  campaignId: string,
  userId: string,
  input: {
    titleEn: string;
    titleNe: string;
    descriptionEn: string;
    descriptionNe: string;
    activityDate: string;
    locationText: string;
    isCompleted: boolean;
    materialsDistributedCount: number;
    verifiedAttendanceCount: number;
  },
): Promise<{ ok: boolean; error?: string }> {
  const client = getSupabaseClient();
  if (!client) {
    return { ok: false, error: 'backendRequired' };
  }
  try {
    const { error } = await client.from('campaign_activities').insert({
      campaign_id: campaignId,
      title_en: input.titleEn.trim(),
      title_ne: input.titleNe.trim() || input.titleEn.trim(),
      description_en: input.descriptionEn.trim(),
      description_ne: input.descriptionNe.trim() || input.descriptionEn.trim(),
      activity_date: input.activityDate,
      location_text: input.locationText.trim(),
      is_completed: input.isCompleted,
      materials_distributed_count: Math.max(0, Math.floor(input.materialsDistributedCount || 0)),
      verified_attendance_count: Math.max(0, Math.floor(input.verifiedAttendanceCount || 0)),
      created_by: userId,
    });
    if (error) {
      return { ok: false, error: error.message };
    }
    return { ok: true };
  } catch {
    return { ok: false, error: 'networkError' };
  }
}

/** Toggles completion state of an activity item. */
export async function toggleCampaignActivityCompleted(
  activityId: string,
  isCompleted: boolean,
): Promise<{ ok: boolean; error?: string }> {
  const client = getSupabaseClient();
  if (!client) {
    return { ok: false, error: 'backendRequired' };
  }
  try {
    const { error } = await client
      .from('campaign_activities')
      .update({ is_completed: isCompleted })
      .eq('id', activityId);
    if (error) {
      return { ok: false, error: error.message };
    }
    return { ok: true };
  } catch {
    return { ok: false, error: 'networkError' };
  }
}

/** Publishes an official progress update on a campaign timeline. */
export async function publishCampaignUpdate(
  campaignId: string,
  userId: string,
  input: {
    titleEn: string;
    titleNe: string;
    bodyEn: string;
    bodyNe: string;
  },
): Promise<{ ok: boolean; error?: string }> {
  const client = getSupabaseClient();
  if (!client) {
    return { ok: false, error: 'backendRequired' };
  }
  try {
    const { error } = await client.from('campaign_updates').insert({
      campaign_id: campaignId,
      author_id: userId,
      title_en: input.titleEn.trim(),
      title_ne: input.titleNe.trim() || input.titleEn.trim(),
      body_en: input.bodyEn.trim(),
      body_ne: input.bodyNe.trim() || input.bodyEn.trim(),
    });
    if (error) {
      return { ok: false, error: error.message };
    }
    return { ok: true };
  } catch {
    return { ok: false, error: 'networkError' };
  }
}

/** Records a documented impact measurement cleanly marked pending until admin verification. */
export async function recordCampaignImpactMetric(
  campaignId: string,
  userId: string,
  input: {
    metricType: ImpactMetricType;
    evidenceTier: ImpactMetricTier;
    numericValue: number;
    unitLabelEn: string;
    unitLabelNe: string;
    sourceSummary: string;
  },
): Promise<{ ok: boolean; error?: string }> {
  const errs = validateImpactMeasurementInput({
    metricType: input.metricType,
    evidenceTier: input.evidenceTier,
    numericValue: input.numericValue,
    sourceSummary: input.sourceSummary,
  });
  if (Object.keys(errs).length > 0) {
    return { ok: false, error: Object.values(errs)[0] };
  }
  const client = getSupabaseClient();
  if (!client) {
    return { ok: false, error: 'backendRequired' };
  }
  try {
    const safeTier: ImpactMetricTier =
      input.metricType === 'estimated_reach' ? 'estimated_reach' : 'actual_recorded';
    const { error } = await client.from('campaign_impact_records').insert({
      campaign_id: campaignId,
      metric_type: input.metricType,
      evidence_tier: safeTier,
      numeric_value: Math.max(0, Math.floor(input.numericValue)),
      unit_label_en: input.unitLabelEn.trim(),
      unit_label_ne: input.unitLabelNe.trim() || input.unitLabelEn.trim(),
      source_summary: input.sourceSummary.trim(),
      verification_status: 'pending',
      recorded_by: userId,
    });
    if (error) {
      return { ok: false, error: error.message };
    }
    return { ok: true };
  } catch {
    return { ok: false, error: 'networkError' };
  }
}

/** Administrator-only impact verification audit decision via guarded database RPC. */
export async function verifyCampaignImpactRecord(
  impactId: string,
  decision: 'verified' | 'rejected',
  notes?: string,
): Promise<{ ok: boolean; error?: string }> {
  const client = getSupabaseClient();
  if (!client) {
    return { ok: false, error: 'backendRequired' };
  }
  try {
    const { error } = await client.rpc('verify_campaign_impact_record', {
      p_impact_id: impactId,
      p_decision: decision,
      p_notes: notes?.trim() || null,
    });
    if (error) {
      return { ok: false, error: error.message };
    }
    return { ok: true };
  } catch {
    return { ok: false, error: 'networkError' };
  }
}

/** Loads private campaign roster strictly for authorized campaign organizers or administrators. */
export async function listCampaignRosterForManager(
  campaignId: string,
): Promise<CampaignRosterMember[]> {
  const client = getSupabaseClient();
  if (!client) {
    return [];
  }
  try {
    const { data, error } = await client
      .from('campaign_participations')
      .select('id, user_id, status, attendance_verified, joined_at, notes, user_profiles(full_name)')
      .eq('campaign_id', campaignId)
      .order('joined_at', { ascending: false });

    if (error || !data) {
      return [];
    }
    return data.map((row) => {
      const profileRel = row.user_profiles as unknown as { full_name?: string } | null;
      return {
        id: String(row.id),
        userId: String(row.user_id),
        fullName: profileRel?.full_name ? String(profileRel.full_name) : 'Registered Citizen',
        status: row.status === 'withdrawn' ? 'withdrawn' : 'registered',
        attendanceVerified: Boolean(row.attendance_verified),
        joinedAt: String(row.joined_at ?? ''),
        notes: row.notes ? String(row.notes) : null,
      };
    });
  } catch {
    return [];
  }
}

/** Marks or clears participant attendance verification via organizer/admin guarded RPC. */
export async function verifyCampaignParticipantAttendance(
  participationId: string,
  verified: boolean,
): Promise<{ ok: boolean; error?: string }> {
  const client = getSupabaseClient();
  if (!client) {
    return { ok: false, error: 'backendRequired' };
  }
  try {
    const { error } = await client.rpc('verify_campaign_participant', {
      p_participation_id: participationId,
      p_verified: verified,
    });
    if (error) {
      return { ok: false, error: error.message };
    }
    return { ok: true };
  } catch {
    return { ok: false, error: 'networkError' };
  }
}
