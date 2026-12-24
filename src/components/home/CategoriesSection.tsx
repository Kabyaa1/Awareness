import { useState } from 'react';
import { Link } from 'react-router-dom';
import {
  ArrowRight,
  BookOpen,
  Landmark,
  Leaf,
  Scale,
  ShieldCheck,
} from 'lucide-react';
import {
  AWARENESS_CATEGORIES,
  type AwarenessCategorySpec,
} from '../../config/categories';
import { useI18n } from '../../i18n/I18nContext';
import { getButtonClasses } from '../ui/Button';

/** Renders a domain-relevant icon matching each primary awareness category. */
function CategoryGlyph({ iconKey }: { iconKey: AwarenessCategorySpec['iconKey'] }) {
  const cls = 'h-5 w-5 text-civic-blue shrink-0';
  if (iconKey === 'book') {
    return <BookOpen className={cls} aria-hidden="true" />;
  }
  if (iconKey === 'scale') {
    return <Scale className={cls} aria-hidden="true" />;
  }
  if (iconKey === 'shield') {
    return <ShieldCheck className={cls} aria-hidden="true" />;
  }
  if (iconKey === 'leaf') {
    return <Leaf className={cls} aria-hidden="true" />;
  }
  return <Landmark className={cls} aria-hidden="true" />;
}

/** Displays a single awareness category card with lazy-loaded woodblock artwork and fallback. */
export function CategoryTile({ category }: { category: AwarenessCategorySpec }) {
  const { t } = useI18n();
  const [failed, setFailed] = useState(false);
  const copy = t.categories.items[category.id];

  return (
    <article className="group relative flex h-full flex-col overflow-hidden rounded-[var(--radius-md)] border border-border-subtle bg-surface transition-colors duration-150 hover:border-border-strong focus-within:ring-2 focus-within:ring-civic-blue focus-within:ring-offset-2">
      <div className="relative aspect-[4/3] w-full overflow-hidden border-b border-border-subtle bg-canvas">
        {!failed ? (
          <img
            src={category.imagePath}
            alt={copy.imageAlt}
            loading="lazy"
            decoding="async"
            referrerPolicy="no-referrer"
            onError={() => setFailed(true)}
            className="h-full w-full object-cover transition-transform duration-200 group-hover:scale-[1.02]"
          />
        ) : (
          <div className="flex h-full w-full items-center justify-center bg-surface-muted p-6">
            <CategoryGlyph iconKey={category.iconKey} />
          </div>
        )}
      </div>
      <div className="flex flex-1 flex-col p-5">
        <div className="flex items-center justify-between gap-2 text-xs text-ink-muted">
          <span className="font-mono font-medium tabular-nums">{category.indexLabel}</span>
          <CategoryGlyph iconKey={category.iconKey} />
        </div>
        <h3 className="mt-2 font-display text-xl font-semibold leading-snug text-ink-primary">
          <Link
            to={`/categories/${category.slug}`}
            className="transition-colors duration-150 group-hover:text-crimson focus:outline-none after:absolute after:inset-0 after:content-['']"
          >
            {copy.title}
          </Link>
        </h3>
        <p className="mt-2 flex-1 text-sm leading-relaxed text-ink-secondary">
          {copy.description}
        </p>
        <div className="mt-5 border-t border-border-subtle pt-3">
          <span className="inline-flex min-h-[44px] items-center gap-2 text-sm font-semibold text-civic-blue transition-colors duration-150 group-hover:text-crimson">
            <span>{t.home.exploreCategory}</span>
            <ArrowRight
              className="h-4 w-4 shrink-0 transition-transform duration-150 group-hover:translate-x-1"
              aria-hidden="true"
            />
          </span>
        </div>
      </div>
    </article>
  );
}

/** Homepage section presenting all five primary Nepal social awareness categories. */
export function CategoriesSection() {
  const { t } = useI18n();

  return (
    <section
      id="categories"
      aria-labelledby="categories-heading"
      className="border-b border-border-subtle bg-canvas scroll-mt-24"
    >
      <div className="portal-container py-14 md:py-16">
        <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
          <div className="max-w-[var(--layout-prose-width)]">
            <h2
              id="categories-heading"
              className="font-display text-display-lg font-semibold text-ink-primary"
            >
              {t.home.categoriesTitle}
            </h2>
            <p className="mt-3 text-base leading-[var(--leading-relaxed)] text-ink-secondary">
              {t.home.categoriesLead}
            </p>
          </div>
          <Link
            to="/categories"
            className={getButtonClasses('secondary', 'md')}
          >
            {t.home.viewAllCategories}
          </Link>
        </div>

        {/* First row of 3 categories and balanced row of 2 categories on large screens. */}
        <div className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
          {AWARENESS_CATEGORIES.slice(0, 3).map((category) => (
            <CategoryTile key={category.id} category={category} />
          ))}
        </div>
        <div className="mt-6 grid grid-cols-1 gap-6 md:grid-cols-2">
          {AWARENESS_CATEGORIES.slice(3).map((category) => (
            <CategoryTile key={category.id} category={category} />
          ))}
        </div>
      </div>
    </section>
  );
}
