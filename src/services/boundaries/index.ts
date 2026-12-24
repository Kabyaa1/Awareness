import type {
  AnonymousReport,
  AwarenessArticle,
  AwarenessCampaign,
  CommunityDiscussion,
  EducationalPoster,
  Permission,
  RoleDefinition,
  UserProfile,
  UserRole,
} from '../../types/domain';

/** Standard error thrown when a future-phase service contract is invoked prematurely. */
export class ServiceNotImplementedError extends Error {
  public readonly serviceName: string;
  public readonly phase: number;

  constructor(serviceName: string, phase: number) {
    super(`${serviceName} is scheduled for implementation in Phase ${phase}.`);
    this.name = 'ServiceNotImplementedError';
    this.serviceName = serviceName;
    this.phase = phase;
  }
}

/** Contract boundary for managing authenticated citizen and staff user profiles. */
export interface ProfileService {
  getCurrentProfile(): Promise<UserProfile | null>;
  updatePreferredLocale(userId: string, locale: 'en' | 'ne'): Promise<UserProfile>;
}

/** Contract boundary for inspecting role definitions and verifying permissions. */
export interface AuthorizationService {
  getRoleDefinition(role: UserRole): RoleDefinition;
  hasPermission(role: UserRole, permission: Permission): boolean;
}

/** Contract boundary for future bilingual awareness articles. */
export interface ArticleService {
  listPublished(limit?: number): Promise<AwarenessArticle[]>;
  getBySlug(slug: string): Promise<AwarenessArticle | null>;
}

/** Contract boundary for future educational poster assets. */
export interface PosterService {
  listAll(): Promise<EducationalPoster[]>;
  getDownloadUrl(storagePath: string): Promise<string>;
}

/** Contract boundary for future moderated community discussions. */
export interface DiscussionService {
  listTopics(): Promise<CommunityDiscussion[]>;
}

/** Contract boundary for future privacy-preserving anonymous reports. */
export interface AnonymousReportService {
  submit(payload: Omit<AnonymousReport, 'id' | 'referenceCode' | 'status' | 'submittedAt'>): Promise<Pick<AnonymousReport, 'referenceCode' | 'status'>>;
}

/** Contract boundary for future regional awareness campaigns. */
export interface CampaignService {
  listActive(): Promise<AwarenessCampaign[]>;
}

/** Contract boundary for future Supabase Storage public and signed media buckets. */
export interface StorageService {
  getPublicUrl(bucket: string, path: string): string | null;
}

/** Shared registry collecting all declared service boundaries without inventing database queries. */
export const serviceRegistry = {
  phase: 1,
  modules: [
    'ProfileService',
    'AuthorizationService',
    'ArticleService',
    'PosterService',
    'DiscussionService',
    'AnonymousReportService',
    'CampaignService',
    'StorageService',
  ] as const,
};
