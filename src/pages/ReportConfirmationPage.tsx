import { Link, useLocation } from 'react-router-dom';
import { CheckCircle2, Info } from 'lucide-react';
import { useI18n } from '../i18n/I18nContext';
import type { ReportCategorySlug } from '../types/community';
import { formatPublishedDate } from '../utils/content';
import { getButtonClasses } from '../components/ui/Button';
import { Card } from '../components/ui/Card';
import { EmptyState } from '../components/ui/EmptyState';

interface ConfirmationLocationState {
  referenceCode?: string;
  category?: ReportCategorySlug;
  submittedAt?: string;
  persisted?: boolean;
}

/** Non-sensitive confirmation screen showing the unpredictable reference number without storing report details. */
export default function ReportConfirmationPage() {
  const { locale, t } = useI18n();
  const location = useLocation();
  const state = (location.state ?? {}) as ConfirmationLocationState;

  if (!state.referenceCode) {
    return (
      <div className="portal-container py-12">
        <div className="mx-auto max-w-2xl">
          <EmptyState
            title={t.reporting.noReceiptTitle}
            description={t.reporting.noReceiptBody}
            action={
              <>
                <Link to="/report" className={getButtonClasses('primary')}>
                  {t.reporting.submitAnother}
                </Link>
                <Link to="/" className={getButtonClasses('ghost')}>
                  {t.reporting.returnHome}
                </Link>
              </>
            }
          />
        </div>
      </div>
    );
  }

  const categoryLabel =
    state.category && t.reporting.categories[state.category]
      ? t.reporting.categories[state.category].label
      : state.category ?? '';

  return (
    <div className="portal-container py-12 md:py-16">
      <div className="mx-auto max-w-2xl">
        <Card>
          <div className="flex items-start gap-3">
            <CheckCircle2 className="mt-1 h-7 w-7 shrink-0 text-success" aria-hidden="true" />
            <div>
              <h1 className="font-display text-display-md font-bold text-ink-primary">
                {t.reporting.confirmationTitle}
              </h1>
              <p className="mt-2 text-base leading-relaxed text-ink-secondary">
                {t.reporting.confirmationLead}
              </p>
            </div>
          </div>

          <div className="mt-6 rounded-[var(--radius-md)] border border-border-default bg-canvas p-5">
            <p className="text-xs font-semibold uppercase tracking-[0.06em] text-ink-muted">
              {t.reporting.referenceLabel}
            </p>
            <p className="mt-2 font-mono text-2xl font-bold tracking-wide text-civic-blue">
              {state.referenceCode}
            </p>
            <p className="mt-2 text-xs leading-relaxed text-ink-secondary">
              {t.reporting.referenceHint}
            </p>
          </div>

          <dl className="mt-6 grid grid-cols-1 gap-4 border-t border-border-subtle pt-5 text-sm sm:grid-cols-2">
            <div>
              <dt className="text-xs font-semibold text-ink-muted">
                {t.reporting.submittedCategoryLabel}
              </dt>
              <dd className="mt-1 font-medium text-ink-primary">{categoryLabel}</dd>
            </div>
            <div>
              <dt className="text-xs font-semibold text-ink-muted">
                {t.reporting.submittedTimeLabel}
              </dt>
              <dd className="mt-1 font-medium text-ink-primary">
                {formatPublishedDate(state.submittedAt ?? null, locale)}
              </dd>
            </div>
          </dl>

          {state.persisted === false ? (
            <div
              role="note"
              className="mt-6 flex items-start gap-3 rounded-[var(--radius-sm)] border border-info-border bg-info-soft p-4 text-sm text-info"
            >
              <Info className="mt-0.5 h-4 w-4 shrink-0" aria-hidden="true" />
              <div>
                <p className="font-semibold">{t.reporting.previewModeWarningTitle}</p>
                <p className="mt-1 text-ink-secondary">
                  {t.reporting.previewModeWarningBody}
                </p>
              </div>
            </div>
          ) : null}

          <div className="mt-8 flex flex-wrap gap-3 border-t border-border-subtle pt-6">
            <Link to="/report" className={getButtonClasses('secondary', 'md')}>
              {t.reporting.submitAnother}
            </Link>
            <Link to="/" className={getButtonClasses('ghost', 'md')}>
              {t.reporting.returnHome}
            </Link>
          </div>
        </Card>
      </div>
    </div>
  );
}
