import { Link } from 'react-router-dom';
import { ArrowRight, Lock, MessageSquare } from 'lucide-react';
import { findCategoryBySlug } from '../../config/categories';
import { formatMessage } from '../../i18n/helpers';
import { useI18n } from '../../i18n/I18nContext';
import type { DiscussionRecord } from '../../types/community';
import { formatPublishedDate } from '../../utils/content';
import { Badge } from '../ui/Badge';

/** Displays a clean civic discussion summary card with category, lock state, and reply count. */
export function DiscussionCard({ discussion }: { discussion: DiscussionRecord }) {
  const { locale, t } = useI18n();
  const category = findCategoryBySlug(discussion.categorySlug);
  const categoryTitle = category
    ? t.categories.items[category.id].title
    : discussion.categorySlug;

  return (
    <article className="group relative flex flex-col justify-between rounded-[var(--radius-md)] border border-border-subtle bg-surface p-6 transition-colors duration-150 hover:border-border-strong focus-within:ring-2 focus-within:ring-civic-blue focus-within:ring-offset-2">
      <div>
        <div className="flex flex-wrap items-center justify-between gap-2">
          <span className="text-xs font-semibold uppercase tracking-[0.04em] text-civic-blue">
            {categoryTitle}
          </span>
          <div className="flex flex-wrap items-center gap-2">
            {discussion.isLocked ? (
              <Badge variant="warning" showIcon={false}>
                <span className="inline-flex items-center gap-1">
                  <Lock className="h-3 w-3" aria-hidden="true" />
                  {t.community.lockedBadge}
                </span>
              </Badge>
            ) : null}
            {discussion.moderationStatus !== 'published' ? (
              <Badge variant="error">
                {t.community.statuses[discussion.moderationStatus]}
              </Badge>
            ) : null}
          </div>
        </div>

        <h2 className="mt-3 font-display text-xl font-semibold leading-snug text-ink-primary">
          <Link
            to={`/discussions/${discussion.id}`}
            className="transition-colors duration-150 group-hover:text-crimson focus:outline-none after:absolute after:inset-0 after:content-['']"
          >
            {discussion.title}
          </Link>
        </h2>

        <p className="mt-2 line-clamp-3 text-sm leading-relaxed text-ink-secondary">
          {discussion.body}
        </p>
      </div>

      <div className="mt-5 flex flex-wrap items-center justify-between gap-3 border-t border-border-subtle pt-4 text-xs text-ink-muted">
        <div className="flex flex-wrap items-center gap-3">
          <span className="font-medium text-ink-secondary">{discussion.authorName}</span>
          <span>{formatPublishedDate(discussion.createdAt, locale)}</span>
          <span className="inline-flex items-center gap-1 tabular-nums text-ink-secondary">
            <MessageSquare className="h-3.5 w-3.5" aria-hidden="true" />
            {formatMessage(t.community.commentsCount, { count: discussion.commentCount })}
          </span>
        </div>

        <span className="inline-flex min-h-[44px] items-center gap-1.5 text-sm font-semibold text-civic-blue transition-colors duration-150 group-hover:text-crimson">
          <span>{t.community.openThreadLink}</span>
          <ArrowRight
            className="h-4 w-4 shrink-0 transition-transform duration-150 group-hover:translate-x-1"
            aria-hidden="true"
          />
        </span>
      </div>
    </article>
  );
}
