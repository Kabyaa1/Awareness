import { useState } from 'react';
import { Link } from 'react-router-dom';
import { Eye, Lock } from 'lucide-react';
import { findCategoryBySlug } from '../../config/categories';
import { useI18n } from '../../i18n/I18nContext';
import type { ContentPosterRecord } from '../../types/content';
import {
  canDownloadPoster,
  formatFileSize,
  isValidImageSrc,
} from '../../utils/content';
import { Button, getButtonClasses } from '../ui/Button';
import { NepalMark } from '../ui/NepalMark';

/** Renders a structured poster gallery card with quick preview and detail link. */
export function PosterCard({
  poster,
  onPreview,
}: {
  poster: ContentPosterRecord;
  onPreview: (poster: ContentPosterRecord) => void;
}) {
  const { locale, t } = useI18n();
  const [imageFailed, setImageFailed] = useState(false);

  const category = findCategoryBySlug(poster.categorySlug);
  const categoryLabel = category
    ? t.categories.items[category.id].title
    : poster.categorySlug;
  const downloadable = canDownloadPoster(poster);
  const showImage = isValidImageSrc(poster.thumbnailPath) && !imageFailed;

  return (
    <article className="flex h-full flex-col overflow-hidden rounded-[var(--radius-md)] border border-border-subtle bg-surface transition-colors duration-150 hover:border-border-strong">
      <button
        type="button"
        onClick={() => onPreview(poster)}
        aria-label={`${t.content.previewPoster}: ${poster.title[locale]}`}
        className="group relative aspect-[4/3] w-full overflow-hidden border-b border-border-subtle bg-canvas cursor-pointer text-left focus-visible:z-10"
      >
        {showImage ? (
          <img
            src={poster.thumbnailPath}
            alt={poster.altText[locale]}
            loading="lazy"
            referrerPolicy="no-referrer"
            onError={() => setImageFailed(true)}
            className="h-full w-full object-cover transition-transform duration-200 group-hover:scale-[1.02]"
          />
        ) : (
          <div className="flex h-full w-full items-center justify-center bg-surface-muted p-6">
            <NepalMark className="h-10 w-10" />
          </div>
        )}
      </button>

      <div className="flex flex-1 flex-col p-5">
        <div className="flex flex-wrap items-center gap-x-2 gap-y-1 text-xs text-ink-muted">
          <span className="font-semibold text-civic-blue">{categoryLabel}</span>
          <span aria-hidden="true">·</span>
          <span className="tabular-nums">{formatFileSize(poster.fileSizeBytes)}</span>
          {!downloadable ? (
            <>
              <span aria-hidden="true">·</span>
              <span className="inline-flex items-center gap-1 font-medium text-warning">
                <Lock className="h-3 w-3" aria-hidden="true" />
                {t.content.downloadRestricted}
              </span>
            </>
          ) : null}
        </div>

        <h3 className="mt-2 font-display text-xl font-semibold leading-snug text-ink-primary">
          <Link
            to={`/posters/${poster.slug}`}
            className="hover:text-crimson transition-colors duration-150"
          >
            {poster.title[locale]}
          </Link>
        </h3>

        <p className="mt-2 flex-1 text-sm leading-relaxed text-ink-secondary">
          {poster.description[locale]}
        </p>

        <div className="mt-5 flex flex-wrap items-center gap-2.5 border-t border-border-subtle pt-4">
          <Button variant="secondary" onClick={() => onPreview(poster)}>
            <span className="inline-flex items-center gap-1.5">
              <Eye className="h-4 w-4 shrink-0" aria-hidden="true" />
              {t.content.previewPoster}
            </span>
          </Button>
          <Link
            to={`/posters/${poster.slug}`}
            className={getButtonClasses('ghost', 'md')}
          >
            {t.content.viewPosterDetails}
          </Link>
        </div>
      </div>
    </article>
  );
}
