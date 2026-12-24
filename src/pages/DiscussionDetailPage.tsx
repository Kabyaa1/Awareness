import { useCallback, useEffect, useState, type FormEvent } from 'react';
import { Link, useNavigate, useParams } from 'react-router-dom';
import { ArrowLeft, Flag, Lock, Pencil, Trash2 } from 'lucide-react';
import { AWARENESS_CATEGORIES, findCategoryBySlug } from '../config/categories';
import { useAuth } from '../context/AuthContext';
import { useI18n } from '../i18n/I18nContext';
import {
  createDiscussionComment,
  deleteDiscussion,
  deleteDiscussionComment,
  fetchDiscussionDetail,
  submitCommunityReport,
  updateDiscussion,
  updateDiscussionComment,
} from '../services/communityService';
import type { DiscussionCommentRecord, DiscussionRecord } from '../types/community';
import {
  canDeleteDiscussion,
  canEditDiscussion,
  validateCommentInput,
  validateDiscussionInput,
} from '../utils/community';
import { formatPublishedDate } from '../utils/content';
import { CommentThread } from '../components/community/CommentThread';
import { Badge } from '../components/ui/Badge';
import { Button, getButtonClasses } from '../components/ui/Button';
import { Card } from '../components/ui/Card';
import { EmptyState } from '../components/ui/EmptyState';
import { Input, Select, Textarea } from '../components/ui/Input';
import { LoadingState } from '../components/ui/LoadingState';
import { useNotifications } from '../components/ui/Notification';

