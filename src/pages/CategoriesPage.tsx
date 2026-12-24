import { AWARENESS_CATEGORIES } from '../config/categories';
import { useI18n } from '../i18n/I18nContext';
import { CategoryTile } from '../components/home/CategoriesSection';

/** Directory page listing all five primary Nepal awareness categories. */
export default function CategoriesPage() {
  const { t } = useI18n();

  return (
    <div className="portal-container py-12 md:py-16">
      <header className="border-b border-border-default pb-8">
        <div className="max-w-[var(--layout-prose-width)]">
          <h1 className="font-display text-display-lg font-bold text-ink-primary">
            {t.categories.pageTitle}
          </h1>
          <p className="mt-3 text-base leading-[var(--leading-relaxed)] text-ink-secondary">
            {t.categories.pageLead}
          </p>
        </div>
      </header>

      <div className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
        {AWARENESS_CATEGORIES.map((category) => (
          <CategoryTile key={category.id} category={category} />
        ))}
      </div>
    </div>
  );
}
