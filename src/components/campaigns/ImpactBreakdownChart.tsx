import { useI18n } from '../../i18n/I18nContext';
import type { CategoryImpactBreakdown } from '../../types/campaigns';

/**
 * Accessible horizontal bar chart comparing recorded participants and materials across
 * the five primary awareness categories using flat solid fills and zero gradients.
 */
export function ImpactBreakdownChart({
  items,
}: {
  items: readonly CategoryImpactBreakdown[];
}) {
  const { t } = useI18n();

  const maxParticipants = Math.max(
    1,
    ...items.map((item) => item.registeredParticipants),
  );
  const maxMaterials = Math.max(
    1,
    ...items.map((item) => item.materialsDistributed),
  );

  return (
    <div className="space-y-5" role="region" aria-label={t.campaigns.categoryBreakdownHeading}>
      {items.map((row) => {
        const categoryCopy = t.categories.items[row.categoryId];
        const participantWidth = Math.round(
          (row.registeredParticipants / maxParticipants) * 100,
        );
        const materialsWidth = Math.round(
          (row.materialsDistributed / maxMaterials) * 100,
        );

        return (
          <div
            key={row.categorySlug}
            className="rounded-[var(--radius-md)] border border-border-subtle bg-surface p-4"
          >
            <div className="flex flex-wrap items-baseline justify-between gap-2">
              <h3 className="font-display text-base font-semibold text-ink-primary">
                {categoryCopy.title}
              </h3>
              <p className="font-mono text-xs tabular-nums text-ink-muted">
                {row.campaignCount} · {t.campaigns.metricRegisteredParticipants}:{' '}
                <strong className="font-semibold text-ink-primary">
                  {row.registeredParticipants}
                </strong>{' '}
                · {t.campaigns.metricCompletedActivities}:{' '}
                <strong className="font-semibold text-ink-primary">
                  {row.completedActivities}
                </strong>
              </p>
            </div>

            <div className="mt-3 space-y-2.5">
              <div>
                <div className="flex flex-wrap items-baseline justify-between gap-x-3 gap-y-1 text-xs text-ink-secondary">
                  <span>{t.campaigns.metricRegisteredParticipants}</span>
                  <span className="font-mono font-semibold tabular-nums text-ink-primary">
                    {row.registeredParticipants} ({t.campaigns.metricVerifiedAttendance}:{' '}
                    {row.verifiedAttendance})
                  </span>
                </div>
                <div className="mt-1 h-2.5 w-full overflow-hidden rounded-[var(--radius-sm)] bg-surface-muted">
                  <div
                    className="h-full bg-civic-blue"
                    style={{ width: `${row.registeredParticipants > 0 ? Math.max(4, participantWidth) : 0}%` }}
                  />
                </div>
              </div>

              <div>
                <div className="flex flex-wrap items-baseline justify-between gap-x-3 gap-y-1 text-xs text-ink-secondary">
                  <span>{t.campaigns.metricMaterialsDistributed}</span>
                  <span className="font-mono font-semibold tabular-nums text-ink-primary">
                    {row.materialsDistributed}
                  </span>
                </div>
                <div className="mt-1 h-2.5 w-full overflow-hidden rounded-[var(--radius-sm)] bg-surface-muted">
                  <div
                    className="h-full bg-crimson"
                    style={{ width: `${row.materialsDistributed > 0 ? Math.max(4, materialsWidth) : 0}%` }}
                  />
                </div>
              </div>
            </div>
          </div>
        );
      })}
    </div>
  );
}
