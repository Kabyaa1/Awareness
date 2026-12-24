import crypto from 'node:crypto';
import { createClient } from '@supabase/supabase-js';

/** Canonical report category slugs accepted by the database and API. */
export const ALLOWED_REPORT_CATEGORIES = [
  'education_issues',
  'womens_rights',
  'child_protection',
  'environment_issues',
  'civic_public_service',
  'other_social',
] as const;

export type ReportCategorySlug = (typeof ALLOWED_REPORT_CATEGORIES)[number];

/** Maximum attachment file size enforced server-side (5 MB). */
export const MAX_REPORT_ATTACHMENT_BYTES = 5 * 1024 * 1024;
export const MAX_REPORT_ATTACHMENTS = 2;

const ALLOWED_ATTACHMENT_MIMES = [
  'image/jpeg',
  'image/png',
  'image/webp',
  'application/pdf',
] as const;

const REFERENCE_ALPHABET = 'ABCDEFGHJKLMNPQRSTUVWXYZ23456789';

/** Ephemeral fallback HMAC secret used only if REPORT_HMAC_SECRET is unset. */
const EPHEMERAL_HMAC_SECRET = crypto.randomBytes(32).toString('hex');

function getHmacSecret(): string {
  return process.env.REPORT_HMAC_SECRET?.trim() || EPHEMERAL_HMAC_SECRET;
}

/** Incoming base64-encoded attachment item parsed from JSON submissions. */
export interface IncomingAttachmentPayload {
  filename: string;
  mimeType: string;
  contentBase64: string;
}

/** Validated attachment prepared for private object storage upload. */
export interface ValidatedAttachment {
  safeFilename: string;
  mimeType: (typeof ALLOWED_ATTACHMENT_MIMES)[number];
  bytes: Buffer;
  sizeBytes: number;
}

/** Validated report payload stripped of unsafe markup and excess whitespace. */
export interface ValidatedReportPayload {
  category: ReportCategorySlug;
  title: string;
  description: string;
  generalLocation: string | null;
  incidentDate: string | null;
  optionalContact: string | null;
  attachments: ValidatedAttachment[];
  contentFingerprint: string;
}

/** Standard response envelope returned by the anonymous reporting endpoint. */
export interface ReportSubmissionResponse {
  status: number;
  body: {
    ok: boolean;
    referenceCode?: string;
    category?: ReportCategorySlug;
    submittedAt?: string;
    persisted?: boolean;
    errorCode?: string;
    message?: string;
  };
}

/** Strips HTML tags and normalizes whitespace safely without reflecting untrusted markup. */
export function sanitizePlainText(input: unknown): string {
  if (typeof input !== 'string') {
    return '';
  }
  return input.replace(/<[^>]*>/g, '').replace(/\r\n/g, '\n').trim();
}

/** Generates a high-entropy unpredictable non-sequential reference code (NSAP-XXXXXX-XXXX). */
export function generateReferenceCode(): string {
  const randomChars = (length: number): string => {
    const buf = crypto.randomBytes(length);
    let out = '';
    for (let i = 0; i < length; i += 1) {
      out += REFERENCE_ALPHABET[buf[i] % REFERENCE_ALPHABET.length];
    }
    return out;
  };
  return `NSAP-${randomChars(6)}-${randomChars(4)}`;
}

/** Verifies decoded file headers against magic bytes for JPEG, PNG, WebP, and PDF. */
export function verifyAttachmentMagicBytes(buffer: Buffer, mimeType: string): boolean {
  if (buffer.length < 5) {
    return false;
  }
  switch (mimeType) {
    case 'image/jpeg':
      return buffer[0] === 0xff && buffer[1] === 0xd8 && buffer[2] === 0xff;
    case 'image/png':
      return (
        buffer[0] === 0x89 &&
        buffer[1] === 0x50 &&
        buffer[2] === 0x4e &&
        buffer[3] === 0x47
      );
    case 'image/webp':
      return (
        buffer.length >= 12 &&
        buffer.subarray(0, 4).toString('ascii') === 'RIFF' &&
        buffer.subarray(8, 12).toString('ascii') === 'WEBP'
      );
    case 'application/pdf':
      return buffer.subarray(0, 5).toString('ascii') === '%PDF-';
    default:
      return false;
  }
}

