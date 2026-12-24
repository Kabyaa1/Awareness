import test from 'node:test';
import assert from 'node:assert/strict';
import {
  canDeleteComment,
  canDeleteDiscussion,
  canEditComment,
  canEditDiscussion,
  queryDiscussionList,
  validateCommentInput,
  validateDiscussionInput,
  validateReportAttachmentFile,
  validateReportFormInput,
} from './community.ts';
import { canViewReportCategory, hasPermission } from './rbac.ts';
import type { DiscussionRecord } from '../types/community.ts';

const SAMPLE_DISCUSSIONS: DiscussionRecord[] = [
  {
    id: 'd1',
    categoryId: 'educationLiteracy',
    categorySlug: 'education-literacy',
    authorId: 'u1',
    authorName: 'Sita',
    title: 'Reading corners',
    body: 'Neighborhood reading groups in Lumbini.',
    moderationStatus: 'published',
    isLocked: false,
    commentCount: 5,
    createdAt: '2026-10-01T10:00:00Z',
    updatedAt: '2026-10-02T10:00:00Z',
  },
  {
    id: 'd2',
    categoryId: 'civicRights',
    categorySlug: 'civic-rights',
    authorId: 'u2',
    authorName: 'Ramesh',
    title: 'Public hearings',
    body: 'Ward transparency schedules and preparation.',
    moderationStatus: 'published',
    isLocked: true,
    commentCount: 12,
    createdAt: '2026-10-05T10:00:00Z',
    updatedAt: '2026-10-06T10:00:00Z',
  },
  {
    id: 'd3',
    categoryId: 'civicRights',
    categorySlug: 'civic-rights',
    authorId: 'u1',
    authorName: 'Sita',
    title: 'Hidden discussion',
    body: 'Moderated item should remain excluded publicly.',
    moderationStatus: 'hidden',
    isLocked: false,
    commentCount: 20,
    createdAt: '2026-10-10T10:00:00Z',
    updatedAt: '2026-10-10T10:00:00Z',
  },
];

test('validateDiscussionInput and validateCommentInput enforce safe bounds', () => {
  assert.deepEqual(
    validateDiscussionInput({
      categorySlug: 'education-literacy',
      title: 'Valid civic topic',
      body: 'A thoughtful description exceeding fifteen characters.',
    }),
    {},
  );
  const bad = validateDiscussionInput({ categorySlug: '', title: 'Hi', body: 'Short' });
  assert.equal(bad.categorySlug, 'required');
  assert.equal(bad.title, 'tooShort');
  assert.equal(bad.body, 'tooShort');

  assert.equal(validateCommentInput('Helpful reply').valid, true);
  assert.equal(validateCommentInput('').valid, false);
});

test('discussion and comment author permissions respect moderation lock and hidden states', () => {
  assert.equal(canEditDiscussion(SAMPLE_DISCUSSIONS[0], 'u1'), true);
  assert.equal(canEditDiscussion(SAMPLE_DISCUSSIONS[1], 'u2'), false);
  assert.equal(canEditDiscussion(SAMPLE_DISCUSSIONS[2], 'u1'), false);

  assert.equal(canDeleteDiscussion(SAMPLE_DISCUSSIONS[0], 'u1', 'registered_citizen'), true);
  assert.equal(canDeleteDiscussion(SAMPLE_DISCUSSIONS[2], 'u1', 'registered_citizen'), false);
  assert.equal(canDeleteDiscussion(SAMPLE_DISCUSSIONS[2], 'mod-1', 'moderator'), true);

  const comment = { authorId: 'u1', moderationStatus: 'published' as const };
  assert.equal(canEditComment(comment, false, 'u1'), true);
  assert.equal(canEditComment(comment, true, 'u1'), false);
  assert.equal(canDeleteComment(comment, 'mod-1', 'moderator'), true);
});

test('queryDiscussionList filters hidden discussions publicly and sorts recent vs popular', () => {
  const recent = queryDiscussionList(SAMPLE_DISCUSSIONS, { sort: 'recent' }, 'preview');
  assert.deepEqual(
    recent.items.map((d) => d.id),
    ['d2', 'd1'],
  );

  const filtered = queryDiscussionList(
    SAMPLE_DISCUSSIONS,
    { categorySlug: 'education-literacy' },
    'preview',
  );
  assert.deepEqual(
    filtered.items.map((d) => d.id),
    ['d1'],
  );
});

test('validateReportFormInput and attachment checks enforce privacy and file constraints', () => {
  assert.deepEqual(
    validateReportFormInput({
      category: 'civic_public_service',
      title: 'Streetlight hazard on ward road',
      description: 'Multiple streetlights along the school crossing have remained out for three weeks.',
      generalLocation: 'Lalitpur Ward 4',
      incidentDate: '2026-10-01',
      optionalContact: '',
    }),
    {},
  );

  const badReport = validateReportFormInput({
    category: 'unknown',
    title: 'Hi',
    description: 'Too short',
    generalLocation: '',
    incidentDate: '2099-01-01',
    optionalContact: '',
  });
  assert.equal(badReport.category, 'invalidCategory');
  assert.equal(badReport.title, 'invalidTitle');
  assert.equal(badReport.description, 'invalidDescription');
  assert.equal(badReport.incidentDate, 'invalidDate');

  assert.equal(validateReportAttachmentFile({ size: 1024, type: 'application/pdf' }).valid, true);
  assert.equal(
    validateReportAttachmentFile({ size: 1024, type: 'text/html' }).errorCode,
    'invalidAttachmentType',
  );
  assert.equal(
    validateReportAttachmentFile({ size: 6 * 1024 * 1024, type: 'image/png' }).errorCode,
    'attachmentTooLarge',
  );
});

test('child protection and private report permissions isolate ordinary moderators and un-cleared admins', () => {
  assert.equal(hasPermission('moderator', 'canManageReports'), false);
  assert.equal(hasPermission('administrator', 'canManageReports'), true);
  assert.equal(hasPermission('super_admin', 'canManageReports'), true);

  assert.equal(canViewReportCategory('moderator', false, 'civic_public_service'), false);
  assert.equal(canViewReportCategory('administrator', false, 'civic_public_service'), true);
  assert.equal(canViewReportCategory('administrator', false, 'child_protection'), false);
  assert.equal(canViewReportCategory('administrator', true, 'child_protection'), true);
  assert.equal(canViewReportCategory('super_admin', false, 'child_protection'), true);
});
