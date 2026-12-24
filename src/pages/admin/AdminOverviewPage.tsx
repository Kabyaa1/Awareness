import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import {
  Building2,
  ClipboardList,
  FileText,
  FileWarning,
  Info,
  Lock,
  Megaphone,
  Settings,
  ShieldCheck,
  Users,
} from 'lucide-react';
import { AdminLayout } from '../../components/admin/AdminLayout';
import { getButtonClasses } from '../../components/ui/Button';
import { Card } from '../../components/ui/Card';
import { LoadingState } from '../../components/ui/LoadingState';
import { findCategoryBySlug } from '../../config/categories';
import { useAuth } from '../../context/AuthContext';
import { useI18n } from '../../i18n/I18nContext';
import { fetchAdminOverviewMetrics } from '../../services/adminService';
import type { AdminOverviewMetrics } from '../../types/admin';
import { hasPermission } from '../../utils/rbac';

/** Unified Super Admin and Administrator governance overview dashboard with privacy-safe platform analytics. */
export default function AdminOverviewPage() {
  const { role } = useAuth();
  const { t } = useI18n();
  const [metrics, setMetrics] = useState<AdminOverviewMetrics | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    let active = true;
    void (async () => {
      const data = await fetchAdminOverviewMetrics();
      if (active) {
        setMetrics(data);
        setLoading(false);
      }
    })();
    return () => {
      active = false;
    };
  }, []);

  const kpiCards = metrics
    ? [
        { label: t.admin.metrics.totalUsers, value: metrics.totalUsers, to: '/admin/users' },
        { label: t.admin.metrics.suspendedUsers, value: metrics.suspendedUsers, to: '/admin/users' },
        { label: t.admin.metrics.verifiedOrganizations, value: metrics.verifiedOrganizations, to: '/admin/organizations' },
        {
          label: t.admin.metrics.organizationsParticipating,
          value: metrics.organizationsParticipatingInCampaigns,
          to: '/admin/organizations',
        },
        { label: t.admin.metrics.pendingVerifications, value: metrics.pendingVerifications, to: '/admin/organizations' },
        { label: t.admin.metrics.publishedArticles, value: metrics.publishedArticles, to: '/admin/cms' },
        { label: t.admin.metrics.draftArticles, value: metrics.draftArticles, to: '/admin/cms' },
        { label: t.admin.metrics.publishedPosters, value: metrics.publishedPosters, to: '/admin/cms' },
        { label: t.admin.metrics.publishedDiscussions, value: metrics.publishedDiscussions, to: '/admin/moderation' },
        { label: t.admin.metrics.activeCampaigns, value: metrics.activeCampaigns, to: '/manage/campaigns' },
        {
          label: t.admin.metrics.campaignParticipations,
          value: metrics.totalCampaignParticipations,
          to: '/impact',
        },
        {
          label: t.admin.metrics.verifiedParticipants,
          value: metrics.verifiedCampaignParticipants,
          to: '/impact',
        },
        { label: t.admin.metrics.pendingImpactVerifications, value: metrics.pendingImpactVerifications, to: '/manage/campaigns' },
        { label: t.admin.metrics.openDiscussionReports, value: metrics.openDiscussionReports, to: '/admin/moderation' },
        { label: t.admin.metrics.totalAnonymousReports, value: metrics.totalAnonymousReports, to: '/admin/reports' },
        { label: t.admin.metrics.openAnonymousReports, value: metrics.openAnonymousReports, to: '/admin/reports' },
        { label: t.admin.metrics.resolvedAnonymousReports, value: metrics.resolvedAnonymousReports, to: '/admin/reports' },
      ]
    : [];

  const queues = [
    {
      to: '/admin/organizations',
      title: t.admin.navOrganizations,
      description: t.admin.orgsLead,
      icon: Building2,
      count: metrics?.pendingVerifications ?? 0,
      visible: hasPermission(role, 'canManageVerifications'),
    },
    {
      to: '/admin/cms',
      title: t.admin.navCms,
      description: t.admin.cmsLead,
      icon: FileText,
      count: metrics?.draftArticles ?? 0,
      visible: hasPermission(role, 'canManageContent'),
    },
    {
      to: '/admin/moderation',
      title: t.admin.navModeration,
      description: t.community.moderationLead,
      icon: ShieldCheck,
      count: metrics?.openDiscussionReports ?? 0,
      visible: hasPermission(role, 'canModerate'),
    },
    {
      to: '/admin/reports',
      title: t.admin.navReports,
      description: t.reporting.adminLead,
      icon: FileWarning,
      count: metrics?.openAnonymousReports ?? 0,
      visible: hasPermission(role, 'canManageReports'),
    },
    {
      to: '/manage/campaigns',
      title: t.admin.navCampaigns,
      description: t.account.manageCampaignsLead,
      icon: Megaphone,
      count: metrics?.pendingImpactVerifications ?? 0,
      visible: hasPermission(role, 'canManageCampaigns'),
    },
    {
      to: '/admin/users',
      title: t.admin.navUsers,
      description: t.account.adminUsersLead,
      icon: Users,
      count: metrics?.totalUsers ?? 0,
      visible: hasPermission(role, 'canManageUsers'),
    },
    {
      to: '/admin/audit-logs',
      title: t.admin.navAuditLogs,
      description: t.admin.auditLead,
      icon: ClipboardList,
      count: null,
      visible: hasPermission(role, 'canViewAuditLogs'),
    },
    {
      to: '/admin/settings',
      title: t.admin.navSettings,
      description: t.admin.settingsLead,
      icon: Settings,
      count: null,
      visible: hasPermission(role, 'canManageSettings'),
    },
  ].filter((q) => q.visible);

  return (
    <AdminLayout title={t.admin.overviewTitle} description={t.admin.overviewLead}>
      <div className="space-y-10">
        {metrics?.source === 'preview' ? (
          <div
            role="note"
            className="flex items-start gap-3 rounded-[var(--radius-md)] border border-info-border bg-info-soft p-4 text-sm text-ink-secondary"
          >
            <Info className="mt-0.5 h-5 w-5 shrink-0 text-civic-blue" aria-hidden="true" />
            <span>{t.admin.previewMetricsNotice}</span>
          </div>
        ) : null}

        {loading ? (
          <LoadingState label={t.common.loading} />
        ) : (
          <>
            <section aria-label={t.admin.overviewTitle}>
              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
                {kpiCards.map((item) => (
                  <Link
                    key={item.label}
                    to={item.to}
                    className="rounded-[var(--radius-md)] border border-border-subtle bg-surface p-5 transition-colors duration-150 hover:border-border-strong"
                  >
                    <p className="text-xs font-medium text-ink-muted">{item.label}</p>
                    <p className="mt-2 font-mono text-3xl font-bold tabular-nums text-ink-primary">
                      {item.value}
                    </p>
                  </Link>
                ))}
              </div>
            </section>

            <section aria-labelledby="category-engagement-heading">
              <h2
                id="category-engagement-heading"
                className="font-display text-xl font-bold text-ink-primary"
              >
                {t.admin.categoryEngagementTitle}
              </h2>
              <p className="mt-1 text-sm text-ink-secondary">
                {t.admin.categoryEngagementLead}
              </p>
              <div className="mt-4 overflow-x-auto rounded-[var(--radius-md)] border border-border-subtle bg-surface">
                <table className="w-full min-w-[640px] text-left text-sm">
                  <thead className="border-b border-border-subtle bg-canvas text-xs uppercase text-ink-muted">
                    <tr>
                      <th scope="col" className="px-4 py-3 font-semibold">
                        {t.admin.categoryCol}
                      </th>
                      <th scope="col" className="px-4 py-3 font-semibold tabular-nums">
                        {t.admin.articlesCol}
                      </th>
                      <th scope="col" className="px-4 py-3 font-semibold tabular-nums">
                        {t.admin.postersCol}
                      </th>
                      <th scope="col" className="px-4 py-3 font-semibold tabular-nums">
                        {t.admin.discussionsCol}
                      </th>
                      <th scope="col" className="px-4 py-3 font-semibold tabular-nums">
                        {t.admin.campaignsCol}
                      </th>
                      <th scope="col" className="px-4 py-3 font-semibold tabular-nums">
                        {t.admin.participationsCol}
                      </th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-border-subtle">
                    {(metrics?.categoryEngagement ?? []).map((row) => {
                      const cat = findCategoryBySlug(row.categorySlug);
                      const label = cat ? t.categories.items[cat.id].title : row.categorySlug;
                      return (
                        <tr key={row.categorySlug} className="hover:bg-canvas">
                          <td className="px-4 py-3 font-medium text-ink-primary">{label}</td>
                          <td className="px-4 py-3 font-mono tabular-nums text-ink-secondary">
                            {row.publishedArticles}
                          </td>
                          <td className="px-4 py-3 font-mono tabular-nums text-ink-secondary">
                            {row.publishedPosters}
                          </td>
                          <td className="px-4 py-3 font-mono tabular-nums text-ink-secondary">
                            {row.discussions}
                          </td>
                          <td className="px-4 py-3 font-mono tabular-nums text-ink-secondary">
                            {row.campaigns}
                          </td>
                          <td className="px-4 py-3 font-mono font-semibold tabular-nums text-ink-primary">
                            {row.participations}
                          </td>
                        </tr>
                      );
                    })}
                  </tbody>
                </table>
              </div>
            </section>

            <section aria-labelledby="anonymous-report-stats-heading">
              <h2
                id="anonymous-report-stats-heading"
                className="font-display text-xl font-bold text-ink-primary"
              >
                {t.admin.reportSummaryTitle}
              </h2>
              <div
                role="note"
                className="mt-3 flex items-start gap-3 rounded-[var(--radius-md)] border border-border-default bg-surface-muted p-4 text-sm text-ink-secondary"
              >
                <Lock className="mt-0.5 h-4 w-4 shrink-0 text-civic-blue" aria-hidden="true" />
                <span>{t.admin.reportSummaryPrivacyNote}</span>
              </div>

              {(metrics?.anonymousReportsByCategory ?? []).length === 0 ? (
                <p className="mt-4 text-sm text-ink-muted">{t.admin.reportSummaryEmpty}</p>
              ) : (
                <div className="mt-4 overflow-x-auto rounded-[var(--radius-md)] border border-border-subtle bg-surface">
                  <table className="w-full min-w-[480px] text-left text-sm">
                    <thead className="border-b border-border-subtle bg-canvas text-xs uppercase text-ink-muted">
                      <tr>
                        <th scope="col" className="px-4 py-3 font-semibold">
                          {t.admin.reportCategoryCol}
                        </th>
                        <th scope="col" className="px-4 py-3 font-semibold tabular-nums">
                          {t.admin.reportTotalCol}
                        </th>
                        <th scope="col" className="px-4 py-3 font-semibold tabular-nums">
                          {t.admin.reportOpenCol}
                        </th>
                        <th scope="col" className="px-4 py-3 font-semibold tabular-nums">
                          {t.admin.reportResolvedCol}
                        </th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-border-subtle">
                      {(metrics?.anonymousReportsByCategory ?? []).map((row) => {
                        const catMeta =
                          t.reporting.categories[
                            row.categorySlug as keyof typeof t.reporting.categories
                          ];
                        return (
                          <tr key={row.categorySlug} className="hover:bg-canvas">
                            <td className="px-4 py-3 font-medium text-ink-primary">
                              {catMeta ? catMeta.label : row.categorySlug}
                            </td>
                            <td className="px-4 py-3 font-mono font-semibold tabular-nums text-ink-primary">
                              {row.total}
                            </td>
                            <td className="px-4 py-3 font-mono tabular-nums text-ink-secondary">
                              {row.openCount}
                            </td>
                            <td className="px-4 py-3 font-mono tabular-nums text-ink-secondary">
                              {row.resolvedCount}
                            </td>
                          </tr>
                        );
                      })}
                    </tbody>
                  </table>
                </div>
              )}
            </section>

            <section aria-labelledby="admin-queues-heading">
              <h2
                id="admin-queues-heading"
                className="font-display text-xl font-bold text-ink-primary"
              >
                {t.admin.priorityQueuesTitle}
              </h2>
              <div className="mt-4 grid grid-cols-1 gap-4 md:grid-cols-2 xl:grid-cols-3">
                {queues.map((queue) => {
                  const Icon = queue.icon;
                  return (
                    <Card key={queue.to} className="flex flex-col justify-between" padding="md">
                      <div>
                        <div className="flex items-center justify-between gap-2">
                          <Icon className="h-5 w-5 text-civic-blue" aria-hidden="true" />
                          {queue.count !== null ? (
                            <span className="font-mono text-sm font-bold tabular-nums text-ink-primary">
                              {queue.count}
                            </span>
                          ) : null}
                        </div>
                        <h3 className="mt-3 font-display text-lg font-semibold text-ink-primary">
                          {queue.title}
                        </h3>
                        <p className="mt-1.5 line-clamp-2 text-sm text-ink-secondary">
                          {queue.description}
                        </p>
                      </div>
                      <div className="mt-5 border-t border-border-subtle pt-4">
                        <Link to={queue.to} className={getButtonClasses('secondary', 'md')}>
                          {t.admin.openQueueAction}
                        </Link>
                      </div>
                    </Card>
                  );
                })}
              </div>
            </section>
          </>
        )}
      </div>
    </AdminLayout>
  );
}
