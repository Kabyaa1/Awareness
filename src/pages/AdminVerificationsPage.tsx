import { useEffect, useState } from 'react';
import { AlertCircle } from 'lucide-react';
import { useI18n } from '../i18n/I18nContext';
import {
  listVerificationRequests,
  reviewVerificationRequest,
} from '../services/authService';
import type { OrganizationVerificationRequestRecord } from '../types/auth';
import { VerificationBadge } from '../components/auth/RoleBadge';
import { Button } from '../components/ui/Button';
import { Card } from '../components/ui/Card';
import { EmptyState } from '../components/ui/EmptyState';
import { Textarea } from '../components/ui/Input';
import { LoadingState } from '../components/ui/LoadingState';
import { useNotifications } from '../components/ui/Notification';

/** Administrator-only queue for reviewing and approving or rejecting organization verifications. */
export default function AdminVerificationsPage() {
  const { t } = useI18n();
  const { notify } = useNotifications();
  const [requests, setRequests] = useState<OrganizationVerificationRequestRecord[]>([]);
  const [notesById, setNotesById] = useState<Record<string, string>>({});
  const [loading, setLoading] = useState(true);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);
  const [busyId, setBusyId] = useState<string | null>(null);

  const loadQueue = async () => {
    setLoading(true);
    setErrorMsg(null);
    const res = await listVerificationRequests();
    if (!res.ok) {
      const code = res.errorCode ?? 'unknownError';
      setErrorMsg(t.account.errors[code]);
    }
    setRequests(res.data ?? []);
    setLoading(false);
  };

  useEffect(() => {
    void loadQueue();
  }, []);

  const handleDecision = async (
    requestId: string,
    decision: 'approved' | 'rejected',
  ) => {
    setBusyId(requestId);
    const res = await reviewVerificationRequest(
      requestId,
      decision,
      notesById[requestId] ?? '',
    );
    setBusyId(null);

    if (!res.ok) {
      const code = res.errorCode ?? 'unknownError';
      setErrorMsg(t.account.errors[code]);
      return;
    }

    notify({
      variant: 'success',
      title: t.account.decisionSavedTitle,
      description: t.account.decisionSavedBody,
    });
    await loadQueue();
  };

  return (
    <div className="portal-container py-10 md:py-14">
      <div className="mx-auto max-w-4xl">
        <h1 className="font-display text-display-lg font-bold text-ink-primary">
          {t.account.adminVerificationsTitle}
        </h1>
        <p className="mt-3 text-base leading-[var(--leading-relaxed)] text-ink-secondary">
          {t.account.adminVerificationsLead}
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
          ) : requests.length === 0 ? (
            <EmptyState
              title={t.account.adminVerificationsTitle}
              description={t.account.adminVerificationsEmpty}
            />
          ) : (
            <div className="flex flex-col gap-5">
              {requests.map((req) => (
                <Card key={req.id} padding="lg">
                  <div className="flex flex-wrap items-start justify-between gap-3 border-b border-border-subtle pb-4">
                    <div>
                      <h2 className="font-display text-xl font-semibold text-ink-primary">
                        {req.organizationName}
                      </h2>
                      <p className="mt-1 text-xs text-ink-muted">
                        {req.registrationNumber} · {req.district}, {req.province} ·{' '}
                        {req.contactEmail}
                      </p>
                    </div>
                    <VerificationBadge status={req.status} />
                  </div>

                  <p className="mt-4 text-sm leading-relaxed text-ink-secondary">
                    {req.missionSummary}
                  </p>

                  {req.submittedNotes ? (
                    <p className="mt-3 text-xs text-ink-muted">{req.submittedNotes}</p>
                  ) : null}

                  <div className="mt-5">
                    <Textarea
                      label={t.account.adminReviewNoteLabel}
                      rows={2}
                      value={notesById[req.id] ?? req.reviewNotes ?? ''}
                      onChange={(e) =>
                        setNotesById((prev) => ({ ...prev, [req.id]: e.target.value }))
                      }
                    />
                  </div>

                  <div className="mt-4 flex flex-wrap gap-3">
                    <Button
                      variant="primary"
                      isLoading={busyId === req.id}
                      onClick={() => handleDecision(req.id, 'approved')}
                    >
                      {t.account.approveAction}
                    </Button>
                    <Button
                      variant="danger"
                      isLoading={busyId === req.id}
                      onClick={() => handleDecision(req.id, 'rejected')}
                    >
                      {t.account.rejectAction}
                    </Button>
                  </div>
                </Card>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