/** Sanitizes attachment filenames strictly preventing directory traversal or special tokens. */
export function sanitizeAttachmentFilename(raw: string): string {
  const base = raw.split(/[/\\]/).pop() ?? 'attachment';
  const cleaned = base.replace(/[^a-zA-Z0-9._-]/g, '_').replace(/^\.+/, '');
  return (cleaned || 'attachment').slice(0, 80);
}

/** Computes a non-reversible salted hash for duplicate and rate-limit abuse controls. */
export function computeSaltedDigest(value: string): string {
  return crypto
    .createHmac('sha256', getHmacSecret())
    .update(value)
    .digest('hex');
}

/** Validates and normalizes an untrusted anonymous report JSON payload. */
export function validateReportPayload(rawBody: unknown): {
  ok: true;
  data: ValidatedReportPayload;
} | {
  ok: false;
  status: number;
  errorCode: string;
} {
  if (!rawBody || typeof rawBody !== 'object') {
    return { ok: false, status: 400, errorCode: 'invalidPayload' };
  }

  const record = rawBody as Record<string, unknown>;

  // Reject automated bot submissions silently filling the hidden honeypot field.
  if (typeof record.website === 'string' && record.website.trim().length > 0) {
    return { ok: false, status: 400, errorCode: 'spamRejected' };
  }

  const category = record.category;
  if (
    typeof category !== 'string' ||
    !ALLOWED_REPORT_CATEGORIES.includes(category as ReportCategorySlug)
  ) {
    return { ok: false, status: 400, errorCode: 'invalidCategory' };
  }

  const title = sanitizePlainText(record.title);
  if (title.length < 5 || title.length > 200) {
    return { ok: false, status: 400, errorCode: 'invalidTitle' };
  }

  const description = sanitizePlainText(record.description);
  if (description.length < 20 || description.length > 5000) {
    return { ok: false, status: 400, errorCode: 'invalidDescription' };
  }

  const rawLocation = sanitizePlainText(record.generalLocation);
  if (rawLocation.length > 160) {
    return { ok: false, status: 400, errorCode: 'invalidLocation' };
  }
  const generalLocation = rawLocation || null;

  let incidentDate: string | null = null;
  if (typeof record.incidentDate === 'string' && record.incidentDate.trim()) {
    const candidate = record.incidentDate.trim();
    if (!/^\d{4}-\d{2}-\d{2}$/.test(candidate)) {
      return { ok: false, status: 400, errorCode: 'invalidDate' };
    }
    const parsed = new Date(`${candidate}T00:00:00Z`);
    const tomorrow = new Date(Date.now() + 24 * 60 * 60 * 1000);
    if (Number.isNaN(parsed.getTime()) || parsed > tomorrow) {
      return { ok: false, status: 400, errorCode: 'invalidDate' };
    }
    incidentDate = candidate;
  }

  const rawContact = sanitizePlainText(record.optionalContact);
  if (rawContact.length > 200) {
    return { ok: false, status: 400, errorCode: 'invalidContact' };
  }
  const optionalContact = rawContact || null;

  const rawAttachments = Array.isArray(record.attachments) ? record.attachments : [];
  if (rawAttachments.length > MAX_REPORT_ATTACHMENTS) {
    return { ok: false, status: 400, errorCode: 'tooManyAttachments' };
  }

  const attachments: ValidatedAttachment[] = [];
  for (const entry of rawAttachments) {
    if (!entry || typeof entry !== 'object') {
      return { ok: false, status: 400, errorCode: 'invalidAttachment' };
    }
    const item = entry as Partial<IncomingAttachmentPayload>;
    const mime = typeof item.mimeType === 'string' ? item.mimeType.toLowerCase() : '';
    if (!ALLOWED_ATTACHMENT_MIMES.includes(mime as ValidatedAttachment['mimeType'])) {
      return { ok: false, status: 400, errorCode: 'invalidAttachmentType' };
    }
    if (typeof item.contentBase64 !== 'string' || !item.contentBase64.trim()) {
      return { ok: false, status: 400, errorCode: 'invalidAttachment' };
    }

    const base64Clean = item.contentBase64.replace(/^data:[^;]+;base64,/, '').replace(/\s+/g, '');
    if (base64Clean.length % 4 !== 0 || !/^[A-Za-z0-9+/]*={0,2}$/.test(base64Clean)) {
      return { ok: false, status: 400, errorCode: 'invalidAttachment' };
    }
    const bytes = Buffer.from(base64Clean, 'base64');
    if (bytes.length === 0 || bytes.length > MAX_REPORT_ATTACHMENT_BYTES) {
      return { ok: false, status: 400, errorCode: 'attachmentTooLarge' };
    }
    if (!verifyAttachmentMagicBytes(bytes, mime)) {
      return { ok: false, status: 400, errorCode: 'invalidAttachmentSignature' };
    }

    attachments.push({
      safeFilename: sanitizeAttachmentFilename(
        typeof item.filename === 'string' ? item.filename : 'evidence',
      ),
      mimeType: mime as ValidatedAttachment['mimeType'],
      bytes,
      sizeBytes: bytes.length,
    });
  }

  const contentFingerprint = computeSaltedDigest(
    `${category}|${title.toLowerCase()}|${description.toLowerCase()}`,
  );

  return {
    ok: true,
    data: {
      category: category as ReportCategorySlug,
      title,
      description,
      generalLocation,
      incidentDate,
      optionalContact,
      attachments,
      contentFingerprint,
    },
  };
}