/** Full discussion thread view supporting comments, replies, owner edits/deletes, and reporting. */
export default function DiscussionDetailPage() {
  const { id } = useParams();
  const navigate = useNavigate();
  const { isAuthenticated, isConfigured, role, user } = useAuth();
  const { locale, t } = useI18n();
  const { notify } = useNotifications();

  const [loading, setLoading] = useState(true);
  const [source, setSource] = useState<'supabase' | 'preview'>('preview');
  const [discussion, setDiscussion] = useState<DiscussionRecord | null>(null);
  const [comments, setComments] = useState<DiscussionCommentRecord[]>([]);

  const [editingThread, setEditingThread] = useState(false);
  const [editCategory, setEditCategory] = useState('');
  const [editTitle, setEditTitle] = useState('');
  const [editBody, setEditBody] = useState('');
  const [editErrors, setEditErrors] = useState<Record<string, string>>({});
  const [savingThread, setSavingThread] = useState(false);

  const [reportingThread, setReportingThread] = useState(false);
  const [reportReason, setReportReason] = useState('');
  const [reportError, setReportError] = useState('');
  const [reportingBusy, setReportingBusy] = useState(false);

  const [commentBody, setCommentBody] = useState('');
  const [commentError, setCommentError] = useState('');
  const [postingComment, setPostingComment] = useState(false);

  const loadThread = useCallback(async () => {
    if (!id) {
      setLoading(false);
      return;
    }
    setLoading(true);
    const data = await fetchDiscussionDetail(id);
    setDiscussion(data.discussion);
    setComments(data.comments);
    setSource(data.source);
    if (data.discussion) {
      setEditCategory(data.discussion.categorySlug);
      setEditTitle(data.discussion.title);
      setEditBody(data.discussion.body);
    }
    setLoading(false);
  }, [id]);

  useEffect(() => {
    void loadThread();
  }, [loadThread]);

  if (loading) {
    return (
      <div className="portal-container py-12">
        <LoadingState label={t.common.loading} />
      </div>
    );
  }

  if (!discussion) {
    return (
      <div className="portal-container py-12">
        <EmptyState
          title={t.community.notFoundTitle}
          description={t.community.notFoundBody}
          action={
            <Link to="/discussions" className={getButtonClasses('secondary')}>
              {t.community.backToCommunity}
            </Link>
          }
        />
      </div>
    );
  }

  const isPreview = source === 'preview' || !isConfigured;
  const category = findCategoryBySlug(discussion.categorySlug);
  const categoryLabel = category
    ? t.categories.items[category.id].title
    : discussion.categorySlug;

  const allowEditThread =
    !isPreview && canEditDiscussion(discussion, user?.id);
  const allowDeleteThread =
    !isPreview && canDeleteDiscussion(discussion, user?.id, role);
  const allowReportThread =
    !isPreview &&
    isAuthenticated &&
    Boolean(user) &&
    discussion.authorId !== user?.id;

  async function handleSaveThreadEdit(event: FormEvent) {
    event.preventDefault();
    if (!discussion) return;
    const errors = validateDiscussionInput({
      categorySlug: editCategory,
      title: editTitle,
      body: editBody,
    });
    setEditErrors(errors);
    if (Object.keys(errors).length > 0) return;

    setSavingThread(true);
    const res = await updateDiscussion({
      discussionId: discussion.id,
      categorySlug: editCategory,
      title: editTitle,
      body: editBody,
    });
    setSavingThread(false);

    if (!res.ok) {
      notify({
        variant: 'error',
        title: t.account.errors.forbidden,
      });
      return;
    }

    notify({
      variant: 'success',
      title: t.community.discussionUpdatedTitle,
      description: t.community.discussionUpdatedBody,
    });
    setEditingThread(false);
    await loadThread();
  }

  async function handleDeleteThread() {
    if (!discussion) return;
    const res = await deleteDiscussion(discussion.id);
    if (!res.ok) {
      notify({ variant: 'error', title: t.account.errors.forbidden });
      return;
    }
    notify({
      variant: 'success',
      title: t.community.discussionDeletedTitle,
      description: t.community.discussionDeletedBody,
    });
    navigate('/discussions');
  }

  async function handleReportTarget(
    targetType: 'discussion' | 'comment',
    targetId: string,
    reason: string,
  ): Promise<boolean> {
    if (!user) return false;
    const res = await submitCommunityReport({
      reporterId: user.id,
      targetType,
      targetId,
      reason,
    });
    if (!res.ok) {
      notify({
        variant: 'warning',
        title:
          res.errorCode === 'alreadyReported'
            ? t.community.alreadyReportedNote
            : t.account.errors.unknownError,
      });
      return false;
    }
    notify({
      variant: 'success',
      title: t.community.reportSubmittedTitle,
      description: t.community.reportSubmittedBody,
    });
    return true;
  }

  async function handlePostTopComment(event: FormEvent) {
    event.preventDefault();
    if (!discussion || !user) return;
    const check = validateCommentInput(commentBody);
    if (!check.valid) {
      setCommentError(
        t.account.errors[check.error as keyof typeof t.account.errors] ??
          t.account.errors.required,
      );
      return;
    }
    setCommentError('');
    setPostingComment(true);
    const res = await createDiscussionComment({
      discussionId: discussion.id,
      userId: user.id,
      body: commentBody,
      parentCommentId: null,
    });
    setPostingComment(false);
    if (!res.ok) {
      notify({ variant: 'error', title: t.account.errors.forbidden });
      return;
    }
    setCommentBody('');
    notify({
      variant: 'success',
      title: t.community.commentPostedTitle,
      description: t.community.commentPostedBody,
    });
    await loadThread();
  }

  return (
    <div className="portal-container py-10 md:py-12">
      <div className="mx-auto max-w-4xl">
        <Link
          to="/discussions"
          className="inline-flex min-h-[44px] items-center gap-2 text-sm font-semibold text-civic-blue hover:text-civic-blue-hover"
        >
          <ArrowLeft className="h-4 w-4" aria-hidden="true" />
          <span>{t.community.backToCommunity}</span>
        </Link>

        {isPreview ? (
          <div
            role="note"
            className="mt-4 rounded-[var(--radius-md)] border border-info-border bg-info-soft px-4 py-3 text-sm text-info"
          >
            {t.community.previewNotice}
          </div>
        ) : null}

        <Card className="mt-6">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <span className="text-xs font-semibold uppercase tracking-[0.04em] text-civic-blue">
              {categoryLabel}
            </span>
            <div className="flex flex-wrap items-center gap-2">
              {discussion.isLocked ? (
                <Badge variant="warning" showIcon={false}>
                  <span className="inline-flex items-center gap-1">
                    <Lock className="h-3 w-3" aria-hidden="true" />
                    {t.community.lockedBadge}
                  </span>
                </Badge>
              ) : null}
              {discussion.moderationStatus !== 'published' ? (
                <Badge variant="error">
                  {t.community.statuses[discussion.moderationStatus]}
                </Badge>
              ) : null}
            </div>
          </div>

          {editingThread ? (
            <form onSubmit={handleSaveThreadEdit} className="mt-4 space-y-4">
              <Select
                label={t.community.categoryLabel}
                value={editCategory}
                onChange={(e) => setEditCategory(e.target.value)}
              >
                {AWARENESS_CATEGORIES.map((cat) => (
                  <option key={cat.id} value={cat.slug}>
                    {t.categories.items[cat.id].title}
                  </option>
                ))}
              </Select>
              <Input
                label={t.community.titleLabel}
                value={editTitle}
                onChange={(e) => setEditTitle(e.target.value)}
                error={
                  editErrors.title
                    ? t.account.errors[
                        editErrors.title as keyof typeof t.account.errors
                      ]
                    : undefined
                }
              />
              <Textarea
                label={t.community.bodyLabel}
                value={editBody}
                onChange={(e) => setEditBody(e.target.value)}
                error={
                  editErrors.body
                    ? t.account.errors[
                        editErrors.body as keyof typeof t.account.errors
                      ]
                    : undefined
                }
                rows={5}
              />
              <div className="flex flex-wrap gap-2">
                <Button type="submit" variant="primary" isLoading={savingThread}>
                  {t.community.saveEditAction}
                </Button>
                <Button variant="ghost" onClick={() => setEditingThread(false)}>
                  {t.community.cancelAction}
                </Button>
              </div>
            </form>
          ) : (
            <>
              <h1 className="mt-3 font-display text-display-md font-bold text-ink-primary">
                {discussion.title}
              </h1>
              <div className="mt-2 flex flex-wrap items-center gap-3 text-xs text-ink-muted">
                <span className="font-semibold text-ink-secondary">
                  {discussion.authorName}
                </span>
                <span>{formatPublishedDate(discussion.createdAt, locale)}</span>
              </div>
              <p className="mt-5 whitespace-pre-line text-base leading-[var(--leading-relaxed)] text-ink-secondary">
                {discussion.body}
              </p>
            </>
          )}

          {discussion.isLocked ? (
            <div
              role="status"
              className="mt-5 rounded-[var(--radius-sm)] border border-warning-border bg-warning-soft px-4 py-3 text-sm text-warning"
            >
              {t.community.lockedNotice}
            </div>
          ) : null}

          <div className="mt-6 flex flex-wrap items-center gap-2 border-t border-border-subtle pt-4">
            {allowEditThread ? (
              <Button variant="ghost" onClick={() => setEditingThread(true)}>
                <span className="inline-flex items-center gap-1.5">
                  <Pencil className="h-4 w-4" aria-hidden="true" />
                  {t.community.editAction}
                </span>
              </Button>
            ) : null}
            {allowDeleteThread ? (
              <Button variant="danger" onClick={handleDeleteThread}>
                <span className="inline-flex items-center gap-1.5">
                  <Trash2 className="h-4 w-4" aria-hidden="true" />
                  {t.community.deleteAction}
                </span>
              </Button>
            ) : null}
            {allowReportThread ? (
              <Button
                variant="ghost"
                onClick={() => setReportingThread((prev) => !prev)}
              >
                <span className="inline-flex items-center gap-1.5">
                  <Flag className="h-4 w-4" aria-hidden="true" />
                  {t.community.reportAction}
                </span>
              </Button>
            ) : null}
          </div>

          {reportingThread ? (
            <div className="mt-4 space-y-3 rounded-[var(--radius-sm)] border border-warning-border bg-warning-soft p-4">
              <p className="text-sm font-semibold text-ink-primary">
                {t.community.reportPromptTitle}
              </p>
              <Textarea
                label={t.community.reportReasonLabel}
                placeholder={t.community.reportReasonPlaceholder}
                value={reportReason}
                onChange={(e) => setReportReason(e.target.value)}
                error={reportError}
                rows={3}
              />
              <div className="flex flex-wrap gap-2">
                <Button
                  variant="primary"
                  isLoading={reportingBusy}
                  onClick={async () => {
                    if (reportReason.trim().length < 5) {
                      setReportError(t.community.reportReasonPlaceholder);
                      return;
                    }
                    setReportError('');
                    setReportingBusy(true);
                    const ok = await handleReportTarget(
                      'discussion',
                      discussion.id,
                      reportReason,
                    );
                    setReportingBusy(false);
                    if (ok) {
                      setReportingThread(false);
                      setReportReason('');
                    }
                  }}
                >
                  {t.community.submitReportAction}
                </Button>
                <Button
                  variant="ghost"
                  onClick={() => {
                    setReportingThread(false);
                    setReportError('');
                  }}
                >
                  {t.community.cancelAction}
                </Button>
              </div>
            </div>
          ) : null}
        </Card>

        <section className="mt-10" aria-labelledby="comments-heading">
          <h2
            id="comments-heading"
            className="font-display text-2xl font-bold text-ink-primary"
          >
            {t.community.commentsHeading}
          </h2>

          {!isPreview && isAuthenticated && !discussion.isLocked ? (
            <form
              onSubmit={handlePostTopComment}
              className="mt-5 rounded-[var(--radius-md)] border border-border-subtle bg-surface p-5 space-y-4"
            >
              <Textarea
                label={t.community.postCommentAction}
                placeholder={t.community.commentPlaceholder}
                value={commentBody}
                onChange={(e) => setCommentBody(e.target.value)}
                error={commentError}
                rows={3}
              />
              <Button type="submit" variant="primary" isLoading={postingComment}>
                {t.community.postCommentAction}
              </Button>
            </form>
          ) : !isAuthenticated ? (
            <div className="mt-5 flex flex-wrap items-center justify-between gap-3 rounded-[var(--radius-md)] border border-border-default bg-surface p-4">
              <p className="text-sm text-ink-secondary">
                {t.community.signInToComment}
              </p>
              <Link to="/login" className={getButtonClasses('secondary', 'md')}>
                {t.community.signInAction}
              </Link>
            </div>
          ) : null}

          <div className="mt-6">
            {comments.length === 0 ? (
              <EmptyState
                title={t.community.commentsHeading}
                description={t.community.noCommentsYet}
              />
            ) : (
              <CommentThread
                comments={comments}
                discussionLocked={discussion.isLocked}
                currentUserId={user?.id ?? null}
                currentUserRole={role}
                isPreviewMode={isPreview}
                onReplySubmit={async (parentId, body) => {
                  if (!user) return false;
                  const res = await createDiscussionComment({
                    discussionId: discussion.id,
                    userId: user.id,
                    body,
                    parentCommentId: parentId,
                  });
                  if (!res.ok) {
                    notify({ variant: 'error', title: t.account.errors.forbidden });
                    return false;
                  }
                  await loadThread();
                  return true;
                }}
                onEditSubmit={async (commentId, body) => {
                  const res = await updateDiscussionComment(commentId, body);
                  if (!res.ok) {
                    notify({ variant: 'error', title: t.account.errors.forbidden });
                    return false;
                  }
                  await loadThread();
                  return true;
                }}
                onDeleteSubmit={async (commentId) => {
                  const res = await deleteDiscussionComment(commentId);
                  if (!res.ok) {
                    notify({ variant: 'error', title: t.account.errors.forbidden });
                    return;
                  }
                  await loadThread();
                }}
                onReportSubmit={(commentId, reason) =>
                  handleReportTarget('comment', commentId, reason)
                }
              />
            )}
          </div>
        </section>
      </div>
    </div>
  );
}
