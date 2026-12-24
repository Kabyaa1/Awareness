import { Link } from 'react-router-dom';
import { Info } from 'lucide-react';
import { useAuth } from '../../context/AuthContext';
import { useI18n } from '../../i18n/I18nContext';

/** Displays an honest inline notice when live Supabase Authentication credentials are absent. */
export function AuthConfigBanner() {
  const { isConfigured } = useAuth();
  const { t } = useI18n();

  if (isConfigured) {
    return null;
  }

  return (
    <div
      role="note"
      className="mb-6 flex items-start gap-3 rounded-[var(--radius-md)] border border-info-border bg-info-soft px-4 py-3 text-sm leading-relaxed text-info"
    >
      <Info className="mt-0.5 h-4 w-4 shrink-0" aria-hidden="true" />
      <p>
        {t.account.supabaseRequiredNotice}{' '}
        <Link to="/status" className="font-semibold underline hover:text-crimson">
          {t.account.checkStatusLink}
        </Link>
      </p>
    </div>
  );
}
