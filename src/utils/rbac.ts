import type {
  AuthErrorCode,
  OrganizationSubmissionInput,
  PlatformRole,
} from '../types/auth';
import { validateEmail, validateMaxLength, validateRequired } from './validation.ts';

/** Canonical ordered list of the six authenticated platform roles. */
export const PLATFORM_ROLES: readonly PlatformRole[] = [
  'super_admin',
  'administrator',
  'content_creator',
  'moderator',
  'verified_organization',
  'registered_citizen',
];

/** Declarative capability flags governing navigation and UI guard checks per role. */
export interface RolePermissionSet {
  canAccessDashboard: boolean;
  canAccessAdminConsole: boolean;
  canEditOwnProfile: boolean;
  canManageContent: boolean;
  canManageCategoriesAndTags: boolean;
  canManageCampaigns: boolean;
  canVerifyCampaignImpact: boolean;
  canModerate: boolean;
  canManageVerifications: boolean;
  canManageReports: boolean;
  canManageUsers: boolean;
  canSuspendUsers: boolean;
  canManageChildProtectionClearance: boolean;
  canViewAuditLogs: boolean;
  canManageSettings: boolean;
  canManageSuperAdmins: boolean;
  canSubmitOrganizationRequest: boolean;
}

/** Server-mirrored permission matrix for the six authenticated platform roles. */
export const ROLE_PERMISSIONS: Record<PlatformRole, RolePermissionSet> = {
  super_admin: {
    canAccessDashboard: true,
    canAccessAdminConsole: true,
    canEditOwnProfile: true,
    canManageContent: true,
    canManageCategoriesAndTags: true,
    canManageCampaigns: true,
    canVerifyCampaignImpact: true,
    canModerate: true,
    canManageVerifications: true,
    canManageReports: true,
    canManageUsers: true,
    canSuspendUsers: true,
    canManageChildProtectionClearance: true,
    canViewAuditLogs: true,
    canManageSettings: true,
    canManageSuperAdmins: true,
    canSubmitOrganizationRequest: false,
  },
  administrator: {
    canAccessDashboard: true,
    canAccessAdminConsole: true,
    canEditOwnProfile: true,
    canManageContent: true,
    canManageCategoriesAndTags: true,
    canManageCampaigns: true,
    canVerifyCampaignImpact: true,
    canModerate: true,
    canManageVerifications: true,
    canManageReports: true,
    canManageUsers: true,
    canSuspendUsers: true,
    canManageChildProtectionClearance: false,
    canViewAuditLogs: true,
    canManageSettings: false,
    canManageSuperAdmins: false,
    canSubmitOrganizationRequest: false,
  },
  content_creator: {
    canAccessDashboard: true,
    canAccessAdminConsole: false,
    canEditOwnProfile: true,
    canManageContent: true,
    canManageCategoriesAndTags: true,
    canManageCampaigns: true,
    canVerifyCampaignImpact: false,
    canModerate: false,
    canManageVerifications: false,
    canManageReports: false,
    canManageUsers: false,
    canSuspendUsers: false,
    canManageChildProtectionClearance: false,
    canViewAuditLogs: false,
    canManageSettings: false,
    canManageSuperAdmins: false,
    canSubmitOrganizationRequest: false,
  },
  moderator: {
    canAccessDashboard: true,
    canAccessAdminConsole: false,
    canEditOwnProfile: true,
    canManageContent: false,
    canManageCategoriesAndTags: false,
    canManageCampaigns: false,
    canVerifyCampaignImpact: false,
    canModerate: true,
    canManageVerifications: false,
    canManageReports: false,
    canManageUsers: false,
    canSuspendUsers: false,
    canManageChildProtectionClearance: false,
    canViewAuditLogs: false,
    canManageSettings: false,
    canManageSuperAdmins: false,
    canSubmitOrganizationRequest: false,
  },
  verified_organization: {
    canAccessDashboard: true,
    canAccessAdminConsole: false,
    canEditOwnProfile: true,
    canManageContent: false,
    canManageCategoriesAndTags: false,
    canManageCampaigns: true,
    canVerifyCampaignImpact: false,
    canModerate: false,
    canManageVerifications: false,
    canManageReports: false,
    canManageUsers: false,
    canSuspendUsers: false,
    canManageChildProtectionClearance: false,
    canViewAuditLogs: false,
    canManageSettings: false,
    canManageSuperAdmins: false,
    canSubmitOrganizationRequest: true,
  },
  registered_citizen: {
    canAccessDashboard: true,
    canAccessAdminConsole: false,
    canEditOwnProfile: true,
    canManageContent: false,
    canManageCategoriesAndTags: false,
    canManageCampaigns: false,
    canVerifyCampaignImpact: false,
    canModerate: false,
    canManageVerifications: false,
    canManageReports: false,
    canManageUsers: false,
    canSuspendUsers: false,
    canManageChildProtectionClearance: false,
    canViewAuditLogs: false,
    canManageSettings: false,
    canManageSuperAdmins: false,
    canSubmitOrganizationRequest: true,
  },
};

