import { findCategoryBySlug } from '../config/categories.ts';
import type { TranslationDictionary } from '../i18n/types.ts';
import type { Locale } from '../types/env.ts';

/** Fallback site origin used when generating canonical URLs outside a browser or configured VITE_APP_URL. */
export const DEFAULT_SITE_ORIGIN = 'https://nepal-social-awareness.vercel.app';

/** Default social preview illustration shipped locally for reliable crawler thumbnails. */
export const DEFAULT_OG_IMAGE_PATH = '/src/assets/images/nepal_hero_editorial_1798090198207.jpg';

/** Robots directive values enforced across public vs private/auth/unpublished routes. */
export type RobotsDirective = 'index, follow' | 'noindex, nofollow';

/** Route-level override provided by dynamic detail pages (articles, posters, campaigns, categories). */
export interface SeoOverride {
  title?: string;
  description?: string;
  canonicalPath?: string;
  robots?: RobotsDirective;
  ogType?: 'website' | 'article';
  imagePath?: string | null;
  imageAlt?: string;
  jsonLd?: Record<string, unknown> | Array<Record<string, unknown>>;
}

/** Fully resolved head metadata emitted synchronously into document.head. */
export interface ResolvedSeoMetadata {
  title: string;
  description: string;
  canonicalPath: string;
  canonicalUrl: string;
  robots: RobotsDirective;
  ogType: 'website' | 'article';
  ogLocale: string;
  ogSiteName: string;
  imageUrl: string;
  imageAlt: string;
  alternates: Array<{ hreflang: 'en' | 'ne' | 'x-default'; href: string }>;
  jsonLd: Array<Record<string, unknown>>;
}

const NOINDEX_EXACT_OR_PREFIXES: readonly string[] = [
  '/login',
  '/register',
  '/forgot-password',
  '/reset-password',
  '/verify-email',
  '/dashboard',
  '/profile',
  '/organization',
  '/creator',
  '/moderation',
  '/manage',
  '/admin',
  '/report/confirmation',
  '/status',
];

/** Normalizes any URL pathname by stripping trailing slashes while preserving '/'. */
export function normalizeSeoPath(pathname: string): string {
  const clean = pathname.split('?')[0].split('#')[0].trim();
  if (!clean || clean === '/') {
    return '/';
  }
  return clean.endsWith('/') ? clean.slice(0, -1) : clean;
}

/** Returns true when a route belongs to private dashboards, auth flows, or transactional receipts. */
export function isNoindexRoute(pathname: string): boolean {
  const normalized = normalizeSeoPath(pathname);
  return NOINDEX_EXACT_OR_PREFIXES.some(
    (prefix) => normalized === prefix || normalized.startsWith(`${prefix}/`),
  );
}

/** Resolves a root-relative path or HTTPS URL against the active site origin safely. */
export function toAbsoluteSiteUrl(pathOrUrl: string, siteOrigin: string): string {
  const cleanOrigin = siteOrigin.replace(/\/+$/, '');
  if (pathOrUrl.startsWith('https://') || pathOrUrl.startsWith('http://')) {
    return pathOrUrl;
  }
  const normalizedPath = pathOrUrl.startsWith('/') ? pathOrUrl : `/${pathOrUrl}`;
  return `${cleanOrigin}${normalizedPath}`;
}

/** Serializes JSON-LD safely by escaping HTML-significant characters to prevent script breakout. */
export function serializeJsonLd(payload: unknown): string {
  return JSON.stringify(payload)
    .replace(/</g, '\\u003c')
    .replace(/>/g, '\\u003e')
    .replace(/&/g, '\\u0026');
}

