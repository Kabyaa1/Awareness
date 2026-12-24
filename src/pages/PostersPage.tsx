import { useEffect, useMemo, useState } from 'react';
import { Info, RotateCcw } from 'lucide-react';
import { AWARENESS_CATEGORIES } from '../config/categories';
import { useI18n } from '../i18n/I18nContext';
import { listPublicTags, listPublishedPosters } from '../services/contentService';
import type {
  ContentPosterRecord,
  ContentTag,
  PaginatedResult,
} from '../types/content';
import { PaginationControls } from '../components/content/PaginationControls';
import { PosterCard } from '../components/content/PosterCard';
import { PosterPreviewModal } from '../components/content/PosterPreviewModal';
import { Button } from '../components/ui/Button';
import { EmptyState } from '../components/ui/EmptyState';
import { Input, Select } from '../components/ui/Input';
import { LoadingState } from '../components/ui/LoadingState';

const POSTERS_PAGE_SIZE = 3;

/** Public searchable, filterable, and paginated educational poster library. */
export default function PostersPage() {
  const { locale, t } = useI18n();
  const [search, setSearch] = useState('');
  const [categorySlug, setCategorySlug] = useState('');
  const [tagSlug, setTagSlug] = useState('');
  const [page, setPage] = useState(1);
  const [tags, setTags] = useState<ContentTag[]>([]);
  const [result, setResult] = useState<PaginatedResult<ContentPosterRecord> | null>(null);
  const [loading, setLoading] = useState(true);
  const [selectedPoster, setSelectedPoster] = useState<ContentPosterRecord | null>(null);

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
    listPublishedPosters({
      search,
      categorySlug: categorySlug || undefined,
      tagSlug: tagSlug || undefined,
      page,
      pageSize: POSTERS_PAGE_SIZE,
    }).then((envelope) => {
      if (active) {
        setResult(envelope);
        setLoading(false);
      }
    });
    return () => {
      active = false;
    };
  }, [search, categorySlug, tagSlug, page]);

  const hasFilters = useMemo(
    () => Boolean(search.trim() || categorySlug || tagSlug),
    [search, categorySlug, tagSlug],
  );

  const resetFilters = () => {
    setSearch('');
    setCategorySlug('');
    setTagSlug('');
    setPage(1);
  };

  return (
    <div>
      <header className="border-b border-border-default bg-surface">
        <div className="portal-container py-12 md:py-16">
          <h1 className="font-display text-display-lg font-bold text-ink-primary">
            {t.content.postersTitle}
          </h1>
          <p className="mt-4 max-w-[var(--layout-prose-width)] text-base leading-[var(--leading-relaxed)] text-ink-secondary">
            {t.content.postersLead}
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
                placeholder={t.content.searchPostersPlaceholder}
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

          {hasFilters ? (
            <div className="mt-4 flex justify-end border-t border-border-subtle pt-4">
              <Button variant="ghost" onClick={resetFilters}>
                <span className="inline-flex items-center gap-1.5">
                  <RotateCcw className="h-4 w-4 shrink-0" aria-hidden="true" />
                  <span>{t.content.resetFilters}</span>
                </span>
              </Button>
            </div>
          ) : null}
        </section>

        <div className="mt-8">
          {loading ? (
            <LoadingState label={t.common.loading} />
          ) : result && result.items.length > 0 ? (
            <>
              <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
                {result.items.map((poster) => (
                  <PosterCard
                    key={poster.id}
                    poster={poster}
                    onPreview={(item) => setSelectedPoster(item)}
                  />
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
              title={t.content.noMatchingPostersTitle}
              description={t.content.noMatchingPostersBody}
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

      <PosterPreviewModal
        poster={selectedPoster}
        onClose={() => setSelectedPoster(null)}
      />
    </div>
  );
}
