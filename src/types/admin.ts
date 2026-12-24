import type { AccountStatus, OrganizationProfileRecord, PlatformRole } from './auth';
import type { ArticleContentBlock, ContentTag, PublicationStatus } from './content';
import type { Locale } from './env';

/** Translation completion badge state for bilingual CMS records. */
export type BilingualTranslationStatus =
  | 'complete'
  | 'en_only'
  | 'ne_only'
  | 'incomplete';

/** Summary evaluation of English & Nepali translation readiness. */
export interface TranslationCompletionSummary {
  status: BilingualTranslationStatus;
  hasEn: boolean;
  hasNe: boolean;
  completionPercent: 0 | 50 | 100;
}

/** Non-PII per-category content and civic engagement totals. */
export interface CategoryEngagementRow {
  categorySlug: string;
  publishedArticles: number;
  publishedPosters: number;
  discussions: number;
  campaigns: number;
  participations: number;
}

/** Strictly aggregated anonymous report counts grouped by report category (zero case narratives or PII). */
export interface ReportCategoryCountRow {
  categorySlug: string;
  total: number;
  openCount: number;
  resolvedCount: number;
}

/** Safe public-facing subset of platform_settings flags readable by visitors and citizens. */
export interface PublicPlatformSettings {
  allowRegistrations: boolean;
  allowCommunityDiscussions: boolean;
  showImpactEstimatedReach: boolean;
  maintenanceBannerEnabled: boolean;
  platformNoticeEn: string;
  platformNoticeNe: string;
}

/** Server-aggregated KPI counts displayed on the unified Administrative Dashboard. */
export interface AdminOverviewMetrics {
  totalUsers: number;
  suspendedUsers: number;
  pendingVerifications: number;
  verifiedOrganizations: number;
  organizationsParticipatingInCampaigns: number;
  publishedArticles: number;
  draftArticles: number;
  publishedPosters: number;
  totalDiscussions: number;
  publishedDiscussions: number;
  activeCampaigns: number;
  totalCampaignParticipations: number;
  verifiedCampaignParticipants: number;
  pendingImpactVerifications: number;
  openDiscussionReports: number;
  totalAnonymousReports: number;
  openAnonymousReports: number;
  resolvedAnonymousReports: number;
  anonymousReportsByCategory: ReportCategoryCountRow[];
  categoryEngagement: CategoryEngagementRow[];
  source: 'supabase' | 'preview';
}

/** Extended organization governance record including suspension metadata. */
export interface AdminOrganizationRecord extends OrganizationProfileRecord {
  isSuspended: boolean;
  suspendedAt: string | null;
  suspensionReason: string | null;
}

/** Structured CMS input for creating or updating bilingual awareness articles. */
export interface CmsArticleFormInput {
  id?: string;
  slug: string;
  categorySlug: string;
  tagSlugs: string[];
  authorName: string;
  authorRoleEn: string;
  authorRoleNe: string;
  isFeatured: boolean;
  coverImagePath: string;
  coverImageAltEn: string;
  coverImageAltNe: string;
  status: PublicationStatus;
  scheduledPublishAt: string;
  titleEn: string;
  summaryEn: string;
  bodyEnText: string;
  titleNe: string;
  summaryNe: string;
  bodyNeText: string;
}

/** Managed CMS article row extending public content fields with scheduling and translation completeness. */
export interface ManagedCmsArticleRecord {
  id: string;
  slug: string;
  categorySlug: string;
  tagSlugs: string[];
  authorName: string;
  authorRoleEn: string;
  authorRoleNe: string;
  isFeatured: boolean;
  coverImagePath: string | null;
  coverImageAltEn: string | null;
  coverImageAltNe: string | null;
  status: PublicationStatus;
  publishedAt: string | null;
  scheduledPublishAt: string | null;
  updatedAt: string;
  translations: Partial<
    Record<
      Locale,
      {
        title: string;
        summary: string;
        blocks: ArticleContentBlock[];
        readingTimeMinutes: number;
      }
    >
  >;
  translationSummary: TranslationCompletionSummary;
  isInitialSample?: boolean;
}

