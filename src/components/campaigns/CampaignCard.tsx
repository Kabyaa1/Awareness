import { useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, Calendar, MapPin, Users } from 'lucide-react';
import { findCategoryBySlug } from '../../config/categories';
import { formatMessage } from '../../i18n/helpers';
import { useI18n } from '../../i18n/I18nContext';
import type { CampaignRecord, CampaignStatus } from '../../types/campaigns';
import { isValidCampaignImageSrc, resolveCampaignTranslation } from '../../utils/campaigns';
import { formatPublishedDate } from '../../utils/content';
import { Badge } from '../ui/Badge';
import { NepalMark } from '../ui/NepalMark';

const STATUS_BADGE_VARIANT: Record<
  CampaignStatus,
  'info' | 'success' | 'warning' | 'error' | 'neutral'
> = {
  active: 'success',
  upcoming: 'info',
  completed: 'neutral',
  draft: 'warning',
  cancelled: 'error',
};

/** Campaign editorial summary card showing status, dates, location, verified progress, and detail link. */
export function CampaignCard({ campaign }: { campaign: CampaignRecord }) {
  const { locale, t } = useI18n();
  const [imageFailed, setImageFailed] = useState(false);

  const translation = resolveCampaignTranslation(campaign, locale);
  if (!translation) {
    return null;
  }

  const category = findCategoryBySlug(campaign.categorySlug);
  const categoryLabel = category
    ? t.categories.items[category.id].title
    : campaign.categorySlug;

  const showImage =
    isValidCampaignImageSrc(campaign.coverImagePath, false) && !imageFailed;
  const locationText = campaign.isOnline
    ? `${t.campaigns.onlineLabel} · ${campaign.locationProvince}`
    : campaign.locationDistrict
      ? `${campaign.locationDistrict}, ${campaign.locationProvince}`
      : campaign.locationProvince;

  const startFormatted = formatPublishedDate(campaign.startDate, locale);
  const endFormatted = formatPublishedDate(campaign.endDate, locale);
  const completionPct = campaign.impactSummary.activityCompletionPercent;

  return (
    <article className="group relative flex h-full flex-col overflow-hidden rounded-[var(--radius-md)] border border-border-subtle bg-surface transition-colors duration-150 hover:border-border-strong focus-within:ring-2 focus-within:ring-civic-blue focus-within:ring-offset-2">
      <div className="relative aspect-[4/3] w-full overflow-hidden border-b border-border-subtle bg-canvas">
        {showImage ? (
          <img
            src={campaign.coverImagePath as string}
            alt={translation.coverImageAlt || translation.title}
            loading="lazy"
            decoding="async"
            referrerPolicy="no-referrer"
            onError={() => setImageFailed(true)}
            className="h-full w-full object-cover transition-transform duration-200 group-hover:scale-[1.02]"
          />
        ) : (
          <div className="flex h-full w-full items-center justify-center bg-surface-muted p-6">
            <NepalMark className="h-10 w-10" />
          </div>
        )}
      </div>

      <div className="flex flex-1 flex-col p-5">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <span className="text-xs font-semibold text-civic-blue">{categoryLabel}</span>
          <Badge variant={STATUS_BADGE_VARIANT[campaign.status]}>
            {t.campaigns.statuses[campaign.status]}
          </Badge>
        </div>

        <h3 className="mt-3 font-display text-xl font-semibold leading-snug text-ink-primary">
          <Link
            to={`/campaigns/${campaign.slug}`}
            className="transition-colors duration-150 group-hover:text-crimson focus:outline-none after:absolute after:inset-0 after:content-['']"
          >
            {translation.title}
          </Link>
        </h3>

        <p className="mt-2 flex-1 text-sm leading-relaxed text-ink-secondary line-clamp-3">
          {translation.description}
        </p>

        <div className="mt-4 space-y-1.5 text-xs text-ink-muted">
          <p className="flex items-center gap-2">
            <MapPin className="h-3.5 w-3.5 shrink-0 text-ink-muted" aria-hidden="true" />
            <span>{locationText}</span>
          </p>
          <p className="flex items-center gap-2 tabular-nums">
            <Calendar className="h-3.5 w-3.5 shrink-0 text-ink-muted" aria-hidden="true" />
            <span>
              {startFormatted} – {endFormatted}
            </span>
          </p>
          <p className="flex items-center gap-2 tabular-nums">
            <Users className="h-3.5 w-3.5 shrink-0 text-ink-muted" aria-hidden="true" />
            <span>
              {formatMessage(t.campaigns.participantsRegistered, {
                count: campaign.impactSummary.registeredParticipants,
              })}
              {campaign.impactSummary.verifiedParticipants > 0 ? (
                <>
                  {' '}
                  ·{' '}
                  {formatMessage(t.campaigns.participantsVerified, {
                    count: campaign.impactSummary.verifiedParticipants,
                  })}
                </>
              ) : null}
            </span>
          </p>
        </div>

        <div className="mt-5 border-t border-border-subtle pt-4">
          {completionPct !== null ? (
            <div className="mb-3">
              <div className="flex items-center justify-between text-xs font-semibold text-ink-primary">
                <span>{t.campaigns.activityCompletionLabel}</span>
                <span className="font-mono tabular-nums">{completionPct}%</span>
              </div>
              <div
                role="progressbar"
                aria-valuenow={completionPct}
                aria-valuemin={0}
                aria-valuemax={100}
                aria-label={t.campaigns.activityCompletionLabel}
                className="mt-1.5 h-2 w-full overflow-hidden rounded-[var(--radius-sm)] bg-surface-muted"
              >
                <div
                  className="h-full bg-civic-blue"
                  style={{ width: `${completionPct}%` }}
                />
              </div>
            </div>
          ) : (
            <p className="mb-3 text-xs text-ink-muted">
              {t.campaigns.noActivitiesRecorded}
            </p>
          )}

          <div className="flex items-center justify-between gap-2">
            <span className="truncate text-xs font-medium text-ink-muted">
              {campaign.organizationName ?? t.campaigns.platformOrganizerFallback}
            </span>
            <span className="inline-flex min-h-[44px] shrink-0 items-center gap-1.5 text-sm font-semibold text-civic-blue whitespace-nowrap transition-colors duration-150 group-hover:text-crimson">
              <span>{t.campaigns.viewDetails}</span>
              <ArrowRight
                className="h-4 w-4 shrink-0 transition-transform duration-150 group-hover:translate-x-1"
                aria-hidden="true"
              />
            </span>
          </div>
        </div>
      </div>
    </article>
  );
}
