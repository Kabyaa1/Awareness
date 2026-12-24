import { Link } from 'react-router-dom';
import { Layers } from 'lucide-react';
import { MODULE_ROUTES } from '../config/modules';
import { useI18n } from '../i18n/I18nContext';
import type { ModuleRouteSpec } from '../types/domain';
import { getButtonClasses } from '../components/ui/Button';
import { EmptyState } from '../components/ui/EmptyState';

/** Renders a clean Phase 1 route shell for an upcoming platform module. */
export default function ModulePlaceholderPage({
  moduleId,
}: {
  moduleId: ModuleRouteSpec['id'];
}) {
  const { t } = useI18n();
  const spec = MODULE_ROUTES.find((item) => item.id === moduleId) ?? MODULE_ROUTES[0];
  const copy = t.modules[spec.id];

  return (
    <div className="portal-container py-12 md:py-16">
      <div className="flex flex-wrap items-center gap-2 text-xs font-semibold text-ink-muted">
        <span>{t.modules.plannedBadge}</span>
        <span aria-hidden="true">·</span>
        <span className="text-crimson">
          {t.home.phaseLabel} {spec.phaseNumber}
        </span>
      </div>

      <h1 className="mt-2 font-display text-display-lg font-bold text-ink-primary">
        {copy.title}
      </h1>
      <p className="mt-3 max-w-[var(--layout-prose-width)] text-base leading-[var(--leading-relaxed)] text-ink-secondary">
        {copy.shortDescription}
      </p>

      <div className="mt-8">
        <EmptyState
          kicker={t.modules.scopeTitle}
          title={t.modules.plannedBadge}
          description={`${copy.emptyDescription} ${t.modules.scopeNotice}`}
          icon={<Layers className="h-5 w-5" aria-hidden="true" />}
          action={
            <>
              <Link to="/" className={getButtonClasses('primary')}>
                {t.modules.backToOverview}
              </Link>
              <Link to="/status" className={getButtonClasses('secondary')}>
                {t.modules.inspectFoundation}
              </Link>
            </>
          }
        />
      </div>

      <nav aria-label={t.nav.modules} className="mt-10 border-t border-border-subtle pt-6">
        <div className="flex flex-wrap gap-3">
          {MODULE_ROUTES.map((item) => {
            const isActive = item.id === spec.id;
            return (
              <Link
                key={item.id}
                to={item.path}
                aria-current={isActive ? 'page' : undefined}
                className={[
                  'inline-flex min-h-[44px] items-center rounded-[var(--radius-sm)] border px-4 py-2 text-sm font-medium whitespace-nowrap transition-colors duration-150',
                  isActive
                    ? 'border-crimson bg-crimson-soft text-crimson font-semibold'
                    : 'border-border-default bg-surface text-ink-secondary hover:text-ink-primary hover:border-border-strong',
                ].join(' ')}
              >
                {t.modules[item.id].title}
              </Link>
            );
          })}
        </div>
      </nav>
    </div>
  );
}
