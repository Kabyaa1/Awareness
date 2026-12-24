import { appEnv } from '../config/env';
import type {
  AuthActionResult,
  OrganizationProfileRecord,
  OrganizationSubmissionInput,
  OrganizationVerificationRequestRecord,
  PlatformRole,
  UserProfileRecord,
  VerificationStatus,
} from '../types/auth';
import type { Locale } from '../types/env';
import { getSupabaseClient } from './supabase/client';
import { mapAuthErrorCode } from '../utils/rbac';

/** Builds an absolute callback URL for email confirmation or password recovery redirects. */
function buildRedirectUrl(path: string): string {
  const base = appEnv.config.appUrl ?? (typeof window !== 'undefined' ? window.location.origin : '');
  const cleanBase = base.replace(/\/+$/, '');
  return `${cleanBase}${path}`;
}

/** Registers a new citizen account through Supabase Auth without trusting client-supplied roles. */
export async function signUpWithEmail(params: {
  email: string;
  password: string;
  fullName: string;
  preferredLocale: Locale;
  requestingOrganization?: boolean;
}): Promise<AuthActionResult<{ requiresEmailConfirmation: boolean }>> {
  const client = getSupabaseClient();
  if (!client) {
    return { ok: false, errorCode: 'serviceUnavailable' };
  }
  try {
    const { data, error } = await client.auth.signUp({
      email: params.email.trim(),
      password: params.password,
      options: {
        emailRedirectTo: buildRedirectUrl('/verify-email'),
        data: {
          full_name: params.fullName.trim(),
          preferred_locale: params.preferredLocale,
          // Never pass a role here; database triggers assign registered_citizen strictly.
          requested_org_onboarding: Boolean(params.requestingOrganization),
        },
      },
    });
    if (error) {
      return { ok: false, errorCode: mapAuthErrorCode(error.message) };
    }
    const requiresEmailConfirmation = Boolean(data.user && !data.session);
    return { ok: true, data: { requiresEmailConfirmation } };
  } catch {
    return { ok: false, errorCode: 'networkError' };
  }
}

/** Signs an existing user in using Supabase PKCE session authentication. */
export async function signInWithPassword(
  email: string,
  password: string,
): Promise<AuthActionResult<{ userId: string }>> {
  const client = getSupabaseClient();
  if (!client) {
    return { ok: false, errorCode: 'serviceUnavailable' };
  }
  try {
    const { data, error } = await client.auth.signInWithPassword({
      email: email.trim(),
      password,
    });
    if (error || !data.user) {
      return { ok: false, errorCode: mapAuthErrorCode(error?.message) };
    }
    return { ok: true, data: { userId: data.user.id } };
  } catch {
    return { ok: false, errorCode: 'networkError' };
  }
}

/** Terminates the active authenticated session securely. */
export async function signOutSession(): Promise<AuthActionResult> {
  const client = getSupabaseClient();
  if (!client) {
    return { ok: true };
  }
  try {
    const { error } = await client.auth.signOut();
    if (error) {
      return { ok: false, errorCode: mapAuthErrorCode(error.message) };
    }
    return { ok: true };
  } catch {
    return { ok: false, errorCode: 'networkError' };
  }
}

/** Dispatches a password reset email without exposing whether the account exists. */
export async function requestPasswordReset(email: string): Promise<AuthActionResult> {
  const client = getSupabaseClient();
  if (!client) {
    return { ok: false, errorCode: 'serviceUnavailable' };
  }
  try {
    const { error } = await client.auth.resetPasswordForEmail(email.trim(), {
      redirectTo: buildRedirectUrl('/reset-password'),
    });
    if (error) {
      return { ok: false, errorCode: mapAuthErrorCode(error.message) };
    }
    return { ok: true };
  } catch {
    return { ok: false, errorCode: 'networkError' };
  }
}

/** Updates the currently authenticated user's password after recovery or session confirmation. */
export async function updateUserPassword(nextPassword: string): Promise<AuthActionResult> {
  const client = getSupabaseClient();
  if (!client) {
    return { ok: false, errorCode: 'serviceUnavailable' };
  }
  try {
    const { error } = await client.auth.updateUser({ password: nextPassword });
    if (error) {
      return { ok: false, errorCode: mapAuthErrorCode(error.message) };
    }
    return { ok: true };
  } catch {
    return { ok: false, errorCode: 'networkError' };
  }
}

