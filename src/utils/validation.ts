/** Result shape returned by accessible form field validation helpers. */
export interface FieldValidationResult {
  valid: boolean;
  error?: string;
}

/** Validates that a text input contains meaningful non-whitespace content. */
export function validateRequired(value: string, minLength = 1): FieldValidationResult {
  const trimmed = value.trim();
  if (!trimmed) {
    return { valid: false, error: 'required' };
  }
  if (trimmed.length < minLength) {
    return { valid: false, error: 'tooShort' };
  }
  return { valid: true };
}

/** Validates an email address format using a conservative browser-safe pattern. */
export function validateEmail(value: string): FieldValidationResult {
  const trimmed = value.trim();
  if (!trimmed) {
    return { valid: false, error: 'required' };
  }
  const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  if (!emailPattern.test(trimmed)) {
    return { valid: false, error: 'invalidEmail' };
  }
  return { valid: true };
}

/** Enforces maximum character length on user-entered fields to prevent abuse. */
export function validateMaxLength(value: string, maxLength: number): FieldValidationResult {
  if (value.length > maxLength) {
    return { valid: false, error: 'tooLong' };
  }
  return { valid: true };
}

/** Allows only safe http, https, or root-relative URLs to mitigate script injection. */
export function sanitizeHref(raw: string): string {
  const trimmed = raw.trim();
  if (!trimmed) {
    return '#';
  }
  if (trimmed.startsWith('/') && !trimmed.startsWith('//')) {
    return trimmed;
  }
  try {
    const parsed = new URL(trimmed);
    if (parsed.protocol === 'https:' || parsed.protocol === 'http:') {
      return parsed.toString();
    }
    return '#';
  } catch {
    return '#';
  }
}
