import {
  createContext,
  useCallback,
  useContext,
  useMemo,
  useRef,
  useState,
  type ReactNode,
} from 'react';
import { AlertCircle, AlertTriangle, CheckCircle2, Info, X } from 'lucide-react';
import { useI18n } from '../../i18n/I18nContext';
import type { NoticeVariant, NotificationItem } from '../../types/domain';

/** Public API exposed by the notification context hook. */
interface NotificationContextValue {
  notify: (item: Omit<NotificationItem, 'id'>) => void;
  dismiss: (id: string) => void;
}

const NotificationContext = createContext<NotificationContextValue | null>(null);

const VARIANT_STYLES: Record<NoticeVariant, string> = {
  info: 'bg-info-soft border-info-border text-info',
  success: 'bg-success-soft border-success-border text-success',
  warning: 'bg-warning-soft border-warning-border text-warning',
  error: 'bg-error-soft border-error-border text-error',
};

/** Selects a semantic icon matching the notification severity. */
function NoticeIcon({ variant }: { variant: NoticeVariant }) {
  const iconClass = 'h-5 w-5 shrink-0 mt-0.5';
  if (variant === 'success') {
    return <CheckCircle2 className={iconClass} aria-hidden="true" />;
  }
  if (variant === 'warning') {
    return <AlertTriangle className={iconClass} aria-hidden="true" />;
  }
  if (variant === 'error') {
    return <AlertCircle className={iconClass} aria-hidden="true" />;
  }
  return <Info className={iconClass} aria-hidden="true" />;
}

/** Provides an accessible live-region toast notification stack across all routes. */
export function NotificationProvider({ children }: { children: ReactNode }) {
  const { t } = useI18n();
  const [items, setItems] = useState<NotificationItem[]>([]);
  const counterRef = useRef(0);

  const dismiss = useCallback((id: string) => {
    setItems((current) => current.filter((item) => item.id !== id));
  }, []);

  const notify = useCallback(
    (payload: Omit<NotificationItem, 'id'>) => {
      counterRef.current += 1;
      const id = `notice-${counterRef.current}`;
      const durationMs = payload.durationMs ?? 5000;
      setItems((current) => [...current.slice(-3), { ...payload, id }]);
      if (durationMs > 0) {
        window.setTimeout(() => {
          dismiss(id);
        }, durationMs);
      }
    },
    [dismiss],
  );

  const value = useMemo<NotificationContextValue>(
    () => ({ notify, dismiss }),
    [notify, dismiss],
  );

  return (
    <NotificationContext.Provider value={value}>
      {children}
      <div
        aria-live="polite"
        aria-atomic="false"
        className="pointer-events-none fixed right-4 bottom-4 z-[var(--z-toast)] flex w-[min(92vw,24rem)] flex-col gap-3"
      >
        {items.map((item) => (
          <div
            key={item.id}
            role={item.variant === 'error' ? 'alert' : 'status'}
            className={[
              'pointer-events-auto flex items-start gap-3 rounded-[var(--radius-md)] border p-4 shadow-[var(--shadow-md)]',
              VARIANT_STYLES[item.variant],
            ].join(' ')}
          >
            <NoticeIcon variant={item.variant} />
            <div className="min-w-0 flex-1">
              <p className="text-sm font-semibold leading-snug text-ink-primary">
                {item.title}
              </p>
              {item.description ? (
                <p className="mt-1 text-xs leading-relaxed text-ink-secondary">
                  {item.description}
                </p>
              ) : null}
            </div>
            <button
              type="button"
              onClick={() => dismiss(item.id)}
              aria-label={t.common.dismiss}
              className="inline-flex h-8 w-8 items-center justify-center rounded-[var(--radius-sm)] text-ink-secondary hover:bg-surface cursor-pointer shrink-0 transition-colors duration-150"
            >
              <X className="h-4 w-4" aria-hidden="true" />
            </button>
          </div>
        ))}
      </div>
    </NotificationContext.Provider>
  );
}

/** Triggers or dismisses global notifications from any child component. */
export function useNotifications(): NotificationContextValue {
  const context = useContext(NotificationContext);
  if (!context) {
    throw new Error('useNotifications must be used within a NotificationProvider.');
  }
  return context;
}