/** Resends an email verification link for a pending registration. */
export async function resendVerificationEmail(email: string): Promise<AuthActionResult> {
  const client = getSupabaseClient();
  if (!client) {
    return { ok: false, errorCode: 'serviceUnavailable' };
  }
  try {
    const { error } = await client.auth.resend({
      type: 'signup',
      email: email.trim(),
      options: { emailRedirectTo: buildRedirectUrl('/verify-email') },
    });
    if (error) {
      return { ok: false, errorCode: mapAuthErrorCode(error.message) };
    }
    return { ok: true };
  } catch {
    return { ok: false, errorCode: 'networkError' };
  }
}

/** Fetches the authenticated user's profile and authoritative platform role from the server. */
export async function fetchUserProfile(
  userId: string,
  email: string,
  emailVerifiedFallback: boolean,
): Promise<UserProfileRecord | null> {
  const client = getSupabaseClient();
  if (!client) {
    return null;
  }
  try {
    const [profileRes, roleRes] = await Promise.all([
      client
        .from('user_profiles')
        .select('id, display_name, preferred_locale, avatar_path, account_status, email_verified, can_handle_child_protection, created_at, updated_at')
        .eq('id', userId)
        .single(),
      client
        .from('role_assignments')
        .select('role')
        .eq('user_id', userId)
        .maybeSingle(),
    ]);

    if (profileRes.error || !profileRes.data) {
      return null;
    }

    const row = profileRes.data;
    const role = (roleRes.data?.role as PlatformRole | undefined) ?? 'registered_citizen';

    return {
      id: String(row.id),
      email,
      displayName: String(row.display_name ?? ''),
      preferredLocale: row.preferred_locale === 'ne' ? 'ne' : 'en',
      avatarPath: row.avatar_path ? String(row.avatar_path) : null,
      accountStatus: (row.account_status as UserProfileRecord['accountStatus']) ?? 'active',
      emailVerified: Boolean(row.email_verified ?? emailVerifiedFallback),
      role,
      canHandleChildProtection: Boolean(row.can_handle_child_protection),
      createdAt: String(row.created_at ?? ''),
      updatedAt: String(row.updated_at ?? ''),
    };
  } catch {
    return null;
  }
}

/** Updates only non-privileged fields on the signed-in user's own profile. */
export async function updateOwnProfile(params: {
  userId: string;
  displayName: string;
  preferredLocale: Locale;
  avatarPath: string | null;
}): Promise<AuthActionResult> {
  const client = getSupabaseClient();
  if (!client) {
    return { ok: false, errorCode: 'serviceUnavailable' };
  }
  try {
    const { error } = await client
      .from('user_profiles')
      .update({
        display_name: params.displayName.trim(),
        preferred_locale: params.preferredLocale,
        avatar_path: params.avatarPath?.trim() || null,
      })
      .eq('id', params.userId);
    if (error) {
      return { ok: false, errorCode: mapAuthErrorCode(error.message) };
    }
    return { ok: true };
  } catch {
    return { ok: false, errorCode: 'networkError' };
  }
}

