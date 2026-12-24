import { AWARENESS_CATEGORIES, type CategoryId } from '../config/categories';
import type {
  DiscussionCommentRecord,
  DiscussionQueryParams,
  DiscussionRecord,
  DiscussionReportRecord,
  ModerationActionType,
  ModerationStatus,
} from '../types/community';
import type { PaginatedResult } from '../types/content';
import { queryDiscussionList } from '../utils/community';
import { mapAuthErrorCode } from '../utils/rbac';
import { getSupabaseClient } from './supabase/client';

function resolveCategoryId(slug: string): CategoryId {
  return AWARENESS_CATEGORIES.find((c) => c.slug === slug)?.id ?? 'civicRights';
}

/** Clearly labeled sample discussions shown strictly when Supabase is not yet connected. */
export const PREVIEW_DISCUSSIONS: readonly DiscussionRecord[] = [
  {
    id: 'preview-disc-education-literacy',
    categoryId: 'educationLiteracy',
    categorySlug: 'education-literacy',
    authorId: 'preview-user-1',
    authorName: 'Sita Adhikari',
    title: 'Community reading corners in rural wards: practical lessons',
    body: 'Several municipalities in Gandaki and Lumbini have started Saturday reading circles using shared bilingual storybooks. What local coordination approaches worked best for keeping volunteer attendance steady across school holidays?',
    moderationStatus: 'published',
    isLocked: false,
    commentCount: 2,
    createdAt: '2026-11-12T08:15:00Z',
    updatedAt: '2026-11-14T10:30:00Z',
    isPreviewSample: true,
  },
  {
    id: 'preview-disc-civic-ward',
    categoryId: 'civicRights',
    categorySlug: 'civic-rights',
    authorId: 'preview-user-2',
    authorName: 'Ramesh Thapa',
    title: 'Preparing for ward-level public budget hearings',
    body: 'Citizen charters and annual ward hearing schedules help residents track road safety, water supply, and school grants. Share checklists that made your ward public audit easier to follow for first-time attendees.',
    moderationStatus: 'published',
    isLocked: false,
    commentCount: 1,
    createdAt: '2026-11-10T06:00:00Z',
    updatedAt: '2026-11-11T12:00:00Z',
    isPreviewSample: true,
  },
  {
    id: 'preview-disc-environment',
    categoryId: 'environmentClimate',
    categorySlug: 'environment-climate',
    authorId: 'preview-user-3',
    authorName: 'Binita Gurung',
    title: 'Household waste segregation drives before monsoon season',
    body: 'Blocking roadside drains with single-use plastics worsens urban waterlogging every monsoon. How are neighborhood youth clubs coordinating compost bins with municipal collection schedules?',
    moderationStatus: 'published',
    isLocked: false,
    commentCount: 0,
    createdAt: '2026-11-08T04:45:00Z',
    updatedAt: '2026-11-08T04:45:00Z',
    isPreviewSample: true,
  },
];

export const PREVIEW_COMMENTS: readonly DiscussionCommentRecord[] = [
  {
    id: 'preview-comment-1',
    discussionId: 'preview-disc-education-literacy',
    parentCommentId: null,
    authorId: 'preview-user-4',
    authorName: 'Prakash Shrestha',
    body: 'Pairing secondary-school student volunteers with ward library focal persons kept weekend sessions predictable without extra fees.',
    moderationStatus: 'published',
    createdAt: '2026-11-12T11:20:00Z',
    updatedAt: '2026-11-12T11:20:00Z',
  },
  {
    id: 'preview-comment-2',
    discussionId: 'preview-disc-education-literacy',
    parentCommentId: 'preview-comment-1',
    authorId: 'preview-user-1',
    authorName: 'Sita Adhikari',
    body: 'Agreed—publishing a simple monthly schedule at the ward notice board also brought parents into the reading sessions.',
    moderationStatus: 'published',
    createdAt: '2026-11-14T10:30:00Z',
    updatedAt: '2026-11-14T10:30:00Z',
  },
  {
    id: 'preview-comment-3',
    discussionId: 'preview-disc-civic-ward',
    parentCommentId: null,
    authorId: 'preview-user-5',
    authorName: 'Anju Maharjan',
    body: 'Requesting the printed summary sheet three days before the hearing lets community members prepare focused questions.',
    moderationStatus: 'published',
    createdAt: '2026-11-11T12:00:00Z',
    updatedAt: '2026-11-11T12:00:00Z',
  },
];

