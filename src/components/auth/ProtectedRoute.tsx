import type { ReactNode } from 'react';
import { Link, Navigate, useLocation } from 'react-router-dom';
import { ShieldAlert } from 'lucide-react';
import { useAuth } from '../../context/AuthContext';
import { useI18n } from '../../i18n/I18nContext';
import type { PlatformRole } from '../../types/auth';
import { hasRole } from '../../utils/rbac';
import { getButtonClasses } from '../ui/Button';
import { EmptyState } from '../ui/EmptyState';
import { LoadingState } from '../ui/LoadingState';

/** Enforces authenticated session and optional server-sourced role checks on protected routes. */
export function ProtectedRoute({
  allowedRoles,
  children,
}: {
  allowedRoles?: readonly PlatformRole[];
  children: ReactNode;
}) {
  const { isAuthenticated, isLoading, role } = useAuth();
  const { t } = useI18n();
  const location = useLocation();

  if (isLoading) {
    return (
      <div className="portal-container py-16">
        <LoadingState label={t.common.loading} />
      </div>
    );
  }

  if (!isAuthenticated) {
    const returnTarget = `${location.pathname}${location.search}`;
    return <Navigate to="/login" replace state={{ from: returnTarget }} />;
  }

  if (allowedRoles && !hasRole(role, allowedRoles)) {
    return (
      <div className="portal-container py-16">
        <div className="mx-auto max-w-2xl">
          <EmptyState
            title={t.account.accessDeniedTitle}
            description={t.account.accessDeniedBody}
            icon={<ShieldAlert className="h-5 w-5" aria-hidden="true" />}
            action={
              <Link to="/dashboard" className={getButtonClasses('primary')}>
                {t.account.returnDashboard}
              </Link>
            }
          />
        </div>
      </div>
    );
  }

  return <>{children}</>;
}
