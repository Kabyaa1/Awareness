import { useEffect, useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import { ArrowLeft, Download, Eye, Info, Lock } from 'lucide-react';
import { findCategoryBySlug } from '../config/categories';
import { useI18n } from '../i18n/I18nContext';
import { getPublishedPosterBySlug } from '../services/contentService';
import type { ContentPosterRecord } from '../types/content';
import {
  canDownloadPoster,
  formatFileSize,
  formatPublishedDate,
  isValidImageSrc,
} from '../utils/content';
import { PosterPreviewModal } from '../components/content/PosterPreviewModal';
import { ShareButton } from '../components/content/ShareButton';
import { SeoOverrideHead } from '../components/seo/SeoManager';
import { Button, getButtonClasses } from '../components/ui/Button';
import { EmptyState } from '../components/ui/EmptyState';
import { LoadingState } from '../components/ui/LoadingState';
import { NepalMark } from '../components/ui/NepalMark';

/** Derives a safe download filename extension from an allowed poster MIME type. */
function extensionForMime(mimeType: string): string {
  switch (mimeType.toLowerCase()) {
    case 'image/png':
      return 'png';
    case 'image/webp':
      return 'webp';
    case 'application/pdf':
      return 'pdf';
    default:
      return 'jpg';
  }
}

/** Detail page for one published educational poster with metadata and gated download. */
export default function PosterDetailPage() {
  const { slug } = useParams<{ slug: string }>();
  const { locale, t } = useI18n();
  const [poster, setPoster] = useState<ContentPosterRecord | null>(null);
  const [loading, setLoading] = useState(true);
  const [previewOpen, setPreviewOpen] = useState(false);
  const [imageFailed, setImageFailed] = useState(false);

  useEffect(() => {
    let active = true;
    setLoading(true);
    setImageFailed(false);

    getPublishedPosterBySlug(slug ?? '').then((item) => {
      if (active) {
        setPoster(item);
        setLoading(false);
      }
    });

    return () => {
      active = false;
    };
  }, [slug]);

  if (loading) {
    return (
      <div className="portal-container py-16">
        <LoadingState label={t.common.loading} />
      </div>
    );
  }

  if (!poster) {
    return (
      <div className="portal-container py-16">
        <SeoOverrideHead
          title={`${t.content.posterNotFoundTitle} | ${t.meta.siteTitle}`}
          description={t.content.posterNotFoundBody}
          robots="noindex, nofollow"
        />
        <div className="mx-auto max-w-2xl">
          <EmptyState
            kicker={t.notFound.kicker}
            title={t.content.posterNotFoundTitle}
            description={t.content.posterNotFoundBody}
            action={
              <Link to="/posters" className={getButtonClasses('primary')}>
                {t.content.backToPosters}
              </Link>
            }
          />
        </div>
      </div>
    );
  }

  const category = findCategoryBySlug(poster.categorySlug);
  const categoryLabel = category
    ? t.categories.items[category.id].title
    : poster.categorySlug;
  const downloadable = canDownloadPoster(poster);
  const formattedDate = formatPublishedDate(poster.publishedAt, locale);
  const showImage = isValidImageSrc(poster.imagePath) && !imageFailed;
  const languageLabel =
    poster.localeCode === 'bilingual'
      ? t.content.localeBilingual
      : poster.localeCode === 'ne'
        ? t.content.localeNe
        : t.content.localeEn;

  return (
    <div className="portal-container py-10 md:py-14">
      <SeoOverrideHead
        title={`${poster.title[locale]} | ${t.meta.siteTitle}`}
        description={poster.description[locale]}
        canonicalPath={`/posters/${poster.slug}`}
        imagePath={poster.imagePath}
        imageAlt={poster.altText[locale]}
        jsonLd={{
          '@context': 'https://schema.org',
          '@type': 'CreativeWork',
          name: poster.title[locale],
          description: poster.description[locale],
          encodingFormat: poster.mimeType,
          datePublished: poster.publishedAt ?? undefined,
          inLanguage: locale === 'ne' ? 'ne-NP' : 'en-NP',
        }}
      />
      <Link
        to="/posters"
        className="inline-flex min-h-[44px] items-center gap-2 text-sm font-semibold text-civic-blue hover:text-crimson transition-colors duration-150"
      >
        <ArrowLeft className="h-4 w-4 shrink-0" aria-hidden="true" />
        <span>{t.content.backToPosters}</span>
      </Link>

      {poster.isPreviewSample ? (
        <div
          role="note"
          className="mt-6 flex items-start gap-3 rounded-[var(--radius-md)] border border-info-border bg-info-soft px-4 py-3 text-sm leading-relaxed text-info"
        >
          <Info className="mt-0.5 h-4 w-4 shrink-0" aria-hidden="true" />
          <p>{t.content.previewNotice}</p>
        </div>
      ) : null}

      <div className="mt-8 grid grid-cols-1 gap-10 lg:grid-cols-12">
        <figure className="lg:col-span-7">
          <div className="overflow-hidden rounded-[var(--radius-md)] border border-border-default bg-canvas">
            {showImage ? (
              <button
                type="button"
                onClick={() => setPreviewOpen(true)}
                aria-label={`${t.content.previewPoster}: ${poster.title[locale]}`}
                className="block w-full cursor-pointer text-left"
              >
                <img
                  src={poster.imagePath}
                  alt={poster.altText[locale]}
                  referrerPolicy="no-referrer"
                  onError={() => setImageFailed(true)}
                  className="aspect-[4/3] w-full object-cover"
                />
              </button>
            ) : (
              <div className="flex aspect-[4/3] w-full items-center justify-center bg-surface-muted p-10">
                <NepalMark className="h-14 w-14" />
              </div>
            )}
          </div>
          <figcaption className="mt-3 text-xs leading-relaxed text-ink-muted">
            {poster.altText[locale]}
          </figcaption>
        </figure>

        <div className="flex flex-col lg:col-span-5">
          <div className="flex flex-wrap items-center gap-x-2 gap-y-1 text-xs text-ink-muted">
            {category ? (
              <Link
                to={`/categories/${category.slug}`}
                className="font-semibold text-civic-blue hover:text-crimson transition-colors duration-150"
              >
                {categoryLabel}
              </Link>
            ) : (
              <span className="font-semibold text-civic-blue">{categoryLabel}</span>
            )}
            {formattedDate ? (
              <>
                <span aria-hidden="true">·</span>
                <span>{formattedDate}</span>
              </>
            ) : null}
          </div>

          <h1 className="mt-3 font-display text-display-md font-bold text-ink-primary">
            {poster.title[locale]}
          </h1>

          <p className="mt-4 text-base leading-[var(--leading-relaxed)] text-ink-secondary">
            {poster.description[locale]}
          </p>

          <dl className="mt-8 divide-y divide-border-subtle border-y border-border-default text-sm">
            <div className="grid grid-cols-3 gap-3 py-3">
              <dt className="font-semibold text-ink-primary">
                {t.content.posterMetaCategory}
              </dt>
              <dd className="col-span-2 text-ink-secondary">{categoryLabel}</dd>
            </div>
            <div className="grid grid-cols-3 gap-3 py-3">
              <dt className="font-semibold text-ink-primary">
                {t.content.posterMetaFormat}
              </dt>
              <dd className="col-span-2 font-mono text-xs text-ink-secondary">
                {poster.mimeType.toUpperCase()}
              </dd>
            </div>
            <div className="grid grid-cols-3 gap-3 py-3">
              <dt className="font-semibold text-ink-primary">
                {t.content.posterMetaSize}
              </dt>
              <dd className="col-span-2 tabular-nums text-ink-secondary">
                {formatFileSize(poster.fileSizeBytes)}
              </dd>
            </div>
            <div className="grid grid-cols-3 gap-3 py-3">
              <dt className="font-semibold text-ink-primary">
                {t.content.posterMetaLanguage}
              </dt>
              <dd className="col-span-2 text-ink-secondary">{languageLabel}</dd>
            </div>
            <div className="grid grid-cols-3 gap-3 py-3">
              <dt className="font-semibold text-ink-primary">
                {t.content.posterMetaAlt}
              </dt>
              <dd className="col-span-2 leading-relaxed text-ink-secondary">
                {poster.altText[locale]}
              </dd>
            </div>
          </dl>

          <div className="mt-8 flex flex-wrap items-center gap-3">
            {downloadable ? (
              <a
                href={poster.imagePath}
                download={`${poster.slug}.${extensionForMime(poster.mimeType)}`}
                className={getButtonClasses('primary', 'md')}
              >
                <Download className="h-4 w-4 shrink-0" aria-hidden="true" />
                <span>{t.content.downloadPoster}</span>
              </a>
            ) : (
              <span className="inline-flex min-h-[44px] items-center gap-1.5 rounded-[var(--radius-sm)] border border-warning-border bg-warning-soft px-4 py-2 text-sm font-semibold text-warning">
                <Lock className="h-4 w-4 shrink-0" aria-hidden="true" />
                <span>{t.content.downloadRestricted}</span>
              </span>
            )}

            <Button variant="secondary" onClick={() => setPreviewOpen(true)}>
              <span className="inline-flex items-center gap-1.5">
                <Eye className="h-4 w-4 shrink-0" aria-hidden="true" />
                <span>{t.content.previewPoster}</span>
              </span>
            </Button>

            <ShareButton title={poster.title[locale]} />
          </div>

          {!downloadable ? (
            <p className="mt-3 text-sm leading-relaxed text-warning">
              {t.content.downloadRestrictedHint}
            </p>
          ) : null}
        </div>
      </div>

      <PosterPreviewModal
        poster={previewOpen ? poster : null}
        onClose={() => setPreviewOpen(false)}
      />
    </div>
  );
}
