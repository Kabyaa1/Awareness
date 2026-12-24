import type { CategoryId } from '../config/categories';

/** Lifecycle visibility states for community discussions and comments. */
export type ModerationStatus = 'published' | 'hidden' | 'removed';

/** Sorting modes available on the community discussion directory. */
export type DiscussionSortOrder = 'recent' | 'popular';

/** Resolution states for user-submitted moderation reports on discussions or comments. */
export type DiscussionReportStatus = 'open' | 'reviewed' | 'dismissed' | 'actioned';

/** Moderator actions audited via the apply_discussion_moderation RPC. */
export type ModerationActionType =
  | 'hide'
  | 'unhide'
  | 'remove'
  | 'lock'
  | 'unlock'
  | 'dismiss_report'
  | 'action_report';

/** Canonical private anonymous report categories. */
export type ReportCategorySlug =
  | 'education_issues'
  | 'womens_rights'
  | 'child_protection'
  | 'environment_issues'
  | 'civic_public_service'
  | 'other_social';

/** Private administrative lifecycle statuses for anonymous reports. */
export type ReportStatus =
  | 'submitted'
  | 'under_review'
  | 'in_progress'
  | 'resolved'
  | 'closed'
  | 'rejected';

/** Public community discussion record mapped cleanly from Supabase or labeled preview data. */
export interface DiscussionRecord {
  id: string;
  categoryId: CategoryId;
  categorySlug: string;
  authorId: string;
  authorName: string;
  title: string;
  body: string;
  moderationStatus: ModerationStatus;
  isLocked: boolean;
  commentCount: number;
  createdAt: string;
  updatedAt: string;
  isPreviewSample?: boolean;
}

/** Public discussion comment or 1-level reply record. */
export interface DiscussionCommentRecord {
  id: string;
  discussionId: string;
  parentCommentId: string | null;
  authorId: string;
  authorName: string;
  body: string;
  moderationStatus: ModerationStatus;
  createdAt: string;
  updatedAt: string;
}

/** Moderation queue item representing a citizen report against a discussion or comment. */
export interface DiscussionReportRecord {
  id: string;
  reporterId: string;
  targetType: 'discussion' | 'comment';
  targetId: string;
  reason: string;
  status: DiscussionReportStatus;
  reviewedBy: string | null;
  reviewedAt: string | null;
  createdAt: string;
  targetPreviewTitle?: string;
  targetPreviewBody?: string;
  targetModerationStatus?: ModerationStatus;
  targetDiscussionId?: string;
}

/** Query filter parameters for listing community discussions. */
export interface DiscussionQueryParams {
  categorySlug?: string;
  search?: string;
  sort?: DiscussionSortOrder;
  page?: number;
  pageSize?: number;
  includeModerated?: boolean;
}

/** Client-side attachment prepared for server validation via POST /api/reports. */
export interface ReportAttachmentDraft {
  id: string;
  filename: string;
  mimeType: 'image/jpeg' | 'image/png' | 'image/webp' | 'application/pdf';
  sizeBytes: number;
  contentBase64: string;
}

/** Public anonymous report submission payload sent to /api/reports. */
export interface AnonymousReportSubmissionInput {
  category: ReportCategorySlug;
  title: string;
  description: string;
  generalLocation: string;
  incidentDate: string;
  optionalContact: string;
  website: string;
  attachments: Array<{
    filename: string;
    mimeType: string;
    contentBase64: string;
  }>;
}

/** Non-sensitive confirmation metadata returned after successful report submission. */
export interface ReportSubmissionReceipt {
  ok: boolean;
  referenceCode?: string;
  category?: ReportCategorySlug;
  submittedAt?: string;
  persisted?: boolean;
  errorCode?: string;
}

/** Private anonymous report record visible exclusively to authorized staff/administrators. */
export interface AnonymousReportRecord {
  id: string;
  referenceCode: string;
  categorySlug: ReportCategorySlug;
  title: string;
  description: string;
  generalLocation: string | null;
  incidentDate: string | null;
  optionalContact: string | null;
  status: ReportStatus;
  assignedTo: string | null;
  assignedToName: string | null;
  isSensitiveChildProtection: boolean;
  retentionExpiresAt: string;
  createdAt: string;
  updatedAt: string;
}

/** Attachment metadata attached to a private report. */
export interface ReportAttachmentRecord {
  id: string;
  reportId: string;
  storagePath: string;
  originalFilename: string;
  mimeType: string;
  fileSizeBytes: number;
  createdAt: string;
}

/** Isolated internal note authored by an authorized case reviewer. */
export interface ReportInternalNoteRecord {
  id: string;
  reportId: string;
  authorId: string | null;
  note: string;
  createdAt: string;
}

/** Immutable audit entry tracking status changes, assignments, and note additions. */
export interface ReportAssignmentHistoryRecord {
  id: string;
  reportId: string;
  actorId: string | null;
  actionType: 'created' | 'status_updated' | 'assigned' | 'note_added';
  previousValue: string | null;
  newValue: string | null;
  details: string | null;
  createdAt: string;
}

/** Aggregated private case detail loaded exclusively for authorized handlers. */
export interface PrivateReportDetail {
  report: AnonymousReportRecord;
  attachments: ReportAttachmentRecord[];
  internalNotes: ReportInternalNoteRecord[];
  history: ReportAssignmentHistoryRecord[];
}
