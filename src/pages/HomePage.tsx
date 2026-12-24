import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { Info } from 'lucide-react';
import { useI18n } from '../i18n/I18nContext';
import {
  createEmptyHomepageData,
  fetchPublicHomepageData,
  type PublicHomepageData,
} from '../services/publicContent';
import { CampaignsSection } from '../components/home/CampaignsSection';
import { CategoriesSection } from '../components/home/CategoriesSection';
import { CommunitySection } from '../components/home/CommunitySection';
import { FeaturedContentSection } from '../components/home/FeaturedContentSection';
import { ImpactSection } from '../components/home/ImpactSection';
import { getButtonClasses } from '../components/ui/Button';
import { ErrorState } from '../components/ui/ErrorState';
import { LoadingState } from '../components/ui/LoadingState';
import { NepalMark } from '../components/ui/NepalMark';

const HERO_ILLUSTRATION_PATH =
  '/src/assets/images/nepal_civic_horizon_1798089716247.jpg';

/** Renders the complete public-facing homepage synchronized across articles, posters, campaigns, discussions, and impact metrics. */
export default function HomePage() {
  const { locale, t } = useI18n();
  const [imageFailed, setImageFailed] = useState(false);
  const [isLoading, setIsLoading] = useState<boolean>(true);
  const [data, setData] = useState<PublicHomepageData>(() =>
    createEmptyHomepageData('empty'),
  );

  useEffect(() => {
    let active = true;
    setIsLoading(true);
    fetchPublicHomepageData(locale)
      .then((result) => {
        if (active) {
          setData(result);
        }
      })
      .catch(() => {
        if (active) {
          setData(createEmptyHomepageData('error'));
        }
      })
      .finally(() => {
        if (active) {
          setIsLoading(false);
        }
      });

    return () => {
      active = false;
    };
  }, [locale]);

  const handleRetry = () => {
    setIsLoading(true);
    fetchPublicHomepageData(locale)
      .then(setData)
      .catch(() => setData(createEmptyHomepageData('error')))
      .finally(() => setIsLoading(false));
  };

  return (
    <div className="bg-canvas">
      {/* Editorial civic hero pairing clear typography with flat Nepal architectural artwork. */}
      <section className="border-b border-border-subtle bg-surface">
        <div className="portal-container py-12 md:py-16 lg:py-20">
          <div className="grid grid-cols-1 items-stretch gap-10 lg:grid-cols-12 lg:gap-12">
            <div className="flex flex-col justify-center lg:col-span-6">
              <p className="text-xs font-semibold tracking-wide text-crimson">
                {t.home.editionKicker}
              </p>
              <h1 className="mt-3 font-display text-display-xl font-bold text-ink-primary">
                {t.home.heroTitle}
              </h1>
              <p className="mt-5 max-w-[var(--layout-prose-width)] text-base leading-[var(--leading-relaxed)] text-ink-secondary">
                {t.home.heroSubtitle}
              </p>
              <div className="mt-8 flex flex-wrap items-center gap-3">
                <a
                  href="#categories"
                  className={getButtonClasses('primary', 'lg')}
                >
                  {t.home.primaryAction}
                </a>
                <Link
                  to="/posters"
                  className={getButtonClasses('secondary', 'lg')}
                >
                  {t.home.secondaryAction}
                </Link>
              </div>
            </div>

            <figure className="flex flex-col lg:col-span-6">
              <div className="relative flex aspect-[4/3] w-full items-center justify-center overflow-hidden rounded-[var(--radius-md)] border border-border-subtle bg-canvas lg:h-full">
                {!imageFailed ? (
                  <img
                    src={HERO_ILLUSTRATION_PATH}
                    alt={t.home.illustrationAlt}
                    fetchPriority="high"
                    decoding="async"
                    referrerPolicy="no-referrer"
                    onError={() => setImageFailed(true)}
                    className="h-full w-full object-cover"
                  />
                ) : (
                  <div className="flex h-full w-full flex-col items-center justify-center gap-4 bg-surface-muted p-8 text-center">
                    <NepalMark className="h-14 w-14" />
                    <p className="font-display text-lg font-semibold text-civic-blue">
                      {t.meta.siteTitle}
                    </p>
                  </div>
                )}
              </div>
              <figcaption className="mt-2.5 text-xs text-ink-muted">
                {t.home.illustrationCaption}
              </figcaption>
            </figure>
          </div>
        </div>
      </section>

      <CategoriesSection />

      {isLoading ? (
        <section className="border-b border-border-subtle bg-surface py-12">
          <div className="portal-container">
            <LoadingState label={t.common.loading} />
          </div>
        </section>
      ) : data.status === 'error' ? (
        <section className="border-b border-border-subtle bg-surface py-12">
          <div className="portal-container">
            <ErrorState
              title={t.home.dataErrorTitle}
              description={t.home.dataErrorBody}
              retryLabel={t.designSystem.retryAction}
              onRetry={handleRetry}
            />
          </div>
        </section>
      ) : (
        <>
          {data.source === 'preview' ? (
            <div className="border-b border-border-subtle bg-surface pt-8">
              <div className="portal-container">
                <div
                  role="note"
                  className="flex items-start gap-3 rounded-[var(--radius-md)] border border-info-border bg-info-soft px-4 py-3 text-sm leading-relaxed text-info"
                >
                  <Info className="mt-0.5 h-4 w-4 shrink-0" aria-hidden="true" />
                  <p>{t.home.previewBannerNotice}</p>
                </div>
              </div>
            </div>
          ) : null}
          <FeaturedContentSection data={data} />
          <CampaignsSection data={data} />
          <CommunitySection data={data} />
          <ImpactSection data={data} />
        </>
      )}
    </div>
  );
}
