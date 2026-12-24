import { useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, BookText, Eye, FileImage, FolderOpen } from 'lucide-react';
import { findCategoryBySlug } from '../../config/categories';
import { useI18n } from '../../i18n/I18nContext';
import type { PublicHomepageData } from '../../services/publicContent';
import type { ContentPosterRecord } from '../../types/content';
import {
  formatFileSize,
  formatPublishedDate,
  isValidImageSrc,
  resolveArticleTranslation,
} from '../../utils/content';
import { PosterPreviewModal } from '../content/PosterPreviewModal';
import { Button, getButtonClasses } from '../ui/Button';
import { EmptyState } from '../ui/EmptyState';
import { NepalMark } from '../ui/NepalMark';

type ContentTab = 'all' | 'featured' | 'recent' | 'posters' | 'resources';

function HomepagePosterThumb({
  poster,
  alt,
}: {
  poster: ContentPosterRecord;
  alt: string;
}) {
  const [failed, setFailed] = useState(false);
  const showImage = isValidImageSrc(poster.thumbnailPath) && !failed;

  return (
    <div className="aspect-[4/3] w-full overflow-hidden border-b border-border-subtle bg-canvas">
      {showImage ? (
        <img
          src={poster.thumbnailPath}
          alt={alt}
          loading="lazy"
          decoding="async"
          referrerPolicy="no-referrer"
          onError={() => setFailed(true)}
          className="h-full w-full object-cover transition-transform duration-200 group-hover:scale-[1.02]"
        />
      ) : (
        <div className="flex h-full w-full items-center justify-center bg-surface-muted p-6">
          <NepalMark className="h-10 w-10" />
        </div>
      )}
    </div>
  );
}

