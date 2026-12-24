import type { PlatformRole } from '../types/auth';
import type {
  DiscussionCommentRecord,
  DiscussionQueryParams,
  DiscussionRecord,
  ReportCategorySlug,
  ReportStatus,
} from '../types/community';
import type { PaginatedResult } from '../types/content';
import { paginateItems } from './content.ts';

export const DISCUSSION_PAGE_SIZE = 6;
export const MAX_REPORT_ATTACHMENT_BYTES = 5 * 1024 * 1024;
export const MAX_REPORT_ATTACHMENTS = 2;

export const ALLOWED_REPORT_ATTACHMENT_MIMES = [
  'image/jpeg',
  'image/png',
  'image/webp',
  'application/pdf',
] as const;

export const REPORT_CATEGORY_SLUGS: readonly ReportCategorySlug[] = [
  'education_issues',
  'womens_rights',
  'child_protection',
  'environment_issues',
  'civic_public_service',
  'other_social',
];

export const REPORT_STATUS_VALUES: readonly ReportStatus[] = [
  'submitted',
  'under_review',
  'in_progress',
  'resolved',
  'closed',
  'rejected',
];

const MODERATOR_ROLES: readonly PlatformRole[] = [
  'moderator',
  'administrator',
  'super_admin',
];

/** Validates community discussion creation or edit fields cleanly. */
export function validateDiscussionInput(input: {
  categorySlug: string;
  title: string;
  body: string;
}): Record<string, string> {
  const errors: Record<string, string> = {};
  if (!input.categorySlug.trim()) {
    errors.categorySlug = 'required';
  }
  const titleLen = input.title.trim().length;
  if (titleLen === 0) {
    errors.title = 'required';
  } else if (titleLen < 5) {
    errors.title = 'tooShort';
  } else if (titleLen > 200) {
    errors.title = 'tooLong';
  }

  const bodyLen = input.body.trim().length;
  if (bodyLen === 0) {
    errors.body = 'required';
  } else if (bodyLen < 15) {
    errors.body = 'tooShort';
  } else if (bodyLen > 5000) {
    errors.body = 'tooLong';
  }
  return errors;
}

/** Validates discussion comment or reply text lengths. */
export function validateCommentInput(body: string): { valid: boolean; error?: string } {
  const trimmed = body.trim();
  if (!trimmed) {
    return { valid: false, error: 'required' };
  }
  if (trimmed.length < 2) {
    return { valid: false, error: 'tooShort' };
  }
  if (trimmed.length > 2000) {
    return { valid: false, error: 'tooLong' };
  }
  return { valid: true };
}

/** Validates anonymous report form fields prior to submitting to POST /api/reports. */
export function validateReportFormInput(input: {
  category: string;
  title: string;
  description: string;
  generalLocation: string;
  incidentDate: string;
  optionalContact: string;
}): Record<string, string> {
  const errors: Record<string, string> = {};
  if (!REPORT_CATEGORY_SLUGS.includes(input.category as ReportCategorySlug)) {
    errors.category = 'invalidCategory';
  }
  const titleLen = input.title.trim().length;
  if (titleLen === 0) {
    errors.title = 'required';
  } else if (titleLen < 5 || titleLen > 200) {
    errors.title = 'invalidTitle';
  }

  const descLen = input.description.trim().length;
  if (descLen === 0) {
    errors.description = 'required';
  } else if (descLen < 20 || descLen > 5000) {
    errors.description = 'invalidDescription';
  }

  if (input.generalLocation.trim().length > 160) {
    errors.generalLocation = 'invalidLocation';
  }

  if (input.incidentDate.trim()) {
    const candidate = input.incidentDate.trim();
    if (!/^\d{4}-\d{2}-\d{2}$/.test(candidate)) {
      errors.incidentDate = 'invalidDate';
    } else {
      const parsed = new Date(`${candidate}T00:00:00Z`);
      const tomorrow = new Date(Date.now() + 24 * 60 * 60 * 1000);
      if (Number.isNaN(parsed.getTime()) || parsed > tomorrow) {
        errors.incidentDate = 'invalidDate';
      }
    }
  }

  if (input.optionalContact.trim().length > 200) {
    errors.optionalContact = 'invalidContact';
  }

  return errors;
}