function mapDiscussionRow(row: Record<string, unknown>): DiscussionRecord {
  const cat = row.awareness_categories as Record<string, unknown> | undefined;
  const author = row.user_profiles as Record<string, unknown> | undefined;
  const categorySlug = String(cat?.slug ?? 'civic-rights');

  return {
    id: String(row.id),
    categoryId: resolveCategoryId(categorySlug),
    categorySlug,
    authorId: String(row.author_id),
    authorName: String(author?.display_name ?? 'Community member'),
    title: String(row.title ?? ''),
    body: String(row.body ?? ''),
    moderationStatus: (row.moderation_status as ModerationStatus) ?? 'published',
    isLocked: Boolean(row.is_locked),
    commentCount: Number(row.comment_count ?? 0),
    createdAt: String(row.created_at ?? ''),
    updatedAt: String(row.updated_at ?? ''),
    isPreviewSample: false,
  };
}

function mapCommentRow(row: Record<string, unknown>): DiscussionCommentRecord {
  const author = row.user_profiles as Record<string, unknown> | undefined;
  return {
    id: String(row.id),
    discussionId: String(row.discussion_id),
    parentCommentId: row.parent_comment_id ? String(row.parent_comment_id) : null,
    authorId: String(row.author_id),
    authorName: String(author?.display_name ?? 'Community member'),
    body: String(row.body ?? ''),
    moderationStatus: (row.moderation_status as ModerationStatus) ?? 'published',
    createdAt: String(row.created_at ?? ''),
    updatedAt: String(row.updated_at ?? ''),
  };
}

/** Lists published community discussions with category filtering, search, sorting, and pagination. */
export async function listDiscussions(
  params: DiscussionQueryParams,
): Promise<PaginatedResult<DiscussionRecord>> {
  const client = getSupabaseClient();
  if (!client) {
    return queryDiscussionList(PREVIEW_DISCUSSIONS, params, 'preview');
  }

  try {
    let query = client
      .from('discussions')
      .select(`
        id,
        category_id,
        author_id,
        title,
        body,
        moderation_status,
        is_locked,
        comment_count,
        created_at,
        updated_at,
        awareness_categories!inner(slug),
        user_profiles!inner(display_name)
      `);

    if (!params.includeModerated) {
      query = query.eq('moderation_status', 'published');
    }

    const { data, error } = await query;
    if (error || !data) {
      return queryDiscussionList(PREVIEW_DISCUSSIONS, params, 'preview');
    }

    const mapped = data.map((row) => mapDiscussionRow(row as unknown as Record<string, unknown>));
    return queryDiscussionList(mapped, params, 'supabase');
  } catch {
    return queryDiscussionList(PREVIEW_DISCUSSIONS, params, 'preview');
  }
}

