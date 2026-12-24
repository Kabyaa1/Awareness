import { Link } from 'react-router-dom';
import { ArrowRight, Megaphone } from 'lucide-react';
import { findCategoryBySlug } from '../../config/categories';
import { useI18n } from '../../i18n/I18nContext';
import type { PublicHomepageData } from '../../services/publicContent';
import { Badge } from '../ui/Badge';
import { getButtonClasses } from '../ui/Button';
import { EmptyState } from '../ui/EmptyState';

/** Homepage section presenting active campaigns as clickable cards with verified activity progress. */
export function CampaignsSection({ data }: { data: PublicHomepageData }) {
  const { locale, t } = useI18n();

  return (
    <section
      id="campaigns"
      aria-labelledby="campaigns-heading"
      className="border-b border-border-subtle bg-canvas"
    >
      <div className="portal-container py-14 md:py-16">
        <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
          <div className="max-w-[var(--layout-prose-width)]">
            <h2
              id="campaigns-heading"
              className="font-display text-display-lg font-semibold text-ink-primary"
            >
              {t.home.campaignsTitle}
            </h2>
            <p className="mt-3 text-base leading-[var(--leading-relaxed)] text-ink-secondary">
              {t.home.campaignsLead}
            </p>
          </div>
          <Link to="/campaigns" className={getButtonClasses('secondary')}>
            {t.home.viewCampaignDetails}
          </Link>
        </div>

        <div className="mt-8">
          {data.activeCampaigns.length > 0 ? (
            <div className="grid grid-cols-1 gap-6 md:grid-cols-3">
              {data.activeCampaigns.map((campaign) => {
                const category = findCategoryBySlug(campaign.categorySlug);
                const categoryLabel = category
                  ? t.categories.items[category.id].title
                  : campaign.categorySlug;

                return (
                  <article
                    key={campaign.id}
                    className="group relative flex h-full flex-col rounded-[var(--radius-md)] border border-border-subtle bg-surface p-6 transition-colors duration-150 hover:border-border-strong focus-within:ring-2 focus-within:ring-civic-blue focus-within:ring-offset-2"
                  >
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <span className="text-xs font-semibold text-civic-blue">
                        {categoryLabel}
                      </span>
                      <Badge
                        variant={campaign.status === 'active' ? 'success' : 'info'}
                      >
                        {t.campaigns.statuses[campaign.status]}
                      </Badge>
                    </div>
                    <p className="mt-2 text-xs font-medium text-ink-muted">
                      {campaign.region}
                    </p>
                    <h3 className="mt-1.5 font-display text-xl font-semibold leading-snug text-ink-primary">
                      <Link
                        to={`/campaigns/${campaign.slug}`}
                        className="transition-colors duration-150 group-hover:text-crimson focus:outline-none after:absolute after:inset-0 after:content-['']"
                      >
                        {campaign.title[locale]}
                      </Link>
                    </h3>
                    <p className="mt-2 flex-1 text-sm leading-relaxed text-ink-secondary line-clamp-3">
                      {campaign.objective[locale]}
                    </p>
                    <div className="mt-5 border-t border-border-subtle pt-4">
                      {campaign.verifiedProgressPercent !== null ? (
                        <div>
                          <div className="flex items-center justify-between text-xs font-semibold text-ink-primary">
                            <span>{t.home.progressLabel}</span>
                            <span className="tabular-nums">
                              {campaign.verifiedProgressPercent}%
                            </span>
                          </div>
                          <div
                            role="progressbar"
                            aria-valuenow={campaign.verifiedProgressPercent}
                            aria-valuemin={0}
                            aria-valuemax={100}
                            aria-label={t.home.progressLabel}
                            className="mt-2 h-2 w-full overflow-hidden rounded-[var(--radius-sm)] bg-surface-muted"
                          >
                            <div
                              className="h-full bg-civic-blue"
                              style={{ width: `${campaign.verifiedProgressPercent}%` }}
                            />
                          </div>
                        </div>
                      ) : (
                        <p className="text-xs font-medium text-ink-muted">
                          {t.home.progressUnverified}
                        </p>
                      )}
                      <div className="mt-4 flex items-center justify-end">
                        <span className="inline-flex items-center gap-1.5 text-sm font-semibold text-civic-blue transition-colors duration-150 group-hover:text-crimson">
                          <span>{t.campaigns.viewDetails}</span>
                          <ArrowRight
                            className="h-4 w-4 shrink-0 transition-transform duration-150 group-hover:translate-x-1"
                            aria-hidden="true"
                          />
                        </span>
                      </div>
                    </div>
                  </article>
                );
              })}
            </div>
          ) : (
            <EmptyState
              title={t.home.noCampaignsTitle}
              description={t.home.noCampaignsBody}
              icon={<Megaphone className="h-5 w-5" aria-hidden="true" />}
              action={
                <Link to="/campaigns" className={getButtonClasses('primary')}>
                  {t.home.viewCampaignDetails}
                </Link>
              }
            />
          )}
        </div>
      </div>
    </section>
  );
}
