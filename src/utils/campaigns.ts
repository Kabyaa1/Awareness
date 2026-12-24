import { AWARENESS_CATEGORIES } from '../config/categories.ts';
import type {
  CampaignActivityRecord,
  CampaignFormInput,
  CampaignImpactRecord,
  CampaignImpactSummary,
  CampaignQueryParams,
  CampaignRecord,
  CampaignTranslation,
  CategoryImpactBreakdown,
  ImpactMetricTier,
  ImpactMetricType,
  LocationImpactBreakdown,
  PlatformImpactDashboardData,
} from '../types/campaigns';
import type { PaginatedResult } from '../types/content';
import type { Locale } from '../types/env';
import { isValidImageSrc, paginateItems } from './content.ts';

/** Standard list of all seven provinces of Nepal plus online option metadata. */
export const NEPAL_PROVINCES: readonly string[] = [
  'Koshi',
  'Madhesh',
  'Bagmati',
  'Gandaki',
  'Lumbini',
  'Karnali',
  'Sudurpashchim',
];

const ALLOWED_CAMPAIGN_IMAGE_TYPES = ['image/jpeg', 'image/png', 'image/webp'];
const MAX_CAMPAIGN_IMAGE_BYTES = 5 * 1024 * 1024;
const SLUG_PATTERN = /^[a-z0-9]+(?:-[a-z0-9]+)*$/;

/** Validates optional or required campaign cover image URLs strictly allowing safe root-relative or HTTPS sources. */
export function isValidCampaignImageSrc(raw: string | null | undefined, allowEmpty = false): boolean {
  const trimmed = (raw ?? '').trim();
  if (!trimmed) {
    return allowEmpty;
  }
  return isValidImageSrc(trimmed);
}

/** Validates campaign cover image file metadata against storage limits before upload. */
export function validateCampaignImageFile(
  mimeType: string,
  sizeBytes: number,
): { valid: boolean; reason?: 'emptyFile' | 'invalidType' | 'tooLarge' } {
  if (sizeBytes <= 0 || !Number.isFinite(sizeBytes)) {
    return { valid: false, reason: 'emptyFile' };
  }
  if (!ALLOWED_CAMPAIGN_IMAGE_TYPES.includes(mimeType.toLowerCase())) {
    return { valid: false, reason: 'invalidType' };
  }
  if (sizeBytes > MAX_CAMPAIGN_IMAGE_BYTES) {
    return { valid: false, reason: 'tooLarge' };
  }
  return { valid: true };
}

/** Validates campaign management submission fields before insert or update. */
export function validateCampaignFormInput(input: CampaignFormInput): Record<string, string> {
  const errors: Record<string, string> = {};

  if (!SLUG_PATTERN.test(input.slug.trim()) || input.slug.trim().length < 3) {
    errors.slug = 'invalidSlug';
  }
  if (!AWARENESS_CATEGORIES.some((cat) => cat.slug === input.categorySlug)) {
    errors.categorySlug = 'required';
  }
  if (!input.startDate.trim()) {
    errors.startDate = 'required';
  }
  if (!input.endDate.trim()) {
    errors.endDate = 'required';
  } else if (input.startDate.trim() && input.endDate.trim() < input.startDate.trim()) {
    errors.endDate = 'endBeforeStart';
  }
  if (!input.isOnline && !input.locationProvince.trim()) {
    errors.locationProvince = 'required';
  }
  if (input.coverImagePath.trim() && !isValidCampaignImageSrc(input.coverImagePath, true)) {
    errors.coverImagePath = 'invalidImage';
  }
  if (input.maxParticipants.trim()) {
    const parsedMax = Number(input.maxParticipants.trim());
    if (!Number.isInteger(parsedMax) || parsedMax < 1 || parsedMax > 500000) {
      errors.maxParticipants = 'invalidCapacity';
    }
  }
  if (input.titleEn.trim().length < 3) {
    errors.titleEn = 'tooShort';
  }
  if (input.titleNe.trim().length < 2) {
    errors.titleNe = 'tooShort';
  }
  if (input.descriptionEn.trim().length < 10) {
    errors.descriptionEn = 'tooShort';
  }
  if (input.descriptionNe.trim().length < 6) {
    errors.descriptionNe = 'tooShort';
  }
  if (input.participationInfoEn.trim().length < 5) {
    errors.participationInfoEn = 'tooShort';
  }
  if (input.participationInfoNe.trim().length < 5) {
    errors.participationInfoNe = 'tooShort';
  }

  return errors;
}