/** Fetches a single discussion thread and its visible comments/replies cleanly. */
export async function fetchDiscussionDetail(id: string): Promise<{
  discussion: DiscussionRecord | null;
  comments: DiscussionCommentRecord[];
  source: 'supabase' | 'preview';
}> {
  const client = getSupabaseClient();
  if (!client) {
    const discussion = PREVIEW_DISCUSSIONS.find((d) => d.id === id) ?? null;
    const comments = PREVIEW_COMMENTS.filter((c) => c.discussionId === id);
    return { discussion, comments, source: 'preview' };
  }

  try {
    const [discRes, commentsRes] = await Promise.all([
      client
        .from('discussions')
        .select(`
          id,
          category_id,
          author_id,
          title,
          body,
          moderation_status,
          is_locked,
          comment_count,
          created_at,
          updated_at,
          awareness_categories!inner(slug),
          user_profiles!inner(display_name)
        `)
        .eq('id', id)
        .maybeSingle(),
      client
        .from('discussion_comments')
        .select(`
          id,
          discussion_id,
          parent_comment_id,
          author_id,
          body,
          moderation_status,
          created_at,
          updated_at,
          user_profiles!inner(display_name)
        `)
        .eq('discussion_id', id)
        .order('created_at', { ascending: true }),
    ]);

    if (discRes.error) {
      const previewDisc = PREVIEW_DISCUSSIONS.find((d) => d.id === id) ?? null;
      const previewComments = PREVIEW_COMMENTS.filter((c) => c.discussionId === id);
      return { discussion: previewDisc, comments: previewComments, source: 'preview' };
    }

    const discussion = discRes.data
      ? mapDiscussionRow(discRes.data as unknown as Record<string, unknown>)
      : null;
    const comments = (commentsRes.data ?? []).map((row) =>
      mapCommentRow(row as unknown as Record<string, unknown>),
    );
    return { discussion, comments, source: 'supabase' };
  } catch {
    return { discussion: null, comments: [], source: 'preview' };
  }
}

/** Creates a new published discussion for the authenticated user under a chosen category. */
export async function createDiscussion(params: {
  userId: string;
  categorySlug: string;
  title: string;
  body: string;
}): Promise<{ ok: boolean; discussionId?: string; errorCode?: string }> {
  const client = getSupabaseClient();
  if (!client) {
    return { ok: false, errorCode: 'serviceUnavailable' };
  }

  try {
    const { data: catRow, error: catErr } = await client
      .from('awareness_categories')
      .select('id')
      .eq('slug', params.categorySlug)
      .single();

    if (catErr || !catRow) {
      return { ok: false, errorCode: 'validationFailed' };
    }

    const { data, error } = await client
      .from('discussions')
      .insert({
        category_id: catRow.id,
        author_id: params.userId,
        title: params.title.trim(),
        body: params.body.trim(),
        moderation_status: 'published',
        is_locked: false,
      })
      .select('id')
      .single();

    if (error || !data) {
      return { ok: false, errorCode: mapAuthErrorCode(error?.message) };
    }

    return { ok: true, discussionId: String(data.id) };
  } catch {
    return { ok: false, errorCode: 'networkError' };
  }
}

/** Updates an author's own published, unlocked discussion. */
export async function updateDiscussion(params: {
  discussionId: string;
  categorySlug: string;
  title: string;
  body: string;
}): Promise<{ ok: boolean; errorCode?: string }> {
  const client = getSupabaseClient();
  if (!client) {
    return { ok: false, errorCode: 'serviceUnavailable' };
  }

  try {
    const { data: catRow, error: catErr } = await client
      .from('awareness_categories')
      .select('id')
      .eq('slug', params.categorySlug)
      .single();

    if (catErr || !catRow) {
      return { ok: false, errorCode: 'validationFailed' };
    }

    const { error } = await client
      .from('discussions')
      .update({
        category_id: catRow.id,
        title: params.title.trim(),
        body: params.body.trim(),
      })
      .eq('id', params.discussionId);

    if (error) {
      return { ok: false, errorCode: mapAuthErrorCode(error.message) };
    }
    return { ok: true };
  } catch {
    return { ok: false, errorCode: 'networkError' };
  }
}

/** Deletes a discussion owned by the signed-in user or managed by a moderator. */
export async function deleteDiscussion(discussionId: string): Promise<{ ok: boolean; errorCode?: string }> {
  const client = getSupabaseClient();
  if (!client) {
    return { ok: false, errorCode: 'serviceUnavailable' };
  }

  try {
    const { error } = await client.from('discussions').delete().eq('id', discussionId);
    if (error) {
      return { ok: false, errorCode: mapAuthErrorCode(error.message) };
    }
    return { ok: true };
  } catch {
    return { ok: false, errorCode: 'networkError' };
  }
}