function buildStaticRouteCopy(
  pathname: string,
  t: TranslationDictionary,
): { title: string; description: string; known: boolean } {
  const siteName = t.meta.siteTitle;

  switch (pathname) {
    case '/':
      return {
        title: `${siteName} — ${t.nav.home}`,
        description: t.home.heroSubtitle,
        known: true,
      };
    case '/about':
      return {
        title: `${t.about.title} | ${siteName}`,
        description: t.about.lead,
        known: true,
      };
    case '/categories':
      return {
        title: `${t.categories.pageTitle} | ${siteName}`,
        description: t.categories.pageLead,
        known: true,
      };
    case '/articles':
      return {
        title: `${t.content.articlesTitle} | ${siteName}`,
        description: t.content.articlesLead,
        known: true,
      };
    case '/posters':
      return {
        title: `${t.content.postersTitle} | ${siteName}`,
        description: t.content.postersLead,
        known: true,
      };
    case '/campaigns':
      return {
        title: `${t.campaigns.pageTitle} | ${siteName}`,
        description: t.campaigns.pageLead,
        known: true,
      };
    case '/donate':
      return {
        title: `${t.donation.pageTitle} | ${siteName}`,
        description: t.donation.pageLead,
        known: true,
      };
    case '/impact':
      return {
        title: `${t.campaigns.impactDashboardTitle} | ${siteName}`,
        description: t.campaigns.impactDashboardLead,
        known: true,
      };
    case '/community':
    case '/discussions':
      return {
        title: `${t.community.pageTitle} | ${siteName}`,
        description: t.community.pageLead,
        known: true,
      };
    case '/report':
      return {
        title: `${t.reporting.pageTitle} | ${siteName}`,
        description: t.reporting.pageLead,
        known: true,
      };
    case '/report/confirmation':
      return {
        title: `${t.reporting.confirmationTitle} | ${siteName}`,
        description: t.reporting.confirmationLead,
        known: true,
      };
    case '/login':
      return {
        title: `${t.account.signInTitle} | ${siteName}`,
        description: t.account.signInLead,
        known: true,
      };
    case '/register':
      return {
        title: `${t.account.registerTitle} | ${siteName}`,
        description: t.account.registerLead,
        known: true,
      };
    case '/forgot-password':
      return {
        title: `${t.account.forgotTitle} | ${siteName}`,
        description: t.account.forgotLead,
        known: true,
      };
    case '/reset-password':
      return {
        title: `${t.account.resetTitle} | ${siteName}`,
        description: t.account.resetLead,
        known: true,
      };
    case '/verify-email':
      return {
        title: `${t.account.verifyTitle} | ${siteName}`,
        description: t.account.verifyLead,
        known: true,
      };
    case '/dashboard':
      return {
        title: `${t.account.dashboardTitle} | ${siteName}`,
        description: t.account.dashboardLead,
        known: true,
      };
    case '/profile':
      return {
        title: `${t.account.profileTitle} | ${siteName}`,
        description: t.account.profileLead,
        known: true,
      };
    case '/organization':
      return {
        title: `${t.account.orgTitle} | ${siteName}`,
        description: t.account.orgLead,
        known: true,
      };
    case '/creator':
    case '/admin/cms':
      return {
        title: `${t.admin.cmsTitle} | ${siteName}`,
        description: t.admin.cmsLead,
        known: true,
      };
    case '/moderation':
    case '/admin/moderation':
      return {
        title: `${t.community.moderationTitle} | ${siteName}`,
        description: t.community.moderationLead,
        known: true,
      };
    case '/manage/campaigns':
      return {
        title: `${t.campaigns.manageTitle} | ${siteName}`,
        description: t.campaigns.manageLead,
        known: true,
      };
    case '/admin':
      return {
        title: `${t.admin.overviewTitle} | ${siteName}`,
        description: t.admin.overviewLead,
        known: true,
      };
    case '/admin/users':
      return {
        title: `${t.account.adminUsersTitle} | ${siteName}`,
        description: t.account.adminUsersLead,
        known: true,
      };
    case '/admin/organizations':
    case '/admin/verifications':
      return {
        title: `${t.admin.orgsTitle} | ${siteName}`,
        description: t.admin.orgsLead,
        known: true,
      };
    case '/admin/reports':
      return {
        title: `${t.reporting.adminTitle} | ${siteName}`,
        description: t.reporting.adminLead,
        known: true,
      };
    case '/admin/audit-logs':
      return {
        title: `${t.admin.auditTitle} | ${siteName}`,
        description: t.admin.auditLead,
        known: true,
      };
    case '/admin/settings':
      return {
        title: `${t.admin.settingsTitle} | ${siteName}`,
        description: t.admin.settingsLead,
        known: true,
      };
    case '/contact':
      return {
        title: `${t.infoPages.contact.title} | ${siteName}`,
        description: t.infoPages.contact.lead,
        known: true,
      };
    case '/privacy':
      return {
        title: `${t.infoPages.privacy.title} | ${siteName}`,
        description: t.infoPages.privacy.lead,
        known: true,
      };
    case '/terms':
      return {
        title: `${t.infoPages.terms.title} | ${siteName}`,
        description: t.infoPages.terms.lead,
        known: true,
      };
    case '/accessibility':
      return {
        title: `${t.infoPages.accessibility.title} | ${siteName}`,
        description: t.infoPages.accessibility.lead,
        known: true,
      };
    case '/design-system':
      return {
        title: `${t.designSystem.title} | ${siteName}`,
        description: t.designSystem.lead,
        known: true,
      };
    case '/status':
      return {
        title: `${t.environment.title} | ${siteName}`,
        description: t.environment.lead,
        known: true,
      };
    default:
      break;
  }

  if (pathname.startsWith('/categories/')) {
    const slug = pathname.slice('/categories/'.length);
    const category = findCategoryBySlug(slug);
    if (category) {
      const catCopy = t.categories.items[category.id];
      return {
        title: `${catCopy.title} | ${siteName}`,
        description: catCopy.description,
        known: true,
      };
    }
    return {
      title: `${t.notFound.title} | ${siteName}`,
      description: t.notFound.body,
      known: false,
    };
  }

  if (pathname.startsWith('/articles/')) {
    return {
      title: `${t.content.articlesTitle} | ${siteName}`,
      description: t.content.articlesLead,
      known: true,
    };
  }

  if (pathname.startsWith('/posters/')) {
    return {
      title: `${t.content.postersTitle} | ${siteName}`,
      description: t.content.postersLead,
      known: true,
    };
  }

  if (pathname.startsWith('/campaigns/')) {
    return {
      title: `${t.campaigns.pageTitle} | ${siteName}`,
      description: t.campaigns.pageLead,
      known: true,
    };
  }

  if (pathname.startsWith('/community/') || pathname.startsWith('/discussions/')) {
    return {
      title: `${t.community.pageTitle} | ${siteName}`,
      description: t.community.pageLead,
      known: true,
    };
  }

  return {
    title: `${t.notFound.title} | ${siteName}`,
    description: t.notFound.body,
    known: false,
  };
}

