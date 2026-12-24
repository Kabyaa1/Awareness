import type {
  AdminAuditLogRecord,
  AdminAuditQueryParams,
  AdminOrganizationRecord,
  AdminUserQueryParams,
  CmsArticleFormInput,
  CmsPosterFormInput,
  CmsTagInput,
  PlatformSettingKey,
  TranslationCompletionSummary,
} from '../types/admin';
import type { UserProfileRecord } from '../types/auth';
import type { ArticleContentBlock, PaginatedResult } from '../types/content';
import { isValidImageSrc, paginateItems, stripHtmlTags } from './content.ts';

const SENSITIVE_AUDIT_KEYS = new Set([
  'password',
  'token',
  'secret',
  'apikey',
  'api_key',
  'servicerole',
  'service_role',
  'description',
  'narrative',
  'optionalcontact',
  'optional_contact',
  'incidentdescription',
  'incident_description',
  'attachment',
]);

export const PLATFORM_SETTING_KEYS: readonly PlatformSettingKey[] = [
  'allow_registrations',
  'allow_community_discussions',
  'require_discussion_moderation',
  'show_impact_estimated_reach',
  'maintenance_banner_enabled',
  'platform_notice_en',
  'platform_notice_ne',
];

/** Evaluates bilingual completion state for an article's English and Nepali drafts. */
export function evaluateArticleTranslationStatus(
  en: { title?: string; summary?: string; bodyText?: string; blockCount?: number } | null | undefined,
  ne: { title?: string; summary?: string; bodyText?: string; blockCount?: number } | null | undefined,
): TranslationCompletionSummary {
  const hasEn = Boolean(
    en &&
      en.title &&
      en.title.trim().length >= 3 &&
      en.summary &&
      en.summary.trim().length >= 10 &&
      ((en.bodyText && en.bodyText.trim().length >= 10) || (en.blockCount ?? 0) > 0),
  );
  const hasNe = Boolean(
    ne &&
      ne.title &&
      ne.title.trim().length >= 3 &&
      ne.summary &&
      ne.summary.trim().length >= 10 &&
      ((ne.bodyText && ne.bodyText.trim().length >= 10) || (ne.blockCount ?? 0) > 0),
  );

  if (hasEn && hasNe) {
    return { status: 'complete', hasEn: true, hasNe: true, completionPercent: 100 };
  }
  if (hasEn) {
    return { status: 'en_only', hasEn: true, hasNe: false, completionPercent: 50 };
  }
  if (hasNe) {
    return { status: 'ne_only', hasEn: false, hasNe: true, completionPercent: 50 };
  }
  return { status: 'incomplete', hasEn: false, hasNe: false, completionPercent: 0 };
}

/** Evaluates bilingual completion state for educational posters (EN/NE titles, descriptions, alt text). */
export function evaluatePosterTranslationStatus(input: {
  titleEn: string;
  titleNe: string;
  descriptionEn: string;
  descriptionNe: string;
  altTextEn: string;
  altTextNe: string;
}): TranslationCompletionSummary {
  const hasEn =
    input.titleEn.trim().length >= 3 &&
    input.descriptionEn.trim().length >= 10 &&
    input.altTextEn.trim().length >= 5;
  const hasNe =
    input.titleNe.trim().length >= 3 &&
    input.descriptionNe.trim().length >= 10 &&
    input.altTextNe.trim().length >= 5;

  if (hasEn && hasNe) {
    return { status: 'complete', hasEn: true, hasNe: true, completionPercent: 100 };
  }
  if (hasEn) {
    return { status: 'en_only', hasEn: true, hasNe: false, completionPercent: 50 };
  }
  if (hasNe) {
    return { status: 'ne_only', hasEn: false, hasNe: true, completionPercent: 50 };
  }
  return { status: 'incomplete', hasEn: false, hasNe: false, completionPercent: 0 };
}