/** Loads the signed-in user's organization profile and latest verification request if present. */
export async function fetchOwnOrganization(userId: string): Promise<{
  organization: OrganizationProfileRecord | null;
  latestRequest: OrganizationVerificationRequestRecord | null;
}> {
  const client = getSupabaseClient();
  if (!client) {
    return { organization: null, latestRequest: null };
  }
  try {
    const { data: orgRow } = await client
      .from('organization_profiles')
      .select('*')
      .eq('owner_user_id', userId)
      .maybeSingle();

    if (!orgRow) {
      return { organization: null, latestRequest: null };
    }

    const organization: OrganizationProfileRecord = {
      id: String(orgRow.id),
      ownerUserId: String(orgRow.owner_user_id),
      name: String(orgRow.name),
      registrationNumber: String(orgRow.registration_number),
      province: String(orgRow.province),
      district: String(orgRow.district),
      contactEmail: String(orgRow.contact_email),
      websiteUrl: orgRow.website_url ? String(orgRow.website_url) : null,
      missionSummary: String(orgRow.mission_summary),
      verificationStatus: orgRow.verification_status as VerificationStatus,
      verifiedAt: orgRow.verified_at ? String(orgRow.verified_at) : null,
      createdAt: String(orgRow.created_at),
      updatedAt: String(orgRow.updated_at),
    };

    const { data: reqRow } = await client
      .from('organization_verification_requests')
      .select('*')
      .eq('organization_id', organization.id)
      .order('created_at', { ascending: false })
      .limit(1)
      .maybeSingle();

    const latestRequest: OrganizationVerificationRequestRecord | null = reqRow
      ? {
          id: String(reqRow.id),
          organizationId: organization.id,
          organizationName: organization.name,
          registrationNumber: organization.registrationNumber,
          province: organization.province,
          district: organization.district,
          contactEmail: organization.contactEmail,
          websiteUrl: organization.websiteUrl,
          missionSummary: organization.missionSummary,
          submittedBy: String(reqRow.submitted_by),
          status: reqRow.status as VerificationStatus,
          submittedNotes: reqRow.submitted_notes ? String(reqRow.submitted_notes) : null,
          reviewNotes: reqRow.review_notes ? String(reqRow.review_notes) : null,
          reviewedAt: reqRow.reviewed_at ? String(reqRow.reviewed_at) : null,
          createdAt: String(reqRow.created_at),
        }
      : null;

    return { organization, latestRequest };
  } catch {
    return { organization: null, latestRequest: null };
  }
}

/** Creates or resubmits an organization verification request strictly with pending status. */
export async function submitOrganizationVerification(
  userId: string,
  input: OrganizationSubmissionInput,
): Promise<AuthActionResult> {
  const client = getSupabaseClient();
  if (!client) {
    return { ok: false, errorCode: 'serviceUnavailable' };
  }
  try {
    const existing = await client
      .from('organization_profiles')
      .select('id')
      .eq('owner_user_id', userId)
      .maybeSingle();

    let organizationId: string;
    const payload = {
      name: input.name.trim(),
      registration_number: input.registrationNumber.trim(),
      province: input.province.trim(),
      district: input.district.trim(),
      contact_email: input.contactEmail.trim(),
      website_url: input.websiteUrl.trim() || null,
      mission_summary: input.missionSummary.trim(),
      verification_status: 'pending' as const,
      verified_at: null,
      verified_by: null,
    };

    if (existing.data?.id) {
      const { error } = await client
        .from('organization_profiles')
        .update(payload)
        .eq('id', existing.data.id)
        .eq('owner_user_id', userId);
      if (error) {
        return { ok: false, errorCode: mapAuthErrorCode(error.message) };
      }
      organizationId = String(existing.data.id);
    } else {
      const { data, error } = await client
        .from('organization_profiles')
        .insert({ ...payload, owner_user_id: userId })
        .select('id')
        .single();
      if (error || !data) {
        return { ok: false, errorCode: mapAuthErrorCode(error?.message) };
      }
      organizationId = String(data.id);
    }

    const { error: reqErr } = await client
      .from('organization_verification_requests')
      .insert({
        organization_id: organizationId,
        submitted_by: userId,
        status: 'pending',
        submitted_notes: input.submittedNotes.trim() || null,
      });

    if (reqErr) {
      return { ok: false, errorCode: mapAuthErrorCode(reqErr.message) };
    }
    return { ok: true };
  } catch {
    return { ok: false, errorCode: 'networkError' };
  }
}

/** Lists verification requests for administrator review via RLS-enforced database reads. */
export async function listVerificationRequests(): Promise<
  AuthActionResult<OrganizationVerificationRequestRecord[]>
