import { useState } from 'react';
import { Link } from 'react-router-dom';
import { BookText, FileImage, FolderOpen } from 'lucide-react';
import { useI18n } from '../../i18n/I18nContext';
import type { PublicHomepageData } from '../../services/publicContent';
import { getButtonClasses } from '../ui/Button';
import { Card } from '../ui/Card';
import { EmptyState } from '../ui/EmptyState';

type ContentTab = 'all' | 'featured' | 'recent' | 'posters' | 'resources';

/** Homepage section presenting featured articles, recent articles, posters, and key resources. */
export function FeaturedContentSection({
  data,
}: {
  data: PublicHomepageData;
}) {
  const { locale, t } = useI18n();
  const [activeTab, setActiveTab] = useState<ContentTab>('all');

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
              <h3 className="border-b border-border-default pb-2.5 font-display text-xl font-semibold text-ink-primary">
                {t.home.featuredArticlesHeading}
              </h3>
              {data.featuredArticles.length > 0 ? (
                <div className="mt-5 grid grid-cols-1 gap-5 sm:grid-cols-2">
                  {data.featuredArticles.map((article) => (
                    <Card key={article.id} className="flex flex-col">
                      <p className="text-xs font-medium text-ink-muted">
                        {article.category}
                      </p>
                      <h4 className="mt-2 font-display text-lg font-semibold text-ink-primary">
                        {article.title[locale]}
                      </h4>
                      <p className="mt-2 text-sm leading-relaxed text-ink-secondary">
                        {article.summary[locale]}
                      </p>
                    </Card>
                  ))}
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
              <h3 className="border-b border-border-default pb-2.5 font-display text-xl font-semibold text-ink-primary">
                {t.home.recentArticlesHeading}
              </h3>
              {data.recentArticles.length > 0 ? (
                <ul className="mt-2 divide-y divide-border-subtle">
                  {data.recentArticles.map((article) => (
                    <li key={article.id} className="py-4">
                      <p className="text-xs text-ink-muted">{article.category}</p>
                      <h4 className="mt-1 font-display text-base font-semibold text-ink-primary">
                        {article.title[locale]}
                      </h4>
                    </li>
                  ))}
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
              <h3 className="border-b border-border-default pb-2.5 font-display text-xl font-semibold text-ink-primary">
                {t.home.popularPostersHeading}
              </h3>
              {data.popularPosters.length > 0 ? (
                <div className="mt-5 grid grid-cols-1 gap-4 sm:grid-cols-2">
                  {data.popularPosters.map((poster) => (
                    <Card key={poster.id} padding="sm">
                      <h4 className="font-display text-base font-semibold text-ink-primary">
                        {poster.title[locale]}
                      </h4>
                      <p className="mt-1 text-xs leading-relaxed text-ink-secondary">
                        {poster.description[locale]}
                      </p>
                    </Card>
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
              <h3 className="border-b border-border-default pb-2.5 font-display text-xl font-semibold text-ink-primary">
                {t.home.importantResourcesHeading}
              </h3>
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
            </div>
          ) : null}
        </div>
      </div>
    </section>
  );
}
