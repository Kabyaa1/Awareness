import { useState, useEffect } from 'react';
import { useI18n } from '../../i18n/I18nContext';
import { Button } from './Button';
import { Textarea } from './Input';
import { Modal } from './Modal';

export interface ConfirmDialogProps {
  isOpen: boolean;
  onClose: () => void;
  onConfirm: (reason?: string) => void | Promise<void>;
  title: string;
  description: string;
  confirmLabel?: string;
  cancelLabel?: string;
  variant?: 'danger' | 'primary';
  isLoading?: boolean;
  requireReason?: boolean;
  reasonLabel?: string;
  initialReason?: string;
}

/** Accessible confirmation dialog for destructive or governance-sensitive administrative actions. */
export function ConfirmDialog({
  isOpen,
  onClose,
  onConfirm,
  title,
  description,
  confirmLabel,
  cancelLabel,
  variant = 'danger',
  isLoading = false,
  requireReason = false,
  reasonLabel,
  initialReason = '',
}: ConfirmDialogProps) {
  const { t } = useI18n();
  const [reason, setReason] = useState(initialReason);

  useEffect(() => {
    if (isOpen) {
      setReason(initialReason);
    }
  }, [isOpen, initialReason]);

  const trimmed = reason.trim();
  const confirmDisabled = isLoading || (requireReason && trimmed.length < 3);

  return (
    <Modal
      isOpen={isOpen}
      onClose={onClose}
      title={title}
      footer={
        <>
          <Button variant="ghost" onClick={onClose} disabled={isLoading}>
            {cancelLabel ?? t.admin.cancelActionLabel}
          </Button>
          <Button
            variant={variant}
            isLoading={isLoading}
            disabled={confirmDisabled}
            onClick={() => void onConfirm(trimmed || undefined)}
          >
            {confirmLabel ?? t.admin.confirmActionLabel}
          </Button>
        </>
      }
    >
      <div className="space-y-4">
        <p className="text-sm leading-relaxed text-ink-secondary">{description}</p>
        {requireReason ? (
          <Textarea
            label={reasonLabel ?? t.admin.suspensionReasonLabel}
            rows={2}
            value={reason}
            onChange={(e) => setReason(e.target.value)}
          />
        ) : null}
      </div>
    </Modal>
  );
}
