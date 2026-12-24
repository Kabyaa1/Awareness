import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
  type ReactNode,
} from 'react';
import { useLocation } from 'react-router-dom';
import { appEnv } from '../../config/env';
import { useI18n } from '../../i18n/I18nContext';
import {
  DEFAULT_SITE_ORIGIN,
  resolveRouteSeo,
  serializeJsonLd,
  type SeoOverride,
} from '../../utils/seo';

interface SeoContextValue {
  override: SeoOverride | null;
  setOverride: (next: SeoOverride | null) => void;
}

const SeoContext = createContext<SeoContextValue | null>(null);

function upsertMeta(attrName: 'name' | 'property', key: string, content: string): void {
  let el = document.head.querySelector(`meta[${attrName}="${key}"]`) as HTMLMetaElement | null;
  if (!el) {
    el = document.createElement('meta');
    el.setAttribute(attrName, key);
    document.head.appendChild(el);
  }
  if (el.getAttribute('content') !== content) {
    el.setAttribute('content', content);
  }
}

function upsertLink(rel: string, href: string, extra?: Record<string, string>): HTMLLinkElement {
  const selectorParts = [`link[rel="${rel}"]`];
  if (extra) {
    for (const [k, v] of Object.entries(extra)) {
      selectorParts.push(`[${k}="${v}"]`);
    }
  }
  let el = document.head.querySelector(selectorParts.join('')) as HTMLLinkElement | null;
  if (!el) {
    el = document.createElement('link');
    el.setAttribute('rel', rel);
    if (extra) {
      for (const [k, v] of Object.entries(extra)) {
        el.setAttribute(k, v);
      }
    }
    document.head.appendChild(el);
  }
  if (el.getAttribute('href') !== href) {
    el.setAttribute('href', href);
  }
  return el;
}

/** Provides route-level SEO overrides so dynamic detail pages can inject titles, descriptions, and JSON-LD. */
export function SeoProvider({ children }: { children: ReactNode }) {
  const [override, setOverrideState] = useState<SeoOverride | null>(null);
  const { pathname } = useLocation();

  useEffect(() => {
    setOverrideState(null);
  }, [pathname]);

  const setOverride = useCallback((next: SeoOverride | null) => {
    setOverrideState(next);
  }, []);

  const value = useMemo(() => ({ override, setOverride }), [override, setOverride]);
  return <SeoContext.Provider value={value}>{children}</SeoContext.Provider>;
}

/** Declaratively applies dynamic SEO metadata while a detail view is mounted. */
export function SeoOverrideHead(props: SeoOverride) {
  const ctx = useContext(SeoContext);
  const serialized = JSON.stringify(props);

  useEffect(() => {
    if (!ctx) return;
    ctx.setOverride(props);
    return () => {
      ctx.setOverride(null);
    };
  }, [ctx, serialized]);

  return null;
}

/** Synchronizes document title, canonical URL, hreflang links, Open Graph, Twitter, and JSON-LD on navigation or locale change. */
export function SeoManager() {
  const { pathname } = useLocation();
  const { locale, t } = useI18n();
  const ctx = useContext(SeoContext);

  useEffect(() => {
    const origin =
      appEnv.config.appUrl ??
      (typeof window !== 'undefined' && window.location?.origin
        ? window.location.origin
        : DEFAULT_SITE_ORIGIN);

    const seo = resolveRouteSeo({
      pathname,
      locale,
      t,
      siteOrigin: origin,
      override: ctx?.override,
    });

    document.title = seo.title;
    upsertMeta('name', 'description', seo.description);
    upsertMeta('name', 'robots', seo.robots);

    upsertLink('canonical', seo.canonicalUrl);
    for (const alt of seo.alternates) {
      upsertLink('alternate', alt.href, { hreflang: alt.hreflang });
    }

    upsertMeta('property', 'og:title', seo.title);
    upsertMeta('property', 'og:description', seo.description);
    upsertMeta('property', 'og:type', seo.ogType);
    upsertMeta('property', 'og:url', seo.canonicalUrl);
    upsertMeta('property', 'og:locale', seo.ogLocale);
    upsertMeta('property', 'og:site_name', seo.ogSiteName);
    upsertMeta('property', 'og:image', seo.imageUrl);
    upsertMeta('property', 'og:image:alt', seo.imageAlt);

    upsertMeta('name', 'twitter:card', 'summary_large_image');
    upsertMeta('name', 'twitter:title', seo.title);
    upsertMeta('name', 'twitter:description', seo.description);
    upsertMeta('name', 'twitter:image', seo.imageUrl);

    const existingScripts = document.head.querySelectorAll('script[data-seo-jsonld="true"]');
    existingScripts.forEach((node) => node.remove());

    for (const schema of seo.jsonLd) {
      const script = document.createElement('script');
      script.type = 'application/ld+json';
      script.setAttribute('data-seo-jsonld', 'true');
      script.textContent = serializeJsonLd(schema);
      document.head.appendChild(script);
    }
  }, [pathname, locale, t, ctx?.override]);

  return null;
}
