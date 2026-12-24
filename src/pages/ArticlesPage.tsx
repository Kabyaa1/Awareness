import { useEffect, useMemo, useRef, useState } from 'react';
import { useSearchParams } from 'react-router-dom';
import { Info, RotateCcw, Star } from 'lucide-react';
import { AWARENESS_CATEGORIES } from '../config/categories';
import { ARTICLES_PAGE_SIZE, type ArticleSortOrder } from '../config/content';
import { formatMessage } from '../i18n/helpers';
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

/** Parses a positive integer page parameter safely, falling back to page 1. */
function parsePageParam(raw: string | null): number {
  if (!raw) {
    return 1;
  }
  const parsed = Number.parseInt(raw, 10);
  return Number.isFinite(parsed) && parsed >= 1 ? parsed : 1;
}

/** Public searchable, filterable, sortable, and paginated listing of published awareness articles. */
export default function ArticlesPage() {
  const { locale, t } = useI18n();
  const [searchParams, setSearchParams] = useSearchParams();
  const resultsTopRef = useRef<HTMLDivElement | null>(null);

  const search = searchParams.get('q') ?? '';
  const categorySlug = searchParams.get('category') ?? '';
  const tagSlug = searchParams.get('tag') ?? '';
  const featuredOnly = searchParams.get('featured') === '1';
  const sortOrder: ArticleSortOrder =
    searchParams.get('sort') === 'oldest' ? 'oldest' : 'newest';
  const page = parsePageParam(searchParams.get('page'));

  const [tags, setTags] = useState<ContentTag[]>([]);
  const [result, setResult] = useState<PaginatedResult<ContentArticleRecord> | null>(null);
  const [loading, setLoading] = useState(true);

  const updateQueryParams = (
    updater: (next: URLSearchParams) => void,
    replace = false,
  ) => {
    const next = new URLSearchParams(searchParams);
    updater(next);
    setSearchParams(next, { replace });
  };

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
        sortOrder,
        page,
        pageSize: ARTICLES_PAGE_SIZE,
      },
      locale,
    ).then((envelope) => {
      if (!active) {
        return;
      }
      setResult(envelope);
      setLoading(false);
    });
    return () => {
      active = false;
    };
  }, [search, categorySlug, tagSlug, featuredOnly, sortOrder, page, locale]);

  const hasFilters = useMemo(
    () =>
      Boolean(
        search.trim() ||
          categorySlug ||
          tagSlug ||
          featuredOnly ||
          sortOrder !== 'newest',
      ),
    [search, categorySlug, tagSlug, featuredOnly, sortOrder],
  );

  const resetFilters = () => {
    setSearchParams(new URLSearchParams(), { replace: true });
  };

  const handlePageChange = (nextPage: number) => {
    updateQueryParams((next) => {
      if (nextPage <= 1) {
        next.delete('page');
      } else {
        next.set('page', String(nextPage));
      }
    });
    resultsTopRef.current?.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  const rangeStart =
    result && result.totalItems > 0 ? (result.page - 1) * result.pageSize + 1 : 0;
  const rangeEnd =
    result && result.totalItems > 0
      ? Math.min(result.totalItems, result.page * result.pageSize)
      : 0;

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
            <div className="md:col-span-4">
              <Input
                label={t.content.searchLabel}
                type="search"
                value={search}
                placeholder={t.content.searchArticlesPlaceholder}
                onChange={(event) => {
                  const val = event.target.value;
                  updateQueryParams((next) => {
                    if (val) {
                      next.set('q', val);
                    } else {
                      next.delete('q');
                    }
                    next.delete('page');
                  }, true);
                }}
              />
            </div>

            <div className="md:col-span-3">
              <Select
                label={t.content.categoryFilterLabel}
                value={categorySlug}
                onChange={(event) => {
                  const val = event.target.value;
                  updateQueryParams((next) => {
                    if (val) {
                      next.set('category', val);
                    } else {
                      next.delete('category');
                    }
                    next.delete('page');
                  });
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
                  const val = event.target.value;
                  updateQueryParams((next) => {
                    if (val) {
                      next.set('tag', val);
                    } else {
                      next.delete('tag');
                    }
                    next.delete('page');
                  });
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

            <div className="md:col-span-2">
              <Select
                label={t.content.sortLabel}
                value={sortOrder}
                onChange={(event) => {
                  const val = event.target.value === 'oldest' ? 'oldest' : 'newest';
                  updateQueryParams((next) => {
                    if (val === 'oldest') {
                      next.set('sort', 'oldest');
                    } else {
                      next.delete('sort');
                    }
                    next.delete('page');
                  });
                }}
              >
                <option value="newest">{t.content.sortNewest}</option>
                <option value="oldest">{t.content.sortOldest}</option>
              </Select>
            </div>
          </div>

          <div className="mt-4 flex flex-wrap items-center justify-between gap-3 border-t border-border-subtle pt-4">
            <button
              type="button"
              aria-pressed={featuredOnly}
              onClick={() => {
                updateQueryParams((next) => {
                  if (featuredOnly) {
                    next.delete('featured');
                  } else {
                    next.set('featured', '1');
                  }
                  next.delete('page');
                });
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

            <div className="flex flex-wrap items-center gap-4">
              {!loading && result && result.totalItems > 0 ? (
                <p
                  aria-live="polite"
                  className="text-sm font-medium tabular-nums text-ink-secondary"
                >
                  {formatMessage(t.content.showingRangeTotal, {
                    start: rangeStart,
                    end: rangeEnd,
                    total: result.totalItems,
                  })}
                </p>
              ) : null}

              {hasFilters ? (
                <Button variant="ghost" onClick={resetFilters}>
                  <span className="inline-flex items-center gap-1.5">
                    <RotateCcw className="h-4 w-4 shrink-0" aria-hidden="true" />
                    <span>{t.content.resetFilters}</span>
                  </span>
                </Button>
              ) : null}
            </div>
          </div>
        </section>

        <div ref={resultsTopRef} className="mt-8 scroll-mt-6">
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
                totalItems={result.totalItems}
                pageSize={result.pageSize}
                hasPrev={result.hasPrev}
                hasNext={result.hasNext}
                onPageChange={handlePageChange}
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
