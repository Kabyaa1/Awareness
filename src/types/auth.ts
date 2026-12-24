import type { Locale } from './env';

/** Six authenticated platform roles; general visitors browse publicly without an account. */
export type PlatformRole =
  | 'super_admin'
  | 'administrator'
  | 'content_creator'
  | 'moderator'
  | 'verified_organization'
  | 'registered_citizen';

/** Server-managed account lifecycle status values. */
export type AccountStatus =
  | 'active'
  | 'pending_verification'
  | 'suspended'
  | 'deactivated';

/** Organization verification review states (never auto-approved at registration). */
export type VerificationStatus =
  | 'pending'
  | 'under_review'
  | 'approved'
  | 'rejected';

/** Normalized error codes returned by authentication and RBAC service helpers. */
export type AuthErrorCode =
  | 'serviceUnavailable'
  | 'invalidCredentials'
  | 'emailNotConfirmed'
  | 'emailAlreadyUsed'
  | 'weakPassword'
  | 'rateLimited'
  | 'networkError'
  | 'unauthorized'
  | 'forbidden'
  | 'validationFailed'
  | 'unknownError';

/** Minimal authenticated user profile hydrated from Supabase user_profiles and role_assignments. */
export interface UserProfileRecord {
  id: string;
  email: string;
  displayName: string;
  preferredLocale: Locale;
  avatarPath: string | null;
  accountStatus: AccountStatus;
  emailVerified: boolean;
  role: PlatformRole;
  canHandleChildProtection?: boolean;
  createdAt: string;
  updatedAt: string;
}

/** Organization profile submitted by a registered owner for administrative verification. */
export interface OrganizationProfileRecord {
  id: string;
  ownerUserId: string;
  name: string;
  registrationNumber: string;
  province: string;
  district: string;
  contactEmail: string;
  websiteUrl: string | null;
  missionSummary: string;
  verificationStatus: VerificationStatus;
  verifiedAt: string | null;
  createdAt: string;
  updatedAt: string;
}

/** Individual organization verification request reviewed by administrators. */
export interface OrganizationVerificationRequestRecord {
  id: string;
  organizationId: string;
  organizationName: string;
  registrationNumber: string;
  province: string;
  district: string;
  contactEmail: string;
  websiteUrl: string | null;
  missionSummary: string;
  submittedBy: string;
  status: VerificationStatus;
  submittedNotes: string | null;
  reviewNotes: string | null;
  reviewedAt: string | null;
  createdAt: string;
}

/** Standard typed result envelope for authentication and RBAC operations. */
export interface AuthActionResult<T = void> {
  ok: boolean;
  data?: T;
  errorCode?: AuthErrorCode;
  message?: string;
}

/** Input payload for submitting or updating an organization verification request. */
export interface OrganizationSubmissionInput {
  name: string;
  registrationNumber: string;
  province: string;
  district: string;
  contactEmail: string;
  websiteUrl: string;
  missionSummary: string;
  submittedNotes: string;
}
