import { CheckCircle2, ShieldCheck } from 'lucide-react';
import { appEnv } from '../config/env';
import { serviceRegistry } from '../services/boundaries';
import { useI18n } from '../i18n/I18nContext';
import { Badge } from '../components/ui/Badge';
import { Card } from '../components/ui/Card';

/** Displays validated public environment status and declared Supabase service boundaries. */
export default function EnvironmentPage() {
  const { t } = useI18n();

  const summaryVariant = !appEnv.isValid
    ? 'error'
    : appEnv.isSupabaseConfigured
      ? 'success'
      : 'warning';
  const summaryText = !appEnv.isValid
    ? t.environment.summaryInvalid
    : appEnv.isSupabaseConfigured
      ? t.environment.summaryConfigured
      : t.environment.summaryPending;

  return (
    <div className="portal-container py-12 md:py-16">
      <header className="border-b border-border-default pb-8">
        <div className="max-w-[var(--layout-prose-width)]">
          <h1 className="font-display text-display-lg font-bold text-ink-primary">
            {t.environment.title}
          </h1>
          <p className="mt-3 text-base leading-[var(--leading-relaxed)] text-ink-secondary">
            {t.environment.lead}
          </p>
          <div className="mt-5">
            <Badge variant={summaryVariant}>{summaryText}</Badge>
          </div>
        </div>
      </header>

      <section className="mt-10 overflow-x-auto rounded-[var(--radius-md)] border border-border-default bg-surface">
        <table className="w-full min-w-[36rem] border-collapse text-left text-sm">
          <thead>
            <tr className="border-b border-border-default bg-surface-muted text-xs font-semibold text-ink-secondary">
              <th scope="col" className="px-5 py-3.5">
                {t.environment.checkKeyHeader}
              </th>
              <th scope="col" className="px-5 py-3.5">
                {t.environment.checkStatusHeader}
              </th>
              <th scope="col" className="px-5 py-3.5">
                {t.environment.checkDetailHeader}
              </th>
            </tr>
          </thead>
          <tbody>
            {appEnv.checks.map((check) => {
              const badgeVariant =
                check.severity === 'ok'
                  ? 'success'
                  : check.severity === 'warning'
                    ? 'warning'
                    : 'error';
              const badgeLabel =
                check.severity === 'ok'
                  ? t.environment.statusOk
                  : check.severity === 'warning'
                    ? t.environment.statusWarning
                    : t.environment.statusError;

              return (
                <tr key={check.key} className="border-b border-border-subtle last:border-b-0">
                  <td className="px-5 py-4 align-top">
                    <p className="font-semibold text-ink-primary">
                      {t.environment.labels[check.labelKey]}
                    </p>
                    <p className="mt-0.5 font-mono text-xs text-ink-muted">{check.key}</p>
                  </td>
                  <td className="px-5 py-4 align-top">
                    <Badge variant={badgeVariant}>{badgeLabel}</Badge>
                  </td>
                  <td className="px-5 py-4 align-top leading-relaxed text-ink-secondary">
                    {check.message}
                  </td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </section>

      <div className="mt-10 grid grid-cols-1 gap-8 lg:grid-cols-12">
        <Card className="lg:col-span-7">
          <div className="flex items-center gap-2.5">
            <ShieldCheck className="h-5 w-5 text-civic-blue shrink-0" aria-hidden="true" />
            <h2 className="font-display text-xl font-semibold text-ink-primary">
              {t.environment.securityTitle}
            </h2>
          </div>
          <ul className="mt-5 flex flex-col gap-3 text-sm leading-relaxed text-ink-secondary">
            {[
              t.environment.securityPoints.one,
              t.environment.securityPoints.two,
              t.environment.securityPoints.three,
              t.environment.securityPoints.four,
            ].map((point) => (
              <li key={point} className="flex items-start gap-2.5">
                <CheckCircle2
                  className="mt-0.5 h-4 w-4 shrink-0 text-success"
                  aria-hidden="true"
                />
                <span>{point}</span>
              </li>
            ))}
          </ul>
        </Card>

        <Card tone="muted" className="lg:col-span-5">
          <h2 className="font-display text-xl font-semibold text-ink-primary">
            {t.environment.boundariesTitle}
          </h2>
          <p className="mt-2 text-sm leading-relaxed text-ink-secondary">
            {t.environment.boundariesLead}
          </p>
          <ul className="mt-4 divide-y divide-border-subtle border-y border-border-subtle">
            {serviceRegistry.modules.map((moduleName) => (
              <li
                key={moduleName}
                className="py-2.5 font-mono text-xs font-medium text-ink-primary"
              >
                {moduleName}
              </li>
            ))}
          </ul>
        </Card>
      </div>
    </div>
  );
}