/** Homepage section presenting featured articles, recent articles, popular posters, and curated awareness resources. */
export function FeaturedContentSection({
  data,
}: {
  data: PublicHomepageData;
}) {
  const { locale, t } = useI18n();
  const [activeTab, setActiveTab] = useState<ContentTab>('all');
  const [selectedPoster, setSelectedPoster] = useState<ContentPosterRecord | null>(null);

  const tabs: Array<{ id: ContentTab; label: string }> = [
    { id: 'all', label: t.home.contentTabs.all },
    { id: 'featured', label: t.home.contentTabs.featured },
    { id: 'recent', label: t.home.contentTabs.recent },
    { id: 'posters', label: t.home.contentTabs.posters },
    { id: 'resources', label: t.home.contentTabs.resources },
  ];

  const showFeatured = activeTab === 'all' || activeTab === 'featured';
  const showRecent = activeTab === 'all' || activeTab === 'recent';
  const showPosters = activeTab === 'all' || activeTab === 'posters';
  const showResources = activeTab === 'all' || activeTab === 'resources';

  const getCategoryTitle = (slug: string): string => {
    const found = findCategoryBySlug(slug);
    return found ? t.categories.items[found.id].title : slug;
  };

  return (
    <section
      id="featured-content"
      aria-labelledby="featured-content-heading"
      className="border-b border-border-subtle bg-surface"
    >
      <div className="portal-container py-14 md:py-16">
        <div className="flex flex-col gap-5 lg:flex-row lg:items-end lg:justify-between">
          <div className="max-w-[var(--layout-prose-width)]">
            <h2
              id="featured-content-heading"
              className="font-display text-display-lg font-semibold text-ink-primary"
            >
              {t.home.contentTitle}
            </h2>
            <p className="mt-3 text-base leading-[var(--leading-relaxed)] text-ink-secondary">
              {t.home.contentLead}
            </p>
          </div>

          <div
            role="tablist"
            aria-label={t.home.contentTitle}
            className="flex flex-wrap gap-1 rounded-[var(--radius-md)] border border-border-subtle bg-surface-muted p-1"
          >
            {tabs.map((tab) => {
              const selected = activeTab === tab.id;
              return (
                <button
                  key={tab.id}
                  type="button"
                  role="tab"
                  aria-selected={selected}
                  onClick={() => setActiveTab(tab.id)}
                  className={[
                    'min-h-[40px] rounded-[var(--radius-sm)] px-3.5 py-2 text-xs font-semibold whitespace-nowrap shrink-0 transition-colors duration-150 cursor-pointer',
                    selected
                      ? 'bg-surface text-civic-blue shadow-[var(--shadow-sm)] border border-border-subtle'
                      : 'text-ink-secondary hover:text-ink-primary border border-transparent',
                  ].join(' ')}
                >
                  {tab.label}
                </button>
              );
            })}
          </div>
        </div>

        <div className="mt-10 grid grid-cols-1 gap-8 lg:grid-cols-12">
          {showFeatured ? (
            <div className={activeTab === 'featured' ? 'lg:col-span-12' : 'lg:col-span-7'}>
              <div className="flex items-baseline justify-between gap-4 border-b border-border-default pb-2.5">
                <h3 className="font-display text-xl font-semibold text-ink-primary">
                  {t.home.featuredArticlesHeading}
                </h3>
                <Link
                  to="/articles"
                  className="text-xs font-semibold text-civic-blue hover:text-crimson whitespace-nowrap transition-colors duration-150"
                >
                  {t.home.browseArticlesCta}
                </Link>
              </div>
              {data.featuredArticles.length > 0 ? (
                <div className="mt-5 grid grid-cols-1 gap-5 sm:grid-cols-2">
                  {data.featuredArticles.map((article) => {
                    const tr = resolveArticleTranslation(article, locale);
                    if (!tr) return null;
                    const dateLabel = formatPublishedDate(article.publishedAt, locale);
                    return (
                      <article
                        key={article.id}
                        className="group relative flex h-full flex-col rounded-[var(--radius-md)] border border-border-subtle bg-surface p-6 transition-colors duration-150 hover:border-border-strong focus-within:ring-2 focus-within:ring-civic-blue focus-within:ring-offset-2"
                      >
                        <div className="flex flex-wrap items-center gap-x-2 gap-y-1 text-xs text-ink-muted">
                          <span className="font-semibold text-civic-blue">
                            {getCategoryTitle(article.categorySlug)}
                          </span>
                          {dateLabel ? (
                            <>
                              <span aria-hidden="true">·</span>
                              <span>{dateLabel}</span>
                            </>
                          ) : null}
                          <span aria-hidden="true">·</span>
                          <span className="tabular-nums">
                            {tr.readingTimeMinutes} {t.content.minRead}
                          </span>
                        </div>
                        <h4 className="mt-2.5 font-display text-lg font-semibold leading-snug text-ink-primary">
                          <Link
                            to={`/articles/${article.slug}`}
                            className="transition-colors duration-150 group-hover:text-crimson focus:outline-none after:absolute after:inset-0 after:content-['']"
                          >
                            {tr.title}
                          </Link>
                        </h4>
                        <p className="mt-2 flex-1 text-sm leading-relaxed text-ink-secondary">
                          {tr.summary}
                        </p>
                        <div className="mt-5 flex items-center justify-end border-t border-border-subtle pt-3">
                          <span className="inline-flex items-center gap-1.5 text-sm font-semibold text-civic-blue transition-colors duration-150 group-hover:text-crimson">
                            <span>{t.content.readArticle}</span>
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
                    title={t.home.noPublishedArticlesTitle}
                    description={t.home.noPublishedArticlesBody}
                    icon={<BookText className="h-5 w-5" aria-hidden="true" />}
                    action={
                      <Link to="/articles" className={getButtonClasses('secondary')}>
                        {t.home.browseArticlesCta}
                      </Link>
                    }
                  />
                </div>
              )}
            </div>
          ) : null}

          {showRecent ? (
            <div className={activeTab === 'recent' ? 'lg:col-span-12' : 'lg:col-span-5'}>
              <div className="flex items-baseline justify-between gap-4 border-b border-border-default pb-2.5">
                <h3 className="font-display text-xl font-semibold text-ink-primary">
                  {t.home.recentArticlesHeading}
                </h3>
                <Link
                  to="/articles"
                  className="text-xs font-semibold text-civic-blue hover:text-crimson whitespace-nowrap transition-colors duration-150"
                >
                  {t.home.browseArticlesCta}
                </Link>
              </div>
              {data.recentArticles.length > 0 ? (
                <ul className="mt-2 divide-y divide-border-subtle">
                  {data.recentArticles.map((article) => {
                    const tr = resolveArticleTranslation(article, locale);
                    if (!tr) return null;
                    const dateLabel = formatPublishedDate(article.publishedAt, locale);
                    return (
                      <li key={article.id}>
                        <Link
                          to={`/articles/${article.slug}`}
                          className="group -mx-2 block rounded-[var(--radius-sm)] px-2 py-4 transition-colors duration-150 hover:bg-canvas focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-civic-blue"
                        >
                          <div className="flex flex-wrap items-center gap-x-2 gap-y-1 text-xs text-ink-muted">
                            <span className="font-semibold text-civic-blue">
                              {getCategoryTitle(article.categorySlug)}
                            </span>
                            {dateLabel ? (
                              <>
                                <span aria-hidden="true">·</span>
                                <span>{dateLabel}</span>
                              </>
                            ) : null}
                            <span aria-hidden="true">·</span>
                            <span className="tabular-nums">
                              {tr.readingTimeMinutes} {t.content.minRead}
                            </span>
                          </div>
                          <div className="mt-1 flex items-start justify-between gap-3">
                            <h4 className="font-display text-base font-semibold text-ink-primary transition-colors duration-150 group-hover:text-crimson">
                              {tr.title}
                            </h4>
                            <ArrowRight
                              className="mt-1 h-4 w-4 shrink-0 text-ink-muted transition-transform duration-150 group-hover:translate-x-1 group-hover:text-crimson"
                              aria-hidden="true"
                            />
                          </div>
                        </Link>
                      </li>
                    );
                  })}
                </ul>
              ) : (
                <div className="mt-5 rounded-[var(--radius-md)] border border-border-subtle bg-surface-muted p-6">
                  <p className="text-sm font-semibold text-ink-primary">
                    {t.home.noPublishedArticlesTitle}
                  </p>
                  <p className="mt-1.5 text-sm leading-relaxed text-ink-secondary">
                    {t.home.noPublishedArticlesBody}
                  </p>
                </div>
              )}
            </div>
          ) : null}

          {showPosters ? (
            <div className={activeTab === 'posters' ? 'lg:col-span-12' : 'lg:col-span-6'}>
              <div className="flex items-baseline justify-between gap-4 border-b border-border-default pb-2.5">
                <h3 className="font-display text-xl font-semibold text-ink-primary">
                  {t.home.popularPostersHeading}
                </h3>
                <Link
                  to="/posters"
                  className="text-xs font-semibold text-civic-blue hover:text-crimson whitespace-nowrap transition-colors duration-150"
                >
                  {t.home.browsePostersCta}
                </Link>
              </div>
              {data.popularPosters.length > 0 ? (
                <div className="mt-5 grid grid-cols-1 gap-4 sm:grid-cols-2">
                  {data.popularPosters.map((poster) => (
                    <article
                      key={poster.id}
                      className="group relative flex h-full flex-col overflow-hidden rounded-[var(--radius-md)] border border-border-subtle bg-surface transition-colors duration-150 hover:border-border-strong focus-within:ring-2 focus-within:ring-civic-blue focus-within:ring-offset-2"
                    >
                      <HomepagePosterThumb
                        poster={poster}
                        alt={poster.altText[locale]}
                      />
                      <div className="flex flex-1 flex-col p-4">
                        <div className="flex flex-wrap items-center gap-x-2 gap-y-1 text-xs text-ink-muted">
                          <span className="font-semibold text-civic-blue">
                            {getCategoryTitle(poster.categorySlug)}
                          </span>
                          <span aria-hidden="true">·</span>
                          <span className="tabular-nums">
                            {formatFileSize(poster.fileSizeBytes)}
                          </span>
                        </div>
                        <h4 className="mt-1.5 font-display text-base font-semibold leading-snug text-ink-primary">
                          <Link
                            to={`/posters/${poster.slug}`}
                            className="transition-colors duration-150 group-hover:text-crimson focus:outline-none after:absolute after:inset-0 after:content-['']"
                          >
                            {poster.title[locale]}
                          </Link>
                        </h4>
                        <p className="mt-1.5 flex-1 text-xs leading-relaxed text-ink-secondary">
                          {poster.description[locale]}
                        </p>
                        <div className="mt-4 flex flex-wrap items-center justify-between gap-2 border-t border-border-subtle pt-3">
                          <Button
                            variant="secondary"
                            size="md"
                            className="relative z-10"
                            onClick={(event) => {
                              event.stopPropagation();
                              setSelectedPoster(poster);
                            }}
                          >
                            <span className="inline-flex items-center gap-1.5">
                              <Eye className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                              {t.content.previewPoster}
                            </span>
                          </Button>
                          <span className="inline-flex items-center gap-1 text-xs font-semibold text-civic-blue transition-colors duration-150 group-hover:text-crimson">
                            <span>{t.content.viewPosterDetails}</span>
                            <ArrowRight
                              className="h-3.5 w-3.5 shrink-0 transition-transform duration-150 group-hover:translate-x-1"
                              aria-hidden="true"
                            />
                          </span>
                        </div>
                      </div>
                    </article>
                  ))}
                </div>
              ) : (
                <div className="mt-5">
                  <EmptyState
                    title={t.home.noPostersTitle}
                    description={t.home.noPostersBody}
                    icon={<FileImage className="h-5 w-5" aria-hidden="true" />}
                    action={
                      <Link to="/posters" className={getButtonClasses('secondary')}>
                        {t.home.browsePostersCta}
                      </Link>
                    }
                  />
                </div>
              )}
            </div>
          ) : null}

          {showResources ? (
            <div className={activeTab === 'resources' ? 'lg:col-span-12' : 'lg:col-span-6'}>
              <div className="flex items-baseline justify-between gap-4 border-b border-border-default pb-2.5">
                <h3 className="font-display text-xl font-semibold text-ink-primary">
                  {t.home.importantResourcesHeading}
                </h3>
                <Link
                  to="/categories"
                  className="text-xs font-semibold text-civic-blue hover:text-crimson whitespace-nowrap transition-colors duration-150"
                >
                  {t.home.viewAllCategories}
                </Link>
              </div>
              {data.importantResources.length > 0 ? (
                <div className="mt-5 grid grid-cols-1 gap-4 sm:grid-cols-2">
                  {data.importantResources.map((resource) => (
                    <article
                      key={resource.id}
                      className="group relative flex h-full flex-col rounded-[var(--radius-md)] border border-border-subtle bg-surface p-4 transition-colors duration-150 hover:border-border-strong focus-within:ring-2 focus-within:ring-civic-blue focus-within:ring-offset-2"
                    >
                      <p className="text-xs font-semibold text-civic-blue">
                        {resource.kind === 'poster'
                          ? t.home.downloadablePosterLabel
                          : t.home.civicGuideLabel}
                      </p>
                      <h4 className="mt-1.5 font-display text-base font-semibold leading-snug text-ink-primary">
                        <Link
                          to={resource.to}
                          className="transition-colors duration-150 group-hover:text-crimson focus:outline-none after:absolute after:inset-0 after:content-['']"
                        >
                          {resource.title[locale]}
                        </Link>
                      </h4>
                      <p className="mt-1.5 flex-1 text-xs leading-relaxed text-ink-secondary">
                        {resource.description[locale]}
                      </p>
                      <div className="mt-4 flex items-center justify-end border-t border-border-subtle pt-3">
                        <span className="inline-flex items-center gap-1 text-xs font-semibold text-civic-blue transition-colors duration-150 group-hover:text-crimson">
                          <span>{t.home.openResourceCta}</span>
                          <ArrowRight
                            className="h-3.5 w-3.5 shrink-0 transition-transform duration-150 group-hover:translate-x-1"
                            aria-hidden="true"
                          />
                        </span>
                      </div>
                    </article>
                  ))}
                </div>
              ) : (
                <div className="mt-5">
                  <EmptyState
                    title={t.home.noResourcesTitle}
                    description={t.home.noResourcesBody}
                    icon={<FolderOpen className="h-5 w-5" aria-hidden="true" />}
                    action={
                      <Link to="/categories" className={getButtonClasses('ghost')}>
                        {t.home.viewAllCategories}
                      </Link>
                    }
                  />
                </div>
              )}
            </div>
          ) : null}
        </div>
      </div>

      <PosterPreviewModal
        poster={selectedPoster}
        onClose={() => setSelectedPoster(null)}
      />
    </section>
  );
}
