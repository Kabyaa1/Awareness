import { useCallback, useEffect, useState } from 'react';
import { Lock } from 'lucide-react';
import { AdminLayout } from '../../components/admin/AdminLayout';
import { PaginationControls } from '../../components/content/PaginationControls';
import { EmptyState } from '../../components/ui/EmptyState';
import { Input, Select } from '../../components/ui/Input';
import { LoadingState } from '../../components/ui/LoadingState';
import { useAuth } from '../../context/AuthContext';
import { useI18n } from '../../i18n/I18nContext';
import { listAdminAuditLogs } from '../../services/adminService';
import type { AdminAuditLogRecord } from '../../types/admin';
import type { PaginatedResult } from '../../types/content';
import { formatPublishedDate } from '../../utils/content';

const AUDIT_ACTIONS = [
  'role_assignment_updated',
  'user_account_status_updated',
  'child_protection_clearance_updated',
  'organization_verification_reviewed',
  'organization_approve',
  'organization_suspended',
  'organization_reinstate',
  'organization_rejected',
  'organization_profile_updated',
  'moderation_hide',
  'moderation_remove',
  'moderation_lock',
  'impact_verified',
  'impact_rejected',
  'report_status_updated',
  'platform_setting_updated',
];

/** Read-only immutable administrative audit log viewer inside AdminLayout. */
export default function AdminAuditLogsPage() {
  const { isConfigured } = useAuth();
  const { locale, t } = useI18n();

  const [search, setSearch] = useState('');
  const [actionFilter, setActionFilter] = useState('');
  const [page, setPage] = useState(1);
  const [loading, setLoading] = useState(true);
  const [result, setResult] = useState<PaginatedResult<AdminAuditLogRecord>>({
    items: [],
    page: 1,
    pageSize: 12,
    totalItems: 0,
    totalPages: 1,
    hasPrev: false,
    hasNext: false,
    source: 'preview',
  });

  const loadLogs = useCallback(async () => {
    setLoading(true);
    const data = await listAdminAuditLogs({
      search,
      actionFilter,
      page,
      pageSize: 12,
    });
    setResult(data);
    setLoading(false);
  }, [search, actionFilter, page]);

  useEffect(() => {
    if (isConfigured) {
      void loadLogs();
    } else {
      setLoading(false);
    }
  }, [isConfigured, loadLogs]);

  return (
    <AdminLayout title={t.admin.auditTitle} description={t.admin.auditLead}>
      <div className="space-y-6">
        <div
          role="note"
          className="flex items-start gap-3 rounded-[var(--radius-md)] border border-border-default bg-surface p-4 text-sm text-ink-secondary"
        >
          <Lock className="mt-0.5 h-4 w-4 shrink-0 text-civic-blue" aria-hidden="true" />
          <span>{t.admin.auditImmutableNote}</span>
        </div>

        <div className="grid grid-cols-1 gap-4 rounded-[var(--radius-md)] border border-border-subtle bg-surface p-5 sm:grid-cols-2">
          <Input
            label={t.admin.auditSearchLabel}
            placeholder={t.admin.auditSearchPlaceholder}
            value={search}
            onChange={(e) => {
              setSearch(e.target.value);
              setPage(1);
            }}
          />
          <Select
            label={t.admin.auditActionFilterLabel}
            value={actionFilter}
            onChange={(e) => {
              setActionFilter(e.target.value);
              setPage(1);
            }}
          >
            <option value="">{t.admin.auditAllActions}</option>
            {AUDIT_ACTIONS.map((action) => (
              <option key={action} value={action}>
                {action}
              </option>
            ))}
          </Select>
        </div>

        {!isConfigured ? (
          <EmptyState
            title={t.admin.auditTitle}
            description={t.account.supabaseRequiredNotice}
          />
        ) : loading ? (
          <LoadingState label={t.common.loading} />
        ) : result.items.length === 0 ? (
          <EmptyState
            title={t.admin.auditEmptyTitle}
            description={t.admin.auditEmptyBody}
          />
        ) : (
          <div className="rounded-[var(--radius-md)] border border-border-subtle bg-surface">
            <div className="overflow-x-auto">
              <table className="w-full min-w-[780px] border-collapse text-left text-sm">
                <thead>
                  <tr className="border-b border-border-default bg-canvas text-xs font-semibold uppercase tracking-[0.04em] text-ink-muted">
                    <th className="px-4 py-3">{t.admin.auditColumns.timestamp}</th>
                    <th className="px-4 py-3">{t.admin.auditColumns.actor}</th>
                    <th className="px-4 py-3">{t.admin.auditColumns.role}</th>
                    <th className="px-4 py-3">{t.admin.auditColumns.action}</th>
                    <th className="px-4 py-3">{t.admin.auditColumns.target}</th>
                    <th className="px-4 py-3">{t.admin.auditColumns.summary}</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-border-subtle">
                  {result.items.map((log) => (
                    <tr key={log.id} className="hover:bg-canvas/70">
                      <td className="whitespace-nowrap px-4 py-3 font-mono text-xs tabular-nums text-ink-muted">
                        {formatPublishedDate(log.createdAt, locale)}{' '}
                        {log.createdAt.slice(11, 19)}
                      </td>
                      <td className="px-4 py-3 font-medium text-ink-primary">
                        {log.actorName}
                      </td>
                      <td className="px-4 py-3 text-xs text-ink-secondary">
                        {log.actorRole
                          ? t.account.roles[log.actorRole]
                          : '—'}
                      </td>
                      <td className="px-4 py-3 font-mono text-xs font-semibold text-civic-blue">
                        {log.action}
                      </td>
                      <td className="px-4 py-3 font-mono text-xs text-ink-muted">
                        {log.targetTable}:{log.targetId.slice(0, 8)}
                      </td>
                      <td className="px-4 py-3 text-ink-secondary">{log.summary}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
            <div className="px-4 pb-4">
              <PaginationControls
                page={result.page}
                totalPages={result.totalPages}
                hasPrev={result.hasPrev}
                hasNext={result.hasNext}
                onPageChange={setPage}
              />
            </div>
          </div>
        )}
      </div>
    </AdminLayout>
  );
}
