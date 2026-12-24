import { useState, type ReactNode } from 'react';
import { Link, NavLink } from 'react-router-dom';
import {
  Building2,
  ClipboardList,
  FileText,
  FileWarning,
  LayoutDashboard,
  Megaphone,
  Menu,
  Settings,
  ShieldCheck,
  Users,
  X,
} from 'lucide-react';
import { useAuth } from '../../context/AuthContext';
import { useI18n } from '../../i18n/I18nContext';
import { hasPermission } from '../../utils/rbac';
import { RoleBadge } from '../auth/RoleBadge';
import { getButtonClasses } from '../ui/Button';

interface AdminNavItem {
  to: string;
  label: string;
  icon: typeof LayoutDashboard;
  end?: boolean;
  visible: boolean;
}

/** Unified responsive administrative sidebar shell enforcing role-scoped navigation without layout bloat. */
export function AdminLayout({
  title,
  description,
  actions,
  children,
}: {
  title: string;
  description?: string;
  actions?: ReactNode;
  children: ReactNode;
}) {
  const { profile, role, user } = useAuth();
  const { t } = useI18n();
  const [mobileOpen, setMobileOpen] = useState(false);

  const activeRole = role ?? 'registered_citizen';
  const isAdmin = hasPermission(activeRole, 'canAccessAdminConsole');
  const displayName =
    profile?.displayName || user?.email?.split('@')[0] || t.account.roles[activeRole];

  const navItems: AdminNavItem[] = [
    {
      to: '/admin',
      label: t.admin.navOverview,
      icon: LayoutDashboard,
      end: true,
      visible: isAdmin,
    },
    {
      to: '/admin/users',
      label: t.admin.navUsers,
      icon: Users,
      visible: hasPermission(activeRole, 'canManageUsers'),
    },
    {
      to: isAdmin ? '/admin/cms' : '/creator',
      label: t.admin.navCms,
      icon: FileText,
      visible: hasPermission(activeRole, 'canManageContent'),
    },
    {
      to: '/admin/organizations',
      label: t.admin.navOrganizations,
      icon: Building2,
      visible: hasPermission(activeRole, 'canManageVerifications'),
    },
    {
      to: '/manage/campaigns',
      label: t.admin.navCampaigns,
      icon: Megaphone,
      visible: hasPermission(activeRole, 'canManageCampaigns'),
    },
    {
      to: isAdmin ? '/admin/moderation' : '/moderation',
      label: t.admin.navModeration,
      icon: ShieldCheck,
      visible: hasPermission(activeRole, 'canModerate'),
    },
    {
      to: '/admin/reports',
      label: t.admin.navReports,
      icon: FileWarning,
      visible: hasPermission(activeRole, 'canManageReports'),
    },
    {
      to: '/admin/audit-logs',
      label: t.admin.navAuditLogs,
      icon: ClipboardList,
      visible: hasPermission(activeRole, 'canViewAuditLogs'),
    },
    {
      to: '/admin/settings',
      label: t.admin.navSettings,
      icon: Settings,
      visible: hasPermission(activeRole, 'canManageSettings'),
    },
  ].filter((item) => item.visible);

  const renderNavLinks = (onNavigate?: () => void) => (
    <nav aria-label={t.admin.consoleLabel} className="space-y-1">
      {navItems.map((item) => {
        const Icon = item.icon;
        return (
          <NavLink
            key={item.to}
            to={item.to}
            end={item.end}
            onClick={onNavigate}
            className={({ isActive }) =>
              [
                'flex min-h-[44px] items-center gap-3 rounded-[var(--radius-sm)] px-3 py-2 text-sm font-medium transition-colors duration-150',
                isActive
                  ? 'bg-civic-blue-soft text-civic-blue font-semibold'
                  : 'text-ink-secondary hover:bg-surface-muted hover:text-ink-primary',
              ].join(' ')
            }
          >
            <Icon className="h-4 w-4 shrink-0" aria-hidden="true" />
            <span className="truncate">{item.label}</span>
          </NavLink>
        );
      })}
    </nav>
  );

  return (
    <div className="min-h-[calc(100vh-8rem)] bg-canvas">
      <div className="mx-auto flex max-w-[1440px]">
        <aside className="hidden w-64 shrink-0 border-r border-border-default bg-surface lg:flex lg:flex-col">
          <div className="border-b border-border-subtle px-5 py-5">
            <p className="text-xs font-semibold uppercase tracking-[0.06em] text-ink-muted">
              {t.admin.consoleLabel}
            </p>
            <p className="mt-1 truncate font-display text-base font-bold text-ink-primary">
              {displayName}
            </p>
            <div className="mt-2.5">
              <RoleBadge role={activeRole} />
            </div>
          </div>

          <div className="flex-1 overflow-y-auto px-3 py-4">{renderNavLinks()}</div>

          <div className="border-t border-border-subtle p-4">
            <Link to="/dashboard" className={`${getButtonClasses('ghost', 'md')} w-full justify-start`}>
              {t.admin.backToPublicPortal}
            </Link>
          </div>
        </aside>

        {mobileOpen ? (
          <div className="fixed inset-0 z-40 flex lg:hidden" role="dialog" aria-modal="true" aria-label={t.admin.consoleLabel}>
            <div
              className="fixed inset-0 bg-ink-primary/40"
              onClick={() => setMobileOpen(false)}
              aria-hidden="true"
            />
            <div className="relative z-10 flex w-72 max-w-[85vw] flex-col border-r border-border-default bg-surface">
              <div className="flex items-center justify-between border-b border-border-subtle px-4 py-4">
                <div>
                  <p className="text-xs font-semibold uppercase tracking-[0.06em] text-ink-muted">
                    {t.admin.consoleLabel}
                  </p>
                  <p className="mt-0.5 text-sm font-bold text-ink-primary">{displayName}</p>
                </div>
                <button
                  type="button"
                  onClick={() => setMobileOpen(false)}
                  aria-label={t.admin.sidebarToggleClose}
                  className="inline-flex h-11 w-11 items-center justify-center rounded-[var(--radius-sm)] text-ink-muted hover:bg-surface-muted hover:text-ink-primary cursor-pointer"
                >
                  <X className="h-5 w-5" aria-hidden="true" />
                </button>
              </div>
              <div className="flex-1 overflow-y-auto px-3 py-4">
                {renderNavLinks(() => setMobileOpen(false))}
              </div>
              <div className="border-t border-border-subtle p-4">
                <Link
                  to="/dashboard"
                  onClick={() => setMobileOpen(false)}
                  className={`${getButtonClasses('ghost', 'md')} w-full justify-start`}
                >
                  {t.admin.backToPublicPortal}
                </Link>
              </div>
            </div>
          </div>
        ) : null}

        <div className="min-w-0 flex-1">
          <header className="border-b border-border-default bg-surface px-4 py-5 sm:px-6 lg:px-8">
            <div className="flex flex-wrap items-start justify-between gap-4">
              <div className="flex items-start gap-3">
                <button
                  type="button"
                  onClick={() => setMobileOpen(true)}
                  aria-label={t.admin.sidebarToggleOpen}
                  className="inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-[var(--radius-sm)] border border-border-default bg-surface text-ink-primary hover:bg-surface-muted lg:hidden cursor-pointer"
                >
                  <Menu className="h-5 w-5" aria-hidden="true" />
                </button>
                <div className="min-w-0">
                  <div className="flex flex-wrap items-center gap-2">
                    <span className="text-xs font-semibold uppercase tracking-[0.06em] text-civic-blue">
                      {t.admin.consoleLabel}
                    </span>
                    <span className="lg:hidden">
                      <RoleBadge role={activeRole} />
                    </span>
                  </div>
                  <h1 className="mt-1 font-display text-2xl font-bold text-ink-primary sm:text-3xl">
                    {title}
                  </h1>
                  {description ? (
                    <p className="mt-1.5 max-w-3xl text-sm leading-relaxed text-ink-secondary">
                      {description}
                    </p>
                  ) : null}
                </div>
              </div>

              {actions ? (
                <div className="flex flex-wrap items-center gap-2.5 shrink-0">{actions}</div>
              ) : null}
            </div>
          </header>

          <div className="px-4 py-6 sm:px-6 lg:px-8 lg:py-8">{children}</div>
        </div>
      </div>
    </div>
  );
}
