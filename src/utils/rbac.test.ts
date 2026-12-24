import { describe, it } from 'node:test';
import assert from 'node:assert/strict';
import {
  canGrantChildProtectionClearance,
  canModifyAccountStatus,
  canModifyUserRole,
  canVerifyCampaignAttendance,
  canViewReportCategory,
  getPostLoginRedirect,
  getUserInitials,
  hasPermission,
  hasRole,
  mapAuthErrorCode,
  sanitizeRedirectPath,
  validateAvatarUrl,
  validateOrganizationInput,
  validatePassword,
} from './rbac.ts';

describe('RBAC permissions and anti-escalation guards', () => {
  it('enforces the six-role permission matrix accurately', () => {
    assert.equal(hasPermission('super_admin', 'canManageSuperAdmins'), true);
    assert.equal(hasPermission('super_admin', 'canManageSettings'), true);
    assert.equal(hasPermission('super_admin', 'canViewAuditLogs'), true);
    assert.equal(hasPermission('administrator', 'canManageSuperAdmins'), false);
    assert.equal(hasPermission('administrator', 'canManageSettings'), false);
    assert.equal(hasPermission('administrator', 'canViewAuditLogs'), true);
    assert.equal(hasPermission('administrator', 'canManageVerifications'), true);
    assert.equal(hasPermission('content_creator', 'canManageContent'), true);
    assert.equal(hasPermission('content_creator', 'canAccessAdminConsole'), false);
    assert.equal(hasPermission('content_creator', 'canManageCampaigns'), true);
    assert.equal(hasPermission('content_creator', 'canVerifyCampaignImpact'), false);
    assert.equal(hasPermission('content_creator', 'canModerate'), false);
    assert.equal(hasPermission('moderator', 'canModerate'), true);
    assert.equal(hasPermission('moderator', 'canAccessAdminConsole'), false);
    assert.equal(hasPermission('moderator', 'canManageCampaigns'), false);
    assert.equal(hasPermission('moderator', 'canManageUsers'), false);
    assert.equal(hasPermission('verified_organization', 'canSubmitOrganizationRequest'), true);
    assert.equal(hasPermission('verified_organization', 'canManageCampaigns'), true);
    assert.equal(hasPermission('verified_organization', 'canVerifyCampaignImpact'), false);
    assert.equal(hasPermission('registered_citizen', 'canManageContent'), false);
    assert.equal(hasPermission('registered_citizen', 'canManageCampaigns'), false);
    assert.equal(hasPermission('administrator', 'canVerifyCampaignImpact'), true);
    assert.equal(canVerifyCampaignAttendance('administrator', false), true);
    assert.equal(canVerifyCampaignAttendance('verified_organization', true), true);
    assert.equal(canVerifyCampaignAttendance('verified_organization', false), false);
    assert.equal(canVerifyCampaignAttendance('registered_citizen', true), false);
    assert.equal(hasPermission(null, 'canAccessDashboard'), false);
    assert.equal(hasRole('moderator', ['moderator', 'administrator']), true);
    assert.equal(hasRole('registered_citizen', ['administrator']), false);
  });

  it('prevents self-role changes and blocks administrators from modifying admin/super_admin accounts', () => {
    assert.equal(canModifyUserRole('super_admin', 'registered_citizen', 'administrator', true), false);
    assert.equal(canModifyUserRole('administrator', 'registered_citizen', 'content_creator', true), false);

    assert.equal(canModifyUserRole('administrator', 'registered_citizen', 'content_creator', false), true);
    assert.equal(canModifyUserRole('administrator', 'registered_citizen', 'administrator', false), false);
    assert.equal(canModifyUserRole('administrator', 'administrator', 'registered_citizen', false), false);
    assert.equal(canModifyUserRole('administrator', 'super_admin', 'registered_citizen', false), false);

    assert.equal(canModifyUserRole('super_admin', 'registered_citizen', 'administrator', false), true);
    assert.equal(canModifyUserRole('super_admin', 'administrator', 'moderator', false), true);

    assert.equal(canModifyUserRole('moderator', 'registered_citizen', 'content_creator', false), false);
    assert.equal(canModifyUserRole('registered_citizen', 'registered_citizen', 'administrator', false), false);
  });

  it('enforces self-suspension blocks and super-admin-only child protection clearances', () => {
    assert.equal(canModifyAccountStatus('super_admin', 'registered_citizen', true), false);
    assert.equal(canModifyAccountStatus('administrator', 'administrator', false), false);
    assert.equal(canModifyAccountStatus('administrator', 'super_admin', false), false);
    assert.equal(canModifyAccountStatus('administrator', 'registered_citizen', false), true);
    assert.equal(canModifyAccountStatus('super_admin', 'administrator', false), true);
    assert.equal(canModifyAccountStatus('moderator', 'registered_citizen', false), false);

    assert.equal(canGrantChildProtectionClearance('super_admin'), true);
    assert.equal(canGrantChildProtectionClearance('administrator'), false);
    assert.equal(canGrantChildProtectionClearance('moderator'), false);

    assert.equal(canViewReportCategory('super_admin', false, 'child_protection'), true);
    assert.equal(canViewReportCategory('administrator', false, 'child_protection'), false);
    assert.equal(canViewReportCategory('administrator', true, 'child_protection'), true);
    assert.equal(canViewReportCategory('moderator', true, 'education_issues'), false);
  });

  it('maps role-specific post-login redirects safely', () => {
    assert.equal(getPostLoginRedirect('super_admin'), '/admin');
    assert.equal(getPostLoginRedirect('administrator'), '/admin');
    assert.equal(getPostLoginRedirect('content_creator'), '/creator');
    assert.equal(getPostLoginRedirect('moderator'), '/moderation');
    assert.equal(getPostLoginRedirect('verified_organization'), '/organization');
    assert.equal(getPostLoginRedirect('registered_citizen'), '/dashboard');
  });

  it('blocks open redirects strictly', () => {
    assert.equal(sanitizeRedirectPath('/profile'), '/profile');
    assert.equal(sanitizeRedirectPath('/articles?page=2'), '/articles?page=2');
    assert.equal(sanitizeRedirectPath('https://evil.example.org'), '/dashboard');
    assert.equal(sanitizeRedirectPath('//evil.example.org'), '/dashboard');
    assert.equal(sanitizeRedirectPath('javascript:alert(1)'), '/dashboard');
    assert.equal(sanitizeRedirectPath('/\\evil'), '/dashboard');
    assert.equal(sanitizeRedirectPath('/admin\nSet-Cookie:evil=1'), '/dashboard');
    assert.equal(sanitizeRedirectPath('/impact?tab=all'), '/impact?tab=all');
  });
});