> {
  const client = getSupabaseClient();
  if (!client) {
    return { ok: false, errorCode: 'serviceUnavailable', data: [] };
  }
  try {
    const { data, error } = await client
      .from('organization_verification_requests')
      .select(`
        id,
        organization_id,
        submitted_by,
        status,
        submitted_notes,
        review_notes,
        reviewed_at,
        created_at,
        organization_profiles!inner(name, registration_number, province, district, contact_email, website_url, mission_summary)
      `)
      .order('created_at', { ascending: false });

    if (error || !data) {
      return { ok: false, errorCode: mapAuthErrorCode(error?.message), data: [] };
    }

    const items: OrganizationVerificationRequestRecord[] = data.map((row) => {
      const org = row.organization_profiles as unknown as Record<string, unknown>;
      return {
        id: String(row.id),
        organizationId: String(row.organization_id),
        organizationName: String(org.name ?? ''),
        registrationNumber: String(org.registration_number ?? ''),
        province: String(org.province ?? ''),
        district: String(org.district ?? ''),
        contactEmail: String(org.contact_email ?? ''),
        websiteUrl: org.website_url ? String(org.website_url) : null,
        missionSummary: String(org.mission_summary ?? ''),
        submittedBy: String(row.submitted_by),
        status: row.status as VerificationStatus,
        submittedNotes: row.submitted_notes ? String(row.submitted_notes) : null,
        reviewNotes: row.review_notes ? String(row.review_notes) : null,
        reviewedAt: row.reviewed_at ? String(row.reviewed_at) : null,
        createdAt: String(row.created_at),
      };
    });

    return { ok: true, data: items };
  } catch {
    return { ok: false, errorCode: 'networkError', data: [] };
  }
}

/** Submits an administrator verification decision via the guarded PostgreSQL RPC. */
export async function reviewVerificationRequest(
  requestId: string,
  decision: Exclude<VerificationStatus, 'pending'>,
  notes: string,
): Promise<AuthActionResult> {
  const client = getSupabaseClient();
  if (!client) {
    return { ok: false, errorCode: 'serviceUnavailable' };
  }
  try {
    const { error } = await client.rpc('review_organization_verification', {
      request_id: requestId,
      decision,
      notes: notes.trim() || null,
    });
    if (error) {
      return { ok: false, errorCode: mapAuthErrorCode(error.message) };
    }
    return { ok: true };
  } catch {
    return { ok: false, errorCode: 'networkError' };
  }
}

/** Lists managed users and authoritative role assignments strictly for administrators. */
export async function listManagedUsers(): Promise<AuthActionResult<UserProfileRecord[]>> {
  const client = getSupabaseClient();
  if (!client) {
    return { ok: false, errorCode: 'serviceUnavailable', data: [] };
  }
  try {
    const [profilesRes, rolesRes] = await Promise.all([
      client
        .from('user_profiles')
        .select('id, display_name, preferred_locale, avatar_path, account_status, email_verified, can_handle_child_protection, created_at, updated_at')
        .order('created_at', { ascending: false }),
      client.from('role_assignments').select('user_id, role'),
    ]);

    if (profilesRes.error || !profilesRes.data) {
      return { ok: false, errorCode: mapAuthErrorCode(profilesRes.error?.message), data: [] };
    }

    const roleMap = new Map<string, PlatformRole>();
    for (const row of rolesRes.data ?? []) {
      roleMap.set(String(row.user_id), row.role as PlatformRole);
    }

    const users: UserProfileRecord[] = profilesRes.data.map((row) => ({
      id: String(row.id),
      email: '',
      displayName: String(row.display_name ?? ''),
      preferredLocale: row.preferred_locale === 'ne' ? 'ne' : 'en',
      avatarPath: row.avatar_path ? String(row.avatar_path) : null,
      accountStatus: row.account_status as UserProfileRecord['accountStatus'],
      emailVerified: Boolean(row.email_verified),
      role: roleMap.get(String(row.id)) ?? 'registered_citizen',
      canHandleChildProtection: Boolean(row.can_handle_child_protection),
      createdAt: String(row.created_at ?? ''),
      updatedAt: String(row.updated_at ?? ''),
    }));

    return { ok: true, data: users };
  } catch {
    return { ok: false, errorCode: 'networkError', data: [] };
  }
}

/** Updates a target user's authoritative role via the guarded PostgreSQL RPC. */
export async function updateManagedUserRole(
  targetUserId: string,
  nextRole: PlatformRole,
  reason: string,
): Promise<AuthActionResult> {
  const client = getSupabaseClient();
  if (!client) {
    return { ok: false, errorCode: 'serviceUnavailable' };
  }
  try {
    const { error } = await client.rpc('assign_user_role', {
      target_user_id: targetUserId,
      next_role: nextRole,
      change_reason: reason.trim() || null,
    });
    if (error) {
      return { ok: false, errorCode: mapAuthErrorCode(error.message) };
    }
    return { ok: true };
  } catch {
    return { ok: false, errorCode: 'networkError' };
  }
}
