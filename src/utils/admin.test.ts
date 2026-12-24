import { describe, it } from 'node:test';
import assert from 'node:assert/strict';
import {
  evaluateArticleTranslationStatus,
  evaluatePosterTranslationStatus,
  filterAdminOrganizations,
  filterAndPaginateAuditLogs,
  filterAndPaginateUsers,
  parseCmsBlocksText,
  sanitizeAuditMetadata,
  serializeCmsBlocksToText,
  validateCmsArticleInput,
  validateCmsPosterInput,
  validateCmsTagInput,
  validatePlatformSettingValue,
} from './admin.ts';
import type { AdminAuditLogRecord, AdminOrganizationRecord } from '../types/admin';
import type { UserProfileRecord } from '../types/auth';

describe('Phase 7 CMS translation indicators and block parsing', () => {
  it('computes bilingual translation readiness accurately for articles and posters', () => {
    const complete = evaluateArticleTranslationStatus(
      { title: 'School literacy guide', summary: 'Practical literacy advice for wards.', bodyText: 'Read aloud daily.' },
      { title: 'विद्यालय साक्षरता', summary: 'वडाका लागि व्यावहारिक साक्षरता मार्गदर्शिका।', bodyText: 'दैनिक पठन अभ्यास गरौं।' },
    );
    assert.equal(complete.status, 'complete');
    assert.equal(complete.completionPercent, 100);

    const enOnly = evaluateArticleTranslationStatus(
      { title: 'School literacy guide', summary: 'Practical literacy advice for wards.', bodyText: 'Read aloud daily.' },
      null,
    );
    assert.equal(enOnly.status, 'en_only');
    assert.equal(enOnly.completionPercent, 50);

    const neOnly = evaluatePosterTranslationStatus({
      titleEn: '',
      titleNe: 'बाल संरक्षण पोस्टर',
      descriptionEn: '',
      descriptionNe: 'बालबालिकाको सुरक्षासम्बन्धी सन्देशमूलक पोस्टर।',
      altTextEn: '',
      altTextNe: 'बाल संरक्षण सन्देश चित्रण',
    });
    assert.equal(neOnly.status, 'ne_only');
    assert.equal(neOnly.completionPercent, 50);
  });

  it('parses and serializes structured markdown-like blocks safely without HTML', () => {
    const source = [
      '## Key Priorities',
      'Communities thrive when information is <b>clear</b> and verified.',
      '- Clean classrooms\n- Safe libraries',
      '> Informed citizens strengthen local wards.',
    ].join('\n\n');

    const blocks = parseCmsBlocksText(source);
    assert.equal(blocks.length, 4);
    assert.equal(blocks[0].type, 'heading');
    assert.equal(blocks[1].type, 'paragraph');
    if (blocks[1].type === 'paragraph') {
      assert.equal(blocks[1].text.includes('<b>'), false);
    }
    assert.equal(blocks[2].type, 'list');
    assert.equal(blocks[3].type, 'quote');

    const roundTrip = serializeCmsBlocksToText(blocks);
    assert.ok(roundTrip.includes('## Key Priorities'));
    assert.ok(roundTrip.includes('> Informed citizens'));
  });

  it('validates CMS article, poster, tag, and platform setting payloads strictly', () => {
    const badArticle = validateCmsArticleInput({
      slug: 'Bad Slug',
      categorySlug: 'education-literacy',
      tagSlugs: [],
      authorName: '',
      authorRoleEn: 'Editorial Team',
      authorRoleNe: 'सम्पादकीय समूह',
      isFeatured: false,
      coverImagePath: 'javascript:alert(1)',
      coverImageAltEn: '',
      coverImageAltNe: '',
      status: 'draft',
      scheduledPublishAt: 'not-a-date',
      titleEn: '',
      summaryEn: '',
      bodyEnText: '',
      titleNe: '',
      summaryNe: '',
      bodyNeText: '',
    });
    assert.ok(badArticle.slug);
    assert.ok(badArticle.authorName);
    assert.ok(badArticle.coverImagePath);
    assert.ok(badArticle.translations);
    assert.ok(badArticle.scheduledPublishAt);

    const badPoster = validateCmsPosterInput({
      slug: 'x',
      categorySlug: 'child-rights',
      tagSlugs: [],
      titleEn: 'Ok title',
      titleNe: 'नेपाली शीर्षक',
      descriptionEn: 'Valid English description',
      descriptionNe: 'मान्य नेपाली विवरण यहाँ छ।',
      altTextEn: 'Alt',
      altTextNe: 'नेपाली अल्ट टेक्स्ट',
      imagePath: 'http://insecure.example.org/p.png',
      thumbnailPath: '',
      mimeType: 'image/png',
      fileSizeBytes: 1000,
      aspectRatio: '4:3',
      localeCode: 'bilingual',
      allowPublicDownload: true,
      status: 'draft',
      scheduledPublishAt: '',
    });
    assert.ok(badPoster.slug);
    assert.ok(badPoster.altTextEn);
    assert.ok(badPoster.imagePath);

    assert.deepEqual(
      validateCmsTagInput({ slug: 'clean-water', labelEn: 'Clean Water', labelNe: 'सफा पानी' }),
      {},
    );
    assert.equal(validatePlatformSettingValue('allow_registrations', false), true);
    assert.equal(validatePlatformSettingValue('allow_registrations', 'yes'), false);
    assert.equal(validatePlatformSettingValue('platform_notice_ne', 'सूचना जारी छ।'), true);
  });
});

