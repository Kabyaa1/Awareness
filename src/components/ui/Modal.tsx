import { useEffect, useId, useRef, type ReactNode } from 'react';
import { X } from 'lucide-react';
import { useI18n } from '../../i18n/I18nContext';

/** Props accepted by the native accessible Modal dialog component. */
export interface ModalProps {
  isOpen: boolean;
  onClose: () => void;
  title: string;
  children: ReactNode;
  footer?: ReactNode;
}

/** Displays a native HTML dialog modal with Escape key dismissal and focus restoration. */
export function Modal({
  isOpen,
  onClose,
  title,
  children,
  footer,
}: ModalProps) {
  const { t } = useI18n();
  const dialogRef = useRef<HTMLDialogElement>(null);
  const titleId = useId();

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) {
      return;
    }
    if (isOpen && !dialog.open) {
      dialog.showModal();
    } else if (!isOpen && dialog.open) {
      dialog.close();
    }
  }, [isOpen]);

  if (!isOpen) {
    return null;
  }

  return (
    <dialog
      ref={dialogRef}
      aria-labelledby={titleId}
      onCancel={(event) => {
        event.preventDefault();
        onClose();
      }}
      onClick={(event) => {
        if (event.target === dialogRef.current) {
          onClose();
        }
      }}
      className="fixed inset-0 m-auto w-[min(92vw,34rem)] rounded-[var(--radius-md)] border border-border-default bg-surface p-0 text-ink-primary shadow-[var(--shadow-modal)]"
    >
      <div className="flex items-start justify-between gap-4 border-b border-border-subtle px-6 py-4">
        <h2 id={titleId} className="font-display text-xl font-semibold text-ink-primary">
          {title}
        </h2>
        <button
          type="button"
          onClick={onClose}
          aria-label={t.common.close}
          className="inline-flex h-11 w-11 items-center justify-center rounded-[var(--radius-sm)] text-ink-muted hover:bg-surface-muted hover:text-ink-primary cursor-pointer shrink-0 transition-colors duration-150"
        >
          <X className="h-5 w-5" aria-hidden="true" />
        </button>
      </div>
      <div className="px-6 py-5 text-sm leading-relaxed text-ink-secondary">
        {children}
      </div>
      {footer ? (
        <div className="flex flex-wrap items-center justify-end gap-3 border-t border-border-subtle bg-surface-muted px-6 py-4">
          {footer}
        </div>
      ) : null}
    </dialog>
  );
}