/** Converts clean markdown-like plain text into safe declarative ArticleContentBlock structures without HTML. */
export function parseCmsBlocksText(rawText: string): ArticleContentBlock[] {
  const normalized = rawText.replace(/\r\n/g, '\n').trim();
  if (!normalized) {
    return [];
  }
  const paragraphs = normalized.split(/\n{2,}/);
  const blocks: ArticleContentBlock[] = [];

  for (const chunk of paragraphs) {
    const lines = chunk
      .split('\n')
      .map((line) => stripHtmlTags(line).trim())
      .filter(Boolean);
    if (lines.length === 0) {
      continue;
    }

    if (lines.length === 1 && lines[0].startsWith('### ')) {
      blocks.push({ type: 'heading', level: 3, text: lines[0].slice(4).trim() });
      continue;
    }
    if (lines.length === 1 && lines[0].startsWith('## ')) {
      blocks.push({ type: 'heading', level: 2, text: lines[0].slice(3).trim() });
      continue;
    }
    if (lines.every((line) => line.startsWith('> '))) {
      const text = lines.map((l) => l.slice(2).trim()).join(' ');
      blocks.push({ type: 'quote', text });
      continue;
    }
    if (lines.every((line) => /^[-*]\s+/.test(line))) {
      blocks.push({
        type: 'list',
        ordered: false,
        items: lines.map((line) => line.replace(/^[-*]\s+/, '').trim()),
      });
      continue;
    }
    if (lines.every((line) => /^\d+\.\s+/.test(line))) {
      blocks.push({
        type: 'list',
        ordered: true,
        items: lines.map((line) => line.replace(/^\d+\.\s+/, '').trim()),
      });
      continue;
    }
    const imgMatch = lines[0].match(/^!\[([^\]]*)\]\(([^)]+)\)$/);
    if (lines.length === 1 && imgMatch && isValidImageSrc(imgMatch[2])) {
      blocks.push({
        type: 'image',
        alt: imgMatch[1].trim() || 'Educational figure',
        src: imgMatch[2].trim(),
      });
      continue;
    }

    blocks.push({ type: 'paragraph', text: lines.join(' ') });
  }

  return blocks;
}

/** Serializes declarative ArticleContentBlock structures back into clean CMS plain-text blocks. */
export function serializeCmsBlocksToText(blocks: readonly ArticleContentBlock[]): string {
  return blocks
    .map((block) => {
      switch (block.type) {
        case 'heading':
          return `${block.level === 3 ? '###' : '##'} ${block.text}`;
        case 'paragraph':
          return block.text;
        case 'quote':
          return `> ${block.text}`;
        case 'list':
          return block.items
            .map((item, idx) => (block.ordered ? `${idx + 1}. ${item}` : `- ${item}`))
            .join('\n');
        case 'image':
          return `![${block.alt}](${block.src})`;
        default:
          return '';
      }
    })
    .filter(Boolean)
    .join('\n\n');
}

/** Validates bilingual CMS article input prior to saving drafts or publishing. */
export function validateCmsArticleInput(
  input: CmsArticleFormInput,
): Record<string, string> {
  const errors: Record<string, string> = {};
  const slug = input.slug.trim();
  if (!/^[a-z0-9-]{3,100}$/.test(slug)) {
    errors.slug = 'invalidSlug';
  }
  if (input.authorName.trim().length < 2) {
    errors.authorName = 'authorRequired';
  }
  if (input.coverImagePath.trim() && !isValidImageSrc(input.coverImagePath)) {
    errors.coverImagePath = 'invalidImage';
  }

  const hasEnAny =
    Boolean(input.titleEn.trim()) ||
    Boolean(input.summaryEn.trim()) ||
    Boolean(input.bodyEnText.trim());
  const hasNeAny =
    Boolean(input.titleNe.trim()) ||
    Boolean(input.summaryNe.trim()) ||
    Boolean(input.bodyNeText.trim());

  if (!hasEnAny && !hasNeAny) {
    errors.translations = 'translationRequired';
  }

  if (hasEnAny) {
    if (input.titleEn.trim().length < 3) {
      errors.titleEn = 'titleTooShort';
    }
    if (input.summaryEn.trim().length < 10) {
      errors.summaryEn = 'summaryTooShort';
    }
    if (parseCmsBlocksText(input.bodyEnText).length === 0) {
      errors.bodyEnText = 'bodyRequired';
    }
  }

  if (hasNeAny) {
    if (input.titleNe.trim().length < 3) {
      errors.titleNe = 'titleTooShort';
    }
    if (input.summaryNe.trim().length < 10) {
      errors.summaryNe = 'summaryTooShort';
    }
    if (parseCmsBlocksText(input.bodyNeText).length === 0) {
      errors.bodyNeText = 'bodyRequired';
    }
  }

  if (input.scheduledPublishAt.trim()) {
    const parsed = new Date(input.scheduledPublishAt);
    if (Number.isNaN(parsed.getTime())) {
      errors.scheduledPublishAt = 'invalidScheduleDate';
    }
  }

  return errors;
}

/** Validates bilingual educational poster metadata prior to saving or publishing. */
export function validateCmsPosterInput(
  input: CmsPosterFormInput,
): Record<string, string> {
  const errors: Record<string, string> = {};
  if (!/^[a-z0-9-]{3,100}$/.test(input.slug.trim())) {
    errors.slug = 'invalidSlug';
  }
  if (input.titleEn.trim().length < 3) {
    errors.titleEn = 'titleTooShort';
  }
  if (input.titleNe.trim().length < 3) {
    errors.titleNe = 'titleTooShort';
  }
  if (input.descriptionEn.trim().length < 10) {
    errors.descriptionEn = 'summaryTooShort';
  }
  if (input.descriptionNe.trim().length < 10) {
    errors.descriptionNe = 'summaryTooShort';
  }
  if (input.altTextEn.trim().length < 5) {
    errors.altTextEn = 'altTextRequired';
  }
  if (input.altTextNe.trim().length < 5) {
    errors.altTextNe = 'altTextRequired';
  }
  if (!isValidImageSrc(input.imagePath)) {
    errors.imagePath = 'invalidImage';
  }
  return errors;
}