/** Checks whether an authenticated role belongs to the required allowlist. */
export function hasRole(
  role: PlatformRole | null | undefined,
  allowed: readonly PlatformRole[],
): boolean {
  if (!role) {
    return false;
  }
  return allowed.includes(role);
}

/** Checks whether an authenticated role possesses a named capability flag. */
export function hasPermission(
  role: PlatformRole | null | undefined,
  permission: keyof RolePermissionSet,
): boolean {
  if (!role) {
    return false;
  }
  return ROLE_PERMISSIONS[role][permission];
}

/** Verifies whether an actor may confirm participant attendance for a specific campaign. */
export function canVerifyCampaignAttendance(
  role: PlatformRole | null | undefined,
  isCreatorOrOrganizer: boolean,
): boolean {
  if (!role) {
    return false;
  }
  if (role === 'super_admin' || role === 'administrator') {
    return true;
  }
  return (role === 'content_creator' || role === 'verified_organization') && isCreatorOrOrganizer;
}

/** Returns the safe role-specific post-login destination path. */
export function getPostLoginRedirect(role: PlatformRole | null | undefined): string {
  switch (role) {
    case 'super_admin':
    case 'administrator':
      return '/admin';
    case 'content_creator':
      return '/creator';
    case 'moderator':
      return '/moderation';
    case 'verified_organization':
      return '/organization';
    case 'registered_citizen':
    default:
      return '/dashboard';
  }
}

/** Prevents self-modification and blocks non-super-admins from altering admin or super_admin roles. */
export function canModifyUserRole(
  actorRole: PlatformRole | null | undefined,
  targetCurrentRole: PlatformRole,
  nextRole: PlatformRole,
  isSelf: boolean,
): boolean {
  if (isSelf || !actorRole) {
    return false;
  }
  if (actorRole !== 'administrator' && actorRole !== 'super_admin') {
    return false;
  }
  if (actorRole === 'super_admin') {
    return true;
  }
  const privilegedTargets: readonly PlatformRole[] = ['super_admin', 'administrator'];
  if (privilegedTargets.includes(targetCurrentRole) || privilegedTargets.includes(nextRole)) {
    return false;
  }
  return true;
}

/** Prevents self-suspension and enforces that only Super Admins can suspend/reactivate administrators. */
export function canModifyAccountStatus(
  actorRole: PlatformRole | null | undefined,
  targetCurrentRole: PlatformRole,
  isSelf: boolean,
): boolean {
  if (isSelf || !actorRole) {
    return false;
  }
  if (actorRole === 'super_admin') {
    return true;
  }
  if (actorRole !== 'administrator') {
    return false;
  }
  return targetCurrentRole !== 'super_admin' && targetCurrentRole !== 'administrator';
}

/** Enforces that only Super Admins may grant or revoke specialized child-protection report clearance. */
export function canGrantChildProtectionClearance(
  actorRole: PlatformRole | null | undefined,
): boolean {
  return actorRole === 'super_admin';
}

/** Enforces strict isolation of private anonymous reports and specialized child-protection cases. */
export function canViewReportCategory(
  role: PlatformRole | null | undefined,
  canHandleChildProtection: boolean | undefined,
  categorySlug: string,
): boolean {
  if (!role) {
    return false;
  }
  if (role === 'super_admin') {
    return true;
  }
  if (categorySlug === 'child_protection') {
    return Boolean(canHandleChildProtection) && (role === 'administrator' || role === 'moderator');
  }
  return role === 'administrator';
}

/** Validates internal redirect targets strictly blocking external URLs, control chars, and protocol-relative paths. */
export function sanitizeRedirectPath(
  raw: string | null | undefined,
  fallback = '/dashboard',
): string {
  if (!raw) {
    return fallback;
  }
  const trimmed = raw.trim();
  if (/[\u0000-\u001F\u007F]/.test(trimmed)) {
    return fallback;
  }
  if (!trimmed.startsWith('/') || trimmed.startsWith('//') || trimmed.includes('\\')) {
    return fallback;
  }
  if (/^[a-zA-Z][a-zA-Z0-9+.-]*:/.test(trimmed)) {
    return fallback;
  }
  return trimmed;
}

