import { Link } from 'react-router-dom';
import {
  BarChart3,
  Building2,
  ClipboardList,
  FileText,
  FileWarning,
  LayoutDashboard,
  MailWarning,
  Megaphone,
  Settings,
  ShieldCheck,
  UserCircle2,
  Users,
} from 'lucide-react';
import { useAuth } from '../context/AuthContext';
import { useI18n } from '../i18n/I18nContext';
import { hasPermission } from '../utils/rbac';
import { RoleBadge } from '../components/auth/RoleBadge';
import { getButtonClasses } from '../components/ui/Button';
import { Card } from '../components/ui/Card';

/** Role-specific account workspace exposing navigation links strictly matching granted permissions. */
export default function DashboardPage() {
  const { isEmailVerified, profile, role, user } = useAuth();
  const { t } = useI18n();
  const activeRole = role ?? 'registered_citizen';

  const displayName =
    profile?.displayName || user?.email?.split('@')[0] || t.account.roles[activeRole];

  const workspaceCards = [
    {
      to: '/admin',
      title: t.admin.navOverview,
      description: t.admin.overviewLead,
      icon: LayoutDashboard,
      visible: hasPermission(activeRole, 'canAccessAdminConsole'),
    },
    {
      to: '/profile',
      title: t.account.profileNavLabel,
      description: t.account.profileLead,
      icon: UserCircle2,
      visible: hasPermission(activeRole, 'canEditOwnProfile'),
    },
    {
      to: '/impact',
      title: t.account.impactDashboardNavLabel,
      description: t.account.impactDashboardLead,
      icon: BarChart3,
      visible: hasPermission(activeRole, 'canAccessDashboard'),
    },
    {
      to: '/manage/campaigns',
      title: t.account.manageCampaignsNavLabel,
      description: t.account.manageCampaignsLead,
      icon: Megaphone,
      visible: hasPermission(activeRole, 'canManageCampaigns'),
    },
    {
      to: '/organization',
      title: t.account.organizationNavLabel,
      description: t.account.orgLead,
      icon: Building2,
      visible: hasPermission(activeRole, 'canSubmitOrganizationRequest'),
    },
    {
      to: hasPermission(activeRole, 'canAccessAdminConsole') ? '/admin/cms' : '/creator',
      title: t.admin.navCms,
      description: t.admin.cmsLead,
      icon: FileText,
      visible: hasPermission(activeRole, 'canManageContent'),
    },
    {
      to: hasPermission(activeRole, 'canAccessAdminConsole') ? '/admin/moderation' : '/moderation',
      title: t.account.moderationNavLabel,
      description: t.account.moderationLead,
      icon: ShieldCheck,
      visible: hasPermission(activeRole, 'canModerate'),
    },
    {
      to: '/admin/organizations',
      title: t.admin.navOrganizations,
      description: t.admin.orgsLead,
      icon: Building2,
      visible: hasPermission(activeRole, 'canManageVerifications'),
    },
    {
      to: '/admin/reports',
      title: t.account.adminReportsNavLabel,
      description: t.account.adminReportsLead,
      icon: FileWarning,
      visible: hasPermission(activeRole, 'canManageReports'),
    },
    {
      to: '/admin/users',
      title: t.account.adminUsersNavLabel,
      description: t.account.adminUsersLead,
      icon: Users,
      visible: hasPermission(activeRole, 'canManageUsers'),
    },
    {
      to: '/admin/audit-logs',
      title: t.admin.navAuditLogs,
      description: t.admin.auditLead,
      icon: ClipboardList,
      visible: hasPermission(activeRole, 'canViewAuditLogs'),
    },
    {
      to: '/admin/settings',
      title: t.admin.navSettings,
      description: t.admin.settingsLead,
      icon: Settings,
      visible: hasPermission(activeRole, 'canManageSettings'),
    },
  ].filter((item) => item.visible);

  return (
    <div>
      <header className="border-b border-border-default bg-surface">
        <div className="portal-container py-10 md:py-14">
          <div className="flex flex-wrap items-center gap-3">
            <RoleBadge role={activeRole} />
          </div>
          <h1 className="mt-3 font-display text-display-lg font-bold text-ink-primary">
            {t.account.dashboardTitle}
          </h1>
          <p className="mt-3 max-w-[var(--layout-prose-width)] text-base leading-[var(--leading-relaxed)] text-ink-secondary">
            {displayName} · {t.account.dashboardLead}
          </p>
        </div>
      </header>

      <div className="portal-container py-10 md:py-12">
        {!isEmailVerified ? (
          <div
            role="status"
            className="mb-8 flex flex-col justify-between gap-4 rounded-[var(--radius-md)] border border-warning-border bg-warning-soft p-5 sm:flex-row sm:items-center"
          >
            <div className="flex items-start gap-3">
              <MailWarning className="mt-0.5 h-5 w-5 shrink-0 text-warning" aria-hidden="true" />
              <div>
                <p className="text-sm font-semibold text-warning">
                  {t.account.emailUnverifiedTitle}
                </p>
                <p className="mt-1 text-sm text-ink-secondary">
                  {t.account.emailUnverifiedBody}
                </p>
              </div>
            </div>
            <Link to="/verify-email" className={getButtonClasses('secondary', 'md')}>
              {t.account.verifyTitle}
            </Link>
          </div>
        ) : null}

        <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
          {workspaceCards.map((item) => {
            const Icon = item.icon;
            return (
              <Card key={item.to} className="flex flex-col justify-between">
                <div>
                  <Icon className="h-5 w-5 text-civic-blue" aria-hidden="true" />
                  <h2 className="mt-4 font-display text-xl font-semibold text-ink-primary">
                    {item.title}
                  </h2>
                  <p className="mt-2 text-sm leading-relaxed text-ink-secondary">
                    {item.description}
                  </p>
                </div>
                <div className="mt-6 border-t border-border-subtle pt-4">
                  <Link to={item.to} className={getButtonClasses('secondary', 'md')}>
                    {item.title}
                  </Link>
                </div>
              </Card>
            );
          })}
        </div>
      </div>
    </div>
  );
}
