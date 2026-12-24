import { useCallback, useEffect, useState, type FormEvent } from 'react';
import { Link } from 'react-router-dom';
import { Download, ShieldAlert } from 'lucide-react';
import { AdminLayout } from '../components/admin/AdminLayout';
import { useAuth } from '../context/AuthContext';
import { useI18n } from '../i18n/I18nContext';
import {
  createSignedAttachmentDownloadUrl,
  fetchPrivateReportDetail,
  listAssignableHandlers,
  listPrivateReports,
  updatePrivateReportCase,
} from '../services/reportingService';
import type {
  AnonymousReportRecord,
  PrivateReportDetail,
  ReportStatus,
} from '../types/community';
import { REPORT_CATEGORY_SLUGS, REPORT_STATUS_VALUES } from '../utils/community';
import { formatPublishedDate } from '../utils/content';
import { canViewReportCategory } from '../utils/rbac';
import { Badge } from '../components/ui/Badge';
import { Button, getButtonClasses } from '../components/ui/Button';
import { Card } from '../components/ui/Card';
import { EmptyState } from '../components/ui/EmptyState';
import { Select, Textarea } from '../components/ui/Input';
import { LoadingState } from '../components/ui/LoadingState';
import { useNotifications } from '../components/ui/Notification';

/** Restricted administrative console for triaging private anonymous reports and child-protection isolation. */
export default function AdminReportsPage() {
  const { isConfigured, profile, role } = useAuth();
  const { locale, t } = useI18n();
  const { notify } = useNotifications();

  const [categoryFilter, setCategoryFilter] = useState('');
  const [statusFilter, setStatusFilter] = useState('');
  const [loading, setLoading] = useState(true);
  const [reports, setReports] = useState<AnonymousReportRecord[]>([]);
  const [handlers, setHandlers] = useState<
    Array<{
      id: string;
      displayName: string;
      role: string;
      canHandleChildProtection: boolean;
    }>
  >([]);

  const [selectedId, setSelectedId] = useState<string | null>(null);
  const [detailLoading, setDetailLoading] = useState(false);
  const [detail, setDetail] = useState<PrivateReportDetail | null>(null);

  const [nextStatus, setNextStatus] = useState<ReportStatus>('submitted');
  const [assignTo, setAssignTo] = useState('');
  const [internalNote, setInternalNote] = useState('');
  const [saving, setSaving] = useState(false);

  const hasChildProtectionClearance =
    role === 'super_admin' || Boolean(profile?.canHandleChildProtection);

  const visibleCategories = REPORT_CATEGORY_SLUGS.filter((slug) =>
    canViewReportCategory(role, profile?.canHandleChildProtection, slug),
  );

  const loadQueue = useCallback(async () => {
    setLoading(true);
    const [reportsRes, handlersRes] = await Promise.all([
      listPrivateReports({
        category: categoryFilter || undefined,
        status: statusFilter || undefined,
      }),
      listAssignableHandlers(),
    ]);
    setReports(reportsRes.reports);
    setHandlers(handlersRes);
    setLoading(false);
  }, [categoryFilter, statusFilter]);

  useEffect(() => {
    if (isConfigured) {
      void loadQueue();
    } else {
      setLoading(false);
    }
  }, [isConfigured, loadQueue]);

  async function selectReport(reportId: string) {
    setSelectedId(reportId);
    setDetailLoading(true);
    const res = await fetchPrivateReportDetail(reportId);
    setDetailLoading(false);
    if (!res.ok || !res.detail) {
      setDetail(null);
      notify({ variant: 'error', title: t.account.errors.forbidden });
      return;
    }
    setDetail(res.detail);
    setNextStatus(res.detail.report.status);
    setAssignTo(res.detail.report.assignedTo ?? '');
    setInternalNote('');
  }

  async function handleSaveCase(event: FormEvent) {
    event.preventDefault();
    if (!detail) return;
    setSaving(true);
    const res = await updatePrivateReportCase({
      reportId: detail.report.id,
      nextStatus,
      assignTo: assignTo || null,
      internalNote,
    });
    setSaving(false);

    if (!res.ok) {
      notify({ variant: 'error', title: t.account.errors.forbidden });
      return;
    }

    notify({
      variant: 'success',
      title: t.reporting.caseSavedTitle,
      description: t.reporting.caseSavedBody,
    });
    await Promise.all([loadQueue(), selectReport(detail.report.id)]);
  }

  async function handleOpenAttachment(storagePath: string) {
    const signedUrl = await createSignedAttachmentDownloadUrl(storagePath);
    if (!signedUrl || !signedUrl.startsWith('https://')) {
      notify({ variant: 'error', title: t.account.errors.forbidden });
      return;
    }
    const anchor = document.createElement('a');
    anchor.href = signedUrl;
    anchor.target = '_blank';
    anchor.rel = 'noopener noreferrer';
    anchor.click();
  }

  return (
    <AdminLayout title={t.reporting.adminTitle} description={t.reporting.adminLead}>
      <div className="space-y-8">
        {!hasChildProtectionClearance ? (
          <div
            role="note"
            className="flex items-start gap-3 rounded-[var(--radius-md)] border border-warning-border bg-warning-soft p-5"
          >
            <ShieldAlert className="mt-0.5 h-5 w-5 shrink-0 text-warning" aria-hidden="true" />
            <div>
              <h2 className="text-sm font-bold text-warning">
                {t.reporting.adminChildProtectionBannerTitle}
              </h2>
              <p className="mt-1 text-sm text-ink-secondary">
                {t.reporting.adminChildProtectionBannerBody}
              </p>
            </div>
          </div>
        ) : null}

        {!isConfigured ? (
          <EmptyState
            title={t.reporting.adminTitle}
            description={t.account.supabaseRequiredNotice}
            action={
              <Link to="/status" className={getButtonClasses('secondary')}>
                {t.account.checkStatusLink}
              </Link>
            }
          />
        ) : (
          <>
            <div className="grid grid-cols-1 gap-4 rounded-[var(--radius-md)] border border-border-subtle bg-surface p-5 sm:grid-cols-2">
              <Select
                label={t.reporting.filterCategoryLabel}
                value={categoryFilter}
                onChange={(e) => setCategoryFilter(e.target.value)}
              >
                <option value="">{t.reporting.allCategories}</option>
                {visibleCategories.map((slug) => (
                  <option key={slug} value={slug}>
                    {t.reporting.categories[slug].label}
                  </option>
                ))}
              </Select>
              <Select
                label={t.reporting.filterStatusLabel}
                value={statusFilter}
                onChange={(e) => setStatusFilter(e.target.value)}
              >
                <option value="">{t.reporting.allStatuses}</option>
                {REPORT_STATUS_VALUES.map((st) => (
                  <option key={st} value={st}>
                    {t.reporting.statuses[st]}
                  </option>
                ))}
              </Select>
            </div>

            {loading ? (
              <LoadingState label={t.common.loading} />
            ) : reports.length === 0 ? (
              <EmptyState
                title={t.reporting.adminEmptyTitle}
                description={t.reporting.adminEmptyBody}
              />
            ) : (
              <div className="grid grid-cols-1 gap-8 lg:grid-cols-12">
                <div className="space-y-3 lg:col-span-5">
                  {reports.map((rep) => {
                    const active = selectedId === rep.id;
                    return (
                      <button
                        key={rep.id}
                        type="button"
                        onClick={() => void selectReport(rep.id)}
                        className={[
                          'w-full rounded-[var(--radius-md)] border p-4 text-left transition-colors duration-150 cursor-pointer',
                          active
                            ? 'border-civic-blue bg-civic-blue-soft'
                            : 'border-border-subtle bg-surface hover:border-border-strong',
                        ].join(' ')}
                      >
                        <div className="flex flex-wrap items-center justify-between gap-2">
                          <span className="font-mono text-xs font-bold text-civic-blue">
                            {rep.referenceCode}
                          </span>
                          <Badge
                            variant={
                              rep.status === 'resolved' || rep.status === 'closed'
                                ? 'success'
                                : rep.isSensitiveChildProtection
                                  ? 'error'
                                  : 'info'
                            }
                          >
                            {t.reporting.statuses[rep.status]}
                          </Badge>
                        </div>
                        <p className="mt-2 font-display text-base font-semibold text-ink-primary">
                          {rep.title}
                        </p>
                        <p className="mt-1 text-xs text-ink-muted">
                          {t.reporting.categories[rep.categorySlug].label} ·{' '}
                          {formatPublishedDate(rep.createdAt, locale)}
                        </p>
                      </button>
                    );
                  })}
                </div>

                <div className="lg:col-span-7">
                  {detailLoading ? (
                    <LoadingState label={t.common.loading} />
                  ) : !detail ? (
                    <Card>
                      <p className="text-sm text-ink-secondary">
                        {t.reporting.selectCasePrompt}
                      </p>
                    </Card>
                  ) : (
                    <Card className="space-y-6">
                      <div className="flex flex-wrap items-center justify-between gap-2 border-b border-border-subtle pb-4">
                        <div>
                          <p className="font-mono text-sm font-bold text-civic-blue">
                            {detail.report.referenceCode}
                          </p>
                          <h2 className="mt-1 font-display text-2xl font-bold text-ink-primary">
                            {detail.report.title}
                          </h2>
                        </div>
                        <Badge variant="info">
                          {t.reporting.statuses[detail.report.status]}
                        </Badge>
                      </div>

                      <p className="whitespace-pre-line text-sm leading-relaxed text-ink-secondary">
                        {detail.report.description}
                      </p>

                      <dl className="grid grid-cols-1 gap-4 rounded-[var(--radius-sm)] border border-border-subtle bg-canvas p-4 text-sm sm:grid-cols-3">
                        <div>
                          <dt className="text-xs font-semibold text-ink-muted">
                            {t.reporting.caseLocationLabel}
                          </dt>
                          <dd className="mt-1 text-ink-primary">
                            {detail.report.generalLocation ?? t.reporting.caseNotProvided}
                          </dd>
                        </div>
                        <div>
                          <dt className="text-xs font-semibold text-ink-muted">
                            {t.reporting.caseDateLabel}
                          </dt>
                          <dd className="mt-1 text-ink-primary">
                            {detail.report.incidentDate ?? t.reporting.caseNotProvided}
                          </dd>
                        </div>
                        <div>
                          <dt className="text-xs font-semibold text-ink-muted">
                            {t.reporting.caseContactLabel}
                          </dt>
                          <dd className="mt-1 text-ink-primary">
                            {detail.report.optionalContact ?? t.reporting.caseNotProvided}
                          </dd>
                        </div>
                      </dl>

                      {detail.attachments.length > 0 ? (
                        <div>
                          <h3 className="text-sm font-semibold text-ink-primary">
                            {t.reporting.caseAttachmentsHeading}
                          </h3>
                          <ul className="mt-2 space-y-2">
                            {detail.attachments.map((att) => (
                              <li
                                key={att.id}
                                className="flex flex-wrap items-center justify-between gap-2 rounded-[var(--radius-sm)] border border-border-subtle px-3 py-2 text-sm"
                              >
                                <span className="truncate text-ink-primary">
                                  {att.originalFilename}
                                </span>
                                <Button
                                  variant="ghost"
                                  onClick={() =>
                                    void handleOpenAttachment(att.storagePath)
                                  }
                                >
                                  <span className="inline-flex items-center gap-1.5">
                                    <Download className="h-4 w-4" aria-hidden="true" />
                                    {t.reporting.caseDownloadAttachment}
                                  </span>
                                </Button>
                              </li>
                            ))}
                          </ul>
                        </div>
                      ) : null}

                      <form
                        onSubmit={handleSaveCase}
                        className="space-y-4 border-t border-border-subtle pt-5"
                      >
                        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                          <Select
                            label={t.reporting.caseStatusLabel}
                            value={nextStatus}
                            onChange={(e) =>
                              setNextStatus(e.target.value as ReportStatus)
                            }
                          >
                            {REPORT_STATUS_VALUES.map((st) => (
                              <option key={st} value={st}>
                                {t.reporting.statuses[st]}
                              </option>
                            ))}
                          </Select>

                          <Select
                            label={t.reporting.caseAssigneeLabel}
                            value={assignTo}
                            onChange={(e) => setAssignTo(e.target.value)}
                          >
                            <option value="">{t.reporting.caseUnassigned}</option>
                            {handlers
                              .filter(
                                (h) =>
                                  !detail.report.isSensitiveChildProtection ||
                                  h.role === 'super_admin' ||
                                  h.canHandleChildProtection,
                              )
                              .map((h) => (
                                <option key={h.id} value={h.id}>
                                  {h.displayName} ({t.account.roles[h.role as keyof typeof t.account.roles] ?? h.role})
                                </option>
                              ))}
                          </Select>
                        </div>

                        <Textarea
                          label={t.reporting.caseInternalNoteLabel}
                          placeholder={t.reporting.caseInternalNotePlaceholder}
                          value={internalNote}
                          onChange={(e) => setInternalNote(e.target.value)}
                          rows={3}
                        />

                        <Button type="submit" variant="primary" isLoading={saving}>
                          {t.reporting.caseSaveAction}
                        </Button>
                      </form>

                      <div className="border-t border-border-subtle pt-5">
                        <h3 className="text-sm font-semibold text-ink-primary">
                          {t.reporting.caseNotesHeading}
                        </h3>
                        {detail.internalNotes.length === 0 ? (
                          <p className="mt-2 text-xs text-ink-muted">
                            {t.reporting.caseNotesEmpty}
                          </p>
                        ) : (
                          <ul className="mt-2 space-y-2">
                            {detail.internalNotes.map((n) => (
                              <li
                                key={n.id}
                                className="rounded-[var(--radius-sm)] border border-border-subtle bg-canvas p-3 text-sm text-ink-secondary"
                              >
                                <p>{n.note}</p>
                                <p className="mt-1 text-xs text-ink-muted">
                                  {formatPublishedDate(n.createdAt, locale)}
                                </p>
                              </li>
                            ))}
                          </ul>
                        )}
                      </div>

                      <div className="border-t border-border-subtle pt-5">
                        <h3 className="text-sm font-semibold text-ink-primary">
                          {t.reporting.caseHistoryHeading}
                        </h3>
                        {detail.history.length === 0 ? (
                          <p className="mt-2 text-xs text-ink-muted">
                            {t.reporting.caseHistoryEmpty}
                          </p>
                        ) : (
                          <ul className="mt-2 space-y-1.5 text-xs text-ink-secondary">
                            {detail.history.map((item) => (
                              <li key={item.id}>
                                <span className="font-semibold text-ink-primary">
                                  {item.actionType}
                                </span>{' '}
                                {item.previousValue || item.newValue
                                  ? `(${item.previousValue ?? '—'} -> ${item.newValue ?? '—'})`
                                  : item.details ?? ''}{' '}
                                · {formatPublishedDate(item.createdAt, locale)}
                              </li>
                            ))}
                          </ul>
                        )}
                      </div>
                    </Card>
                  )}
                </div>
              </div>
            )}
          </>
        )}
      </div>
    </AdminLayout>
  );
}
