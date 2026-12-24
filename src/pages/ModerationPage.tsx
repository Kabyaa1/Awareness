import { useCallback, useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { Eye, EyeOff, Lock, Trash2, Unlock } from 'lucide-react';
import { AdminLayout } from '../components/admin/AdminLayout';
import { Badge } from '../components/ui/Badge';
import { Button, getButtonClasses } from '../components/ui/Button';
import { Card } from '../components/ui/Card';
import { EmptyState } from '../components/ui/EmptyState';
import { Input } from '../components/ui/Input';
import { LoadingState } from '../components/ui/LoadingState';
import { useNotifications } from '../components/ui/Notification';
import { useAuth } from '../context/AuthContext';
import { useI18n } from '../i18n/I18nContext';
import { listModerationActionHistory } from '../services/adminService';
import { listModerationQueue, moderateCommunityTarget } from '../services/communityService';
import type { ModerationHistoryRecord } from '../types/admin';
import type { DiscussionRecord, DiscussionReportRecord, ModerationActionType } from '../types/community';
import { formatPublishedDate } from '../utils/content';

/** Moderator workspace inside AdminLayout supporting reported content queue and full moderation decision history. */
export default function ModerationPage() {
  const { isConfigured } = useAuth();
  const { locale, t } = useI18n();
  const { notify } = useNotifications();

  const [activeTab, setActiveTab] = useState<'queue' | 'history'>('queue');
  const [loading, setLoading] = useState(true);
  const [reports, setReports] = useState<DiscussionReportRecord[]>([]);
  const [discussions, setDiscussions] = useState<DiscussionRecord[]>([]);
  const [history, setHistory] = useState<ModerationHistoryRecord[]>([]);
  const [notesByTarget, setNotesByTarget] = useState<Record<string, string>>({});
  const [busyKey, setBusyKey] = useState<string | null>(null);

  const loadQueue = useCallback(async () => {
    setLoading(true);
    const [queueRes, historyRes] = await Promise.all([
      listModerationQueue(),
      listModerationActionHistory(),
    ]);
    setReports(queueRes.reports);
    setDiscussions(queueRes.discussions);
    setHistory(historyRes);
    setLoading(false);
  }, []);

  useEffect(() => {
    if (isConfigured) {
      void loadQueue();
    } else {
      setLoading(false);
    }
  }, [isConfigured, loadQueue]);

  async function applyAction(params: {
    targetType: 'discussion' | 'comment' | 'report';
    targetId: string;
    action: ModerationActionType;
    noteKey: string;
    reportId?: string;
  }) {
    setBusyKey(`${params.targetId}:${params.action}`);
    const res = await moderateCommunityTarget({
      targetType: params.targetType,
      targetId: params.targetId,
      action: params.action,
      notes: notesByTarget[params.noteKey] ?? '',
      reportId: params.reportId,
    });
    setBusyKey(null);

    if (!res.ok) {
      notify({ variant: 'error', title: t.account.errors.forbidden });
      return;
    }

    notify({
      variant: 'success',
      title: t.community.actionSavedTitle,
      description: t.community.actionSavedBody,
    });
    await loadQueue();
  }

  return (
    <AdminLayout title={t.community.moderationTitle} description={t.community.moderationLead}>
      <div className="space-y-8">
        <div className="flex flex-wrap gap-2 border-b border-border-default pb-3" role="tablist">
          <button
            type="button"
            role="tab"
            aria-selected={activeTab === 'queue'}
            onClick={() => setActiveTab('queue')}
            className={[
              'min-h-[44px] rounded-[var(--radius-sm)] border px-4 py-2 text-sm font-medium cursor-pointer',
              activeTab === 'queue'
                ? 'border-civic-blue bg-civic-blue-soft text-civic-blue font-semibold'
                : 'border-border-default bg-surface text-ink-secondary',
            ].join(' ')}
          >
            {t.admin.modTabQueue} ({reports.length})
          </button>
          <button
            type="button"
            role="tab"
            aria-selected={activeTab === 'history'}
            onClick={() => setActiveTab('history')}
            className={[
              'min-h-[44px] rounded-[var(--radius-sm)] border px-4 py-2 text-sm font-medium cursor-pointer',
              activeTab === 'history'
                ? 'border-civic-blue bg-civic-blue-soft text-civic-blue font-semibold'
                : 'border-border-default bg-surface text-ink-secondary',
            ].join(' ')}
          >
            {t.admin.modTabHistory} ({history.length})
          </button>
        </div>

        {!isConfigured ? (
          <EmptyState
            title={t.account.moderationTitle}
            description={t.account.supabaseRequiredNotice}
            action={
              <Link to="/status" className={getButtonClasses('secondary')}>
                {t.account.checkStatusLink}
              </Link>
            }
          />
        ) : loading ? (
          <LoadingState label={t.common.loading} />
        ) : activeTab === 'history' ? (
          <section aria-labelledby="mod-history-heading">
            <h2
              id="mod-history-heading"
              className="font-display text-xl font-bold text-ink-primary"
            >
              {t.admin.modHistoryHeading}
            </h2>
            {history.length === 0 ? (
              <div className="mt-4">
                <EmptyState
                  title={t.admin.modHistoryHeading}
                  description={t.admin.modHistoryEmpty}
                />
              </div>
            ) : (
              <div className="mt-4 overflow-x-auto rounded-[var(--radius-md)] border border-border-subtle bg-surface">
                <table className="w-full min-w-[700px] border-collapse text-left text-sm">
                  <thead>
                    <tr className="border-b border-border-default bg-canvas text-xs font-semibold uppercase tracking-[0.04em] text-ink-muted">
                      <th className="px-4 py-3">{t.admin.auditColumns.timestamp}</th>
                      <th className="px-4 py-3">{t.admin.auditColumns.actor}</th>
                      <th className="px-4 py-3">{t.admin.auditColumns.action}</th>
                      <th className="px-4 py-3">{t.admin.auditColumns.target}</th>
                      <th className="px-4 py-3">{t.admin.auditColumns.summary}</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-border-subtle">
                    {history.map((item) => (
                      <tr key={item.id} className="hover:bg-canvas/70">
                        <td className="whitespace-nowrap px-4 py-3 font-mono text-xs tabular-nums text-ink-muted">
                          {formatPublishedDate(item.createdAt, locale)}
                        </td>
                        <td className="px-4 py-3 font-medium text-ink-primary">
                          {item.actorName}
                        </td>
                        <td className="px-4 py-3 font-mono text-xs font-semibold text-civic-blue">
                          {item.action}
                        </td>
                        <td className="px-4 py-3 font-mono text-xs text-ink-muted">
                          {item.targetType}:{item.targetId.slice(0, 8)}
                        </td>
                        <td className="px-4 py-3 text-ink-secondary">
                          {item.notes || '—'}
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            )}
          </section>
        ) : (
          <div className="space-y-12">
            <section aria-labelledby="reports-queue-heading">
              <h2
                id="reports-queue-heading"
                className="font-display text-2xl font-bold text-ink-primary"
              >
                {t.community.openReportsHeading}
              </h2>

              {reports.length === 0 ? (
                <div className="mt-5">
                  <EmptyState
                    title={t.community.openReportsHeading}
                    description={t.community.noReportsOpen}
                  />
                </div>
              ) : (
                <div className="mt-5 space-y-4">
                  {reports.map((rep) => (
                    <Card key={rep.id}>
                      <div className="flex flex-wrap items-center justify-between gap-2">
                        <div className="flex flex-wrap items-center gap-2">
                          <Badge variant="info">
                            {rep.targetType === 'discussion'
                              ? t.community.reportTargetDiscussion
                              : t.community.reportTargetComment}
                          </Badge>
                          <Badge
                            variant={
                              rep.status === 'open'
                                ? 'warning'
                                : rep.status === 'actioned'
                                  ? 'error'
                                  : 'neutral'
                            }
                          >
                            {t.community.reportStatuses[rep.status]}
                          </Badge>
                          {rep.targetModerationStatus ? (
                            <Badge variant="neutral">
                              {t.community.statuses[rep.targetModerationStatus]}
                            </Badge>
                          ) : null}
                        </div>
                        <span className="font-mono text-xs tabular-nums text-ink-muted">
                          {formatPublishedDate(rep.createdAt, locale)}
                        </span>
                      </div>

                      {rep.targetPreviewTitle ? (
                        <h3 className="mt-3 font-display text-lg font-semibold text-ink-primary">
                          {rep.targetPreviewTitle}
                        </h3>
                      ) : null}

                      {rep.targetPreviewBody ? (
                        <p className="mt-2 rounded-[var(--radius-sm)] border border-border-subtle bg-canvas p-3 text-sm text-ink-secondary">
                          {rep.targetPreviewBody}
                        </p>
                      ) : null}

                      <p className="mt-3 text-sm text-ink-primary">
                        <span className="font-semibold">
                          {t.community.reportReasonHeading}:{' '}
                        </span>
                        {rep.reason}
                      </p>

                      <div className="mt-4">
                        <Input
                          label={t.community.moderationNoteLabel}
                          placeholder={t.community.moderationNotePlaceholder}
                          value={notesByTarget[rep.id] ?? ''}
                          onChange={(e) =>
                            setNotesByTarget((prev) => ({
                              ...prev,
                              [rep.id]: e.target.value,
                            }))
                          }
                        />
                      </div>

                      <div className="mt-4 flex flex-wrap gap-2">
                        <Button
                          variant="secondary"
                          isLoading={busyKey === `${rep.targetId}:hide`}
                          onClick={() =>
                            void applyAction({
                              targetType: rep.targetType,
                              targetId: rep.targetId,
                              action: 'hide',
                              noteKey: rep.id,
                              reportId: rep.id,
                            })
                          }
                        >
                          <span className="inline-flex items-center gap-1.5">
                            <EyeOff className="h-4 w-4" aria-hidden="true" />
                            {t.community.hideContentAction}
                          </span>
                        </Button>
                        <Button
                          variant="danger"
                          isLoading={busyKey === `${rep.targetId}:remove`}
                          onClick={() =>
                            void applyAction({
                              targetType: rep.targetType,
                              targetId: rep.targetId,
                              action: 'remove',
                              noteKey: rep.id,
                              reportId: rep.id,
                            })
                          }
                        >
                          <span className="inline-flex items-center gap-1.5">
                            <Trash2 className="h-4 w-4" aria-hidden="true" />
                            {t.community.removeContentAction}
                          </span>
                        </Button>
                        <Button
                          variant="ghost"
                          isLoading={busyKey === `${rep.id}:dismiss_report`}
                          onClick={() =>
                            void applyAction({
                              targetType: 'report',
                              targetId: rep.id,
                              action: 'dismiss_report',
                              noteKey: rep.id,
                              reportId: rep.id,
                            })
                          }
                        >
                          {t.community.dismissReportAction}
                        </Button>
                        {rep.targetDiscussionId ? (
                          <Link
                            to={`/discussions/${rep.targetDiscussionId}`}
                            className={getButtonClasses('ghost', 'md')}
                          >
                            {t.community.openThreadLink}
                          </Link>
                        ) : null}
                      </div>
                    </Card>
                  ))}
                </div>
              )}
            </section>

            <section aria-labelledby="threads-moderation-heading">
              <h2
                id="threads-moderation-heading"
                className="font-display text-2xl font-bold text-ink-primary"
              >
                {t.community.allThreadsHeading}
              </h2>
              <div className="mt-5 space-y-4">
                {discussions.map((disc) => (
                  <Card key={disc.id}>
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <div className="flex flex-wrap items-center gap-2">
                        <Badge
                          variant={
                            disc.moderationStatus === 'published'
                              ? 'success'
                              : 'error'
                          }
                        >
                          {t.community.statuses[disc.moderationStatus]}
                        </Badge>
                        {disc.isLocked ? (
                          <Badge variant="warning">{t.community.lockedBadge}</Badge>
                        ) : null}
                      </div>
                      <span className="font-mono text-xs tabular-nums text-ink-muted">
                        {disc.authorName} · {formatPublishedDate(disc.createdAt, locale)}
                      </span>
                    </div>

                    <h3 className="mt-3 font-display text-lg font-semibold text-ink-primary">
                      {disc.title}
                    </h3>
                    <p className="mt-1 line-clamp-2 text-sm text-ink-secondary">
                      {disc.body}
                    </p>

                    <div className="mt-4">
                      <Input
                        label={t.community.moderationNoteLabel}
                        placeholder={t.community.moderationNotePlaceholder}
                        value={notesByTarget[disc.id] ?? ''}
                        onChange={(e) =>
                          setNotesByTarget((prev) => ({
                            ...prev,
                            [disc.id]: e.target.value,
                          }))
                        }
                      />
                    </div>

                    <div className="mt-4 flex flex-wrap gap-2">
                      {disc.moderationStatus === 'published' ? (
                        <Button
                          variant="secondary"
                          isLoading={busyKey === `${disc.id}:hide`}
                          onClick={() =>
                            void applyAction({
                              targetType: 'discussion',
                              targetId: disc.id,
                              action: 'hide',
                              noteKey: disc.id,
                            })
                          }
                        >
                          <span className="inline-flex items-center gap-1.5">
                            <EyeOff className="h-4 w-4" aria-hidden="true" />
                            {t.community.hideContentAction}
                          </span>
                        </Button>
                      ) : (
                        <Button
                          variant="secondary"
                          isLoading={busyKey === `${disc.id}:unhide`}
                          onClick={() =>
                            void applyAction({
                              targetType: 'discussion',
                              targetId: disc.id,
                              action: 'unhide',
                              noteKey: disc.id,
                            })
                          }
                        >
                          <span className="inline-flex items-center gap-1.5">
                            <Eye className="h-4 w-4" aria-hidden="true" />
                            {t.community.unhideContentAction}
                          </span>
                        </Button>
                      )}
                      <Button
                        variant="ghost"
                        isLoading={
                          busyKey ===
                          `${disc.id}:${disc.isLocked ? 'unlock' : 'lock'}`
                        }
                        onClick={() =>
                          void applyAction({
                            targetType: 'discussion',
                            targetId: disc.id,
                            action: disc.isLocked ? 'unlock' : 'lock',
                            noteKey: disc.id,
                          })
                        }
                      >
                        <span className="inline-flex items-center gap-1.5">
                          {disc.isLocked ? (
                            <Unlock className="h-4 w-4" aria-hidden="true" />
                          ) : (
                            <Lock className="h-4 w-4" aria-hidden="true" />
                          )}
                          {disc.isLocked
                            ? t.community.unlockThreadAction
                            : t.community.lockThreadAction}
                        </span>
                      </Button>
                      {disc.moderationStatus !== 'removed' ? (
                        <Button
                          variant="danger"
                          isLoading={busyKey === `${disc.id}:remove`}
                          onClick={() =>
                            void applyAction({
                              targetType: 'discussion',
                              targetId: disc.id,
                              action: 'remove',
                              noteKey: disc.id,
                            })
                          }
                        >
                          <span className="inline-flex items-center gap-1.5">
                            <Trash2 className="h-4 w-4" aria-hidden="true" />
                            {t.community.removeContentAction}
                          </span>
                        </Button>
                      ) : null}
                      <Link
                        to={`/discussions/${disc.id}`}
                        className={getButtonClasses('ghost', 'md')}
                      >
                        {t.community.openThreadLink}
                      </Link>
                    </div>
                  </Card>
                ))}
              </div>
            </section>
          </div>
        )}
      </div>
    </AdminLayout>
  );
}
