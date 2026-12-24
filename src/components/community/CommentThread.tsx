import { useState } from 'react';
import { Flag, Pencil, Reply, Trash2 } from 'lucide-react';
import { useI18n } from '../../i18n/I18nContext';
import type { PlatformRole } from '../../types/auth';
import type { DiscussionCommentRecord } from '../../types/community';
import {
  canDeleteComment,
  canEditComment,
  validateCommentInput,
} from '../../utils/community';
import { formatPublishedDate } from '../../utils/content';
import { Badge } from '../ui/Badge';
import { Button } from '../ui/Button';
import { Textarea } from '../ui/Input';

interface CommentThreadProps {
  comments: DiscussionCommentRecord[];
  discussionLocked: boolean;
  currentUserId: string | null;
  currentUserRole: PlatformRole | null;
  isPreviewMode: boolean;
  onReplySubmit: (parentCommentId: string, body: string) => Promise<boolean>;
  onEditSubmit: (commentId: string, body: string) => Promise<boolean>;
  onDeleteSubmit: (commentId: string) => Promise<void>;
  onReportSubmit: (commentId: string, reason: string) => Promise<boolean>;
}

/** Renders published top-level comments and nested replies with author edit/delete and flagging controls. */
export function CommentThread({
  comments,
  discussionLocked,
  currentUserId,
  currentUserRole,
  isPreviewMode,
  onReplySubmit,
  onEditSubmit,
  onDeleteSubmit,
  onReportSubmit,
}: CommentThreadProps) {
  const { locale, t } = useI18n();
  const [replyingToId, setReplyingToId] = useState<string | null>(null);
  const [replyText, setReplyText] = useState('');
  const [replyError, setReplyError] = useState('');

  const [editingId, setEditingId] = useState<string | null>(null);
  const [editText, setEditText] = useState('');
  const [editError, setEditError] = useState('');

  const [reportingId, setReportingId] = useState<string | null>(null);
  const [reportReason, setReportReason] = useState('');
  const [reportError, setReportError] = useState('');
  const [busyId, setBusyId] = useState<string | null>(null);

  const topLevel = comments.filter((c) => !c.parentCommentId);
  const repliesByParent = new Map<string, DiscussionCommentRecord[]>();
  for (const comment of comments) {
    if (comment.parentCommentId) {
      const list = repliesByParent.get(comment.parentCommentId) ?? [];
      list.push(comment);
      repliesByParent.set(comment.parentCommentId, list);
    }
  }

  async function handleReply(parentId: string) {
    const check = validateCommentInput(replyText);
    if (!check.valid) {
      setReplyError(
        t.account.errors[check.error as keyof typeof t.account.errors] ??
          t.account.errors.required,
      );
      return;
    }
    setReplyError('');
    setBusyId(parentId);
    const ok = await onReplySubmit(parentId, replyText);
    setBusyId(null);
    if (ok) {
      setReplyText('');
      setReplyingToId(null);
    }
  }

  async function handleSaveEdit(commentId: string) {
    const check = validateCommentInput(editText);
    if (!check.valid) {
      setEditError(
        t.account.errors[check.error as keyof typeof t.account.errors] ??
          t.account.errors.required,
      );
      return;
    }
    setEditError('');
    setBusyId(commentId);
    const ok = await onEditSubmit(commentId, editText);
    setBusyId(null);
    if (ok) {
      setEditingId(null);
      setEditText('');
    }
  }

  async function handleReport(commentId: string) {
    if (reportReason.trim().length < 5) {
      setReportError(t.community.reportReasonPlaceholder);
      return;
    }
    setReportError('');
    setBusyId(commentId);
    const ok = await onReportSubmit(commentId, reportReason);
    setBusyId(null);
    if (ok) {
      setReportingId(null);
      setReportReason('');
    }
  }

  function renderCommentItem(comment: DiscussionCommentRecord, isReply: boolean) {
    const allowEdit =
      !isPreviewMode && canEditComment(comment, discussionLocked, currentUserId);
    const allowDelete =
      !isPreviewMode && canDeleteComment(comment, currentUserId, currentUserRole);
    const allowReply =
      !isReply && !isPreviewMode && Boolean(currentUserId) && !discussionLocked;
    const allowReport =
      !isPreviewMode && Boolean(currentUserId) && comment.authorId !== currentUserId;

    return (
      <div
        key={comment.id}
        className={
          isReply
            ? 'ml-6 border-l-2 border-border-default pl-4 sm:ml-10'
            : 'rounded-[var(--radius-md)] border border-border-subtle bg-surface p-5'
        }
      >
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div className="flex flex-wrap items-center gap-2 text-xs text-ink-muted">
            <span className="text-sm font-semibold text-ink-primary">
              {comment.authorName}
            </span>
            <span>{formatPublishedDate(comment.createdAt, locale)}</span>
          </div>
          {comment.moderationStatus !== 'published' ? (
            <Badge variant="error">
              {t.community.statuses[comment.moderationStatus]}
            </Badge>
          ) : null}
        </div>

        {editingId === comment.id ? (
          <div className="mt-3 space-y-3">
            <Textarea
              label={t.community.editAction}
              value={editText}
              onChange={(e) => setEditText(e.target.value)}
              error={editError}
              rows={3}
            />
            <div className="flex flex-wrap gap-2">
              <Button
                variant="primary"
                isLoading={busyId === comment.id}
                onClick={() => handleSaveEdit(comment.id)}
              >
                {t.community.saveEditAction}
              </Button>
              <Button
                variant="ghost"
                onClick={() => {
                  setEditingId(null);
                  setEditError('');
                }}
              >
                {t.community.cancelAction}
              </Button>
            </div>
          </div>
        ) : (
          <p className="mt-2 whitespace-pre-line text-sm leading-relaxed text-ink-secondary">
            {comment.moderationStatus === 'published'
              ? comment.body
              : comment.moderationStatus === 'hidden'
                ? t.community.hiddenNotice
                : t.community.removedNotice}
          </p>
        )}

        <div className="mt-3 flex flex-wrap items-center gap-2">
          {allowReply ? (
            <Button
              variant="ghost"
              onClick={() => {
                setReplyingToId(replyingToId === comment.id ? null : comment.id);
                setReplyError('');
              }}
            >
              <span className="inline-flex items-center gap-1.5">
                <Reply className="h-3.5 w-3.5" aria-hidden="true" />
                {t.community.replyAction}
              </span>
            </Button>
          ) : null}
          {allowEdit ? (
            <Button
              variant="ghost"
              onClick={() => {
                setEditingId(comment.id);
                setEditText(comment.body);
                setEditError('');
              }}
            >
              <span className="inline-flex items-center gap-1.5">
                <Pencil className="h-3.5 w-3.5" aria-hidden="true" />
                {t.community.editAction}
              </span>
            </Button>
          ) : null}
          {allowDelete ? (
            <Button
              variant="danger"
              isLoading={busyId === comment.id}
              onClick={async () => {
                setBusyId(comment.id);
                await onDeleteSubmit(comment.id);
                setBusyId(null);
              }}
            >
              <span className="inline-flex items-center gap-1.5">
                <Trash2 className="h-3.5 w-3.5" aria-hidden="true" />
                {t.community.deleteAction}
              </span>
            </Button>
          ) : null}
          {allowReport ? (
            <Button
              variant="ghost"
              onClick={() => {
                setReportingId(reportingId === comment.id ? null : comment.id);
                setReportError('');
              }}
            >
              <span className="inline-flex items-center gap-1.5">
                <Flag className="h-3.5 w-3.5" aria-hidden="true" />
                {t.community.reportAction}
              </span>
            </Button>
          ) : null}
        </div>

        {replyingToId === comment.id ? (
          <div className="mt-4 space-y-3 border-t border-border-subtle pt-4">
            <Textarea
              label={t.community.replyAction}
              placeholder={t.community.replyPlaceholder}
              value={replyText}
              onChange={(e) => setReplyText(e.target.value)}
              error={replyError}
              rows={3}
            />
            <div className="flex flex-wrap gap-2">
              <Button
                variant="primary"
                isLoading={busyId === comment.id}
                onClick={() => handleReply(comment.id)}
              >
                {t.community.postCommentAction}
              </Button>
              <Button
                variant="ghost"
                onClick={() => {
                  setReplyingToId(null);
                  setReplyText('');
                }}
              >
                {t.community.cancelAction}
              </Button>
            </div>
          </div>
        ) : null}

        {reportingId === comment.id ? (
          <div className="mt-4 space-y-3 rounded-[var(--radius-sm)] border border-warning-border bg-warning-soft p-4">
            <Textarea
              label={t.community.reportReasonLabel}
              placeholder={t.community.reportReasonPlaceholder}
              value={reportReason}
              onChange={(e) => setReportReason(e.target.value)}
              error={reportError}
              rows={2}
            />
            <div className="flex flex-wrap gap-2">
              <Button
                variant="primary"
                isLoading={busyId === comment.id}
                onClick={() => handleReport(comment.id)}
              >
                {t.community.submitReportAction}
              </Button>
              <Button
                variant="ghost"
                onClick={() => {
                  setReportingId(null);
                  setReportReason('');
                }}
              >
                {t.community.cancelAction}
              </Button>
            </div>
          </div>
        ) : null}

        {!isReply ? (
          <div className="mt-4 space-y-3">
            {(repliesByParent.get(comment.id) ?? []).map((reply) =>
              renderCommentItem(reply, true),
            )}
          </div>
        ) : null}
      </div>
    );
  }

  return (
    <div className="space-y-4">
      {topLevel.map((comment) => renderCommentItem(comment, false))}
    </div>
  );
}