/** Validates bilingual tag inputs before creating or updating taxonomy tags. */
export function validateCmsTagInput(input: CmsTagInput): Record<string, string> {
  const errors: Record<string, string> = {};
  if (!/^[a-z0-9-]{2,60}$/.test(input.slug.trim())) {
    errors.slug = 'invalidSlug';
  }
  if (input.labelEn.trim().length < 2) {
    errors.labelEn = 'required';
  }
  if (input.labelNe.trim().length < 2) {
    errors.labelNe = 'required';
  }
  return errors;
}

/** Validates non-secret platform settings before persistence by Super Admins. */
export function validatePlatformSettingValue(
  key: PlatformSettingKey,
  value: boolean | string,
): boolean {
  if (key === 'platform_notice_en' || key === 'platform_notice_ne') {
    return typeof value === 'string' && value.length <= 400;
  }
  return typeof value === 'boolean';
}

/** Recursively strips sensitive credentials, secrets, and private incident fields from audit payloads. */
export function sanitizeAuditMetadata(
  raw: Record<string, unknown> | null | undefined,
): Record<string, unknown> {
  if (!raw || typeof raw !== 'object' || Array.isArray(raw)) {
    return {};
  }
  const clean: Record<string, unknown> = {};
  for (const [key, value] of Object.entries(raw)) {
    if (SENSITIVE_AUDIT_KEYS.has(key.toLowerCase())) {
      continue;
    }
    if (value && typeof value === 'object' && !Array.isArray(value)) {
      clean[key] = sanitizeAuditMetadata(value as Record<string, unknown>);
    } else if (typeof value === 'string') {
      clean[key] = stripHtmlTags(value).slice(0, 300);
    } else if (
      typeof value === 'number' ||
      typeof value === 'boolean' ||
      value === null
    ) {
      clean[key] = value;
    }
  }
  return clean;
}

/** Filters and paginates managed user records cleanly for administrative tables. */
export function filterAndPaginateUsers(
  users: readonly UserProfileRecord[],
  params: AdminUserQueryParams,
  source: 'supabase' | 'preview' = 'supabase',
): PaginatedResult<UserProfileRecord> {
  const needle = params.search?.trim().toLowerCase() ?? '';
  const filtered = users.filter((u) => {
    if (params.roleFilter && u.role !== params.roleFilter) {
      return false;
    }
    if (params.statusFilter && u.accountStatus !== params.statusFilter) {
      return false;
    }
    if (needle) {
      const hay = `${u.displayName} ${u.id} ${u.role}`.toLowerCase();
      if (!hay.includes(needle)) {
        return false;
      }
    }
    return true;
  });
  return paginateItems(filtered, params.page ?? 1, params.pageSize ?? 10, source);
}

/** Filters and paginates immutable audit log records cleanly. */
export function filterAndPaginateAuditLogs(
  logs: readonly AdminAuditLogRecord[],
  params: AdminAuditQueryParams,
  source: 'supabase' | 'preview' = 'supabase',
): PaginatedResult<AdminAuditLogRecord> {
  const needle = params.search?.trim().toLowerCase() ?? '';
  const filtered = logs.filter((entry) => {
    if (params.actionFilter && entry.action !== params.actionFilter) {
      return false;
    }
    if (needle) {
      const hay = `${entry.actorName} ${entry.action} ${entry.targetTable} ${entry.targetId} ${entry.summary}`.toLowerCase();
      if (!hay.includes(needle)) {
        return false;
      }
    }
    return true;
  });
  return paginateItems(filtered, params.page ?? 1, params.pageSize ?? 12, source);
}

/** Filters organization records across verification and suspension states. */
export function filterAdminOrganizations(
  orgs: readonly AdminOrganizationRecord[],
  params: { search?: string; filter?: 'all' | 'pending' | 'approved' | 'rejected' | 'suspended' },
): AdminOrganizationRecord[] {
  const needle = params.search?.trim().toLowerCase() ?? '';
  return orgs.filter((org) => {
    if (params.filter === 'suspended' && !org.isSuspended) {
      return false;
    }
    if (params.filter === 'pending' && (org.isSuspended || (org.verificationStatus !== 'pending' && org.verificationStatus !== 'under_review'))) {
      return false;
    }
    if (params.filter === 'approved' && (org.isSuspended || org.verificationStatus !== 'approved')) {
      return false;
    }
    if (params.filter === 'rejected' && org.verificationStatus !== 'rejected') {
      return false;
    }
    if (needle) {
      const hay = `${org.name} ${org.registrationNumber} ${org.province} ${org.district} ${org.contactEmail}`.toLowerCase();
      if (!hay.includes(needle)) {
        return false;
      }
    }
    return true;
  });
}