/** Resolves complete SEO metadata, canonical/hreflang links, robots policy, and Schema.org JSON-LD for a route. */
export function resolveRouteSeo(params: {
  pathname: string;
  locale: Locale;
  t: TranslationDictionary;
  siteOrigin?: string;
  override?: SeoOverride | null;
}): ResolvedSeoMetadata {
  const normalizedPath = normalizeSeoPath(params.pathname);
  const origin = (params.siteOrigin?.trim() || DEFAULT_SITE_ORIGIN).replace(/\/+$/, '');
  const baseCopy = buildStaticRouteCopy(normalizedPath, params.t);
  const override = params.override;

  const isPrivateOrUnknown = isNoindexRoute(normalizedPath) || !baseCopy.known;
  const robots: RobotsDirective =
    override?.robots ?? (isPrivateOrUnknown ? 'noindex, nofollow' : 'index, follow');

  const canonicalPath = normalizeSeoPath(override?.canonicalPath ?? normalizedPath);
  const canonicalUrl = toAbsoluteSiteUrl(canonicalPath, origin);

  const title = (override?.title?.trim() || baseCopy.title).slice(0, 140);
  const description = (override?.description?.trim() || baseCopy.description).slice(0, 260);
  const ogType = override?.ogType ?? 'website';

  const rawImage =
    override?.imagePath &&
    (override.imagePath.startsWith('/') || override.imagePath.startsWith('https://'))
      ? override.imagePath
      : DEFAULT_OG_IMAGE_PATH;
  const imageUrl = toAbsoluteSiteUrl(rawImage, origin);
  const imageAlt = override?.imageAlt?.trim() || params.t.home.illustrationAlt;

  const alternates: ResolvedSeoMetadata['alternates'] = [
    { hreflang: 'en', href: canonicalUrl },
    { hreflang: 'ne', href: `${canonicalUrl}?lang=ne` },
    { hreflang: 'x-default', href: canonicalUrl },
  ];

  const baseOrganizationSchema: Record<string, unknown> = {
    '@context': 'https://schema.org',
    '@type': 'Organization',
    name: params.t.meta.siteTitle,
    url: origin,
    logo: toAbsoluteSiteUrl('/favicon.svg', origin),
  };

  const baseWebPageSchema: Record<string, unknown> = {
    '@context': 'https://schema.org',
    '@type': normalizedPath === '/' ? 'WebSite' : 'WebPage',
    name: title,
    description,
    url: canonicalUrl,
    inLanguage: params.locale === 'ne' ? 'ne-NP' : 'en-NP',
  };

  const customSchemas = override?.jsonLd
    ? Array.isArray(override.jsonLd)
      ? override.jsonLd
      : [override.jsonLd]
    : [];

  const jsonLd: Array<Record<string, unknown>> =
    robots === 'noindex, nofollow'
      ? []
      : normalizedPath === '/'
        ? [baseOrganizationSchema, baseWebPageSchema, ...customSchemas]
        : [baseWebPageSchema, ...customSchemas];

  return {
    title,
    description,
    canonicalPath,
    canonicalUrl,
    robots,
    ogType,
    ogLocale: params.locale === 'ne' ? 'ne_NP' : 'en_US',
    ogSiteName: params.t.meta.siteTitle,
    imageUrl,
    imageAlt,
    alternates,
    jsonLd,
  };
}
