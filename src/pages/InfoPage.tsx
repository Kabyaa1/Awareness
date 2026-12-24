import { Mail } from 'lucide-react';
import { useI18n } from '../i18n/I18nContext';
import { getRuntimeContactEmail } from '../utils/social';
import { Badge } from '../components/ui/Badge';
import { Card } from '../components/ui/Card';

/** Supported governance and informational footer page variants. */
export type InfoPageKind = 'contact' | 'privacy' | 'terms' | 'accessibility';

/** Renders Contact, Privacy Policy, Terms, and Accessibility pages cleanly. */
export default function InfoPage({ kind }: { kind: InfoPageKind }) {
  const { t } = useI18n();
  const contactEmail = getRuntimeContactEmail();

  if (kind === 'contact') {
    return (
      <div className="portal-container py-12 md:py-16">
        <header className="border-b border-border-default pb-8">
          <div className="max-w-[var(--layout-prose-width)]">
            <h1 className="font-display text-display-lg font-bold text-ink-primary">
              {t.infoPages.contact.title}
            </h1>
            <p className="mt-3 text-base leading-[var(--leading-relaxed)] text-ink-secondary">
              {t.infoPages.contact.lead}
            </p>
          </div>
        </header>

        <Card className="mt-10 max-w-2xl">
          <p className="text-sm leading-relaxed text-ink-secondary">
            {t.infoPages.contact.body}
          </p>
          <div className="mt-6 border-t border-border-subtle pt-5">
            {contactEmail ? (
              <div className="flex items-center gap-3">
                <Mail className="h-5 w-5 text-civic-blue shrink-0" aria-hidden="true" />
                <div>
                  <p className="text-xs font-medium text-ink-muted">
                    {t.infoPages.contact.configuredLabel}
                  </p>
                  <a
                    href={`mailto:${contactEmail}`}
                    className="text-sm font-semibold text-civic-blue hover:text-crimson"
                  >
                    {contactEmail}
                  </a>
                </div>
              </div>
            ) : (
              <p className="text-sm font-medium text-ink-muted">
                {t.infoPages.contact.unconfiguredLabel}
              </p>
            )}
          </div>
        </Card>
      </div>
    );
  }

  const page = t.infoPages[kind];

  return (
    <div className="portal-container py-12 md:py-16">
      <header className="border-b border-border-default pb-8">
        <div className="max-w-[var(--layout-prose-width)]">
          <Badge variant="info">{t.nav.legalHeading}</Badge>
          <h1 className="mt-3 font-display text-display-lg font-bold text-ink-primary">
            {page.title}
          </h1>
          <p className="mt-3 text-base leading-[var(--leading-relaxed)] text-ink-secondary">
            {page.lead}
          </p>
        </div>
      </header>

      <div className="mt-8 rounded-[var(--radius-md)] border border-warning-border bg-warning-soft px-5 py-4 text-sm leading-relaxed text-warning max-w-[var(--layout-prose-width)]">
        {t.infoPages.draftNotice}
      </div>

      <div className="mt-10 flex max-w-[var(--layout-prose-width)] flex-col gap-8">
        {page.sections.map((section) => (
          <section key={section.heading} className="border-b border-border-subtle pb-6 last:border-b-0">
            <h2 className="font-display text-xl font-semibold text-ink-primary">
              {section.heading}
            </h2>
            <p className="mt-2 text-sm leading-[var(--leading-relaxed)] text-ink-secondary">
              {section.body}
            </p>
          </section>
        ))}
      </div>
    </div>
  );
}