/** Validates impact metric entries ensuring non-negative values and honest evidence tiers. */
export function validateImpactMeasurementInput(input: {
  metricType: ImpactMetricType;
  evidenceTier: ImpactMetricTier;
  numericValue: number;
  sourceSummary: string;
}): Record<string, string> {
  const errors: Record<string, string> = {};
  if (!Number.isFinite(input.numericValue) || input.numericValue < 0) {
    errors.numericValue = 'negativeMetric';
  }
  if (input.metricType === 'estimated_reach' && input.evidenceTier === 'independently_verified') {
    errors.evidenceTier = 'reachCannotBeVerified';
  }
  if (input.evidenceTier === 'estimated_reach' && input.metricType !== 'estimated_reach') {
    errors.evidenceTier = 'tierMismatch';
  }
  if (input.sourceSummary.trim().length < 5) {
    errors.sourceSummary = 'tooShort';
  }
  return errors;
}

/** Returns whether a citizen may register to participate in a campaign right now. */
export function isCampaignEligibleToJoin(
  campaign: Pick<CampaignRecord, 'status' | 'maxParticipants' | 'impactSummary'>,
  alreadyJoined = false,
): { eligible: boolean; reason?: 'alreadyJoined' | 'closed' | 'capacityReached' } {
  if (alreadyJoined) {
    return { eligible: false, reason: 'alreadyJoined' };
  }
  if (campaign.status !== 'upcoming' && campaign.status !== 'active') {
    return { eligible: false, reason: 'closed' };
  }
  if (
    campaign.maxParticipants !== null &&
    campaign.impactSummary.registeredParticipants >= campaign.maxParticipants
  ) {
    return { eligible: false, reason: 'capacityReached' };
  }
  return { eligible: true };
}

/** Computes activity completion percentage strictly from recorded activities; null when none recorded. */
export function calculateActivityCompletionPercent(
  activities: readonly Pick<CampaignActivityRecord, 'isCompleted'>[],
): number | null {
  if (activities.length === 0) {
    return null;
  }
  const completed = activities.filter((item) => item.isCompleted).length;
  return Math.round((completed / activities.length) * 100);
}

/**
 * Computes campaign impact totals strictly from documented participation, activities,
 * and impact records while keeping estimated_reach isolated from recorded/verified metrics.
 */