describe('Phase 7 audit sanitization and table filtering/pagination', () => {
  it('strips secrets, tokens, passwords, and private report fields from audit metadata', () => {
    const clean = sanitizeAuditMetadata({
      role: 'moderator',
      password: 'should-never-log',
      secret: 'top-secret',
      token: 'jwt-123',
      optional_contact: '+977-9800000000',
      description: 'Sensitive report narrative',
      nested: {
        service_role: 'leak',
        status: '<b>approved</b>',
      },
    });
    assert.equal('password' in clean, false);
    assert.equal('secret' in clean, false);
    assert.equal('token' in clean, false);
    assert.equal('optional_contact' in clean, false);
    assert.equal('description' in clean, false);
    assert.equal((clean.nested as Record<string, unknown>).service_role, undefined);
    assert.equal((clean.nested as Record<string, unknown>).status, 'approved');
    assert.equal(clean.role, 'moderator');
  });

  it('filters and paginates users, audit logs, and organizations accurately', () => {
    const users: UserProfileRecord[] = [
      {
        id: 'u-1',
        email: '',
        displayName: 'Sita Sharma',
        preferredLocale: 'ne',
        avatarPath: null,
        accountStatus: 'active',
        emailVerified: true,
        role: 'administrator',
        createdAt: '2026-10-01T00:00:00Z',
        updatedAt: '2026-10-01T00:00:00Z',
      },
      {
        id: 'u-2',
        email: '',
        displayName: 'Ramesh Gurung',
        preferredLocale: 'en',
        avatarPath: null,
        accountStatus: 'suspended',
        emailVerified: true,
        role: 'registered_citizen',
        createdAt: '2026-10-02T00:00:00Z',
        updatedAt: '2026-10-02T00:00:00Z',
      },
    ];
    const pagedUsers = filterAndPaginateUsers(users, { statusFilter: 'suspended', search: 'ramesh' });
    assert.equal(pagedUsers.totalItems, 1);
    assert.equal(pagedUsers.items[0].id, 'u-2');

    const logs: AdminAuditLogRecord[] = [
      {
        id: 'log-1',
        actorId: 'u-1',
        actorName: 'Sita Sharma',
        actorRole: 'administrator',
        action: 'organization_suspended',
        targetTable: 'organization_profiles',
        targetId: 'org-1',
        summary: 'Suspended due to expired documents',
        metadata: {},
        createdAt: '2026-12-20T00:00:00Z',
      },
      {
        id: 'log-2',
        actorId: 'u-1',
        actorName: 'Sita Sharma',
        actorRole: 'administrator',
        action: 'role_assignment_updated',
        targetTable: 'role_assignments',
        targetId: 'u-2',
        summary: 'Assigned moderator',
        metadata: {},
        createdAt: '2026-12-21T00:00:00Z',
      },
    ];
    const pagedLogs = filterAndPaginateAuditLogs(logs, { actionFilter: 'organization_suspended' });
    assert.equal(pagedLogs.totalItems, 1);
    assert.equal(pagedLogs.items[0].id, 'log-1');

    const orgs: AdminOrganizationRecord[] = [
      {
        id: 'org-1',
        ownerUserId: 'u-2',
        name: 'Himalayan Literacy Trust',
        registrationNumber: 'NGO-123',
        province: 'Gandaki',
        district: 'Kaski',
        contactEmail: 'info@hlt.org.np',
        websiteUrl: 'https://hlt.org.np',
        missionSummary: 'Supporting community libraries.',
        verificationStatus: 'approved',
        verifiedAt: '2026-10-01T00:00:00Z',
        createdAt: '2026-10-01T00:00:00Z',
        updatedAt: '2026-10-01T00:00:00Z',
        isSuspended: true,
        suspendedAt: '2026-12-20T00:00:00Z',
        suspensionReason: 'Audit review',
      },
    ];
    assert.equal(filterAdminOrganizations(orgs, { filter: 'suspended' }).length, 1);
    assert.equal(filterAdminOrganizations(orgs, { filter: 'approved' }).length, 0);
  });
});
