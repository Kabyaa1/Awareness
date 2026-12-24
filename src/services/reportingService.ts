import type {
  AnonymousReportRecord,
  AnonymousReportSubmissionInput,
  PrivateReportDetail,
  ReportAssignmentHistoryRecord,
  ReportAttachmentRecord,
  ReportCategorySlug,
  ReportInternalNoteRecord,
  ReportStatus,
  ReportSubmissionReceipt,
} from '../types/community';
import { mapAuthErrorCode } from '../utils/rbac';
import { getSupabaseClient } from './supabase/client';

/** Encodes a validated client File into base64 for server-side magic-byte inspection. */
export function encodeFileToBase64(file: File): Promise<string> {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onload = () => {
      const result = typeof reader.result === 'string' ? reader.result : '';
      resolve(result);
    };
    reader.onerror = () => reject(new Error('Failed to read selected file.'));
    reader.readAsDataURL(file);
  });
}

/** Submits a public anonymous incident report directly to the server endpoint without requiring login. */
export async function submitAnonymousReport(
  payload: AnonymousReportSubmissionInput,
): Promise<ReportSubmissionReceipt> {
  try {
    const response = await fetch('/api/reports', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        Accept: 'application/json',
      },
      body: JSON.stringify(payload),
    });

    const data = (await response.json()) as ReportSubmissionReceipt;
    if (!response.ok || !data.ok) {
      return {
        ok: false,
        errorCode: data.errorCode ?? (response.status === 429 ? 'rateLimited' : 'unknownError'),
      };
    }

    return data;
  } catch {
    return { ok: false, errorCode: 'networkError' };
  }
}

/** Lists private anonymous reports accessible strictly to authorized administrators/handlers via RLS. */
export async function listPrivateReports(filters: {
  category?: string;
  status?: string;
}): Promise<{ ok: boolean; reports: AnonymousReportRecord[]; errorCode?: string }> {
  const client = getSupabaseClient();
  if (!client) {
    return { ok: false, reports: [], errorCode: 'serviceUnavailable' };
  }

  try {
    let query = client
      .from('anonymous_reports')
      .select(`
        id,
        reference_code,
        category_slug,
        title,
        description,
        general_location,
        incident_date,
        optional_contact,
        status,
        assigned_to,
        is_sensitive_child_protection,
        retention_expires_at,
        created_at,
        updated_at,
        assignee:user_profiles!anonymous_reports_assigned_to_fkey(display_name)
      `)
      .order('created_at', { ascending: false });

    if (filters.category) {
      query = query.eq('category_slug', filters.category);
    }
    if (filters.status) {
      query = query.eq('status', filters.status);
    }

    const { data, error } = await query;
    if (error || !data) {
      return { ok: false, reports: [], errorCode: mapAuthErrorCode(error?.message) };
    }

    const reports: AnonymousReportRecord[] = data.map((row) => {
      const assignee = row.assignee as unknown as Record<string, unknown> | null;
      return {
        id: String(row.id),
        referenceCode: String(row.reference_code),
        categorySlug: row.category_slug as ReportCategorySlug,
        title: String(row.title),
        description: String(row.description),
        generalLocation: row.general_location ? String(row.general_location) : null,
        incidentDate: row.incident_date ? String(row.incident_date) : null,
        optionalContact: row.optional_contact ? String(row.optional_contact) : null,
        status: row.status as ReportStatus,
        assignedTo: row.assigned_to ? String(row.assigned_to) : null,
        assignedToName: assignee?.display_name ? String(assignee.display_name) : null,
        isSensitiveChildProtection: Boolean(row.is_sensitive_child_protection),
        retentionExpiresAt: String(row.retention_expires_at),
        createdAt: String(row.created_at),
        updatedAt: String(row.updated_at),
      };
    });

    return { ok: true, reports };
  } catch {
    return { ok: false, reports: [], errorCode: 'networkError' };
  }
}