/** Sliding-window abuse guard protecting anonymous submissions without storing raw IPs. */
export class ReportAbuseGuard {
  private readonly rateHits = new Map<string, number[]>();
  private readonly recentFingerprints = new Map<string, number>();
  private readonly rateWindowMs: number;
  private readonly maxPerWindow: number;
  private readonly duplicateWindowMs: number;

  constructor(
    rateWindowMs = 15 * 60 * 1000,
    maxPerWindow = 5,
    duplicateWindowMs = 30 * 60 * 1000,
  ) {
    this.rateWindowMs = rateWindowMs;
    this.maxPerWindow = maxPerWindow;
    this.duplicateWindowMs = duplicateWindowMs;
  }

  checkRateLimit(bucketKey: string, now = Date.now()): boolean {
    if (this.rateHits.size > 10000) {
      for (const [key, timestamps] of this.rateHits.entries()) {
        const fresh = timestamps.filter((ts) => now - ts < this.rateWindowMs);
        if (fresh.length === 0) {
          this.rateHits.delete(key);
        } else {
          this.rateHits.set(key, fresh);
        }
      }
      if (this.rateHits.size > 10000) {
        const oldestKey = this.rateHits.keys().next().value;
        if (oldestKey !== undefined) {
          this.rateHits.delete(oldestKey);
        }
      }
    }

    const hashedBucket = computeSaltedDigest(`rate:${bucketKey}`);
    const existing = (this.rateHits.get(hashedBucket) ?? []).filter(
      (ts) => now - ts < this.rateWindowMs,
    );
    if (existing.length >= this.maxPerWindow) {
      this.rateHits.set(hashedBucket, existing);
      return false;
    }
    existing.push(now);
    this.rateHits.set(hashedBucket, existing);
    return true;
  }

  isDuplicate(fingerprint: string, now = Date.now()): boolean {
    for (const [key, seenAt] of this.recentFingerprints.entries()) {
      if (now - seenAt >= this.duplicateWindowMs) {
        this.recentFingerprints.delete(key);
      }
    }
    const previous = this.recentFingerprints.get(fingerprint);
    if (previous !== undefined && now - previous < this.duplicateWindowMs) {
      return true;
    }
    this.recentFingerprints.set(fingerprint, now);
    return false;
  }
}

const sharedAbuseGuard = new ReportAbuseGuard();

