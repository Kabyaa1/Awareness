import { useEffect, useState } from 'react';
import { AlertCircle } from 'lucide-react';
import { useAuth } from '../context/AuthContext';
import { useI18n } from '../i18n/I18nContext';
import { listManagedUsers, updateManagedUserRole } from '../services/authService';
import type { PlatformRole, UserProfileRecord } from '../types/auth';
import { canModifyUserRole, PLATFORM_ROLES } from '../utils/rbac';
import { RoleBadge } from '../components/auth/RoleBadge';
import { Button } from '../components/ui/Button';
import { Card } from '../components/ui/Card';
import { EmptyState } from '../components/ui/EmptyState';
import { Input, Select } from '../components/ui/Input';
import { LoadingState } from '../components/ui/LoadingState';
import { useNotifications } from '../components/ui/Notification';

/** Administrator console for audited role assignments enforcing anti-escalation rules. */
export default function AdminUsersPage() {
  const { role: actorRole, user: currentUser } = useAuth();
  const { t } = useI18n();
  const { notify } = useNotifications();
  const [users, setUsers] = useState<UserProfileRecord[]>([]);
  const [draftRoles, setDraftRoles] = useState<Record<string, PlatformRole>>({});
  const [draftReasons, setDraftReasons] = useState<Record<string, string>>({});
  const [loading, setLoading] = useState(true);
  const [busyId, setBusyId] = useState<string | null>(null);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);

  const loadUsers = async () => {
    setLoading(true);
    setErrorMsg(null);
    const res = await listManagedUsers();
    if (!res.ok) {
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
  };

  useEffect(() => {
    void loadUsers();
  }, []);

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

  return (
    <div className="portal-container py-10 md:py-14">
      <div className="mx-auto max-w-4xl">
        <h1 className="font-display text-display-lg font-bold text-ink-primary">
          {t.account.adminUsersTitle}
        </h1>
        <p className="mt-3 text-base leading-[var(--leading-relaxed)] text-ink-secondary">
          {t.account.adminUsersLead}
        </p>

        {errorMsg ? (
          <div
            role="alert"
            className="mt-6 flex items-start gap-2.5 rounded-[var(--radius-sm)] border border-error-border bg-error-soft px-3.5 py-3 text-sm font-medium text-error"
          >
            <AlertCircle className="mt-0.5 h-4 w-4 shrink-0" aria-hidden="true" />
            <span>{errorMsg}</span>
          </div>
        ) : null}

        <div className="mt-8">
          {loading ? (
            <LoadingState label={t.common.loading} />
          ) : users.length === 0 ? (
            <EmptyState
              title={t.account.adminUsersTitle}
              description={t.account.adminUsersEmpty}
            />
          ) : (
            <div className="flex flex-col gap-5">
              {users.map((entry) => {
                const isSelf = entry.id === currentUser?.id;
                const selectedRole = draftRoles[entry.id] ?? entry.role;
                const allowed = canModifyUserRole(
                  actorRole,
                  entry.role,
                  selectedRole,
                  isSelf,
                );
                const availableOptions = PLATFORM_ROLES.filter((option) =>
                  actorRole === 'super_admin'
                    ? true
                    : option !== 'super_admin' && option !== 'administrator',
                );

                return (
                  <Card key={entry.id} padding="md">
                    <div className="flex flex-wrap items-center justify-between gap-3">
                      <div>
                        <p className="font-display text-lg font-semibold text-ink-primary">
                          {entry.displayName}
                        </p>
                        <p className="font-mono text-xs text-ink-muted">{entry.id}</p>
                      </div>
                      <RoleBadge role={entry.role} />
                    </div>

                    {isSelf ? (
                      <p className="mt-4 text-xs font-medium text-ink-muted">
                        {t.account.adminSelfGuardNote}
                      </p>
                    ) : !allowed && actorRole !== 'super_admin' ? (
                      <p className="mt-4 text-xs font-medium text-warning">
                        {t.account.adminSuperOnlyNote}
                      </p>
                    ) : (
                      <div className="mt-4 grid grid-cols-1 gap-4 border-t border-border-subtle pt-4 md:grid-cols-12 md:items-end">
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
                            disabled={!allowed || selectedRole === entry.role}
                            isLoading={busyId === entry.id}
                            onClick={() => handleUpdateRole(entry)}
                          >
                            {t.account.updateRoleAction}
                          </Button>
                        </div>
                      </div>
                    )}
                  </Card>
                );
              })}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
