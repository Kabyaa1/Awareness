import { useI18n } from '../../i18n/I18nContext';
import type { PlatformRole, VerificationStatus } from '../../types/auth';
import type { NoticeVariant } from '../../types/domain';
import { Badge } from '../ui/Badge';

const ROLE_VARIANT: Record<PlatformRole, NoticeVariant | 'neutral'> = {
  super_admin: 'error',
  administrator: 'warning',
  content_creator: 'info',
  moderator: 'info',
  verified_organization: 'success',
  registered_citizen: 'neutral',
};

const VERIFICATION_VARIANT: Record<VerificationStatus, NoticeVariant | 'neutral'> = {
  pending: 'warning',
  under_review: 'info',
  approved: 'success',
  rejected: 'error',
};

/** Renders a restrained flat rectangular badge displaying an authoritative platform role. */
export function RoleBadge({ role }: { role: PlatformRole }) {
  const { t } = useI18n();
  return (
    <Badge variant={ROLE_VARIANT[role]} showIcon={role !== 'registered_citizen'}>
      {t.account.roles[role]}
    </Badge>
  );
}

/** Renders a restrained semantic badge describing organization verification status. */
export function VerificationBadge({ status }: { status: VerificationStatus }) {
  const { t } = useI18n();
  return (
    <Badge variant={VERIFICATION_VARIANT[status]}>
      {t.account.verificationStatuses[status]}
    </Badge>
  );
}