export function computeCampaignImpactSummary(
  registeredParticipants: number,
  verifiedParticipants: number,
  activities: readonly CampaignActivityRecord[],
  impactRecords: readonly CampaignImpactRecord[],
): CampaignImpactSummary {
  const totalActivities = activities.length;
  const completedActivities = activities.filter((item) => item.isCompleted).length;
  const activityCompletionPercent = calculateActivityCompletionPercent(activities);

  const activeImpact = impactRecords.filter((rec) => rec.verificationStatus !== 'rejected');

  const activityMaterials = activities.reduce(
    (sum, item) => sum + Math.max(0, item.materialsDistributedCount),
    0,
  );
  const recordMaterials = activeImpact
    .filter((rec) => rec.metricType === 'materials_distributed' && rec.evidenceTier !== 'estimated_reach')
    .reduce((sum, rec) => sum + Math.max(0, rec.numericValue), 0);
  const verifiedMaterials = activeImpact
    .filter(
      (rec) =>
        rec.metricType === 'materials_distributed' &&
        rec.verificationStatus === 'verified' &&
        rec.evidenceTier === 'independently_verified',
    )
    .reduce((sum, rec) => sum + Math.max(0, rec.numericValue), 0);

  const recordedContributions = activeImpact
    .filter((rec) => rec.metricType === 'organizational_contribution' && rec.evidenceTier !== 'estimated_reach')
    .reduce((sum, rec) => sum + Math.max(0, rec.numericValue), 0);
  const verifiedContributions = activeImpact
    .filter(
      (rec) =>
        rec.metricType === 'organizational_contribution' &&
        rec.verificationStatus === 'verified' &&
        rec.evidenceTier === 'independently_verified',
    )
    .reduce((sum, rec) => sum + Math.max(0, rec.numericValue), 0);

  const activityVerifiedAttendance = activities.reduce(
    (sum, item) => sum + Math.max(0, item.verifiedAttendanceCount),
    0,
  );
  const recordVerifiedAttendance = activeImpact
    .filter(
      (rec) =>
        rec.metricType === 'verified_attendance' &&
        rec.verificationStatus === 'verified' &&
        rec.evidenceTier === 'independently_verified',
    )
    .reduce((sum, rec) => sum + Math.max(0, rec.numericValue), 0);

  const estimatedReach = activeImpact
    .filter((rec) => rec.metricType === 'estimated_reach' || rec.evidenceTier === 'estimated_reach')
    .reduce((sum, rec) => sum + Math.max(0, rec.numericValue), 0);

  return {
    registeredParticipants: Math.max(0, registeredParticipants),
    verifiedParticipants: Math.max(0, verifiedParticipants, activityVerifiedAttendance, recordVerifiedAttendance),
    totalActivities,
    completedActivities,
    activityCompletionPercent,
    materialsDistributed: Math.max(activityMaterials, recordMaterials),
    verifiedMaterialsDistributed: verifiedMaterials,
    recordedContributions,
    verifiedContributions,
    estimatedReach,
  };
}

/** Resolves localized campaign fields preferring the active locale cleanly. */
export function resolveCampaignTranslation(
  campaign: Pick<CampaignRecord, 'translations'>,
  locale: Locale,
): CampaignTranslation | null {
  return campaign.translations[locale] ?? campaign.translations.en ?? campaign.translations.ne ?? null;
}

const PUBLIC_STATUSES = new Set(['upcoming', 'active', 'completed']);
const STATUS_SORT_WEIGHT: Record<string, number> = {
  active: 0,
  upcoming: 1,
  completed: 2,
  draft: 3,
  cancelled: 4,
};

/** Filters draft/cancelled campaigns out of public listings, searches, and paginates safely. */
export function queryPublicCampaigns(
  records: readonly CampaignRecord[],
  params: CampaignQueryParams,
  locale: Locale,
  source: 'supabase' | 'preview' = 'preview',
): PaginatedResult<CampaignRecord> {
  const searchTerm = (params.search ?? '').trim().toLowerCase();
  const provinceFilter = (params.province ?? '').trim().toLowerCase();

  const filtered = records.filter((campaign) => {
    if (!PUBLIC_STATUSES.has(campaign.status)) {
      return false;
    }
    if (params.status && campaign.status !== params.status) {
      return false;
    }
    if (params.categorySlug && campaign.categorySlug !== params.categorySlug) {
      return false;
    }
    if (provinceFilter && campaign.locationProvince.toLowerCase() !== provinceFilter) {
      return false;
    }
    if (searchTerm) {
      const en = campaign.translations.en;
      const ne = campaign.translations.ne;
      const activeT = resolveCampaignTranslation(campaign, locale);
      const haystack = [
        activeT?.title ?? '',
        activeT?.description ?? '',
        en?.title ?? '',
        ne?.title ?? '',
        campaign.locationProvince,
        campaign.locationDistrict ?? '',
        campaign.organizationName ?? '',
      ]
        .join(' ')
        .toLowerCase();
      if (!haystack.includes(searchTerm)) {
        return false;
      }
    }
    return true;
  });

  const sorted = [...filtered].sort((a, b) => {
    const statusDiff = (STATUS_SORT_WEIGHT[a.status] ?? 9) - (STATUS_SORT_WEIGHT[b.status] ?? 9);
    if (statusDiff !== 0) {
      return statusDiff;
    }
    return b.startDate.localeCompare(a.startDate);
  });

  return paginateItems(sorted, params.page ?? 1, params.pageSize ?? 6, source);
}

