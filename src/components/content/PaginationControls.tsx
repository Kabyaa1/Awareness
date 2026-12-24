import { ChevronLeft, ChevronRight } from 'lucide-react';
import { formatMessage } from '../../i18n/helpers';
import { useI18n } from '../../i18n/I18nContext';
import { Button } from '../ui/Button';

/** Computes numbered page tokens with compact ellipsis for larger page counts. */
function buildPageTokens(page: number, totalPages: number): Array<number | 'ellipsis-left' | 'ellipsis-right'> {
  if (totalPages <= 7) {
    return Array.from({ length: totalPages }, (_, index) => index + 1);
  }
  const tokens: Array<number | 'ellipsis-left' | 'ellipsis-right'> = [1];
  const windowStart = Math.max(2, page - 1);
  const windowEnd = Math.min(totalPages - 1, page + 1);

  if (windowStart > 2) {
    tokens.push('ellipsis-left');
  }
  for (let p = windowStart; p <= windowEnd; p += 1) {
    tokens.push(p);
  }
  if (windowEnd < totalPages - 1) {
    tokens.push('ellipsis-right');
  }
  tokens.push(totalPages);
  return tokens;
}

/** Accessible pagination bar with numbered pages, 44px touch targets, and item/page counts. */
export function PaginationControls({
  page,
  totalPages,
  totalItems,
  pageSize,
  hasPrev,
  hasNext,
  onPageChange,
}: {
  page: number;
  totalPages: number;
  totalItems?: number;
  pageSize?: number;
  hasPrev: boolean;
  hasNext: boolean;
  onPageChange: (nextPage: number) => void;
}) {
  const { t } = useI18n();

  if (totalPages <= 1) {
    if (typeof totalItems === 'number' && typeof pageSize === 'number' && totalItems > 0) {
      return (
        <div className="mt-10 border-t border-border-subtle pt-6">
          <p className="text-sm font-medium tabular-nums text-ink-secondary">
            {formatMessage(t.content.showingRangeTotal, {
              start: 1,
              end: totalItems,
              total: totalItems,
            })}
          </p>
        </div>
      );
    }
    return null;
  }

  const pageTokens = buildPageTokens(page, totalPages);
  const hasCountRange =
    typeof totalItems === 'number' &&
    typeof pageSize === 'number' &&
    totalItems > 0 &&
    pageSize > 0;
  const startItem = hasCountRange ? (page - 1) * pageSize + 1 : 0;
  const endItem = hasCountRange ? Math.min(totalItems, page * pageSize) : 0;

  return (
    <nav
      aria-label={t.content.paginationLabel}
      className="mt-10 flex flex-col gap-4 border-t border-border-subtle pt-6 md:flex-row md:items-center md:justify-between"
    >
      <p className="text-sm font-medium tabular-nums text-ink-secondary">
        {hasCountRange ? (
          <>
            {formatMessage(t.content.showingRangeTotal, {
              start: startItem,
              end: endItem,
              total: totalItems,
            })}
            <span aria-hidden="true"> · </span>
          </>
        ) : null}
        {formatMessage(t.content.pageStatus, { page, total: totalPages })}
      </p>

      <div className="flex flex-wrap items-center gap-2">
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

        <div className="flex flex-wrap items-center gap-1.5">
          {pageTokens.map((token) => {
            if (typeof token !== 'number') {
              return (
                <span
                  key={token}
                  aria-hidden="true"
                  className="inline-flex min-h-[44px] min-w-[28px] items-center justify-center text-sm font-medium text-ink-muted"
                >
                  …
                </span>
              );
            }
            const isActive = token === page;
            return (
              <button
                key={token}
                type="button"
                aria-label={formatMessage(t.content.pageNumberLabel, { page: token })}
                aria-current={isActive ? 'page' : undefined}
                onClick={() => {
                  if (!isActive) {
                    onPageChange(token);
                  }
                }}
                className={[
                  'inline-flex min-h-[44px] min-w-[44px] cursor-pointer items-center justify-center rounded-[var(--radius-sm)] border px-3 text-sm font-semibold tabular-nums transition-colors duration-150',
                  isActive
                    ? 'border-crimson bg-crimson text-white'
                    : 'border-border-default bg-surface text-ink-primary hover:border-border-strong hover:bg-surface-muted',
                ].join(' ')}
              >
                {token}
              </button>
            );
          })}
        </div>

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