/** Structured CMS input for creating or updating bilingual educational posters. */
export interface CmsPosterFormInput {
  id?: string;
  slug: string;
  categorySlug: string;
  tagSlugs: string[];
  titleEn: string;
  titleNe: string;
  descriptionEn: string;
  descriptionNe: string;
  altTextEn: string;
  altTextNe: string;
  imagePath: string;
  thumbnailPath: string;
  mimeType: 'image/jpeg' | 'image/png' | 'image/webp' | 'application/pdf';
  fileSizeBytes: number;
  aspectRatio: string;
  localeCode: 'en' | 'ne' | 'bilingual';
  allowPublicDownload: boolean;
  status: PublicationStatus;
  scheduledPublishAt: string;
}

/** Managed CMS poster row with explicit translation readiness metrics. */
export interface ManagedCmsPosterRecord {
  id: string;
  slug: string;
  categorySlug: string;
  tagSlugs: string[];
  titleEn: string;
  titleNe: string;
  descriptionEn: string;
  descriptionNe: string;
  altTextEn: string;
  altTextNe: string;
  imagePath: string;
  thumbnailPath: string;
  mimeType: 'image/jpeg' | 'image/png' | 'image/webp' | 'application/pdf';
  fileSizeBytes: number;
  aspectRatio: string;
  localeCode: 'en' | 'ne' | 'bilingual';
  allowPublicDownload: boolean;
  status: PublicationStatus;
  publishedAt: string | null;
  scheduledPublishAt: string | null;
  updatedAt: string;
  translationSummary: TranslationCompletionSummary;
}

/** Managed awareness category metadata editable by administrators. */
export interface ManagedCategoryRecord {
  id: string;
  slug: string;
  titleEn: string;
  titleNe: string;
  descriptionEn: string;
  descriptionNe: string;
  sortOrder: number;
  isActive: boolean;
}

/** Input payload for creating or updating bilingual CMS tags. */
export interface CmsTagInput {
  id?: string;
  slug: string;
  labelEn: string;
  labelNe: string;
}

/** Read-only moderation history row hydrated from moderation_actions. */
export interface ModerationHistoryRecord {
  id: string;
  actorId: string | null;
  actorName: string;
  targetType: 'discussion' | 'comment' | 'report';
  targetId: string;
  action: string;
  notes: string | null;
  createdAt: string;
}

/** Read-only immutable audit log entry hydrated from admin_audit_logs. */
export interface AdminAuditLogRecord {
  id: string;
  actorId: string | null;
  actorName: string;
  actorRole: PlatformRole | null;
  action: string;
  targetTable: string;
  targetId: string;
  summary: string;
  metadata: Record<string, unknown>;
  createdAt: string;
}

/** Allowlisted non-secret platform configuration keys controlled by Super Admins. */
export type PlatformSettingKey =
  | 'allow_registrations'
  | 'allow_community_discussions'
  | 'require_discussion_moderation'
  | 'show_impact_estimated_reach'
  | 'maintenance_banner_enabled'
  | 'platform_notice_en'
  | 'platform_notice_ne';

/** Super-Admin configuration setting row. */
export interface PlatformSettingRecord {
  key: PlatformSettingKey;
  value: boolean | string;
  isPublic: boolean;
  updatedAt: string;
}

/** Filter parameters for paginated admin user listings. */
export interface AdminUserQueryParams {
  search?: string;
  roleFilter?: PlatformRole | '';
  statusFilter?: AccountStatus | '';
  page?: number;
  pageSize?: number;
}

/** Filter parameters for paginated immutable audit log listings. */
export interface AdminAuditQueryParams {
  search?: string;
  actionFilter?: string;
  page?: number;
  pageSize?: number;
}

export type { ContentTag };
