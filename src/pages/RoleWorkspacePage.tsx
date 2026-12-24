import { Link } from 'react-router-dom';
import { FileText, ShieldCheck } from 'lucide-react';
import { useI18n } from '../i18n/I18nContext';
import { getButtonClasses } from '../components/ui/Button';
import { EmptyState } from '../components/ui/EmptyState';

/** Role-scoped overview workspaces for Content Creators and Moderators. */
export default function RoleWorkspacePage({
  kind,
}: {
  kind: 'creator' | 'moderation';
}) {
  const { t } = useI18n();
  const isCreator = kind === 'creator';

  return (
    <div className="portal-container py-10 md:py-14">
      <div className="mx-auto max-w-3xl">
        <h1 className="font-display text-display-lg font-bold text-ink-primary">
          {isCreator ? t.account.creatorTitle : t.account.moderationTitle}
        </h1>
        <p className="mt-3 text-base leading-[var(--leading-relaxed)] text-ink-secondary">
          {isCreator ? t.account.creatorLead : t.account.moderationLead}
        </p>

        <div className="mt-8">
          <EmptyState
            title={isCreator ? t.account.creatorNavLabel : t.account.moderationNavLabel}
            description={
              isCreator ? t.account.creatorPhaseNotice : t.account.moderationPhaseNotice
            }
            icon={
              isCreator ? (
                <FileText className="h-5 w-5" aria-hidden="true" />
              ) : (
                <ShieldCheck className="h-5 w-5" aria-hidden="true" />
              )
            }
            action={
              <>
                <Link to="/articles" className={getButtonClasses('secondary')}>
                  {t.nav.articles}
                </Link>
                <Link to="/posters" className={getButtonClasses('ghost')}>
                  {t.nav.posters}
                </Link>
                <Link to="/dashboard" className={getButtonClasses('ghost')}>
                  {t.account.returnDashboard}
                </Link>
              </>
            }
          />
        </div>
      </div>
    </div>
  );
}
