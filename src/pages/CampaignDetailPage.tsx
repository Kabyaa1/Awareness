import { useEffect, useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import {
  ArrowLeft,
  BookOpen,
  Calendar,
  CheckCircle2,
  FileImage,
  Info,
  MapPin,
  ShieldCheck,
  Users,
} from 'lucide-react';
import { findCategoryBySlug } from '../config/categories';
import { useNotifications } from '../components/ui/Notification';
import { useAuth } from '../context/AuthContext';
import { formatMessage } from '../i18n/helpers';
import { useI18n } from '../i18n/I18nContext';
import {
  fetchCampaignBySlug,
  fetchOwnCampaignParticipation,
  joinCampaign,
  withdrawCampaignParticipation,
} from '../services/campaignService';
import type {
  CampaignParticipationRecord,
  CampaignRecord,
  CampaignStatus,
  ImpactMetricTier,
} from '../types/campaigns';
import {
  calculateActivityCompletionPercent,
  isCampaignEligibleToJoin,
  isValidCampaignImageSrc,
  resolveCampaignTranslation,
} from '../utils/campaigns';
import { formatPublishedDate } from '../utils/content';
import { SeoOverrideHead } from '../components/seo/SeoManager';
import { Badge } from '../components/ui/Badge';
import { Button, getButtonClasses } from '../components/ui/Button';
import { Card } from '../components/ui/Card';
import { EmptyState } from '../components/ui/EmptyState';
import { Textarea } from '../components/ui/Input';
import { LoadingState } from '../components/ui/LoadingState';
import { NepalMark } from '../components/ui/NepalMark';

const STATUS_BADGE: Record<CampaignStatus, 'success' | 'info' | 'neutral' | 'warning' | 'error'> = {
  active: 'success',
  upcoming: 'info',
  completed: 'neutral',
  draft: 'warning',
  cancelled: 'error',
};

const TIER_BADGE: Record<ImpactMetricTier, 'info' | 'neutral' | 'success'> = {
  estimated_reach: 'neutral',
  actual_recorded: 'info',
  independently_verified: 'success',
};

/** Public campaign detail page featuring objectives, activities, updates, resources, participation, and 3-tier impact metrics. */
export default function CampaignDetailPage() {
  const { slug } = useParams<{ slug: string }>();
  const { locale, t } = useI18n();
  const { user, isConfigured } = useAuth();
  const { notify } = useNotifications();

  const [loading, setLoading] = useState(true);
  const [campaign, setCampaign] = useState<CampaignRecord | null>(null);
  const [source, setSource] = useState<'supabase' | 'preview'>('preview');
  const [ownParticipation, setOwnParticipation] =
    useState<CampaignParticipationRecord | null>(null);
  const [joinNotes, setJoinNotes] = useState('');
  const [submitting, setSubmitting] = useState(false);
  const [imageFailed, setImageFailed] = useState(false);

  async function loadCampaign() {
    if (!slug) {
      setLoading(false);
      return;
    }
    setLoading(true);
    const res = await fetchCampaignBySlug(slug);
    setCampaign(res.campaign);
    setSource(res.source);

    if (res.campaign && user) {
      const part = await fetchOwnCampaignParticipation(res.campaign.id, user.id);
      setOwnParticipation(part);
    } else {
      setOwnParticipation(null);
    }
    setLoading(false);
  }

  useEffect(() => {
    setImageFailed(false);
    void loadCampaign();
  }, [slug, user?.id]);

  if (loading) {
    return (
      <div className="portal-container py-16">
        <LoadingState label={t.common.loading} />
      </div>
    );
  }

  if (!campaign) {
    return (
      <div className="portal-container py-16">
        <SeoOverrideHead
          title={`${t.campaigns.notFoundTitle} | ${t.meta.siteTitle}`}
          description={t.campaigns.notFoundBody}
          robots="noindex, nofollow"
        />
        <div className="mx-auto max-w-2xl">
          <EmptyState
            title={t.campaigns.notFoundTitle}
            description={t.campaigns.notFoundBody}
            action={
              <Link to="/campaigns" className={getButtonClasses('primary')}>
                {t.campaigns.backToCampaigns}
              </Link>
            }
          />
        </div>
      </div>
    );
  }

  const translation = resolveCampaignTranslation(campaign, locale);
  if (!translation) {
    return null;
  }

  const category = findCategoryBySlug(campaign.categorySlug);
  const categoryLabel = category
    ? t.categories.items[category.id].title
    : campaign.categorySlug;

  const isCurrentlyRegistered = ownParticipation?.status === 'registered';
  const eligibility = isCampaignEligibleToJoin(campaign, isCurrentlyRegistered);
  const completionPct = calculateActivityCompletionPercent(campaign.activities);
  const showImage =
    isValidCampaignImageSrc(campaign.coverImagePath, false) && !imageFailed;

  async function handleJoin() {
    if (!campaign) {
      return;
    }
    if (!isConfigured || source === 'preview') {
      notify({
        variant: 'info',
        title: t.campaigns.joinCardHeading,
        description: t.campaigns.backendWriteNotice,
      });
      return;
    }
    setSubmitting(true);
    const res = await joinCampaign(campaign.id, joinNotes);
    setSubmitting(false);
    if (!res.ok) {
      notify({
        variant: 'error',
        title: t.campaigns.joinCardHeading,
        description: res.error ?? t.campaigns.errors.backendRequired,
      });
      return;
    }
    setJoinNotes('');
    notify({
      variant: 'success',
      title: t.campaigns.joinedToastTitle,
      description: t.campaigns.joinedToastBody,
    });
    await loadCampaign();
  }

  async function handleWithdraw() {
    if (!campaign) {
      return;
    }
    setSubmitting(true);
    const res = await withdrawCampaignParticipation(campaign.id);
    setSubmitting(false);
    if (!res.ok) {
      notify({
        variant: 'error',
        title: t.campaigns.withdrawButton,
        description: res.error ?? t.campaigns.errors.backendRequired,
      });
      return;
    }
    notify({
      variant: 'info',
      title: t.campaigns.withdrawnToastTitle,
      description: t.campaigns.withdrawnToastBody,
    });
    await loadCampaign();
  }

  return (
    <div className="portal-container py-12 md:py-16">
      <SeoOverrideHead
        title={`${translation.title} | ${t.meta.siteTitle}`}
        description={translation.description}
        canonicalPath={`/campaigns/${campaign.slug}`}
        robots={campaign.status === 'draft' ? 'noindex, nofollow' : 'index, follow'}
        imagePath={campaign.coverImagePath}
        imageAlt={translation.coverImageAlt ?? translation.title}
        jsonLd={{
          '@context': 'https://schema.org',
          '@type': 'Event',
          name: translation.title,
          description: translation.description,
          startDate: campaign.startDate,
          endDate: campaign.endDate,
          location: {
            '@type': campaign.isOnline ? 'VirtualLocation' : 'Place',
            name: campaign.locationSummary,
          },
          organizer: {
            '@type': 'Organization',
            name: campaign.organizationName ?? t.campaigns.platformOrganizerFallback,
          },
        }}
      />
      <Link
        to="/campaigns"
        className="inline-flex min-h-[44px] items-center gap-2 text-sm font-semibold text-civic-blue transition-colors duration-150 hover:text-crimson"
      >
        <ArrowLeft className="h-4 w-4 shrink-0" aria-hidden="true" />
        <span>{t.campaigns.backToCampaigns}</span>
      </Link>

      {source === 'preview' ? (
        <div
          role="note"
          className="mt-4 flex items-start gap-3 rounded-[var(--radius-md)] border border-info-border bg-info-soft px-4 py-3 text-sm leading-relaxed text-info"
        >
          <Info className="mt-0.5 h-4 w-4 shrink-0" aria-hidden="true" />
          <p>{t.campaigns.previewNotice}</p>
        </div>
      ) : null}

      <div className="mt-6 grid grid-cols-1 gap-8 border-b border-border-default pb-10 lg:grid-cols-12">
        <div className="lg:col-span-7">
          <div className="flex flex-wrap items-center gap-3">
            {category ? (
              <Link
                to={`/categories/${category.slug}`}
                className="text-sm font-semibold text-civic-blue hover:text-crimson"
              >
                {categoryLabel}
              </Link>
            ) : (
              <span className="text-sm font-semibold text-civic-blue">
                {categoryLabel}
              </span>
            )}
            <Badge variant={STATUS_BADGE[campaign.status]}>
              {t.campaigns.statuses[campaign.status]}
            </Badge>
          </div>

          <h1 className="mt-3 font-display text-display-lg font-bold text-ink-primary">
            {translation.title}
          </h1>

          <p className="mt-4 max-w-[var(--layout-prose-width)] text-base leading-[var(--leading-relaxed)] text-ink-secondary">
            {translation.description}
          </p>

          <dl className="mt-6 grid grid-cols-1 gap-4 rounded-[var(--radius-md)] border border-border-subtle bg-surface p-5 sm:grid-cols-2">
            <div>
              <dt className="text-xs font-semibold uppercase tracking-wide text-ink-muted">
                {t.campaigns.organizerLabel}
              </dt>
              <dd className="mt-1 flex items-center gap-1.5 text-sm font-medium text-ink-primary">
                {campaign.organizationId ? (
                  <ShieldCheck
                    className="h-4 w-4 shrink-0 text-success"
                    aria-hidden="true"
                  />
                ) : null}
                <span>
                  {campaign.organizationName ?? t.campaigns.platformOrganizerFallback}
                </span>
              </dd>
            </div>
            <div>
              <dt className="text-xs font-semibold uppercase tracking-wide text-ink-muted">
                {t.campaigns.scheduleLabel}
              </dt>
              <dd className="mt-1 flex items-center gap-1.5 text-sm font-medium tabular-nums text-ink-primary">
                <Calendar className="h-4 w-4 shrink-0 text-ink-muted" aria-hidden="true" />
                <span>
                  {formatPublishedDate(campaign.startDate, locale)} –{' '}
                  {formatPublishedDate(campaign.endDate, locale)}
                </span>
              </dd>
            </div>
            <div>
              <dt className="text-xs font-semibold uppercase tracking-wide text-ink-muted">
                {t.campaigns.locationLabel}
              </dt>
              <dd className="mt-1 flex items-start gap-1.5 text-sm font-medium text-ink-primary">
                <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-ink-muted" aria-hidden="true" />
                <span>
                  {campaign.isOnline ? `${t.campaigns.onlineLabel} · ` : ''}
                  {campaign.locationSummary ||
                    (campaign.locationDistrict
                      ? `${campaign.locationDistrict}, ${campaign.locationProvince}`
                      : campaign.locationProvince)}
                </span>
              </dd>
            </div>
            <div>
              <dt className="text-xs font-semibold uppercase tracking-wide text-ink-muted">
                {t.campaigns.capacityLabel}
              </dt>
              <dd className="mt-1 flex items-center gap-1.5 text-sm font-medium tabular-nums text-ink-primary">
                <Users className="h-4 w-4 shrink-0 text-ink-muted" aria-hidden="true" />
                <span>
                  {formatMessage(t.campaigns.participantsRegistered, {
                    count: campaign.impactSummary.registeredParticipants,
                  })}{' '}
                  / {campaign.maxParticipants ?? t.campaigns.unlimitedCapacity}
                </span>
              </dd>
            </div>
          </dl>
        </div>

        <div className="lg:col-span-5">
          <div className="aspect-[4/3] w-full overflow-hidden rounded-[var(--radius-md)] border border-border-subtle bg-canvas">
            {showImage ? (
              <img
                src={campaign.coverImagePath as string}
                alt={translation.coverImageAlt || translation.title}
                referrerPolicy="no-referrer"
                onError={() => setImageFailed(true)}
                className="h-full w-full object-cover"
              />
            ) : (
              <div className="flex h-full w-full items-center justify-center bg-surface-muted p-6">
                <NepalMark className="h-12 w-12" />
              </div>
            )}
          </div>
        </div>
      </div>

      <div className="mt-10 grid grid-cols-1 gap-8 lg:grid-cols-12">
        <div className="space-y-8 lg:col-span-8">
          <section aria-labelledby="objectives-heading">
            <h2
              id="objectives-heading"
              className="font-display text-display-md font-semibold text-ink-primary"
            >
              {t.campaigns.objectivesHeading}
            </h2>
            {translation.objectives.length > 0 ? (
              <ul className="mt-4 space-y-2.5 text-sm leading-relaxed text-ink-secondary">
                {translation.objectives.map((objective) => (
                  <li key={objective} className="flex items-start gap-2.5">
                    <CheckCircle2
                      className="mt-0.5 h-4 w-4 shrink-0 text-civic-blue"
                      aria-hidden="true"
                    />
                    <span>{objective}</span>
                  </li>
                ))}
              </ul>
            ) : null}

            <div className="mt-6 rounded-[var(--radius-md)] border border-border-subtle bg-surface p-5">
              <h3 className="font-display text-lg font-semibold text-ink-primary">
                {t.campaigns.participationHeading}
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-ink-secondary">
                {translation.participationInfo}
              </p>
              {campaign.participationRequiresVerification ? (
                <p className="mt-3 text-xs font-medium text-ink-muted">
                  {t.campaigns.verificationRequiredNote}
                </p>
              ) : null}
            </div>
          </section>

          <section aria-labelledby="activities-heading">
            <div className="flex flex-wrap items-baseline justify-between gap-2">
              <h2
                id="activities-heading"
                className="font-display text-display-md font-semibold text-ink-primary"
              >
                {t.campaigns.activitiesHeading}
              </h2>
              {completionPct !== null ? (
                <span className="font-mono text-sm font-semibold tabular-nums text-civic-blue">
                  {completionPct}% ({campaign.impactSummary.completedActivities}/
                  {campaign.impactSummary.totalActivities})
                </span>
              ) : null}
            </div>

            {campaign.activities.length > 0 ? (
              <div className="mt-4 space-y-3">
                {campaign.activities.map((activity) => (
                  <Card key={activity.id} className="p-4">
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <h3 className="font-display text-base font-semibold text-ink-primary">
                        {activity.title[locale]}
                      </h3>
                      <Badge variant={activity.isCompleted ? 'success' : 'info'}>
                        {activity.isCompleted
                          ? t.campaigns.activityCompletedBadge
                          : t.campaigns.activityPlannedBadge}
                      </Badge>
                    </div>
                    {activity.description[locale] ? (
                      <p className="mt-2 text-sm leading-relaxed text-ink-secondary">
                        {activity.description[locale]}
                      </p>
                    ) : null}
                    <div className="mt-3 flex flex-wrap items-center gap-x-4 gap-y-1 text-xs tabular-nums text-ink-muted">
                      <span>{formatPublishedDate(activity.activityDate, locale)}</span>
                      {activity.locationText ? <span>· {activity.locationText}</span> : null}
                      {activity.materialsDistributedCount > 0 ? (
                        <span>
                          ·{' '}
                          {formatMessage(t.campaigns.activityMaterialsCount, {
                            count: activity.materialsDistributedCount,
                          })}
                        </span>
                      ) : null}
                      {activity.verifiedAttendanceCount > 0 ? (
                        <span>
                          ·{' '}
                          {formatMessage(t.campaigns.activityAttendanceCount, {
                            count: activity.verifiedAttendanceCount,
                          })}
                        </span>
                      ) : null}
                    </div>
                  </Card>
                ))}
              </div>
            ) : (
              <p className="mt-3 text-sm text-ink-muted">{t.campaigns.activitiesEmpty}</p>
            )}
          </section>

          <section aria-labelledby="updates-heading">
            <h2
              id="updates-heading"
              className="font-display text-display-md font-semibold text-ink-primary"
            >
              {t.campaigns.updatesHeading}
            </h2>
            {campaign.updates.length > 0 ? (
              <div className="mt-4 space-y-3">
                {campaign.updates.map((upd) => (
                  <Card key={upd.id} className="p-4">
                    <p className="font-mono text-xs tabular-nums text-ink-muted">
                      {formatPublishedDate(upd.publishedAt, locale)}
                    </p>
                    <h3 className="mt-1 font-display text-base font-semibold text-ink-primary">
                      {upd.title[locale]}
                    </h3>
                    <p className="mt-2 text-sm leading-relaxed text-ink-secondary">
                      {upd.body[locale]}
                    </p>
                  </Card>
                ))}
              </div>
            ) : (
              <p className="mt-3 text-sm text-ink-muted">{t.campaigns.updatesEmpty}</p>
            )}
          </section>

          {campaign.resources.length > 0 ? (
            <section aria-labelledby="resources-heading">
              <h2
                id="resources-heading"
                className="font-display text-display-md font-semibold text-ink-primary"
              >
                {t.campaigns.resourcesHeading}
              </h2>
              <div className="mt-4 grid grid-cols-1 gap-3 sm:grid-cols-2">
                {campaign.resources.map((res) => (
                  <Link
                    key={res.id}
                    to={
                      res.resourceType === 'article'
                        ? `/articles/${res.slug}`
                        : `/posters/${res.slug}`
                    }
                    className="flex min-h-[44px] items-start gap-3 rounded-[var(--radius-md)] border border-border-subtle bg-surface p-4 transition-colors duration-150 hover:border-civic-blue"
                  >
                    {res.resourceType === 'article' ? (
                      <BookOpen
                        className="mt-0.5 h-4 w-4 shrink-0 text-civic-blue"
                        aria-hidden="true"
                      />
                    ) : (
                      <FileImage
                        className="mt-0.5 h-4 w-4 shrink-0 text-crimson"
                        aria-hidden="true"
                      />
                    )}
                    <div>
                      <p className="text-xs font-semibold text-ink-muted">
                        {res.resourceType === 'article'
                          ? t.campaigns.resourceArticleBadge
                          : t.campaigns.resourcePosterBadge}
                      </p>
                      <p className="mt-1 text-sm font-semibold text-ink-primary">
                        {res.title[locale]}
                      </p>
                    </div>
                  </Link>
                ))}
              </div>
            </section>
          ) : null}
        </div>

        <aside className="space-y-6 lg:col-span-4">
          <Card className="p-5">
            <h2 className="font-display text-xl font-semibold text-ink-primary">
              {t.campaigns.joinCardHeading}
            </h2>

            {!user ? (
              <div className="mt-3 space-y-4">
                <p className="text-sm leading-relaxed text-ink-secondary">
                  {t.campaigns.signInToParticipate}
                </p>
                <Link
                  to={`/login?redirect=${encodeURIComponent(`/campaigns/${campaign.slug}`)}`}
                  className={getButtonClasses('primary')}
                >
                  {t.account.signInButton}
                </Link>
              </div>
            ) : isCurrentlyRegistered ? (
              <div className="mt-4 space-y-4">
                <div className="rounded-[var(--radius-sm)] border border-success-border bg-success-soft p-3.5">
                  <div className="flex items-center justify-between gap-2">
                    <span className="text-sm font-semibold text-success">
                      {t.campaigns.alreadyRegisteredTitle}
                    </span>
                    <Badge
                      variant={
                        ownParticipation.attendanceVerified ? 'success' : 'info'
                      }
                    >
                      {ownParticipation.attendanceVerified
                        ? t.campaigns.attendanceConfirmedLabel
                        : t.campaigns.attendancePendingLabel}
                    </Badge>
                  </div>
                  <p className="mt-1.5 text-xs text-ink-secondary">
                    {t.campaigns.alreadyRegisteredBody}
                  </p>
                </div>

                {campaign.status === 'upcoming' || campaign.status === 'active' ? (
                  <Button
                    variant="secondary"
                    isLoading={submitting}
                    onClick={handleWithdraw}
                    className="w-full"
                  >
                    {t.campaigns.withdrawButton}
                  </Button>
                ) : null}
              </div>
            ) : eligibility.eligible ? (
              <div className="mt-4 space-y-4">
                {ownParticipation?.status === 'withdrawn' ? (
                  <Badge variant="neutral">{t.campaigns.withdrawnTitle}</Badge>
                ) : null}
                <Textarea
                  label={t.campaigns.joinNotesLabel}
                  placeholder={t.campaigns.joinNotesPlaceholder}
                  rows={3}
                  value={joinNotes}
                  onChange={(event) => setJoinNotes(event.target.value)}
                />
                <Button
                  variant="primary"
                  isLoading={submitting}
                  onClick={handleJoin}
                  className="w-full"
                >
                  {t.campaigns.joinButton}
                </Button>
              </div>
            ) : (
              <p className="mt-3 text-sm leading-relaxed text-ink-secondary">
                {eligibility.reason === 'capacityReached'
                  ? t.campaigns.capacityReachedNote
                  : t.campaigns.closedForJoinNote}
              </p>
            )}
          </Card>

          <Card className="p-5">
            <h2 className="font-display text-xl font-semibold text-ink-primary">
              {t.campaigns.impactSectionHeading}
            </h2>
            <p className="mt-2 text-xs leading-relaxed text-ink-muted">
              {t.campaigns.impactHonestyNote}
            </p>

            <dl className="mt-4 space-y-3 border-t border-border-subtle pt-4 text-sm">
              <div className="flex items-center justify-between gap-2">
                <dt className="text-ink-secondary">
                  {t.campaigns.metricRegisteredParticipants}
                </dt>
                <dd className="font-mono font-semibold tabular-nums text-ink-primary">
                  {campaign.impactSummary.registeredParticipants}
                </dd>
              </div>
              <div className="flex items-center justify-between gap-2">
                <dt className="text-ink-secondary">
                  {t.campaigns.metricVerifiedAttendance}
                </dt>
                <dd className="font-mono font-semibold tabular-nums text-success">
                  {campaign.impactSummary.verifiedParticipants}
                </dd>
              </div>
              <div className="flex items-center justify-between gap-2">
                <dt className="text-ink-secondary">
                  {t.campaigns.metricMaterialsDistributed}
                </dt>
                <dd className="font-mono font-semibold tabular-nums text-ink-primary">
                  {campaign.impactSummary.materialsDistributed}
                </dd>
              </div>
              <div className="flex items-center justify-between gap-2">
                <dt className="text-ink-secondary">
                  {t.campaigns.metricVerifiedMaterials}
                </dt>
                <dd className="font-mono font-semibold tabular-nums text-success">
                  {campaign.impactSummary.verifiedMaterialsDistributed}
                </dd>
              </div>
              <div className="flex items-center justify-between gap-2 border-t border-border-subtle pt-2">
                <dt className="text-ink-muted">{t.campaigns.metricEstimatedReach}</dt>
                <dd className="font-mono font-semibold tabular-nums text-ink-muted">
                  {campaign.impactSummary.estimatedReach}
                </dd>
              </div>
            </dl>

            {campaign.impactRecords.length > 0 ? (
              <div className="mt-5 space-y-2.5 border-t border-border-subtle pt-4">
                {campaign.impactRecords.map((rec) => (
                  <div
                    key={rec.id}
                    className="rounded-[var(--radius-sm)] border border-border-subtle bg-canvas p-3"
                  >
                    <div className="flex flex-wrap items-center justify-between gap-1.5">
                      <span className="font-mono text-sm font-bold tabular-nums text-ink-primary">
                        {rec.numericValue} {rec.unitLabel[locale]}
                      </span>
                      <Badge variant={TIER_BADGE[rec.evidenceTier]}>
                        {t.campaigns.tierBadges[rec.evidenceTier]}
                      </Badge>
                    </div>
                    <p className="mt-1 text-xs font-medium text-ink-secondary">
                      {t.campaigns.metricTypes[rec.metricType]}
                    </p>
                    <p className="mt-1 text-xs leading-relaxed text-ink-muted">
                      {rec.sourceSummary}
                    </p>
                  </div>
                ))}
              </div>
            ) : null}

            <Link
              to="/impact"
              className="mt-5 inline-flex min-h-[44px] items-center text-sm font-semibold text-civic-blue hover:text-crimson"
            >
              {t.campaigns.openImpactDashboard} →
            </Link>
          </Card>
        </aside>
      </div>
    </div>
  );
}
