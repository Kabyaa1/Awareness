import type { Locale } from '../types/env.ts';

/** Standard predefined NPR contribution presets offered on the campaign donation page. */
export const DONATION_PRESETS_NPR: readonly number[] = [250, 500, 1000, 2500, 5000];

/** Minimum whole-NPR donation amount allowed by validation. */
export const MIN_DONATION_NPR = 50;

/** Maximum whole-NPR donation amount allowed by validation. */
export const MAX_DONATION_NPR = 1_000_000;

export type DonationValidationErrorCode =
  | 'campaignRequired'
  | 'amountRequired'
  | 'invalidNumber'
  | 'wholeNprRequired'
  | 'belowMinimum'
  | 'aboveMaximum'
  | 'noteTooLong';

export interface DonationReceipt {
  referenceId: string;
  campaignSlug: string;
  campaignTitles: { en: string; ne: string };
  categorySlug: string;
  organizationName: string;
  amountNpr: number;
  supporterNote: string;
  createdAtIso: string;
}

/** Validates an NPR amount string or number as a realistic whole-NPR donation value. */
export function validateDonationAmount(rawValue: string | number): {
  valid: boolean;
  amountNpr: number | null;
  errorCode?: DonationValidationErrorCode;
} {
  const normalized =
    typeof rawValue === 'number'
      ? String(rawValue)
      : rawValue.replace(/,/g, '').trim();

  if (!normalized) {
    return { valid: false, amountNpr: null, errorCode: 'amountRequired' };
  }

  if (!/^\d+(\.\d+)?$/.test(normalized)) {
    return { valid: false, amountNpr: null, errorCode: 'invalidNumber' };
  }

  const parsed = Number(normalized);
  if (!Number.isFinite(parsed)) {
    return { valid: false, amountNpr: null, errorCode: 'invalidNumber' };
  }

  if (!Number.isInteger(parsed)) {
    return { valid: false, amountNpr: null, errorCode: 'wholeNprRequired' };
  }

  if (parsed < MIN_DONATION_NPR) {
    return { valid: false, amountNpr: null, errorCode: 'belowMinimum' };
  }

  if (parsed > MAX_DONATION_NPR) {
    return { valid: false, amountNpr: null, errorCode: 'aboveMaximum' };
  }

  return { valid: true, amountNpr: parsed };
}

/** Validates the full donation selection input. */
export function validateDonationInput(params: {
  campaignSlug: string;
  amountRaw: string | number;
  supporterNote?: string;
}): {
  valid: boolean;
  amountNpr: number | null;
  fieldErrors: Partial<Record<'campaign' | 'amount' | 'supporterNote', DonationValidationErrorCode>>;
} {
  const fieldErrors: Partial<
    Record<'campaign' | 'amount' | 'supporterNote', DonationValidationErrorCode>
  > = {};

  if (!params.campaignSlug.trim()) {
    fieldErrors.campaign = 'campaignRequired';
  }

  const amountCheck = validateDonationAmount(params.amountRaw);
  if (!amountCheck.valid && amountCheck.errorCode) {
    fieldErrors.amount = amountCheck.errorCode;
  }

  const note = params.supporterNote?.trim() ?? '';
  if (note.length > 240) {
    fieldErrors.supporterNote = 'noteTooLong';
  }

  return {
    valid: Object.keys(fieldErrors).length === 0 && amountCheck.amountNpr !== null,
    amountNpr: amountCheck.amountNpr,
    fieldErrors,
  };
}

/** Formats NPR amounts cleanly in tabular English (`NPR 1,000`) or Nepali (`रु १,०००`). */
export function formatNprAmount(amountNpr: number, locale: Locale): string {
  const formattedNumber = new Intl.NumberFormat(locale === 'ne' ? 'ne-NP' : 'en-NP', {
    maximumFractionDigits: 0,
  }).format(Math.round(amountNpr));
  return locale === 'ne' ? `रु ${formattedNumber}` : `NPR ${formattedNumber}`;
}

/** Generates a unique contribution receipt reference ID prefixed with NSAP-DON-. */
export function generateDonationReference(): string {
  const alphabet = 'ABCDEFGHJKLMNPQRSTUVWXYZ23456789';
  const bytes = new Uint8Array(8);
  if (typeof globalThis.crypto !== 'undefined' && globalThis.crypto.getRandomValues) {
    globalThis.crypto.getRandomValues(bytes);
  } else {
    for (let i = 0; i < bytes.length; i += 1) {
      bytes[i] = Math.floor(Math.random() * 256);
    }
  }
  let token = '';
  for (let i = 0; i < bytes.length; i += 1) {
    token += alphabet[bytes[i] % alphabet.length];
  }
  return `NSAP-DON-${token.slice(0, 4)}-${token.slice(4, 8)}`;
}

/** Builds a campaign donation confirmation receipt. */
export function buildDonationReceipt(params: {
  campaignSlug: string;
  campaignTitles: { en: string; ne: string };
  categorySlug: string;
  organizationName: string;
  amountNpr: number;
  supporterNote?: string;
}): DonationReceipt {
  return {
    referenceId: generateDonationReference(),
    campaignSlug: params.campaignSlug,
    campaignTitles: params.campaignTitles,
    categorySlug: params.categorySlug,
    organizationName: params.organizationName,
    amountNpr: Math.round(params.amountNpr),
    supporterNote: params.supporterNote?.trim() ?? '',
    createdAtIso: new Date().toISOString(),
  };
}
