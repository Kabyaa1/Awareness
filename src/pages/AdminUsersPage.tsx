import { useCallback, useEffect, useState } from 'react';
import { AlertCircle, ShieldAlert, ShieldCheck } from 'lucide-react';
import { AdminLayout } from '../components/admin/AdminLayout';
import { RoleBadge } from '../components/auth/RoleBadge';
import { PaginationControls } from '../components/content/PaginationControls';
import { Badge } from '../components/ui/Badge';
import { Button } from '../components/ui/Button';
import { Card } from '../components/ui/Card';
import { ConfirmDialog } from '../components/ui/ConfirmDialog';
import { EmptyState } from '../components/ui/EmptyState';
import { Input, Select } from '../components/ui/Input';
import { LoadingState } from '../components/ui/LoadingState';
import { useNotifications } from '../components/ui/Notification';
import { useAuth } from '../context/AuthContext';
import { useI18n } from '../i18n/I18nContext';
import { updateUserAccountGovernance } from '../services/adminService';
import { listManagedUsers, updateManagedUserRole } from '../services/authService';
import type { AccountStatus, PlatformRole, UserProfileRecord } from '../types/auth';
import { filterAndPaginateUsers } from '../utils/admin';
import {
  canGrantChildProtectionClearance,
  canModifyAccountStatus,
  canModifyUserRole,
  PLATFORM_ROLES,
} from '../utils/rbac';

const ACCOUNT_STATUS_OPTIONS: readonly AccountStatus[] = [
  'active',
  'pending_verification',
  'suspended',
  'deactivated',
];

