import { useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import { findCategoryBySlug } from '../../config/categories';
import { useI18n } from '../../i18n/I18nContext';
import type { ContentArticleRecord } from '../../types/content';
import {
  formatPublishedDate,
  isValidImageSrc,
  resolveArticleTranslation,
} from '../../utils/content';
import { NepalMark } from '../ui/NepalMark';

/** Renders an editorial article summary card with quiet inline metadata and lazy cover image. */
export function ArticleCard({ article }: { article: ContentArticleRecord }) {
  const { locale, t } = useI18n();
  const [imageFailed, setImageFailed] = useState(false);

  const translation = resolveArticleTranslation(article, locale);
  if (!translation) {
    return null;
  }

  const category = findCategoryBySlug(article.categorySlug);
  const categoryLabel = category
    ? t.categories.items[category.id].title
    : article.categorySlug;
  const formattedDate = formatPublishedDate(article.publishedAt, locale);
  const showImage = isValidImageSrc(article.coverImagePath) && !imageFailed;

  return (
    <article className="flex h-full flex-col overflow-hidden rounded-[var(--radius-md)] border border-border-subtle bg-surface transition-colors duration-150 hover:border-border-strong">
      <div className="aspect-[4/3] w-full overflow-hidden border-b border-border-subtle bg-canvas">
        {showImage ? (
          <img
            src={article.coverImagePath as string}
            alt={article.coverImageAlt?.[locale] ?? translation.title}
            loading="lazy"
            referrerPolicy="no-referrer"
            onError={() => setImageFailed(true)}
            className="h-full w-full object-cover"
          />
        ) : (
          <div className="flex h-full w-full items-center justify-center bg-surface-muted p-6">
            <NepalMark className="h-10 w-10" />
          </div>
        )}
      </div>

      <div className="flex flex-1 flex-col p-5">
        <div className="flex flex-wrap items-center gap-x-2 gap-y-1 text-xs text-ink-muted">
          <span className="font-semibold text-civic-blue">{categoryLabel}</span>
          {article.isFeatured ? (
            <>
              <span aria-hidden="true">·</span>
              <span className="font-semibold text-crimson">
                {t.content.featuredLabel}
              </span>
            </>
          ) : null}
          {formattedDate ? (
            <>
              <span aria-hidden="true">·</span>
              <span>{formattedDate}</span>
            </>
          ) : null}
          <span aria-hidden="true">·</span>
          <span className="tabular-nums">
            {translation.readingTimeMinutes} {t.content.minRead}
          </span>
        </div>

        <h3 className="mt-2.5 font-display text-xl font-semibold leading-snug text-ink-primary">
          <Link
            to={`/articles/${article.slug}`}
            className="hover:text-crimson transition-colors duration-150"
          >
            {translation.title}
          </Link>
        </h3>

        <p className="mt-2 flex-1 text-sm leading-relaxed text-ink-secondary">
          {translation.summary}
        </p>

        <div className="mt-5 flex items-center justify-between border-t border-border-subtle pt-3">
          <span className="text-xs font-medium text-ink-muted">
            {article.authorName}
          </span>
          <Link
            to={`/articles/${article.slug}`}
            className="group inline-flex min-h-[44px] items-center gap-1.5 text-sm font-semibold text-civic-blue hover:text-crimson whitespace-nowrap transition-colors duration-150"
          >
            <span>{t.content.readArticle}</span>
            <ArrowRight
              className="h-4 w-4 shrink-0 transition-transform duration-150 group-hover:translate-x-1"
              aria-hidden="true"
            />
          </Link>
        </div>
      </div>
    </article>
  );
}
