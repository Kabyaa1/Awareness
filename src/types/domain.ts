import type { Locale } from './env';

/** Localized text pair containing English and Nepali Devanagari values. */
export interface BilingualText {
  en: string;
  ne: string;
}

/** Shared asynchronous state representation for future data-loading hooks. */
export type AsyncStatus = 'idle' | 'loading' | 'success' | 'error';

/** Role identifiers reserved for future authorization policies. */
export type UserRole =
  | 'citizen'
  | 'contributor'
  | 'moderator'
  | 'editor'
  | 'administrator';

/** Fine-grained permission keys reserved for role-based access checks. */
export type Permission =
  | 'articles:read'
  | 'articles:write'
  | 'articles:publish'
  | 'posters:read'
  | 'posters:manage'
  | 'discussions:participate'
  | 'discussions:moderate'
  | 'reports:submit'
  | 'reports:review'
  | 'campaigns:read'
  | 'campaigns:manage';

/** Role-to-permission assignment descriptor for future RBAC boundaries. */
export interface RoleDefinition {
  role: UserRole;
  label: BilingualText;
  permissions: readonly Permission[];
}

/** Public-facing user profile contract for future Supabase auth integration. */
export interface UserProfile {
  id: string;
  displayName: string;
  preferredLocale: Locale;
  role: UserRole;
  province?: string;
  district?: string;
  avatarUrl?: string;
  createdAt: string;
  updatedAt: string;
}

/** Editorial awareness article contract for future publishing phases. */
export interface AwarenessArticle {
  id: string;
  slug: string;
  title: BilingualText;
  summary: BilingualText;
  bodyMarkdown: BilingualText;
  category: string;
  authorId: string;
  status: 'draft' | 'review' | 'published' | 'archived';
  publishedAt: string | null;
  createdAt: string;
  updatedAt: string;
}

/** Printable educational poster contract for future media repository phases. */
export interface EducationalPoster {
  id: string;
  title: BilingualText;
  description: BilingualText;
  category: string;
  storagePath: string;
  mimeType: string;
  aspectRatio: string;
  locale: Locale | 'bilingual';
  createdAt: string;
}

/** Community discussion thread contract for future civic dialogue phases. */
export interface CommunityDiscussion {
  id: string;
  topic: string;
  title: BilingualText;
  openingStatement: string;
  authorId: string;
  isLocked: boolean;
  replyCount: number;
  createdAt: string;
  updatedAt: string;
}

/** Anonymous report submission contract designed to omit personally identifying data. */
export interface AnonymousReport {
  id: string;
  referenceCode: string;
  category: string;
  province?: string;
  description: string;
  status: 'received' | 'triaged' | 'escalated' | 'closed';
  submittedAt: string;
}

/** Civic awareness campaign contract for future outreach coordination phases. */
export interface AwarenessCampaign {
  id: string;
  slug: string;
  title: BilingualText;
  objective: BilingualText;
  region: string;
  startsOn: string;
  endsOn: string | null;
  status: 'planned' | 'active' | 'completed';
}

/** Visual severity variants used by shared notification and alert components. */
export type NoticeVariant = 'info' | 'success' | 'warning' | 'error';

/** Runtime notification payload displayed in the global live region. */
export interface NotificationItem {
  id: string;
  variant: NoticeVariant;
  title: string;
  description?: string;
  durationMs?: number;
}

/** Metadata describing a planned platform module route rendered during Phase 1. */
export interface ModuleRouteSpec {
  id: 'articles' | 'posters' | 'discussions' | 'report' | 'campaigns';
  path: string;
  phaseNumber: number;
  indexLabel: string;
}