describe('auth validation and error mapping', () => {
  it('validates password length and character mix', () => {
    assert.equal(validatePassword('').valid, false);
    assert.equal(validatePassword('abc123').valid, false);
    assert.equal(validatePassword('abcdefgh').valid, false);
    assert.equal(validatePassword('12345678').valid, false);
    assert.equal(validatePassword('SafeNepal2026').valid, true);
  });

  it('validates avatar URLs strictly permitting empty, root-relative, or HTTPS', () => {
    assert.equal(validateAvatarUrl('').valid, true);
    assert.equal(validateAvatarUrl('/avatars/a.png').valid, true);
    assert.equal(validateAvatarUrl('https://cdn.example.org/a.png').valid, true);
    assert.equal(validateAvatarUrl('http://cdn.example.org/a.png').valid, false);
    assert.equal(validateAvatarUrl('javascript:alert(1)').valid, false);
    assert.equal(validateAvatarUrl('//evil.example.org/a.png').valid, false);
  });

  it('validates organization verification submissions thoroughly', () => {
    const emptyErrors = validateOrganizationInput({
      name: '',
      registrationNumber: '',
      province: '',
      district: '',
      contactEmail: 'bad-email',
      websiteUrl: 'http://insecure.org',
      missionSummary: 'short',
      submittedNotes: '',
    });
    assert.ok(emptyErrors.name);
    assert.ok(emptyErrors.registrationNumber);
    assert.ok(emptyErrors.province);
    assert.ok(emptyErrors.district);
    assert.ok(emptyErrors.contactEmail);
    assert.ok(emptyErrors.websiteUrl);
    assert.ok(emptyErrors.missionSummary);

    const validErrors = validateOrganizationInput({
      name: 'Nepal Literacy Collective',
      registrationNumber: 'NGO-2026-0042',
      province: 'Bagmati',
      district: 'Kathmandu',
      contactEmail: 'hello@nepalliteracy.org',
      websiteUrl: 'https://nepalliteracy.org',
      missionSummary: 'Supporting community reading circles and family digital literacy.',
      submittedNotes: 'Registration certificate attached.',
    });
    assert.deepEqual(validErrors, {});
  });

  it('normalizes backend error messages into safe codes and computes initials', () => {
    assert.equal(mapAuthErrorCode('Invalid login credentials'), 'invalidCredentials');
    assert.equal(mapAuthErrorCode('Email not confirmed'), 'emailNotConfirmed');
    assert.equal(mapAuthErrorCode('User already registered'), 'emailAlreadyUsed');
    assert.equal(mapAuthErrorCode('Too many requests rate limit'), 'rateLimited');
    assert.equal(mapAuthErrorCode('Insufficient permissions'), 'forbidden');
    assert.equal(getUserInitials('Sita Sharma'), 'SS');
    assert.equal(getUserInitials('A'), 'A');
  });
});
