import { useEffect, useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import { ArrowLeft, Info } from 'lucide-react';
import { findCategoryBySlug } from '../config/categories';
import { useI18n } from '../i18n/I18nContext';
import {
  getPublishedArticleBySlug,
  listPublicTags,
} from '../services/contentService';
import type { ContentArticleRecord, ContentTag } from '../types/content';
import {
  formatPublishedDate,
  isValidImageSrc,
  resolveArticleTranslation,
} from '../utils/content';
import { ArticleCard } from '../components/content/ArticleCard';
import { ArticleContentRenderer } from '../components/content/ArticleContentRenderer';
import { ShareButton } from '../components/content/ShareButton';
import { SeoOverrideHead } from '../components/seo/SeoManager';
import { getButtonClasses } from '../components/ui/Button';
import { EmptyState } from '../components/ui/EmptyState';
import { LoadingState } from '../components/ui/LoadingState';

/** Individual published article detail view enforcing strict published-only access. */
export default function ArticleDetailPage() {
  const { slug } = useParams<{ slug: string }>();
  const { locale, t } = useI18n();
  const [article, setArticle] = useState<ContentArticleRecord | null>(null);
  const [related, setRelated] = useState<ContentArticleRecord[]>([]);
  const [tags, setTags] = useState<ContentTag[]>([]);
  const [loading, setLoading] = useState(true);
  const [imageFailed, setImageFailed] = useState(false);

  useEffect(() => {
    let active = true;
    setLoading(true);
    setImageFailed(false);

    Promise.all([
      getPublishedArticleBySlug(slug ?? '', locale),
      listPublicTags(),
    ]).then(([articleRes, tagItems]) => {
      if (!active) {
        return;
      }
      setArticle(articleRes.article);
      setRelated(articleRes.related);
      setTags(tagItems);
      setLoading(false);
    });

    return () => {
      active = false;
    };
  }, [slug, locale]);

  if (loading) {
    return (
      <div className="portal-container py-16">
        <LoadingState label={t.common.loading} />
      </div>
    );
  }

  const translation = article ? resolveArticleTranslation(article, locale) : null;

  if (!article || !translation) {
    return (
      <div className="portal-container py-16">
        <SeoOverrideHead
          title={`${t.content.articleNotFoundTitle} | ${t.meta.siteTitle}`}
          description={t.content.articleNotFoundBody}
          robots="noindex, nofollow"
        />
        <div className="mx-auto max-w-2xl">
          <EmptyState
            kicker={t.notFound.kicker}
            title={t.content.articleNotFoundTitle}
            description={t.content.articleNotFoundBody}
            action={
              <Link to="/articles" className={getButtonClasses('primary')}>
                {t.content.backToArticles}
              </Link>
            }
          />
        </div>
      </div>
    );
  }

  const category = findCategoryBySlug(article.categorySlug);
  const categoryLabel = category
    ? t.categories.items[category.id].title
    : article.categorySlug;
  const formattedDate = formatPublishedDate(article.publishedAt, locale);
  const activeLocaleLabel =
    translation.locale === 'ne' ? t.content.localeNe : t.content.localeEn;
  const articleTags = tags.filter((tag) => article.tagSlugs.includes(tag.slug));
  const showCover = isValidImageSrc(article.coverImagePath) && !imageFailed;

  return (
    <div className="portal-container py-10 md:py-14">
      <SeoOverrideHead
        title={`${translation.title} | ${t.meta.siteTitle}`}
        description={translation.summary}
        canonicalPath={`/articles/${article.slug}`}
        ogType="article"
        imagePath={article.coverImagePath}
        imageAlt={article.coverImageAlt?.[locale] ?? translation.title}
        jsonLd={{
          '@context': 'https://schema.org',
          '@type': 'Article',
          headline: translation.title,
          description: translation.summary,
          author: {
            '@type': 'Person',
            name: article.authorName,
          },
          datePublished: article.publishedAt ?? undefined,
          inLanguage: translation.locale === 'ne' ? 'ne-NP' : 'en-NP',
        }}
      />
      <Link
        to="/articles"
        className="inline-flex min-h-[44px] items-center gap-2 text-sm font-semibold text-civic-blue hover:text-crimson transition-colors duration-150"
      >
        <ArrowLeft className="h-4 w-4 shrink-0" aria-hidden="true" />
        <span>{t.content.backToArticles}</span>
      </Link>

      {article.isPreviewSample ? (
        <div
          role="note"
          className="mt-6 flex items-start gap-3 rounded-[var(--radius-md)] border border-info-border bg-info-soft px-4 py-3 text-sm leading-relaxed text-info"
        >
          <Info className="mt-0.5 h-4 w-4 shrink-0" aria-hidden="true" />
          <p>{t.content.previewNotice}</p>
        </div>
      ) : null}

      <article className="mt-6">
        <header className="border-b border-border-default pb-8">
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
                <span>
                  {t.content.publishedOn} {formattedDate}
                </span>
              </>
            ) : null}
            <span aria-hidden="true">·</span>
            <span className="tabular-nums">
              {translation.readingTimeMinutes} {t.content.minRead}
            </span>
            <span aria-hidden="true">·</span>
            <span>
              {t.content.readingInLanguage}: {activeLocaleLabel}
            </span>
          </div>

          <h1 className="mt-3 max-w-4xl font-display text-display-lg font-bold text-ink-primary">
            {translation.title}
          </h1>

          <p className="mt-4 max-w-[var(--layout-prose-width)] text-lg leading-relaxed text-ink-secondary">
            {translation.summary}
          </p>

          <div className="mt-6 flex flex-wrap items-center justify-between gap-4">
            <div className="text-sm text-ink-secondary">
              <span className="font-semibold text-ink-primary">
                {t.content.byAuthor}: {article.authorName}
              </span>
              {article.authorRole[locale] ? (
                <span className="text-ink-muted">
                  {' '}
                  · {article.authorRole[locale]}
                </span>
              ) : null}
            </div>
            <ShareButton title={translation.title} />
          </div>
        </header>

        {showCover ? (
          <figure className="mx-auto mt-8 max-w-2xl overflow-hidden rounded-[var(--radius-md)] border border-border-subtle bg-canvas">
            <img
              src={article.coverImagePath as string}
              alt={article.coverImageAlt?.[locale] ?? translation.title}
              referrerPolicy="no-referrer"
              onError={() => setImageFailed(true)}
              className="aspect-[4/3] w-full object-contain"
            />
          </figure>
        ) : null}

        <div className="mx-auto mt-10 max-w-[var(--layout-prose-width)]">
          <ArticleContentRenderer blocks={translation.blocks} />

          {articleTags.length > 0 ? (
            <div className="mt-10 flex flex-wrap items-center gap-x-2 gap-y-1 border-t border-border-subtle pt-6 text-sm text-ink-muted">
              <span className="font-semibold text-ink-primary">
                {t.content.tagFilterLabel}:
              </span>
              {articleTags.map((tag, index) => (
                <span key={tag.id} className="inline-flex items-center gap-2">
                  {index > 0 ? <span aria-hidden="true">·</span> : null}
                  <span>{tag.label[locale]}</span>
                </span>
              ))}
            </div>
          ) : null}
        </div>
      </article>

      {related.length > 0 ? (
        <section className="mt-16 border-t border-border-default pt-10">
          <h2 className="font-display text-display-md font-semibold text-ink-primary">
            {t.content.relatedArticlesHeading}
          </h2>
          <div className="mt-6 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
            {related.map((item) => (
              <ArticleCard key={item.id} article={item} />
            ))}
          </div>
        </section>
      ) : null}
    </div>
  );
}
