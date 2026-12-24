import { Link } from 'react-router-dom';
import { MessageSquare } from 'lucide-react';
import { useI18n } from '../../i18n/I18nContext';
import type { PublicHomepageData } from '../../services/publicContent';
import { getButtonClasses } from '../ui/Button';
import { Card } from '../ui/Card';
import { EmptyState } from '../ui/EmptyState';

/** Homepage section introducing community guidelines and approved public discussions. */
export function CommunitySection({ data }: { data: PublicHomepageData }) {
  const { locale, t } = useI18n();

  return (
    <section
      id="community"
      aria-labelledby="community-heading"
      className="border-b border-border-subtle bg-surface"
    >
      <div className="portal-container py-14 md:py-16">
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-12">
          <div className="lg:col-span-5">
            <h2
              id="community-heading"
              className="font-display text-display-lg font-semibold text-ink-primary"
            >
              {t.home.communityTitle}
            </h2>
            <p className="mt-3 text-base leading-[var(--leading-relaxed)] text-ink-secondary">
              {t.home.communityLead}
            </p>
            <div className="mt-6">
              <Link to="/community" className={getButtonClasses('primary')}>
                {t.home.participateCta}
              </Link>
            </div>

            <div className="mt-8 flex flex-col gap-4 border-t border-border-subtle pt-6">
              <div>
                <h3 className="text-sm font-semibold text-ink-primary">
                  {t.home.communityGuidelines.respectTitle}
                </h3>
                <p className="mt-1 text-sm leading-relaxed text-ink-secondary">
                  {t.home.communityGuidelines.respectBody}
                </p>
              </div>
              <div>
                <h3 className="text-sm font-semibold text-ink-primary">
                  {t.home.communityGuidelines.evidenceTitle}
                </h3>
                <p className="mt-1 text-sm leading-relaxed text-ink-secondary">
                  {t.home.communityGuidelines.evidenceBody}
                </p>
              </div>
              <div>
                <h3 className="text-sm font-semibold text-ink-primary">
                  {t.home.communityGuidelines.privacyTitle}
                </h3>
                <p className="mt-1 text-sm leading-relaxed text-ink-secondary">
                  {t.home.communityGuidelines.privacyBody}
                </p>
              </div>
            </div>
          </div>

          <div className="lg:col-span-7">
            <h3 className="border-b border-border-default pb-2.5 font-display text-xl font-semibold text-ink-primary">
              {t.home.approvedDiscussionsHeading}
            </h3>
            {data.approvedDiscussions.length > 0 ? (
              <div className="mt-5 flex flex-col gap-4">
                {data.approvedDiscussions.map((thread) => (
                  <Card key={thread.id}>
                    <p className="text-xs font-medium text-ink-muted">{thread.topic}</p>
                    <h4 className="mt-1 font-display text-lg font-semibold text-ink-primary">
                      {thread.title[locale]}
                    </h4>
                    <p className="mt-1.5 text-sm leading-relaxed text-ink-secondary">
                      {thread.openingStatement}
                    </p>
                  </Card>
                ))}
              </div>
            ) : (
              <div className="mt-5">
                <EmptyState
                  title={t.home.noDiscussionsTitle}
                  description={t.home.noDiscussionsBody}
                  icon={<MessageSquare className="h-5 w-5" aria-hidden="true" />}
                  action={
                    <Link to="/community" className={getButtonClasses('secondary')}>
                      {t.home.participateCta}
                    </Link>
                  }
                />
              </div>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
