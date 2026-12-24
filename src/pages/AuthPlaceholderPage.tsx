import { Link } from 'react-router-dom';
import { Lock } from 'lucide-react';
import { appEnv } from '../config/env';
import { useI18n } from '../i18n/I18nContext';
import { getButtonClasses } from '../components/ui/Button';
import { EmptyState } from '../components/ui/EmptyState';

/** Transparent authentication placeholder informing visitors that public content requires no account. */
export default function AuthPlaceholderPage() {
  const { t } = useI18n();

  return (
    <div className="portal-container py-12 md:py-16">
      <div className="mx-auto max-w-2xl">
        <p className="text-xs font-semibold tracking-wide text-crimson">
          {t.auth.kicker}
        </p>
        <h1 className="mt-2 font-display text-display-lg font-bold text-ink-primary">
          {t.auth.title}
        </h1>
        <p className="mt-3 text-base leading-[var(--leading-relaxed)] text-ink-secondary">
          {t.auth.lead}
        </p>

        <div className="mt-8">
          <EmptyState
            title={t.auth.noticeTitle}
            description={
              appEnv.isSupabaseConfigured
                ? t.auth.noticeBodyReady
                : t.auth.noticeBodyPending
            }
            icon={<Lock className="h-5 w-5" aria-hidden="true" />}
            action={
              <>
                <Link to="/" className={getButtonClasses('primary')}>
                  {t.auth.returnHome}
                </Link>
                <Link to="/status" className={getButtonClasses('secondary')}>
                  {t.auth.checkEnvironment}
                </Link>
              </>
            }
          />
        </div>

        <p className="mt-5 text-xs text-ink-muted">{t.auth.privacyNote}</p>
      </div>
    </div>
  );
}
