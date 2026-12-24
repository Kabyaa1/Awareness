import { Link } from 'react-router-dom';
import { useI18n } from '../../i18n/I18nContext';
import type { PublicHomepageData } from '../../services/publicContent';
import { getButtonClasses } from '../ui/Button';

/** Displays synchronized catalog counts (with preview notice in demo mode or verified notice in Supabase mode). */
export function ImpactSection({ data }: { data: PublicHomepageData }) {
  const { t } = useI18n();

  const metrics: Array<{ label: string; value: number | null; to: string }> = [
    { label: t.home.impactMetrics.articles, value: data.stats.publishedArticles, to: '/articles' },
    { label: t.home.impactMetrics.posters, value: data.stats.educationalPosters, to: '/posters' },
    { label: t.home.impactMetrics.campaigns, value: data.stats.activeCampaigns, to: '/campaigns' },
    { label: t.home.impactMetrics.discussions, value: data.stats.approvedDiscussions, to: '/community' },
  ];

  const hasAnyCount = metrics.some((item) => item.value !== null);
  const statusNotice =
    data.source === 'preview' && hasAnyCount
      ? t.home.impactPreviewNotice
      : hasAnyCount
        ? t.home.impactVerifiedNotice
        : t.home.impactPendingNotice;

  return (
    <section
      id="impact"
      aria-labelledby="impact-heading"
      className="bg-surface-muted scroll-mt-24"
    >
      <div className="portal-container py-14 md:py-16">
        <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
          <div className="max-w-[var(--layout-prose-width)]">
            <h2
              id="impact-heading"
              className="font-display text-display-lg font-semibold text-ink-primary"
            >
              {t.home.impactTitle}
            </h2>
            <p className="mt-3 text-base leading-[var(--leading-relaxed)] text-ink-secondary">
              {t.home.impactLead}
            </p>
          </div>
          <Link to="/impact" className={getButtonClasses('secondary')}>
            {t.campaigns.openImpactDashboard}
          </Link>
        </div>

        <dl className="mt-10 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {metrics.map((metric) => (
            <div
              key={metric.label}
              className="group relative border-t-2 border-civic-blue bg-surface px-5 py-6 border-x border-b border-x-border-subtle border-b-border-subtle transition-colors duration-150 hover:border-x-border-strong hover:border-b-border-strong focus-within:ring-2 focus-within:ring-civic-blue focus-within:ring-offset-2"
            >
              <dt className="text-sm font-medium text-ink-secondary">
                <Link
                  to={metric.to}
                  className="transition-colors duration-150 group-hover:text-civic-blue focus:outline-none after:absolute after:inset-0 after:content-['']"
                >
                  {metric.label}
                </Link>
              </dt>
              <dd className="mt-2 font-display text-3xl font-bold tabular-nums text-ink-primary">
                {metric.value !== null ? metric.value : '—'}
              </dd>
              {metric.value === null ? (
                <p className="mt-1.5 text-xs text-ink-muted">
                  {t.home.impactUnverifiedLabel}
                </p>
              ) : null}
            </div>
          ))}
        </dl>

        <p className="mt-5 text-xs font-medium text-ink-muted">{statusNotice}</p>
      </div>
    </section>
  );
}
