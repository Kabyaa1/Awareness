import { useI18n } from '../i18n/I18nContext';
import { Card } from '../components/ui/Card';

/** Presents the platform mission, editorial standards, and development transparency. */
export default function AboutPage() {
  const { t } = useI18n();

  return (
    <div className="portal-container py-12 md:py-16">
      <header className="border-b border-border-default pb-8">
        <div className="max-w-[var(--layout-prose-width)]">
          <p className="text-xs font-semibold tracking-wide text-crimson">
            {t.about.kicker}
          </p>
          <h1 className="mt-2 font-display text-display-lg font-bold text-ink-primary">
            {t.about.title}
          </h1>
          <p className="mt-3 text-base leading-[var(--leading-relaxed)] text-ink-secondary">
            {t.about.lead}
          </p>
        </div>
      </header>

      <section className="mt-10 max-w-[var(--layout-prose-width)]">
        <h2 className="font-display text-display-md font-semibold text-ink-primary">
          {t.about.missionTitle}
        </h2>
        <p className="mt-3 text-base leading-[var(--leading-relaxed)] text-ink-secondary">
          {t.about.missionBody}
        </p>
      </section>

      <section className="mt-12">
        <h2 className="font-display text-display-md font-semibold text-ink-primary">
          {t.about.standardsTitle}
        </h2>
        <div className="mt-6 grid grid-cols-1 gap-6 md:grid-cols-3">
          <Card className="border-t-2 border-t-crimson">
            <h3 className="font-display text-lg font-semibold text-ink-primary">
              {t.about.standards.neutralTitle}
            </h3>
            <p className="mt-2 text-sm leading-relaxed text-ink-secondary">
              {t.about.standards.neutralBody}
            </p>
          </Card>
          <Card className="border-t-2 border-t-civic-blue">
            <h3 className="font-display text-lg font-semibold text-ink-primary">
              {t.about.standards.bilingualTitle}
            </h3>
            <p className="mt-2 text-sm leading-relaxed text-ink-secondary">
              {t.about.standards.bilingualBody}
            </p>
          </Card>
          <Card className="border-t-2 border-t-border-strong">
            <h3 className="font-display text-lg font-semibold text-ink-primary">
              {t.about.standards.verifiedTitle}
            </h3>
            <p className="mt-2 text-sm leading-relaxed text-ink-secondary">
              {t.about.standards.verifiedBody}
            </p>
          </Card>
        </div>
      </section>

      <section className="mt-12 rounded-[var(--radius-md)] border border-border-subtle bg-surface-muted p-6 md:p-8">
        <h2 className="font-display text-xl font-semibold text-ink-primary">
          {t.about.transparencyTitle}
        </h2>
        <p className="mt-2 max-w-[var(--layout-prose-width)] text-sm leading-relaxed text-ink-secondary">
          {t.about.transparencyBody}
        </p>
      </section>
    </div>
  );
}
