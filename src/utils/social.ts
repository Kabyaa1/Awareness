/** Validated public social media link displayed in the footer when configured. */
export interface SocialLinkItem {
  id: 'facebook' | 'x' | 'youtube';
  label: string;
  href: string;
}

/** Validates an optional social URL strictly requiring HTTPS and non-empty host. */
function normalizeExternalHttpsUrl(raw: string | undefined): string | null {
  if (!raw) {
    return null;
  }
  const trimmed = raw.trim();
  if (!trimmed) {
    return null;
  }
  try {
    const parsed = new URL(trimmed);
    if (parsed.protocol !== 'https:' || !parsed.hostname.includes('.')) {
      return null;
    }
    return parsed.toString();
  } catch {
    return null;
  }
}

/** Collects only explicitly configured, valid HTTPS social links from an env map. */
export function resolveConfiguredSocialLinks(
  rawEnv: Record<string, string | undefined>,
): SocialLinkItem[] {
  const candidates: Array<{ id: SocialLinkItem['id']; label: string; value?: string }> = [
    { id: 'facebook', label: 'Facebook', value: rawEnv.VITE_SOCIAL_FACEBOOK_URL },
    { id: 'x', label: 'X', value: rawEnv.VITE_SOCIAL_X_URL },
    { id: 'youtube', label: 'YouTube', value: rawEnv.VITE_SOCIAL_YOUTUBE_URL },
  ];

  const links: SocialLinkItem[] = [];
  for (const item of candidates) {
    const safeUrl = normalizeExternalHttpsUrl(item.value);
    if (safeUrl) {
      links.push({ id: item.id, label: item.label, href: safeUrl });
    }
  }
  return links;
}

/** Resolves an optional contact email address if syntactically valid. */
export function resolveConfiguredContactEmail(
  rawEnv: Record<string, string | undefined>,
): string | null {
  const raw = rawEnv.VITE_CONTACT_EMAIL?.trim();
  if (!raw) {
    return null;
  }
  const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  return emailPattern.test(raw) ? raw : null;
}

/** Reads configured social links from Vite runtime public environment variables. */
export function getRuntimeSocialLinks(): SocialLinkItem[] {
  const viteMeta = (import.meta as unknown as { env?: Record<string, string | undefined> }).env ?? {};
  return resolveConfiguredSocialLinks(viteMeta);
}

/** Reads configured public contact email from Vite runtime environment variables. */
export function getRuntimeContactEmail(): string | null {
  const viteMeta = (import.meta as unknown as { env?: Record<string, string | undefined> }).env ?? {};
  return resolveConfiguredContactEmail(viteMeta);
}
