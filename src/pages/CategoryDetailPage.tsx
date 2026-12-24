import { useEffect, useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import { ArrowLeft, CheckCircle2, Info, Megaphone } from 'lucide-react';
import {
  AWARENESS_CATEGORIES,
  findCategoryBySlug,
} from '../config/categories';
import { useI18n } from '../i18n/I18nContext';
import {
  listPublishedArticles,
  listPublishedPosters,
} from '../services/contentService';
import { listPublicCampaigns } from '../services/campaignService';
import type { CampaignRecord } from '../types/campaigns';
import type { ContentArticleRecord, ContentPosterRecord } from '../types/content';
import { CampaignCard } from '../components/campaigns/CampaignCard';
import { ArticleCard } from '../components/content/ArticleCard';
import { PosterCard } from '../components/content/PosterCard';
import { PosterPreviewModal } from '../components/content/PosterPreviewModal';
import { SeoOverrideHead } from '../components/seo/SeoManager';
import { getButtonClasses } from '../components/ui/Button';
import { EmptyState } from '../components/ui/EmptyState';
import { Input } from '../components/ui/Input';
import { LoadingState } from '../components/ui/LoadingState';
import { NepalMark } from '../components/ui/NepalMark';

/** Dedicated destination view for each of the five primary awareness categories. */
export default function CategoryDetailPage() {
  const { slug } = useParams<{ slug: string }>();
  const { locale, t } = useI18n();
  const [imageFailed, setImageFailed] = useState(false);
  const [search, setSearch] = useState('');
  const [articles, setArticles] = useState<ContentArticleRecord[]>([]);
  const [posters, setPosters] = useState<ContentPosterRecord[]>([]);
  const [campaigns, setCampaigns] = useState<CampaignRecord[]>([]);
  const [isPreviewSource, setIsPreviewSource] = useState(false);
  const [loading, setLoading] = useState(true);
  const [selectedPoster, setSelectedPoster] = useState<ContentPosterRecord | null>(null);

  const category = findCategoryBySlug(slug);

  useEffect(() => {
    setImageFailed(false);
    setSearch('');
  }, [slug]);

  useEffect(() => {
    if (!category) {
      return;
    }
    let active = true;
    setLoading(true);

    Promise.all([
      listPublishedArticles(
        {
          categorySlug: category.slug,
          search,
          page: 1,
          pageSize: 12,
        },
        locale,
      ),
      listPublishedPosters({
        categorySlug: category.slug,
        search,
        page: 1,
        pageSize: 12,
      }),
      listPublicCampaigns(
        {
          categorySlug: category.slug,
          search,
          page: 1,
          pageSize: 6,
        },
        locale,
      ),
    ]).then(([articleRes, posterRes, campaignRes]) => {
      if (!active) {
        return;
      }
      setArticles(articleRes.items);
      setPosters(posterRes.items);
      setCampaigns(campaignRes.items);
      setIsPreviewSource(
        articleRes.source === 'preview' ||
          posterRes.source === 'preview' ||
          campaignRes.source === 'preview',
      );
      setLoading(false);
    });

    return () => {
      active = false;
    };
  }, [category, search, locale]);

  if (!category) {
    return (
      <div className="portal-container py-16">
        <div className="mx-auto max-w-2xl">
          <EmptyState
            kicker={t.notFound.kicker}
            title={t.notFound.title}
            description={t.notFound.body}
            action={
              <Link to="/categories" className={getButtonClasses('primary')}>
                {t.categories.backToCategories}
              </Link>
            }
          />
        </div>
      </div>
    );
  }

  const copy = t.categories.items[category.id];
  const featuredArticles = articles.filter((item) => item.isFeatured);
  const regularArticles = articles.filter((item) => !item.isFeatured);

  return (
    <div className="portal-container py-12 md:py-16">
      <SeoOverrideHead
        title={`${copy.title} | ${t.meta.siteTitle}`}
        description={copy.description}
        canonicalPath={`/categories/${category.slug}`}
        imagePath={category.imagePath}
        imageAlt={copy.imageAlt}
        jsonLd={{
          '@context': 'https://schema.org',
          '@type': 'CollectionPage',
          name: copy.title,
          description: copy.description,
          inLanguage: locale === 'ne' ? 'ne-NP' : 'en-NP',
        }}
      />
      <Link
        to="/categories"
        className="inline-flex min-h-[44px] items-center gap-2 text-sm font-semibold text-civic-blue hover:text-crimson transition-colors duration-150"
      >
        <ArrowLeft className="h-4 w-4 shrink-0" aria-hidden="true" />
        <span>{t.categories.backToCategories}</span>
      </Link>

      <div className="mt-6 grid grid-cols-1 items-stretch gap-8 border-b border-border-default pb-10 lg:grid-cols-12">
        <div className="flex flex-col justify-center lg:col-span-6">
          <p className="font-mono text-xs font-medium tabular-nums text-crimson">
            {category.indexLabel} / 05
          </p>
          <h1 className="mt-2 font-display text-display-lg font-bold text-ink-primary">
            {copy.title}
          </h1>
          <p className="mt-4 max-w-[var(--layout-prose-width)] text-base leading-[var(--leading-relaxed)] text-ink-secondary">
            {copy.description}
          </p>
          <h2 className="mt-8 font-display text-lg font-semibold text-ink-primary">
            {t.categories.focusAreasHeading}
          </h2>
          <ul className="mt-3 flex flex-col gap-2.5 text-sm leading-relaxed text-ink-secondary">
            {copy.focusAreas.map((area) => (
              <li key={area} className="flex items-start gap-2.5">
                <CheckCircle2
                  className="mt-0.5 h-4 w-4 shrink-0 text-civic-blue"
                  aria-hidden="true"
                />
                <span>{area}</span>
              </li>
            ))}
          </ul>
        </div>

        <div className="lg:col-span-6">
          <div className="flex aspect-[4/3] w-full items-center justify-center overflow-hidden rounded-[var(--radius-md)] border border-border-subtle bg-canvas lg:h-full">
            {!imageFailed ? (
              <img
                src={category.imagePath}
                alt={copy.imageAlt}
                referrerPolicy="no-referrer"
                onError={() => setImageFailed(true)}
                className="h-full w-full object-cover"
              />
            ) : (
              <NepalMark className="h-12 w-12" />
            )}
          </div>
        </div>
      </div>

      <section className="mt-10">
        <div className="flex flex-col justify-between gap-4 md:flex-row md:items-end">
          <h2 className="font-display text-display-md font-semibold text-ink-primary">
            {t.categories.relatedContentHeading}
          </h2>
          <div className="w-full md:w-80">
            <Input
              label={t.content.searchLabel}
              type="search"
              value={search}
              placeholder={t.content.categorySearchPlaceholder}
              onChange={(event) => setSearch(event.target.value)}
            />
          </div>
        </div>

        {isPreviewSource ? (
          <div
            role="note"
            className="mt-6 flex items-start gap-3 rounded-[var(--radius-md)] border border-info-border bg-info-soft px-4 py-3 text-sm leading-relaxed text-info"
          >
            <Info className="mt-0.5 h-4 w-4 shrink-0" aria-hidden="true" />
            <p>{t.content.previewNotice}</p>
          </div>
        ) : null}

        {loading ? (
          <div className="mt-8">
            <LoadingState label={t.common.loading} />
          </div>
        ) : (
          <div className="mt-8 space-y-12">
            {featuredArticles.length > 0 ? (
              <div>
                <h3 className="font-display text-xl font-semibold text-ink-primary">
                  {t.content.categoryFeaturedHeading}
                </h3>
                <div className="mt-5 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
                  {featuredArticles.map((article) => (
                    <ArticleCard key={`featured-${article.id}`} article={article} />
                  ))}
                </div>
              </div>
            ) : null}

            {regularArticles.length > 0 || featuredArticles.length === 0 ? (
              <div>
                <h3 className="font-display text-xl font-semibold text-ink-primary">
                  {t.content.categoryArticlesHeading}
                </h3>
                {regularArticles.length > 0 ? (
                  <div className="mt-5 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
                    {regularArticles.map((article) => (
                      <ArticleCard key={article.id} article={article} />
                    ))}
                  </div>
                ) : (
                  <div className="mt-5">
                    <EmptyState
                      title={t.content.noMatchingArticlesTitle}
                      description={t.content.noMatchingArticlesBody}
                      action={
                        <Link to="/articles" className={getButtonClasses('secondary')}>
                          {t.nav.articles}
                        </Link>
                      }
                    />
                  </div>
                )}
              </div>
            ) : null}

            <div>
              <h3 className="font-display text-xl font-semibold text-ink-primary">
                {t.content.categoryPostersHeading}
              </h3>
              {posters.length > 0 ? (
                <div className="mt-5 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
                  {posters.map((poster) => (
                    <PosterCard
                      key={poster.id}
                      poster={poster}
                      onPreview={(item) => setSelectedPoster(item)}
                    />
                  ))}
                </div>
              ) : (
                <div className="mt-5">
                  <EmptyState
                    title={t.content.noMatchingPostersTitle}
                    description={t.content.noMatchingPostersBody}
                    action={
                      <Link to="/posters" className={getButtonClasses('secondary')}>
                        {t.nav.posters}
                      </Link>
                    }
                  />
                </div>
              )}
            </div>

            <div>
              <h3 className="font-display text-xl font-semibold text-ink-primary">
                {t.content.categoryCampaignsHeading}
              </h3>
              {campaigns.length > 0 ? (
                <div className="mt-5 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
                  {campaigns.map((campaign) => (
                    <CampaignCard key={campaign.id} campaign={campaign} />
                  ))}
                </div>
              ) : (
                <div className="mt-5">
                  <EmptyState
                    title={t.content.categoryCampaignsHeading}
                    description={t.content.categoryCampaignsEmpty}
                    icon={<Megaphone className="h-5 w-5" aria-hidden="true" />}
                    action={
                      <Link to="/campaigns" className={getButtonClasses('ghost')}>
                        {t.nav.campaigns}
                      </Link>
                    }
                  />
                </div>
              )}
            </div>
          </div>
        )}
      </section>

      <PosterPreviewModal
        poster={selectedPoster}
        onClose={() => setSelectedPoster(null)}
      />

      <nav aria-label={t.categories.pageTitle} className="mt-12 border-t border-border-subtle pt-6">
        <div className="flex flex-wrap gap-3">
          {AWARENESS_CATEGORIES.map((item) => {
            const active = item.slug === category.slug;
            return (
              <Link
                key={item.id}
                to={`/categories/${item.slug}`}
                aria-current={active ? 'page' : undefined}
                className={[
                  'inline-flex min-h-[44px] items-center rounded-[var(--radius-sm)] border px-4 py-2 text-sm font-medium whitespace-nowrap transition-colors duration-150',
                  active
                    ? 'border-crimson bg-crimson-soft text-crimson font-semibold'
                    : 'border-border-default bg-surface text-ink-secondary hover:text-ink-primary',
                ].join(' ')}
              >
                {t.categories.items[item.id].title}
              </Link>
            );
          })}
        </div>
      </nav>
    </div>
  );
}