/** Aggregates real platform totals, category breakdowns, provinces, and historical comparisons. */
export function aggregatePlatformImpactDashboard(
  campaigns: readonly CampaignRecord[],
  source: 'supabase' | 'preview' = 'preview',
): PlatformImpactDashboardData {
  const publicCampaigns = campaigns.filter((c) => PUBLIC_STATUSES.has(c.status));

  const totals = {
    publicCampaigns: publicCampaigns.length,
    activeCampaigns: publicCampaigns.filter((c) => c.status === 'active').length,
    completedCampaigns: publicCampaigns.filter((c) => c.status === 'completed').length,
    upcomingCampaigns: publicCampaigns.filter((c) => c.status === 'upcoming').length,
    registeredParticipants: 0,
    verifiedParticipants: 0,
    totalActivities: 0,
    completedActivities: 0,
    materialsDistributed: 0,
    verifiedMaterialsDistributed: 0,
    recordedContributions: 0,
    estimatedReach: 0,
  };

  const categoryMap = new Map<string, CategoryImpactBreakdown>();
  for (const cat of AWARENESS_CATEGORIES) {
    categoryMap.set(cat.slug, {
      categoryId: cat.id,
      categorySlug: cat.slug,
      campaignCount: 0,
      registeredParticipants: 0,
      completedActivities: 0,
      materialsDistributed: 0,
      verifiedAttendance: 0,
      estimatedReach: 0,
    });
  }

  const provinceMap = new Map<string, LocationImpactBreakdown>();

  for (const campaign of publicCampaigns) {
    const s = campaign.impactSummary;
    totals.registeredParticipants += s.registeredParticipants;
    totals.verifiedParticipants += s.verifiedParticipants;
    totals.totalActivities += s.totalActivities;
    totals.completedActivities += s.completedActivities;
    totals.materialsDistributed += s.materialsDistributed;
    totals.verifiedMaterialsDistributed += s.verifiedMaterialsDistributed;
    totals.recordedContributions += s.recordedContributions;
    totals.estimatedReach += s.estimatedReach;

    const catRow = categoryMap.get(campaign.categorySlug);
    if (catRow) {
      catRow.campaignCount += 1;
      catRow.registeredParticipants += s.registeredParticipants;
      catRow.completedActivities += s.completedActivities;
      catRow.materialsDistributed += s.materialsDistributed;
      catRow.verifiedAttendance += s.verifiedParticipants;
      catRow.estimatedReach += s.estimatedReach;
    }

    const provinceKey = campaign.locationProvince || 'Online / Nationwide';
    const existingProvince = provinceMap.get(provinceKey) ?? {
      province: provinceKey,
      campaignCount: 0,
      registeredParticipants: 0,
      completedActivities: 0,
      verifiedAttendance: 0,
    };
    existingProvince.campaignCount += 1;
    existingProvince.registeredParticipants += s.registeredParticipants;
    existingProvince.completedActivities += s.completedActivities;
    existingProvince.verifiedAttendance += s.verifiedParticipants;
    provinceMap.set(provinceKey, existingProvince);
  }

  const byCategory = Array.from(categoryMap.values());
  const byProvince = Array.from(provinceMap.values()).sort(
    (a, b) => b.registeredParticipants - a.registeredParticipants || b.campaignCount - a.campaignCount,
  );

  const comparisons = [...publicCampaigns]
    .sort((a, b) => b.startDate.localeCompare(a.startDate))
    .map((campaign) => ({
      id: campaign.id,
      slug: campaign.slug,
      title: {
        en: campaign.translations.en?.title ?? campaign.slug,
        ne: campaign.translations.ne?.title ?? campaign.translations.en?.title ?? campaign.slug,
      },
      categoryId: campaign.categoryId,
      status: campaign.status,
      province: campaign.locationProvince,
      startDate: campaign.startDate,
      endDate: campaign.endDate,
      summary: campaign.impactSummary,
    }));

  return {
    source,
    totals,
    byCategory,
    byProvince,
    comparisons,
  };
}