/** Handles server-side anonymous report verification, abuse suppression, and secure persistence. */
export async function processAnonymousReportRequest(
  rawBody: unknown,
  callerBucketKey: string,
  guard: ReportAbuseGuard = sharedAbuseGuard,
): Promise<ReportSubmissionResponse> {
  if (!guard.checkRateLimit(callerBucketKey)) {
    return {
      status: 429,
      body: { ok: false, errorCode: 'rateLimited' },
    };
  }

  const validation = validateReportPayload(rawBody);
  if (!validation.ok) {
    return {
      status: validation.status,
      body: { ok: false, errorCode: validation.errorCode },
    };
  }

  const payload = validation.data;
  if (guard.isDuplicate(payload.contentFingerprint)) {
    return {
      status: 409,
      body: { ok: false, errorCode: 'duplicateReport' },
    };
  }

  const referenceCode = generateReferenceCode();
  const submittedAt = new Date().toISOString();

  const supabaseUrl =
    process.env.SUPABASE_URL?.trim() || process.env.VITE_SUPABASE_URL?.trim();
  const serviceRoleKey = process.env.SUPABASE_SERVICE_ROLE_KEY?.trim();

  if (!supabaseUrl || !serviceRoleKey) {
    const isProduction =
      process.env.NODE_ENV === 'production' || process.env.VERCEL === '1';
    if (isProduction) {
      return {
        status: 503,
        body: { ok: false, errorCode: 'serviceUnavailable' },
      };
    }

    // In local unconfigured preview mode, validate and emit reference ID without disk/browser retention.
    return {
      status: 201,
      body: {
        ok: true,
        referenceCode,
        category: payload.category,
        submittedAt,
        persisted: false,
      },
    };
  }

  const adminClient = createClient(supabaseUrl, serviceRoleKey, {
    auth: { persistSession: false, autoRefreshToken: false },
  });

  // Block identical duplicate content inside the database window across serverless workers.
  const cutoffIso = new Date(Date.now() - 30 * 60 * 1000).toISOString();
  const dupCheck = await adminClient
    .from('anonymous_reports')
    .select('id')
    .eq('submission_fingerprint', payload.contentFingerprint)
    .gte('created_at', cutoffIso)
    .limit(1);

  if (dupCheck.data && dupCheck.data.length > 0) {
    return {
      status: 409,
      body: { ok: false, errorCode: 'duplicateReport' },
    };
  }

  const { data: insertedReport, error: insertError } = await adminClient
    .from('anonymous_reports')
    .insert({
      reference_code: referenceCode,
      category_slug: payload.category,
      title: payload.title,
      description: payload.description,
      general_location: payload.generalLocation,
      incident_date: payload.incidentDate,
      optional_contact: payload.optionalContact,
      submission_fingerprint: payload.contentFingerprint,
      status: 'submitted',
    })
    .select('id')
    .single();

  if (insertError || !insertedReport) {
    return {
      status: 500,
      body: { ok: false, errorCode: 'storageError' },
    };
  }

  const reportId = String(insertedReport.id);

  const uploadedPaths: string[] = [];

  for (const attachment of payload.attachments) {
    const objectPath = `${payload.category}/${reportId}/${crypto.randomUUID()}-${attachment.safeFilename}`;
    const { error: uploadError } = await adminClient.storage
      .from('report-attachments')
      .upload(objectPath, attachment.bytes, {
        contentType: attachment.mimeType,
        upsert: false,
      });

    if (uploadError) {
      if (uploadedPaths.length > 0) {
        await adminClient.storage.from('report-attachments').remove(uploadedPaths);
      }
      await adminClient.from('anonymous_reports').delete().eq('id', reportId);
      return {
        status: 500,
        body: { ok: false, errorCode: 'attachmentUploadError' },
      };
    }

    uploadedPaths.push(objectPath);

    const { error: attachInsertError } = await adminClient.from('report_attachments').insert({
      report_id: reportId,
      storage_path: objectPath,
      original_filename: attachment.safeFilename,
      mime_type: attachment.mimeType,
      file_size_bytes: attachment.sizeBytes,
    });

    if (attachInsertError) {
      await adminClient.storage.from('report-attachments').remove(uploadedPaths);
      await adminClient.from('anonymous_reports').delete().eq('id', reportId);
      return {
        status: 500,
        body: { ok: false, errorCode: 'attachmentUploadError' },
      };
    }
  }

  await adminClient.from('report_assignment_history').insert({
    report_id: reportId,
    action_type: 'created',
    new_value: 'submitted',
    details: 'Anonymous report accepted by server endpoint',
  });

  return {
    status: 201,
    body: {
      ok: true,
      referenceCode,
      category: payload.category,
      submittedAt,
      persisted: true,
    },
  };
}