/** Administrator console for audited role assignments, account suspension, and child-protection clearance. */
export default function AdminUsersPage() {
  const { isConfigured, role: actorRole, user: currentUser } = useAuth();
  const { t } = useI18n();
  const { notify } = useNotifications();

  const [users, setUsers] = useState<UserProfileRecord[]>([]);
  const [draftRoles, setDraftRoles] = useState<Record<string, PlatformRole>>({});
  const [draftReasons, setDraftReasons] = useState<Record<string, string>>({});
  const [loading, setLoading] = useState(true);
  const [busyId, setBusyId] = useState<string | null>(null);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);

  const [search, setSearch] = useState('');
  const [roleFilter, setRoleFilter] = useState<PlatformRole | ''>('');
  const [statusFilter, setStatusFilter] = useState<AccountStatus | ''>('');
  const [page, setPage] = useState(1);

  const [statusConfirmTarget, setStatusConfirmTarget] = useState<{
    user: UserProfileRecord;
    nextStatus: AccountStatus;
  } | null>(null);
  const [statusSaving, setStatusSaving] = useState(false);

  const loadUsers = useCallback(async () => {
    setLoading(true);
    setErrorMsg(null);
    const res = await listManagedUsers();
    if (!res.ok && isConfigured) {
      const code = res.errorCode ?? 'unknownError';
      setErrorMsg(t.account.errors[code]);
    }
    const items = res.data ?? [];
    setUsers(items);
    const roleMap: Record<string, PlatformRole> = {};
    for (const item of items) {
      roleMap[item.id] = item.role;
    }
    setDraftRoles(roleMap);
    setLoading(false);
  }, [isConfigured, t.account.errors]);

  useEffect(() => {
    if (isConfigured) {
      void loadUsers();
    } else {
      setLoading(false);
    }
  }, [isConfigured, loadUsers]);

  const handleUpdateRole = async (target: UserProfileRecord) => {
    const nextRole = draftRoles[target.id] ?? target.role;
    const isSelf = target.id === currentUser?.id;
    if (!canModifyUserRole(actorRole, target.role, nextRole, isSelf)) {
      return;
    }

    setBusyId(target.id);
    const res = await updateManagedUserRole(
      target.id,
      nextRole,
      draftReasons[target.id] ?? '',
    );
    setBusyId(null);

    if (!res.ok) {
      const code = res.errorCode ?? 'unknownError';
      setErrorMsg(t.account.errors[code]);
      return;
    }

    notify({
      variant: 'success',
      title: t.account.roleUpdatedTitle,
      description: t.account.roleUpdatedBody,
    });
    await loadUsers();
  };

  const handleToggleAccountStatus = async (reason?: string) => {
    if (!statusConfirmTarget) return;
    setStatusSaving(true);
    const res = await updateUserAccountGovernance({
      targetUserId: statusConfirmTarget.user.id,
      accountStatus: statusConfirmTarget.nextStatus,
      reason,
    });
    setStatusSaving(false);
    setStatusConfirmTarget(null);

    if (!res.ok) {
      notify({
        variant: 'error',
        title: t.account.errors[res.errorCode ?? 'forbidden'],
      });
      return;
    }

    notify({
      variant: 'success',
      title: t.admin.userStatusUpdatedTitle,
      description: t.admin.userStatusUpdatedBody,
    });
    await loadUsers();
  };

  const handleToggleClearance = async (target: UserProfileRecord) => {
    if (!canGrantChildProtectionClearance(actorRole)) return;
    setBusyId(`cp:${target.id}`);
    const res = await updateUserAccountGovernance({
      targetUserId: target.id,
      canHandleChildProtection: !target.canHandleChildProtection,
      reason: !target.canHandleChildProtection
        ? 'Child-protection clearance granted by Super Admin'
        : 'Child-protection clearance revoked by Super Admin',
    });
    setBusyId(null);

    if (!res.ok) {
      notify({
        variant: 'error',
        title: t.account.errors[res.errorCode ?? 'forbidden'],
      });
      return;
    }

    notify({
      variant: 'success',
      title: t.admin.clearanceUpdatedTitle,
    });
    await loadUsers();
  };

  const paged = filterAndPaginateUsers(
    users,
    { search, roleFilter, statusFilter, page, pageSize: 10 },
    isConfigured ? 'supabase' : 'preview',
  );

  return (
    <AdminLayout title={t.account.adminUsersTitle} description={t.account.adminUsersLead}>
      <div className="space-y-6">
        {errorMsg ? (
          <div
            role="alert"
            className="flex items-start gap-2.5 rounded-[var(--radius-sm)] border border-error-border bg-error-soft px-3.5 py-3 text-sm font-medium text-error"
          >
            <AlertCircle className="mt-0.5 h-4 w-4 shrink-0" aria-hidden="true" />
            <span>{errorMsg}</span>
          </div>
        ) : null}

        <div className="grid grid-cols-1 gap-4 rounded-[var(--radius-md)] border border-border-subtle bg-surface p-5 md:grid-cols-3">
          <Input
            label={t.admin.usersSearchLabel}
            placeholder={t.admin.usersSearchPlaceholder}
            value={search}
            onChange={(e) => {
              setSearch(e.target.value);
              setPage(1);
            }}
          />
          <Select
            label={t.admin.filterRoleLabel}
            value={roleFilter}
            onChange={(e) => {
              setRoleFilter(e.target.value as PlatformRole | '');
              setPage(1);
            }}
          >
            <option value="">{t.admin.allRoles}</option>
            {PLATFORM_ROLES.map((r) => (
              <option key={r} value={r}>
                {t.account.roles[r]}
              </option>
            ))}
          </Select>
          <Select
            label={t.admin.filterStatusLabel}
            value={statusFilter}
            onChange={(e) => {
              setStatusFilter(e.target.value as AccountStatus | '');
              setPage(1);
            }}
          >
            <option value="">{t.admin.allAccountStatuses}</option>
            {ACCOUNT_STATUS_OPTIONS.map((st) => (
              <option key={st} value={st}>
                {t.admin.accountStatuses[st]}
              </option>
            ))}
          </Select>
        </div>

        {!isConfigured ? (
          <EmptyState
            title={t.account.adminUsersTitle}
            description={t.account.supabaseRequiredNotice}
          />
        ) : loading ? (
          <LoadingState label={t.common.loading} />
        ) : paged.items.length === 0 ? (
          <EmptyState
            title={t.account.adminUsersTitle}
            description={t.account.adminUsersEmpty}
          />
        ) : (
          <div className="flex flex-col gap-5">
            {paged.items.map((entry) => {
              const isSelf = entry.id === currentUser?.id;
              const selectedRole = draftRoles[entry.id] ?? entry.role;
              const roleAllowed = canModifyUserRole(
                actorRole,
                entry.role,
                selectedRole,
                isSelf,
              );
              const statusAllowed = canModifyAccountStatus(
                actorRole,
                entry.role,
                isSelf,
              );
              const clearanceAllowed = canGrantChildProtectionClearance(actorRole);
              const availableOptions = PLATFORM_ROLES.filter((option) =>
                actorRole === 'super_admin'
                  ? true
                  : option !== 'super_admin' && option !== 'administrator',
              );
              const isSuspended = entry.accountStatus === 'suspended';

              return (
                <Card key={entry.id} padding="md">
                  <div className="flex flex-wrap items-center justify-between gap-3">
                    <div>
                      <p className="font-display text-lg font-semibold text-ink-primary">
                        {entry.displayName}
                      </p>
                      <p className="font-mono text-xs text-ink-muted">{entry.id}</p>
                    </div>
                    <div className="flex flex-wrap items-center gap-2">
                      <RoleBadge role={entry.role} />
                      <Badge variant={isSuspended ? 'error' : entry.accountStatus === 'active' ? 'success' : 'warning'}>
                        {t.admin.accountStatuses[entry.accountStatus]}
                      </Badge>
                      {entry.canHandleChildProtection ? (
                        <Badge variant="info">{t.admin.clearanceGranted}</Badge>
                      ) : null}
                    </div>
                  </div>

                  {isSelf ? (
                    <p className="mt-4 text-xs font-medium text-ink-muted">
                      {t.account.adminSelfGuardNote}
                    </p>
                  ) : !roleAllowed && actorRole !== 'super_admin' ? (
                    <p className="mt-4 text-xs font-medium text-warning">
                      {t.account.adminSuperOnlyNote}
                    </p>
                  ) : (
                    <div className="mt-4 space-y-4 border-t border-border-subtle pt-4">
                      <div className="grid grid-cols-1 gap-4 md:grid-cols-12 md:items-end">
                        <div className="md:col-span-4">
                          <Select
                            label={t.account.roleLabel}
                            value={selectedRole}
                            onChange={(e) =>
                              setDraftRoles((prev) => ({
                                ...prev,
                                [entry.id]: e.target.value as PlatformRole,
                              }))
                            }
                          >
                            {availableOptions.map((option) => (
                              <option key={option} value={option}>
                                {t.account.roles[option]}
                              </option>
                            ))}
                          </Select>
                        </div>
                        <div className="md:col-span-5">
                          <Input
                            label={t.account.adminRoleReasonLabel}
                            value={draftReasons[entry.id] ?? ''}
                            onChange={(e) =>
                              setDraftReasons((prev) => ({
                                ...prev,
                                [entry.id]: e.target.value,
                              }))
                            }
                          />
                        </div>
                        <div className="md:col-span-3">
                          <Button
                            variant="secondary"
                            fullWidth
                            disabled={!roleAllowed || selectedRole === entry.role}
                            isLoading={busyId === entry.id}
                            onClick={() => void handleUpdateRole(entry)}
                          >
                            {t.account.updateRoleAction}
                          </Button>
                        </div>
                      </div>

                      <div className="flex flex-wrap gap-2.5 border-t border-border-subtle pt-3">
                        {statusAllowed ? (
                          <Button
                            variant={isSuspended ? 'primary' : 'danger'}
                            onClick={() =>
                              setStatusConfirmTarget({
                                user: entry,
                                nextStatus: isSuspended ? 'active' : 'suspended',
                              })
                            }
                          >
                            <span className="inline-flex items-center gap-1.5">
                              {isSuspended ? (
                                <ShieldCheck className="h-4 w-4" aria-hidden="true" />
                              ) : (
                                <ShieldAlert className="h-4 w-4" aria-hidden="true" />
                              )}
                              {isSuspended
                                ? t.admin.reactivateAccountAction
                                : t.admin.suspendAccountAction}
                            </span>
                          </Button>
                        ) : null}

                        {clearanceAllowed &&
                        (entry.role === 'administrator' || entry.role === 'moderator') ? (
                          <Button
                            variant="ghost"
                            isLoading={busyId === `cp:${entry.id}`}
                            onClick={() => void handleToggleClearance(entry)}
                          >
                            {entry.canHandleChildProtection
                              ? t.admin.revokeClearanceAction
                              : t.admin.grantClearanceAction}
                          </Button>
                        ) : null}
                      </div>
                    </div>
                  )}
                </Card>
              );
            })}

            <PaginationControls
              page={paged.page}
              totalPages={paged.totalPages}
              hasPrev={paged.hasPrev}
              hasNext={paged.hasNext}
              onPageChange={setPage}
            />
          </div>
        )}
      </div>

      <ConfirmDialog
        isOpen={Boolean(statusConfirmTarget)}
        onClose={() => setStatusConfirmTarget(null)}
        onConfirm={handleToggleAccountStatus}
        isLoading={statusSaving}
        requireReason
        variant={statusConfirmTarget?.nextStatus === 'suspended' ? 'danger' : 'primary'}
        title={t.admin.confirmSuspendUserTitle}
        description={t.admin.confirmSuspendUserBody}
      />
    </AdminLayout>
  );
}
