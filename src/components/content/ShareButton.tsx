import { Share2 } from 'lucide-react';
import { useI18n } from '../../i18n/I18nContext';
import { Button } from '../ui/Button';
import { useNotifications } from '../ui/Notification';

/** Provides native Web Share API invocation with clipboard fallback and toast feedback. */
export function ShareButton({
  title,
  url,
}: {
  title: string;
  url?: string;
}) {
  const { t } = useI18n();
  const { notify } = useNotifications();

  const handleShare = async () => {
    const targetUrl = url ?? window.location.href;
    if (navigator.share) {
      try {
        await navigator.share({ title, url: targetUrl });
        return;
      } catch {
        // User cancellation or unsupported context falls through cleanly to clipboard copy.
      }
    }
    try {
      await navigator.clipboard.writeText(targetUrl);
      notify({
        variant: 'success',
        title: t.content.shareCopiedTitle,
        description: t.content.shareCopiedBody,
      });
    } catch {
      notify({
        variant: 'info',
        title: t.content.shareCopiedTitle,
        description: targetUrl,
      });
    }
  };

  return (
    <Button variant="ghost" onClick={handleShare}>
      <span className="inline-flex items-center gap-1.5">
        <Share2 className="h-4 w-4 shrink-0" aria-hidden="true" />
        <span>{t.content.share}</span>
      </span>
    </Button>
  );
}
