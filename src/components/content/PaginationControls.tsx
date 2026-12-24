import { ChevronLeft, ChevronRight } from 'lucide-react';
import { formatMessage } from '../../i18n/helpers';
import { useI18n } from '../../i18n/I18nContext';
import { Button } from '../ui/Button';

/** Accessible pagination bar with 44px touch targets and tabular page status. */
export function PaginationControls({
  page,
  totalPages,
  hasPrev,
  hasNext,
  onPageChange,
}: {
  page: number;
  totalPages: number;
  hasPrev: boolean;
  hasNext: boolean;
  onPageChange: (nextPage: number) => void;
}) {
  const { t } = useI18n();

  if (totalPages <= 1) {
    return null;
  }

  return (
    <nav
      aria-label={t.content.paginationLabel}
      className="mt-10 flex flex-wrap items-center justify-between gap-4 border-t border-border-subtle pt-6"
    >
      <p className="text-sm font-medium tabular-nums text-ink-secondary">
        {formatMessage(t.content.pageStatus, { page, total: totalPages })}
      </p>
      <div className="flex items-center gap-2.5">
        <Button
          variant="ghost"
          disabled={!hasPrev}
          onClick={() => onPageChange(page - 1)}
        >
          <span className="inline-flex items-center gap-1.5">
            <ChevronLeft className="h-4 w-4 shrink-0" aria-hidden="true" />
            {t.content.previousPage}
          </span>
        </Button>
        <Button
          variant="ghost"
          disabled={!hasNext}
          onClick={() => onPageChange(page + 1)}
        >
          <span className="inline-flex items-center gap-1.5">
            {t.content.nextPage}
            <ChevronRight className="h-4 w-4 shrink-0" aria-hidden="true" />
          </span>
        </Button>
      </div>
    </nav>
  );
}