/** Adds a comment or 1-level reply to an unlocked published discussion. */
export async function createDiscussionComment(params: {
  discussionId: string;
  userId: string;
  body: string;
  parentCommentId?: string | null;
}): Promise<{ ok: boolean; errorCode?: string }> {
  const client = getSupabaseClient();
  if (!client) {
    return { ok: false, errorCode: 'serviceUnavailable' };
  }

  try {
    const { error } = await client.from('discussion_comments').insert({
      discussion_id: params.discussionId,
      parent_comment_id: params.parentCommentId ?? null,
      author_id: params.userId,
      body: params.body.trim(),
      moderation_status: 'published',
    });

    if (error) {
      return { ok: false, errorCode: mapAuthErrorCode(error.message) };
    }
    return { ok: true };
  } catch {
    return { ok: false, errorCode: 'networkError' };
  }
}

/** Edits a signed-in user's own published comment. */
export async function updateDiscussionComment(
  commentId: string,
  body: string,
): Promise<{ ok: boolean; errorCode?: string }> {
  const client = getSupabaseClient();
  if (!client) {
    return { ok: false, errorCode: 'serviceUnavailable' };
  }

  try {
    const { error } = await client
      .from('discussion_comments')
      .update({ body: body.trim() })
      .eq('id', commentId);

    if (error) {
      return { ok: false, errorCode: mapAuthErrorCode(error.message) };
    }
    return { ok: true };
  } catch {
    return { ok: false, errorCode: 'networkError' };
  }
}

/** Deletes a comment owned by the caller or authorized moderator. */
export async function deleteDiscussionComment(commentId: string): Promise<{ ok: boolean; errorCode?: string }> {
  const client = getSupabaseClient();
  if (!client) {
    return { ok: false, errorCode: 'serviceUnavailable' };
  }

  try {
    const { error } = await client.from('discussion_comments').delete().eq('id', commentId);
    if (error) {
      return { ok: false, errorCode: mapAuthErrorCode(error.message) };
    }
    return { ok: true };
  } catch {
    return { ok: false, errorCode: 'networkError' };
  }
}

/** Files a community moderation flag against an inappropriate discussion or comment. */
export async function submitCommunityReport(params: {
  reporterId: string;
  targetType: 'discussion' | 'comment';
  targetId: string;
  reason: string;
}): Promise<{ ok: boolean; errorCode?: string }> {
  const client = getSupabaseClient();
  if (!client) {
    return { ok: false, errorCode: 'serviceUnavailable' };
  }

  try {
    const { error } = await client.from('discussion_reports').insert({
      reporter_id: params.reporterId,
      target_type: params.targetType,
      target_id: params.targetId,
      reason: params.reason.trim(),
      status: 'open',
    });

    if (error) {
      const lower = error.message.toLowerCase();
      if (lower.includes('duplicate') || lower.includes('unique')) {
        return { ok: false, errorCode: 'alreadyReported' };
      }
      return { ok: false, errorCode: mapAuthErrorCode(error.message) };
    }
    return { ok: true };
  } catch {
    return { ok: false, errorCode: 'networkError' };
  }
}

