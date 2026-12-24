import type { CategoryId } from '../config/categories';
import type { BilingualText } from './domain';
import type { Locale } from './env';

/** Five supported campaign lifecycle states. */
export type CampaignStatus =
  | 'draft'
  | 'upcoming'
  | 'active'
  | 'completed'
  | 'cancelled';

/** Citizen participation states tracked per user and campaign without duplicates. */
export type CampaignParticipationStatus = 'registered' | 'withdrawn';

/** Explicit evidence tiers preventing reach estimates from masquerading as verified results. */
export type ImpactMetricTier =
  | 'estimated_reach'
  | 'actual_recorded'
  | 'independently_verified';

/** Measurable impact categories supported by the platform. */
export type ImpactMetricType =
  | 'materials_distributed'
  | 'verified_attendance'
  | 'organizational_contribution'
  | 'estimated_reach'
  | 'activity_milestone';

/** Verification state controlled strictly by administrators. */
export type ImpactVerificationStatus = 'pending' | 'verified' | 'rejected';

/** Localized campaign narrative fields. */
export interface CampaignTranslation {
  locale: Locale;
  title: string;
  description: string;
  objectives: string[];
  participationInfo: string;
  coverImageAlt: string;
}

/** Supporting educational article or poster linked to a campaign. */
export interface CampaignResourceLink {
  id: string;
  resourceType: 'article' | 'poster';
  slug: string;
  title: BilingualText;
}

/** Scheduled or completed activity attached to a campaign. */
export interface CampaignActivityRecord {
  id: string;
  campaignId: string;
  title: BilingualText;
  description: BilingualText;
  activityDate: string;
  locationText: string;
  isCompleted: boolean;
  materialsDistributedCount: number;
  verifiedAttendanceCount: number;
}

/** Published progress update on a campaign timeline. */
export interface CampaignUpdateRecord {
  id: string;
  campaignId: string;
  title: BilingualText;
  body: BilingualText;
  publishedAt: string;
}

/** Logged impact measurement record explicitly tagged with evidence tier and verification state. */
export interface CampaignImpactRecord {
  id: string;
  campaignId: string;
  metricType: ImpactMetricType;
  evidenceTier: ImpactMetricTier;
  numericValue: number;
  unitLabel: BilingualText;
  sourceSummary: string;
  verificationStatus: ImpactVerificationStatus;
  recordedAt: string;
}

/** Aggregated server-derived impact metrics per campaign (never derived from page views). */
export interface CampaignImpactSummary {
  registeredParticipants: number;
  verifiedParticipants: number;
  totalActivities: number;
  completedActivities: number;
  activityCompletionPercent: number | null;
  materialsDistributed: number;
  verifiedMaterialsDistributed: number;
  recordedContributions: number;
  verifiedContributions: number;
  estimatedReach: number;
}

/** Complete public or manageable campaign model. */
export interface CampaignRecord {
  id: string;
  slug: string;
  categoryId: CategoryId;
  categorySlug: string;
  organizationId: string | null;
  organizationName: string | null;
  createdBy: string;
  coverImagePath: string | null;
  startDate: string;
  endDate: string;
  locationProvince: string;
  locationDistrict: string | null;
  locationSummary: string | null;
  isOnline: boolean;
  status: CampaignStatus;
  participationRequiresVerification: boolean;
  maxParticipants: number | null;
  publishedAt: string | null;
  createdAt: string;
  translations: Partial<Record<Locale, CampaignTranslation>>;
  resources: CampaignResourceLink[];
  activities: CampaignActivityRecord[];
  updates: CampaignUpdateRecord[];
  impactRecords: CampaignImpactRecord[];
  impactSummary: CampaignImpactSummary;
  isPreviewSample?: boolean;
}

/** Private participation record visible strictly to the registered citizen or authorized organizer/admin. */
export interface CampaignParticipationRecord {
  id: string;
  campaignId: string;
  campaignSlug: string;
  campaignTitle: BilingualText;
  campaignStatus: CampaignStatus;
  categorySlug: string;
  locationProvince: string;
  userId: string;
  status: CampaignParticipationStatus;
  attendanceVerified: boolean;
  verifiedAt: string | null;
  joinedAt: string;
  withdrawnAt: string | null;
  notes: string | null;
}

/** Filter parameters for public paginated campaign directories. */
export interface CampaignQueryParams {
  status?: 'upcoming' | 'active' | 'completed';
  categorySlug?: string;
  province?: string;
  search?: string;
  page?: number;
  pageSize?: number;
}

/** Category-level impact rollup for the Impact Dashboard. */
export interface CategoryImpactBreakdown {
  categoryId: CategoryId;
  categorySlug: string;
  campaignCount: number;
  registeredParticipants: number;
  completedActivities: number;
  materialsDistributed: number;
  verifiedAttendance: number;
  estimatedReach: number;
}

/** Province/location rollup for the Impact Dashboard. */
export interface LocationImpactBreakdown {
  province: string;
  campaignCount: number;
  registeredParticipants: number;
  completedActivities: number;
  verifiedAttendance: number;
}

/** Platform-wide campaign impact dashboard aggregate derived strictly from recorded records. */
export interface PlatformImpactDashboardData {
  source: 'supabase' | 'preview';
  totals: {
    publicCampaigns: number;
    activeCampaigns: number;
    completedCampaigns: number;
    upcomingCampaigns: number;
    registeredParticipants: number;
    verifiedParticipants: number;
    totalActivities: number;
    completedActivities: number;
    materialsDistributed: number;
    verifiedMaterialsDistributed: number;
    recordedContributions: number;
    estimatedReach: number;
  };
  byCategory: CategoryImpactBreakdown[];
  byProvince: LocationImpactBreakdown[];
  comparisons: Array<{
    id: string;
    slug: string;
    title: BilingualText;
    categoryId: CategoryId;
    status: CampaignStatus;
    province: string;
    startDate: string;
    endDate: string;
    summary: CampaignImpactSummary;
  }>;
}

/** Input payload for creating or updating a campaign in the management workspace. */
export interface CampaignFormInput {
  slug: string;
  categorySlug: string;
  status: CampaignStatus;
  startDate: string;
  endDate: string;
  locationProvince: string;
  locationDistrict: string;
  locationSummary: string;
  isOnline: boolean;
  participationRequiresVerification: boolean;
  maxParticipants: string;
  coverImagePath: string;
  titleEn: string;
  titleNe: string;
  descriptionEn: string;
  descriptionNe: string;
  objectivesEn: string;
  objectivesNe: string;
  participationInfoEn: string;
  participationInfoNe: string;
  coverImageAltEn: string;
  coverImageAltNe: string;
}
