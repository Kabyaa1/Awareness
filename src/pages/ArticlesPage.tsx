import { useEffect, useMemo, useState } from 'react';
import { Info, RotateCcw, Star } from 'lucide-react';
import { AWARENESS_CATEGORIES } from '../config/categories';
import { useI18n } from '../i18n/I18nContext';
import { listPublicTags, listPublishedArticles } from '../services/contentService';
import type {
  ContentArticleRecord,
  ContentTag,
  PaginatedResult,
} from '../types/content';
import { ArticleCard } from '../components/content/ArticleCard';
import { PaginationControls } from '../components/content/PaginationControls';
import { Button } from '../components/ui/Button';
import { EmptyState } from '../components/ui/EmptyState';
import { Input, Select } from '../components/ui/Input';
import { LoadingState } from '../components/ui/LoadingState';

const ARTICLES_PAGE_SIZE = 3;

/** Public searchable, filterable, and paginated listing of published awareness articles. */
export default function ArticlesPage() {
  const { locale, t } = useI18n();
  const [search, setSearch] = useState('');
  const [categorySlug, setCategorySlug] = useState('');
  const [tagSlug, setTagSlug] = useState('');
  const [featuredOnly, setFeaturedOnly] = useState(false);
  const [page, setPage] = useState(1);
  const [tags, setTags] = useState<ContentTag[]>([]);
  const [result, setResult] = useState<PaginatedResult<ContentArticleRecord> | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    let active = true;
    listPublicTags().then((items) => {
      if (active) {
        setTags(items);
      }
    });
    return () => {
      active = false;
    };
  }, []);

  useEffect(() => {
    let active = true;
    setLoading(true);
    listPublishedArticles(
      {
        search,
        categorySlug: categorySlug || undefined,
        tagSlug: tagSlug || undefined,
        featuredOnly,
        page,
        pageSize: ARTICLES_PAGE_SIZE,
      },
      locale,
    ).then((envelope) => {
      if (active) {
        setResult(envelope);
        setLoading(false);
      }
    });
    return () => {
      active = false;
    };
  }, [search, categorySlug, tagSlug, featuredOnly, page, locale]);

  const hasFilters = useMemo(
    () => Boolean(search.trim() || categorySlug || tagSlug || featuredOnly),
    [search, categorySlug, tagSlug, featuredOnly],
  );

  const resetFilters = () => {
    setSearch('');
    setCategorySlug('');
    setTagSlug('');
    setFeaturedOnly(false);
    setPage(1);
  };

  return (
    <div>
      <header className="border-b border-border-default bg-surface">
        <div className="portal-container py-12 md:py-16">
          <h1 className="font-display text-display-lg font-bold text-ink-primary">
            {t.content.articlesTitle}
          </h1>
          <p className="mt-4 max-w-[var(--layout-prose-width)] text-base leading-[var(--leading-relaxed)] text-ink-secondary">
            {t.content.articlesLead}
          </p>
        </div>
      </header>

      <div className="portal-container py-10 md:py-12">
        {result?.source === 'preview' ? (
          <div
            role="note"
            className="mb-8 flex items-start gap-3 rounded-[var(--radius-md)] border border-info-border bg-info-soft px-4 py-3 text-sm leading-relaxed text-info"
          >
            <Info className="mt-0.5 h-4 w-4 shrink-0" aria-hidden="true" />
            <p>{t.content.previewNotice}</p>
          </div>
        ) : null}

        <section
          aria-label={t.content.searchLabel}
          className="rounded-[var(--radius-md)] border border-border-subtle bg-surface p-5"
        >
          <div className="grid grid-cols-1 gap-4 md:grid-cols-12">
            <div className="md:col-span-5">
              <Input
                label={t.content.searchLabel}
                type="search"
                value={search}
                placeholder={t.content.searchArticlesPlaceholder}
                onChange={(event) => {
                  setSearch(event.target.value);
                  setPage(1);
                }}
              />
            </div>

            <div className="md:col-span-4">
              <Select
                label={t.content.categoryFilterLabel}
                value={categorySlug}
                onChange={(event) => {
                  setCategorySlug(event.target.value);
                  setPage(1);
                }}
              >
                <option value="">{t.content.allCategories}</option>
                {AWARENESS_CATEGORIES.map((category) => (
                  <option key={category.id} value={category.slug}>
                    {t.categories.items[category.id].title}
                  </option>
                ))}
              </Select>
            </div>

            <div className="md:col-span-3">
              <Select
                label={t.content.tagFilterLabel}
                value={tagSlug}
                onChange={(event) => {
                  setTagSlug(event.target.value);
                  setPage(1);
                }}
              >
                <option value="">{t.content.allTags}</option>
                {tags.map((tag) => (
                  <option key={tag.id} value={tag.slug}>
                    {tag.label[locale]}
                  </option>
                ))}
              </Select>
            </div>
          </div>

          <div className="mt-4 flex flex-wrap items-center justify-between gap-3 border-t border-border-subtle pt-4">
            <button
              type="button"
              aria-pressed={featuredOnly}
              onClick={() => {
                setFeaturedOnly((current) => !current);
                setPage(1);
              }}
              className={[
                'inline-flex min-h-[44px] cursor-pointer items-center gap-2 rounded-[var(--radius-sm)] border px-4 py-2 text-sm font-semibold transition-colors duration-150',
                featuredOnly
                  ? 'border-crimson bg-crimson-soft text-crimson'
                  : 'border-border-default bg-surface text-ink-secondary hover:border-border-strong hover:text-ink-primary',
              ].join(' ')}
            >
              <Star className="h-4 w-4 shrink-0" aria-hidden="true" />
              <span>{t.content.featuredOnlyLabel}</span>
            </button>

            {hasFilters ? (
              <Button variant="ghost" onClick={resetFilters}>
                <span className="inline-flex items-center gap-1.5">
                  <RotateCcw className="h-4 w-4 shrink-0" aria-hidden="true" />
                  <span>{t.content.resetFilters}</span>
                </span>
              </Button>
            ) : null}
          </div>
        </section>

        <div className="mt-8">
          {loading ? (
            <LoadingState label={t.common.loading} />
          ) : result && result.items.length > 0 ? (
            <>
              <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
                {result.items.map((article) => (
                  <ArticleCard key={article.id} article={article} />
                ))}
              </div>
              <PaginationControls
                page={result.page}
                totalPages={result.totalPages}
                hasPrev={result.hasPrev}
                hasNext={result.hasNext}
                onPageChange={(nextPage) => setPage(nextPage)}
              />
            </>
          ) : (
            <EmptyState
              title={t.content.noMatchingArticlesTitle}
              description={t.content.noMatchingArticlesBody}
              action={
                hasFilters ? (
                  <Button variant="secondary" onClick={resetFilters}>
                    {t.content.resetFilters}
                  </Button>
                ) : undefined
              }
            />
          )}
        </div>
      </div>
    </div>
  );
}