/** Validates optional client-side report attachment file size and MIME allowlist. */
export function validateReportAttachmentFile(file: {
  size: number;
  type: string;
}): { valid: boolean; errorCode?: 'invalidAttachmentType' | 'attachmentTooLarge' } {
  const mime = file.type.toLowerCase();
  if (
    !ALLOWED_REPORT_ATTACHMENT_MIMES.includes(
      mime as (typeof ALLOWED_REPORT_ATTACHMENT_MIMES)[number],
    )
  ) {
    return { valid: false, errorCode: 'invalidAttachmentType' };
  }
  if (file.size <= 0 || file.size > MAX_REPORT_ATTACHMENT_BYTES) {
    return { valid: false, errorCode: 'attachmentTooLarge' };
  }
  return { valid: true };
}

/** Determines whether the signed-in user may edit a discussion subject to moderation rules. */
export function canEditDiscussion(
  discussion: Pick<DiscussionRecord, 'authorId' | 'moderationStatus' | 'isLocked'>,
  userId: string | null | undefined,
): boolean {
  if (!userId || discussion.authorId !== userId) {
    return false;
  }
  return discussion.moderationStatus === 'published' && !discussion.isLocked;
}

/** Determines whether the user may delete a discussion (owners on published threads, moderators always). */
export function canDeleteDiscussion(
  discussion: Pick<DiscussionRecord, 'authorId' | 'moderationStatus'>,
  userId: string | null | undefined,
  role: PlatformRole | null | undefined,
): boolean {
  if (!userId) {
    return false;
  }
  if (role && MODERATOR_ROLES.includes(role)) {
    return true;
  }
  return discussion.authorId === userId && discussion.moderationStatus === 'published';
}

/** Determines whether the signed-in author may edit their published comment when the thread is unlocked. */
export function canEditComment(
  comment: Pick<DiscussionCommentRecord, 'authorId' | 'moderationStatus'>,
  discussionLocked: boolean,
  userId: string | null | undefined,
): boolean {
  if (!userId || discussionLocked || comment.authorId !== userId) {
    return false;
  }
  return comment.moderationStatus === 'published';
}

/** Determines whether the signed-in user or moderator may delete a comment. */
export function canDeleteComment(
  comment: Pick<DiscussionCommentRecord, 'authorId' | 'moderationStatus'>,
  userId: string | null | undefined,
  role: PlatformRole | null | undefined,
): boolean {
  if (!userId) {
    return false;
  }
  if (role && MODERATOR_ROLES.includes(role)) {
    return true;
  }
  return comment.authorId === userId && comment.moderationStatus === 'published';
}

/** Filters, sorts, and paginates community discussions consistently across preview and cached datasets. */
export function queryDiscussionList(
  records: readonly DiscussionRecord[],
  params: DiscussionQueryParams,
  source: 'supabase' | 'preview',
): PaginatedResult<DiscussionRecord> {
  const needle = params.search?.trim().toLowerCase() ?? '';
  const filtered = records.filter((item) => {
    if (!params.includeModerated && item.moderationStatus !== 'published') {
      return false;
    }
    if (params.categorySlug && item.categorySlug !== params.categorySlug) {
      return false;
    }
    if (needle) {
      const hay = `${item.title} ${item.body} ${item.authorName}`.toLowerCase();
      if (!hay.includes(needle)) {
        return false;
      }
    }
    return true;
  });

  if (params.sort === 'popular') {
    filtered.sort((a, b) => {
      if (b.commentCount !== a.commentCount) {
        return b.commentCount - a.commentCount;
      }
      return b.createdAt.localeCompare(a.createdAt);
    });
  } else {
    filtered.sort((a, b) => b.createdAt.localeCompare(a.createdAt));
  }

  return paginateItems(
    filtered,
    params.page ?? 1,
    params.pageSize ?? DISCUSSION_PAGE_SIZE,
    source,
  );
}