/** Validates password strength requiring at least 8 characters with letters and numbers. */
export function validatePassword(value: string): { valid: boolean; error?: string } {
  if (!value) {
    return { valid: false, error: 'required' };
  }
  if (value.length < 8) {
    return { valid: false, error: 'passwordTooShort' };
  }
  if (value.length > 128) {
    return { valid: false, error: 'passwordTooLong' };
  }
  if (!/[A-Za-z]/.test(value) || !/[0-9]/.test(value)) {
    return { valid: false, error: 'passwordNeedsMix' };
  }
  return { valid: true };
}

/** Accepts empty optional avatar URLs or safe root-relative / HTTPS image URLs only. */
export function validateAvatarUrl(raw: string): { valid: boolean; error?: string } {
  const trimmed = raw.trim();
  if (!trimmed) {
    return { valid: true };
  }
  if (trimmed.startsWith('/') && !trimmed.startsWith('//')) {
    return { valid: true };
  }
  try {
    const parsed = new URL(trimmed);
    return parsed.protocol === 'https:'
      ? { valid: true }
      : { valid: false, error: 'invalidHttpsUrl' };
  } catch {
    return { valid: false, error: 'invalidHttpsUrl' };
  }
}

/** Validates organization verification request fields strictly before submission. */
export function validateOrganizationInput(
  input: OrganizationSubmissionInput,
): Record<string, string> {
  const errors: Record<string, string> = {};

  const nameCheck = validateRequired(input.name, 2);
  if (!nameCheck.valid) {
    errors.name = nameCheck.error ?? 'required';
  }
  const regCheck = validateRequired(input.registrationNumber, 2);
  if (!regCheck.valid) {
    errors.registrationNumber = regCheck.error ?? 'required';
  }
  const provinceCheck = validateRequired(input.province, 2);
  if (!provinceCheck.valid) {
    errors.province = provinceCheck.error ?? 'required';
  }
  const districtCheck = validateRequired(input.district, 2);
  if (!districtCheck.valid) {
    errors.district = districtCheck.error ?? 'required';
  }
  const emailCheck = validateEmail(input.contactEmail);
  if (!emailCheck.valid) {
    errors.contactEmail = emailCheck.error ?? 'invalidEmail';
  }
  if (input.websiteUrl.trim()) {
    try {
      const parsed = new URL(input.websiteUrl.trim());
      if (parsed.protocol !== 'https:') {
        errors.websiteUrl = 'invalidHttpsUrl';
      }
    } catch {
      errors.websiteUrl = 'invalidHttpsUrl';
    }
  }
  const missionCheck = validateRequired(input.missionSummary, 10);
  if (!missionCheck.valid) {
    errors.missionSummary = missionCheck.error ?? 'tooShort';
  } else if (!validateMaxLength(input.missionSummary, 1000).valid) {
    errors.missionSummary = 'tooLong';
  }

  return errors;
}

/** Maps raw backend authentication errors to safe, non-enumerating localized error codes. */
export function mapAuthErrorCode(rawMessage: string | undefined): AuthErrorCode {
  if (!rawMessage) {
    return 'unknownError';
  }
  const lower = rawMessage.toLowerCase();
  if (lower.includes('invalid login') || lower.includes('invalid credentials')) {
    return 'invalidCredentials';
  }
  if (lower.includes('email not confirmed')) {
    return 'emailNotConfirmed';
  }
  if (lower.includes('already registered') || lower.includes('already exists')) {
    return 'emailAlreadyUsed';
  }
  if (lower.includes('password') && (lower.includes('weak') || lower.includes('short') || lower.includes('characters'))) {
    return 'weakPassword';
  }
  if (lower.includes('rate limit') || lower.includes('too many requests')) {
    return 'rateLimited';
  }
  if (lower.includes('network') || lower.includes('fetch')) {
    return 'networkError';
  }
  if (lower.includes('not authenticated') || lower.includes('jwt')) {
    return 'unauthorized';
  }
  if (lower.includes('permission') || lower.includes('insufficient')) {
    return 'forbidden';
  }
  return 'unknownError';
}

/** Computes concise uppercase initials for avatar fallbacks. */
export function getUserInitials(name: string): string {
  const parts = name
    .trim()
    .split(/\s+/)
    .filter(Boolean);
  if (parts.length === 0) {
    return 'U';
  }
  if (parts.length === 1) {
    return parts[0].slice(0, 2).toUpperCase();
  }
  return `${parts[0][0]}${parts[parts.length - 1][0]}`.toUpperCase();
}
