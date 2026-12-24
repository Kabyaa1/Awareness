import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowLeft, Info, ShieldCheck } from 'lucide-react';
import { useAuth } from '../context/AuthContext';
import { useI18n } from '../i18n/I18nContext';
import {
  DEFAULT_PUBLIC_PLATFORM_SETTINGS,
  fetchPublicPlatformSettings,
} from '../services/adminService';
import {
  fetchPlatformImpactDashboard,
  listOwnParticipations,
} from '../services/campaignService';
import type {
  CampaignParticipationRecord,
  PlatformImpactDashboardData,
} from '../types/campaigns';
import { formatPublishedDate } from '../utils/content';
import { ImpactBreakdownChart } from '../components/campaigns/ImpactBreakdownChart';
import { Badge } from '../components/ui/Badge';
import { getButtonClasses } from '../components/ui/Button';
import { Card } from '../components/ui/Card';
import { LoadingState } from '../components/ui/LoadingState';

/** Social Impact Dashboard displaying strictly recorded campaign impact, breakdowns, comparisons, and personal participation history. */
export default function ImpactDashboardPage() {
  const { locale, t } = useI18n();
  const { user } = useAuth();
  const [loading, setLoading] = useState(true);
  const [dashboard, setDashboard] = useState<PlatformImpactDashboardData | null>(null);
  const [history, setHistory] = useState<CampaignParticipationRecord[]>([]);
  const [showEstimatedReach, setShowEstimatedReach] = useState(
    DEFAULT_PUBLIC_PLATFORM_SETTINGS.showImpactEstimatedReach,
  );

  useEffect(() => {
    let active = true;
    setLoading(true);
    Promise.all([
      fetchPlatformImpactDashboard(),
      user ? listOwnParticipations(user.id) : Promise.resolve({ items: [], source: 'preview' as const }),
      fetchPublicPlatformSettings(),
    ]).then(([dashRes, histRes, settings]) => {
      if (!active) {
        return;
      }
      setDashboard(dashRes);
      setHistory(histRes.items);
      setShowEstimatedReach(settings.showImpactEstimatedReach);
      setLoading(false);
    });
    return () => {
      active = false;
    };
  }, [user?.id]);

  if (loading || !dashboard) {
    return (
      <div className="portal-container py-16">
        <LoadingState label={t.common.loading} />
      </div>
    );
  }

  const statTiles = [
    {
      label: t.campaigns.metricRegisteredParticipants,
      value: dashboard.totals.registeredParticipants,
      accent: 'text-ink-primary',
    },
    {
      label: t.campaigns.metricVerifiedAttendance,
      value: dashboard.totals.verifiedParticipants,
      accent: 'text-success',
    },
    {
      label: t.campaigns.metricCompletedActivities,
      value: `${dashboard.totals.completedActivities} / ${dashboard.totals.totalActivities}`,
      accent: 'text-civic-blue',
    },
    {
      label: t.campaigns.metricMaterialsDistributed,
      value: dashboard.totals.materialsDistributed,
      accent: 'text-ink-primary',
    },
    {
      label: t.campaigns.metricVerifiedMaterials,
      value: dashboard.totals.verifiedMaterialsDistributed,
      accent: 'text-success',
    },
    {
      label: t.campaigns.metricRecordedContributions,
      value: dashboard.totals.recordedContributions,
      accent: 'text-civic-blue',
    },
  ];

  return (
    <div className="portal-container py-12 md:py-16">
      <Link
        to="/campaigns"
        className="inline-flex min-h-[44px] items-center gap-2 text-sm font-semibold text-civic-blue transition-colors duration-150 hover:text-crimson"
      >
        <ArrowLeft className="h-4 w-4 shrink-0" aria-hidden="true" />
        <span>{t.campaigns.backToCampaigns}</span>
      </Link>

      <div className="mt-4 border-b border-border-default pb-8">
        <h1 className="font-display text-display-lg font-bold text-ink-primary">
          {t.campaigns.impactDashboardTitle}
        </h1>
        <p className="mt-3 max-w-[var(--layout-prose-width)] text-base leading-[var(--leading-relaxed)] text-ink-secondary">
          {t.campaigns.impactDashboardLead}
        </p>

        <div
          role="note"
          className="mt-6 flex items-start gap-3 rounded-[var(--radius-md)] border border-border-default bg-surface px-4 py-3 text-sm leading-relaxed text-ink-secondary"
        >
          <ShieldCheck
            className="mt-0.5 h-4 w-4 shrink-0 text-civic-blue"
            aria-hidden="true"
          />
          <p>{t.campaigns.impactNoPageViewsNote}</p>
        </div>

        {dashboard.source === 'preview' ? (
          <div
            role="note"
            className="mt-4 flex items-start gap-3 rounded-[var(--radius-md)] border border-info-border bg-info-soft px-4 py-3 text-sm leading-relaxed text-info"
          >
            <Info className="mt-0.5 h-4 w-4 shrink-0" aria-hidden="true" />
            <p>{t.campaigns.previewNotice}</p>
          </div>
        ) : null}
      </div>

      <section aria-labelledby="totals-heading" className="mt-10">
        <div className="flex flex-wrap items-baseline justify-between gap-2">
          <h2
            id="totals-heading"
            className="font-display text-display-md font-semibold text-ink-primary"
          >
            {t.campaigns.totalsHeading}
          </h2>
          <p className="font-mono text-xs tabular-nums text-ink-muted">
            {t.campaigns.tabs.active}: {dashboard.totals.activeCampaigns} ·{' '}
            {t.campaigns.tabs.upcoming}: {dashboard.totals.upcomingCampaigns} ·{' '}
            {t.campaigns.tabs.completed}: {dashboard.totals.completedCampaigns}
          </p>
        </div>

        <div className="mt-5 grid grid-cols-2 gap-4 md:grid-cols-3 lg:grid-cols-6">
          {statTiles.map((tile) => (
            <Card key={tile.label} className="p-4">
              <p className="text-xs font-medium text-ink-muted">{tile.label}</p>
              <p
                className={[
                  'mt-2 font-mono text-2xl font-bold tabular-nums',
                  tile.accent,
                ].join(' ')}
              >
                {tile.value}
              </p>
            </Card>
          ))}
        </div>

        {showEstimatedReach ? (
          <div className="mt-4 flex flex-wrap items-center justify-between gap-3 rounded-[var(--radius-md)] border border-border-subtle bg-surface-muted px-4 py-3">
            <div className="flex items-center gap-2">
              <Badge variant="neutral">{t.campaigns.tierBadges.estimated_reach}</Badge>
              <span className="text-sm text-ink-secondary">
                {t.campaigns.metricEstimatedReach}
              </span>
            </div>
            <span className="font-mono text-lg font-bold tabular-nums text-ink-primary">
              {dashboard.totals.estimatedReach}
            </span>
          </div>
        ) : null}
      </section>

      <div className="mt-12 grid grid-cols-1 gap-10 lg:grid-cols-12">
        <section
          aria-labelledby="category-breakdown-heading"
          className="lg:col-span-7"
        >
          <h2
            id="category-breakdown-heading"
            className="font-display text-display-md font-semibold text-ink-primary"
          >
            {t.campaigns.categoryBreakdownHeading}
          </h2>
          <div className="mt-5">
            <ImpactBreakdownChart items={dashboard.byCategory} />
          </div>
        </section>

        <section
          aria-labelledby="location-breakdown-heading"
          className="lg:col-span-5"
        >
          <h2
            id="location-breakdown-heading"
            className="font-display text-display-md font-semibold text-ink-primary"
          >
            {t.campaigns.locationBreakdownHeading}
          </h2>
          <div className="mt-5 overflow-x-auto rounded-[var(--radius-md)] border border-border-subtle bg-surface">
            <table className="w-full text-left text-sm">
              <thead className="border-b border-border-subtle bg-canvas text-xs uppercase text-ink-muted">
                <tr>
                  <th className="px-4 py-3 font-semibold">{t.campaigns.tableProvinceCol}</th>
                  <th className="px-4 py-3 font-semibold tabular-nums">
                    {t.campaigns.tableParticipantsCol}
                  </th>
                  <th className="px-4 py-3 font-semibold tabular-nums">
                    {t.campaigns.tableActivitiesCol}
                  </th>
                </tr>
              </thead>
              <tbody className="divide-y divide-border-subtle">
                {dashboard.byProvince.map((prov) => (
                  <tr key={prov.province}>
                    <td className="px-4 py-3 font-medium text-ink-primary">
                      {prov.province}
                      <span className="ml-1.5 font-mono text-xs tabular-nums text-ink-muted">
                        ({prov.campaignCount})
                      </span>
                    </td>
                    <td className="px-4 py-3 font-mono tabular-nums text-ink-primary">
                      {prov.registeredParticipants} / {prov.verifiedAttendance}
                    </td>
                    <td className="px-4 py-3 font-mono tabular-nums text-ink-secondary">
                      {prov.completedActivities}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </section>
      </div>

      <section aria-labelledby="comparison-heading" className="mt-12">
        <h2
          id="comparison-heading"
          className="font-display text-display-md font-semibold text-ink-primary"
        >
          {t.campaigns.comparisonHeading}
        </h2>
        <div className="mt-5 overflow-x-auto rounded-[var(--radius-md)] border border-border-subtle bg-surface">
          <table className="w-full min-w-[720px] text-left text-sm">
            <thead className="border-b border-border-subtle bg-canvas text-xs uppercase text-ink-muted">
              <tr>
                <th className="px-4 py-3 font-semibold">{t.campaigns.tableCampaignCol}</th>
                <th className="px-4 py-3 font-semibold">{t.campaigns.tableProvinceCol}</th>
                <th className="px-4 py-3 font-semibold">{t.campaigns.tableStatusCol}</th>
                <th className="px-4 py-3 font-semibold tabular-nums">
                  {t.campaigns.tableParticipantsCol}
                </th>
                <th className="px-4 py-3 font-semibold tabular-nums">
                  {t.campaigns.tableActivitiesCol}
                </th>
                <th className="px-4 py-3 font-semibold tabular-nums">
                  {t.campaigns.tableMaterialsCol}
                </th>
                {showEstimatedReach ? (
                  <th className="px-4 py-3 font-semibold tabular-nums">
                    {t.campaigns.tableEstimatedCol}
                  </th>
                ) : null}
              </tr>
            </thead>
            <tbody className="divide-y divide-border-subtle">
              {dashboard.comparisons.map((row) => (
                <tr key={row.id} className="hover:bg-canvas">
                  <td className="px-4 py-3">
                    <Link
                      to={`/campaigns/${row.slug}`}
                      className="font-semibold text-civic-blue hover:text-crimson"
                    >
                      {row.title[locale]}
                    </Link>
                    <p className="mt-0.5 text-xs text-ink-muted">
                      {t.categories.items[row.categoryId].title}
                    </p>
                  </td>
                  <td className="px-4 py-3 text-ink-secondary">{row.province}</td>
                  <td className="px-4 py-3">
                    <Badge
                      variant={
                        row.status === 'active'
                          ? 'success'
                          : row.status === 'upcoming'
                            ? 'info'
                            : 'neutral'
                      }
                    >
                      {t.campaigns.statuses[row.status]}
                    </Badge>
                  </td>
                  <td className="px-4 py-3 font-mono tabular-nums text-ink-primary">
                    {row.summary.registeredParticipants} / {row.summary.verifiedParticipants}
                  </td>
                  <td className="px-4 py-3 font-mono tabular-nums text-ink-secondary">
                    {row.summary.completedActivities} / {row.summary.totalActivities}
                  </td>
                  <td className="px-4 py-3 font-mono tabular-nums text-ink-secondary">
                    {row.summary.materialsDistributed}
                  </td>
                  {showEstimatedReach ? (
                    <td className="px-4 py-3 font-mono tabular-nums text-ink-muted">
                      {row.summary.estimatedReach}
                    </td>
                  ) : null}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>

      <section aria-labelledby="personal-history-heading" className="mt-12">
        <div className="rounded-[var(--radius-md)] border border-border-default bg-surface p-6">
          <h2
            id="personal-history-heading"
            className="font-display text-display-md font-semibold text-ink-primary"
          >
            {t.campaigns.personalHistoryHeading}
          </h2>
          <p className="mt-1.5 text-sm text-ink-secondary">
            {t.campaigns.personalHistoryLead}
          </p>

          {!user ? (
            <div className="mt-5 flex flex-wrap items-center justify-between gap-4 border-t border-border-subtle pt-4">
              <p className="text-sm text-ink-secondary">
                {t.campaigns.personalHistorySignIn}
              </p>
              <Link
                to="/login?redirect=%2Fimpact"
                className={getButtonClasses('primary')}
              >
                {t.account.signInButton}
              </Link>
            </div>
          ) : history.length === 0 ? (
            <p className="mt-5 border-t border-border-subtle pt-4 text-sm text-ink-muted">
              {t.campaigns.personalHistoryEmpty}
            </p>
          ) : (
            <div className="mt-5 divide-y divide-border-subtle border-t border-border-subtle">
              {history.map((item) => (
                <div
                  key={item.id}
                  className="flex flex-wrap items-center justify-between gap-3 py-3.5"
                >
                  <div>
                    <Link
                      to={`/campaigns/${item.campaignSlug}`}
                      className="font-semibold text-civic-blue hover:text-crimson"
                    >
                      {item.campaignTitle[locale]}
                    </Link>
                    <p className="mt-0.5 text-xs tabular-nums text-ink-muted">
                      {item.locationProvince} ·{' '}
                      {formatPublishedDate(item.joinedAt, locale)}
                    </p>
                  </div>
                  <div className="flex flex-wrap items-center gap-2">
                    <Badge variant={item.status === 'registered' ? 'info' : 'neutral'}>
                      {item.status === 'registered'
                        ? t.campaigns.participationStatusRegistered
                        : t.campaigns.participationStatusWithdrawn}
                    </Badge>
                    {item.status === 'registered' ? (
                      <Badge variant={item.attendanceVerified ? 'success' : 'neutral'}>
                        {item.attendanceVerified
                          ? t.campaigns.attendanceConfirmedLabel
                          : t.campaigns.attendancePendingLabel}
                      </Badge>
                    ) : null}
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </section>
    </div>
  );
}
