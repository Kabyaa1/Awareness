import { Link } from 'react-router-dom';
import { Megaphone } from 'lucide-react';
import { useI18n } from '../../i18n/I18nContext';
import type { PublicHomepageData } from '../../services/publicContent';
import { getButtonClasses } from '../ui/Button';
import { Card } from '../ui/Card';
import { EmptyState } from '../ui/EmptyState';

/** Homepage section presenting active campaigns with verified progress bars only when supplied. */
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
              {data.activeCampaigns.map((campaign) => (
                <Card key={campaign.id} className="flex flex-col">
                  <p className="text-xs font-medium text-ink-muted">
                    {campaign.region}
                  </p>
                  <h3 className="mt-2 font-display text-xl font-semibold text-ink-primary">
                    {campaign.title[locale]}
                  </h3>
                  <p className="mt-2 flex-1 text-sm leading-relaxed text-ink-secondary">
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
                  </div>
                </Card>
              ))}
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
