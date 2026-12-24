import { Link } from 'react-router-dom';
import { useI18n } from '../i18n/I18nContext';
import { getButtonClasses } from '../components/ui/Button';
import { EmptyState } from '../components/ui/EmptyState';

/** Renders a clear bilingual 404 screen for unknown routes. */
export default function NotFoundPage() {
  const { t } = useI18n();

  return (
    <div className="portal-container py-16">
      <div className="mx-auto max-w-2xl">
        <EmptyState
          kicker={t.notFound.kicker}
          title={t.notFound.title}
          description={t.notFound.body}
          action={
            <Link to="/" className={getButtonClasses('primary')}>
              {t.notFound.returnHome}
            </Link>
          }
        />
      </div>
    </div>
  );
}
