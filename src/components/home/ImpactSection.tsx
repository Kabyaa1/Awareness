import { useI18n } from '../../i18n/I18nContext';
import type { PublicHomepageData } from '../../services/publicContent';

/** Displays verified database-backed statistics only and never fabricates impact numbers. */
export function ImpactSection({ data }: { data: PublicHomepageData }) {
  const { t } = useI18n();

  const metrics: Array<{ label: string; value: number | null }> = [
    { label: t.home.impactMetrics.articles, value: data.stats.publishedArticles },
    { label: t.home.impactMetrics.posters, value: data.stats.educationalPosters },
    { label: t.home.impactMetrics.campaigns, value: data.stats.activeCampaigns },
    { label: t.home.impactMetrics.discussions, value: data.stats.approvedDiscussions },
  ];

  const hasAnyVerified = metrics.some((item) => item.value !== null);

  return (
    <section
      id="impact"
      aria-labelledby="impact-heading"
      className="bg-surface-muted scroll-mt-24"
    >
      <div className="portal-container py-14 md:py-16">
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

        <dl className="mt-10 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {metrics.map((metric) => (
            <div
              key={metric.label}
              className="border-t-2 border-civic-blue bg-surface px-5 py-6 border-x border-b border-x-border-subtle border-b-border-subtle"
            >
              <dt className="text-sm font-medium text-ink-secondary">
                {metric.label}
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

        <p className="mt-5 text-xs font-medium text-ink-muted">
          {hasAnyVerified ? t.home.impactVerifiedNotice : t.home.impactPendingNotice}
        </p>
      </div>
    </section>
  );
}