/** Loads private report details, attachments, internal notes, and assignment history for authorized staff. */
export async function fetchPrivateReportDetail(reportId: string): Promise<{
  ok: boolean;
  detail: PrivateReportDetail | null;
  errorCode?: string;
}> {
  const client = getSupabaseClient();
  if (!client) {
    return { ok: false, detail: null, errorCode: 'serviceUnavailable' };
  }

  try {
    const [reportRes, attachRes, notesRes, historyRes] = await Promise.all([
      client
        .from('anonymous_reports')
        .select(`
          id,
          reference_code,
          category_slug,
          title,
          description,
          general_location,
          incident_date,
          optional_contact,
          status,
          assigned_to,
          is_sensitive_child_protection,
          retention_expires_at,
          created_at,
          updated_at,
          assignee:user_profiles!anonymous_reports_assigned_to_fkey(display_name)
        `)
        .eq('id', reportId)
        .maybeSingle(),
      client
        .from('report_attachments')
        .select('id, report_id, storage_path, original_filename, mime_type, file_size_bytes, created_at')
        .eq('report_id', reportId)
        .order('created_at', { ascending: true }),
      client
        .from('report_internal_notes')
        .select('id, report_id, author_id, note, created_at')
        .eq('report_id', reportId)
        .order('created_at', { ascending: false }),
      client
        .from('report_assignment_history')
        .select('id, report_id, actor_id, action_type, previous_value, new_value, details, created_at')
        .eq('report_id', reportId)
        .order('created_at', { ascending: false }),
    ]);

    if (reportRes.error || !reportRes.data) {
      return {
        ok: false,
        detail: null,
        errorCode: mapAuthErrorCode(reportRes.error?.message),
      };
    }

    const r = reportRes.data;
    const assignee = r.assignee as unknown as Record<string, unknown> | null;
    const report: AnonymousReportRecord = {
      id: String(r.id),
      referenceCode: String(r.reference_code),
      categorySlug: r.category_slug as ReportCategorySlug,
      title: String(r.title),
      description: String(r.description),
      generalLocation: r.general_location ? String(r.general_location) : null,
      incidentDate: r.incident_date ? String(r.incident_date) : null,
      optionalContact: r.optional_contact ? String(r.optional_contact) : null,
      status: r.status as ReportStatus,
      assignedTo: r.assigned_to ? String(r.assigned_to) : null,
      assignedToName: assignee?.display_name ? String(assignee.display_name) : null,
      isSensitiveChildProtection: Boolean(r.is_sensitive_child_protection),
      retentionExpiresAt: String(r.retention_expires_at),
      createdAt: String(r.created_at),
      updatedAt: String(r.updated_at),
    };

    const attachments: ReportAttachmentRecord[] = (attachRes.data ?? []).map((a) => ({
      id: String(a.id),
      reportId: String(a.report_id),
      storagePath: String(a.storage_path),
      originalFilename: String(a.original_filename),
      mimeType: String(a.mime_type),
      fileSizeBytes: Number(a.file_size_bytes),
      createdAt: String(a.created_at),
    }));

    const internalNotes: ReportInternalNoteRecord[] = (notesRes.data ?? []).map((n) => ({
      id: String(n.id),
      reportId: String(n.report_id),
      authorId: n.author_id ? String(n.author_id) : null,
      note: String(n.note),
      createdAt: String(n.created_at),
    }));

    const history: ReportAssignmentHistoryRecord[] = (historyRes.data ?? []).map((h) => ({
      id: String(h.id),
      reportId: String(h.report_id),
      actorId: h.actor_id ? String(h.actor_id) : null,
      actionType: h.action_type as ReportAssignmentHistoryRecord['actionType'],
      previousValue: h.previous_value ? String(h.previous_value) : null,
      newValue: h.new_value ? String(h.new_value) : null,
      details: h.details ? String(h.details) : null,
      createdAt: String(h.created_at),
    }));

    return { ok: true, detail: { report, attachments, internalNotes, history } };
  } catch {
    return { ok: false, detail: null, errorCode: 'networkError' };
  }
}

/** Updates status, staff assignee, or internal notes via the guarded PostgreSQL RPC. */
export async function updatePrivateReportCase(params: {
  reportId: string;
  nextStatus?: ReportStatus;
  assignTo?: string | null;
  internalNote?: string;
}): Promise<{ ok: boolean; errorCode?: string }> {
  const client = getSupabaseClient();
  if (!client) {
    return { ok: false, errorCode: 'serviceUnavailable' };
  }

  try {
    const { error } = await client.rpc('manage_anonymous_report', {
      p_report_id: params.reportId,
      p_next_status: params.nextStatus ?? null,
      p_assign_to: params.assignTo ?? null,
      p_internal_note: params.internalNote?.trim() || null,
    });
    if (error) {
      return { ok: false, errorCode: mapAuthErrorCode(error.message) };
    }
    return { ok: true };
  } catch {
    return { ok: false, errorCode: 'networkError' };
  }
}

/** Issues a short-lived signed download URL for a private report attachment object. */
export async function createSignedAttachmentDownloadUrl(
  storagePath: string,
): Promise<string | null> {
  const client = getSupabaseClient();
  if (!client) {
    return null;
  }
  try {
    const { data, error } = await client.storage
      .from('report-attachments')
      .createSignedUrl(storagePath, 120);
    if (error || !data?.signedUrl) {
      return null;
    }
    return data.signedUrl;
  } catch {
    return null;
  }
}

/** Fetches active staff members eligible for private report assignment. */
export async function listAssignableHandlers(): Promise<
  Array<{ id: string; displayName: string; role: string; canHandleChildProtection: boolean }>
> {
  const client = getSupabaseClient();
  if (!client) {
    return [];
  }
  try {
    const { data, error } = await client
      .from('user_profiles')
      .select('id, display_name, role, can_handle_child_protection, account_status')
      .in('role', ['super_admin', 'administrator', 'moderator'])
      .eq('account_status', 'active')
      .order('display_name', { ascending: true });
    if (error || !data) {
      return [];
    }
    return data.map((row) => ({
      id: String(row.id),
      displayName: String(row.display_name ?? ''),
      role: String(row.role),
      canHandleChildProtection: Boolean(row.can_handle_child_protection),
    }));
  } catch {
    return [];
  }
}
