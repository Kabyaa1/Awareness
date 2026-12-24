import { Download, Lock } from 'lucide-react';
import { useI18n } from '../../i18n/I18nContext';
import type { ContentPosterRecord } from '../../types/content';
import { canDownloadPoster, formatFileSize } from '../../utils/content';
import { getButtonClasses } from '../ui/Button';
import { Modal } from '../ui/Modal';
import { ShareButton } from './ShareButton';

/** Displays a full keyboard-accessible lightbox preview modal with permission-gated download. */
export function PosterPreviewModal({
  poster,
  onClose,
}: {
  poster: ContentPosterRecord | null;
  onClose: () => void;
}) {
  const { locale, t } = useI18n();
  if (!poster) {
    return null;
  }

  const downloadable = canDownloadPoster(poster);
  const shareUrl = `${window.location.origin}/posters/${poster.slug}`;
  const fileExt =
    poster.mimeType === 'image/png'
      ? 'png'
      : poster.mimeType === 'image/webp'
        ? 'webp'
        : poster.mimeType === 'application/pdf'
          ? 'pdf'
          : 'jpg';

  return (
    <Modal
      isOpen={Boolean(poster)}
      onClose={onClose}
      title={poster.title[locale]}
      footer={
        <>
          <ShareButton title={poster.title[locale]} url={shareUrl} />
          {downloadable ? (
            <a
              href={poster.imagePath}
              download={`${poster.slug}.${fileExt}`}
              className={getButtonClasses('primary', 'md')}
            >
              <Download className="h-4 w-4 shrink-0" aria-hidden="true" />
              <span>{t.content.downloadPoster}</span>
            </a>
          ) : (
            <span className="inline-flex min-h-[44px] items-center gap-1.5 rounded-[var(--radius-sm)] border border-warning-border bg-warning-soft px-4 py-2 text-xs font-semibold text-warning">
              <Lock className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
              <span>{t.content.downloadRestricted}</span>
            </span>
          )}
        </>
      }
    >
      <div className="flex flex-col gap-4">
        <div className="overflow-hidden rounded-[var(--radius-sm)] border border-border-subtle bg-canvas">
          <img
            src={poster.imagePath}
            alt={poster.altText[locale]}
            referrerPolicy="no-referrer"
            className="h-auto w-full object-contain"
          />
        </div>
        <p className="text-sm leading-relaxed text-ink-secondary">
          {poster.description[locale]}
        </p>
        <p className="text-xs text-ink-muted tabular-nums">
          {poster.mimeType.toUpperCase()} · {formatFileSize(poster.fileSizeBytes)}
        </p>
        {!downloadable ? (
          <p className="text-xs font-medium text-warning">
            {t.content.downloadRestrictedHint}
          </p>
        ) : null}
      </div>
    </Modal>
  );
}