/** Loads open/reviewed community reports and moderated discussions for authorized moderators. */
export async function listModerationQueue(): Promise<{
  ok: boolean;
  reports: DiscussionReportRecord[];
  discussions: DiscussionRecord[];
  errorCode?: string;
}> {
  const client = getSupabaseClient();
  if (!client) {
    return { ok: false, reports: [], discussions: [], errorCode: 'serviceUnavailable' };
  }

  try {
    const [reportsRes, discussionsRes, commentsRes] = await Promise.all([
      client
        .from('discussion_reports')
        .select('id, reporter_id, target_type, target_id, reason, status, reviewed_by, reviewed_at, created_at')
        .order('created_at', { ascending: false }),
      client
        .from('discussions')
        .select(`
          id,
          category_id,
          author_id,
          title,
          body,
          moderation_status,
          is_locked,
          comment_count,
          created_at,
          updated_at,
          awareness_categories!inner(slug),
          user_profiles!inner(display_name)
        `)
        .order('updated_at', { ascending: false }),
      client
        .from('discussion_comments')
        .select('id, discussion_id, body, moderation_status'),
    ]);

    if (reportsRes.error || discussionsRes.error) {
      return {
        ok: false,
        reports: [],
        discussions: [],
        errorCode: mapAuthErrorCode(reportsRes.error?.message ?? discussionsRes.error?.message),
      };
    }

    const discussions = (discussionsRes.data ?? []).map((row) =>
      mapDiscussionRow(row as unknown as Record<string, unknown>),
    );
    const discussionById = new Map(discussions.map((d) => [d.id, d]));
    const commentById = new Map(
      (commentsRes.data ?? []).map((c) => [String(c.id), c]),
    );

    const reports: DiscussionReportRecord[] = (reportsRes.data ?? []).map((row) => {
      const targetType = row.target_type === 'comment' ? 'comment' : 'discussion';
      const targetId = String(row.target_id);
      if (targetType === 'discussion') {
        const target = discussionById.get(targetId);
        return {
          id: String(row.id),
          reporterId: String(row.reporter_id),
          targetType,
          targetId,
          reason: String(row.reason),
          status: row.status as DiscussionReportRecord['status'],
          reviewedBy: row.reviewed_by ? String(row.reviewed_by) : null,
          reviewedAt: row.reviewed_at ? String(row.reviewed_at) : null,
          createdAt: String(row.created_at),
          targetPreviewTitle: target?.title,
          targetPreviewBody: target?.body,
          targetModerationStatus: target?.moderationStatus,
          targetDiscussionId: target?.id,
        };
      }
      const comment = commentById.get(targetId);
      return {
        id: String(row.id),
        reporterId: String(row.reporter_id),
        targetType,
        targetId,
        reason: String(row.reason),
        status: row.status as DiscussionReportRecord['status'],
        reviewedBy: row.reviewed_by ? String(row.reviewed_by) : null,
        reviewedAt: row.reviewed_at ? String(row.reviewed_at) : null,
        createdAt: String(row.created_at),
        targetPreviewBody: comment ? String(comment.body ?? '') : undefined,
        targetModerationStatus: comment
          ? (comment.moderation_status as ModerationStatus)
          : undefined,
        targetDiscussionId: comment ? String(comment.discussion_id) : undefined,
      };
    });

    return { ok: true, reports, discussions };
  } catch {
    return { ok: false, reports: [], discussions: [], errorCode: 'networkError' };
  }
}

/** Executes a server-guarded moderation action (hide, unhide, remove, lock, dismiss) with audit log. */
export async function moderateCommunityTarget(params: {
  targetType: 'discussion' | 'comment' | 'report';
  targetId: string;
  action: ModerationActionType;
  notes?: string;
  reportId?: string;
}): Promise<{ ok: boolean; errorCode?: string }> {
  const client = getSupabaseClient();
  if (!client) {
    return { ok: false, errorCode: 'serviceUnavailable' };
  }

  try {
    const { error } = await client.rpc('apply_discussion_moderation', {
      p_target_type: params.targetType,
      p_target_id: params.targetId,
      p_action: params.action,
      p_notes: params.notes?.trim() || null,
      p_report_id: params.reportId ?? null,
    });
    if (error) {
      return { ok: false, errorCode: mapAuthErrorCode(error.message) };
    }
    return { ok: true };
  } catch {
    return { ok: false, errorCode: 'networkError' };
  }
}
