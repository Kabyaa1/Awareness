import { Link } from 'react-router-dom';
import { ArrowRight, MessageSquare } from 'lucide-react';
import { findCategoryBySlug } from '../../config/categories';
import { formatMessage } from '../../i18n/helpers';
import { useI18n } from '../../i18n/I18nContext';
import type { PublicHomepageData } from '../../services/publicContent';
import { formatPublishedDate } from '../../utils/content';
import { getButtonClasses } from '../ui/Button';
import { EmptyState } from '../ui/EmptyState';

/** Homepage section introducing community guidelines and clickable approved public discussions. */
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
            <div className="flex items-baseline justify-between gap-4 border-b border-border-default pb-2.5">
              <h3 className="font-display text-xl font-semibold text-ink-primary">
                {t.home.approvedDiscussionsHeading}
              </h3>
              <Link
                to="/community"
                className="text-xs font-semibold text-civic-blue hover:text-crimson whitespace-nowrap transition-colors duration-150"
              >
                {t.home.participateCta}
              </Link>
            </div>
            {data.approvedDiscussions.length > 0 ? (
              <div className="mt-5 flex flex-col gap-4">
                {data.approvedDiscussions.map((thread) => {
                  const category = findCategoryBySlug(thread.categorySlug);
                  const categoryLabel = category
                    ? t.categories.items[category.id].title
                    : thread.categorySlug;

                  return (
                    <article
                      key={thread.id}
                      className="group relative rounded-[var(--radius-md)] border border-border-subtle bg-surface p-6 transition-colors duration-150 hover:border-border-strong focus-within:ring-2 focus-within:ring-civic-blue focus-within:ring-offset-2"
                    >
                      <div className="flex flex-wrap items-center gap-x-2 gap-y-1 text-xs text-ink-muted">
                        <span className="font-semibold text-civic-blue">
                          {categoryLabel}
                        </span>
                        <span aria-hidden="true">·</span>
                        <span>{formatPublishedDate(thread.createdAt, locale)}</span>
                        <span aria-hidden="true">·</span>
                        <span className="tabular-nums">
                          {formatMessage(t.community.commentsCount, {
                            count: thread.commentCount,
                          })}
                        </span>
                      </div>
                      <h4 className="mt-2 font-display text-lg font-semibold leading-snug text-ink-primary">
                        <Link
                          to={`/discussions/${thread.id}`}
                          className="transition-colors duration-150 group-hover:text-crimson focus:outline-none after:absolute after:inset-0 after:content-['']"
                        >
                          {thread.title}
                        </Link>
                      </h4>
                      <p className="mt-1.5 line-clamp-2 text-sm leading-relaxed text-ink-secondary">
                        {thread.body}
                      </p>
                      <div className="mt-4 flex items-center justify-between gap-3 border-t border-border-subtle pt-3 text-xs text-ink-muted">
                        <span className="font-medium text-ink-secondary">
                          {thread.authorName}
                        </span>
                        <span className="inline-flex items-center gap-1.5 text-sm font-semibold text-civic-blue transition-colors duration-150 group-hover:text-crimson">
                          <span>{t.community.openThreadLink}</span>
                          <ArrowRight
                            className="h-4 w-4 shrink-0 transition-transform duration-150 group-hover:translate-x-1"
                            aria-hidden="true"
                          />
                        </span>
                      </div>
                    </article>
                  );
                })}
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
