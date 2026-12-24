import { useEffect, useState, type ReactNode } from 'react';
import { Link, NavLink, useNavigate } from 'react-router-dom';
import { ExternalLink, Info, Menu, X } from 'lucide-react';
import { useAuth } from '../context/AuthContext';
import { useI18n } from '../i18n/I18nContext';
import {
  DEFAULT_PUBLIC_PLATFORM_SETTINGS,
  fetchPublicPlatformSettings,
} from '../services/adminService';
import type { PublicPlatformSettings } from '../types/admin';
import { getRuntimeSocialLinks } from '../utils/social';
import { getButtonClasses } from '../components/ui/Button';
import { LanguageSwitcher } from '../components/ui/LanguageSwitcher';
import { NepalMark } from '../components/ui/NepalMark';

/** Shared responsive portal shell providing utility bar, navigation, landmarks, and civic footer. */
export function MainLayout({ children }: { children: ReactNode }) {
  const { locale, t } = useI18n();
  const { isAuthenticated, signOut } = useAuth();
  const navigate = useNavigate();
  const [menuOpen, setMenuOpen] = useState(false);
  const [publicSettings, setPublicSettings] = useState<PublicPlatformSettings>(
    DEFAULT_PUBLIC_PLATFORM_SETTINGS,
  );
  const socialLinks = getRuntimeSocialLinks();

  useEffect(() => {
    let active = true;
    void fetchPublicPlatformSettings().then((settings) => {
      if (active) {
        setPublicSettings(settings);
      }
    });
    return () => {
      active = false;
    };
  }, []);

  const noticeText =
    locale === 'ne'
      ? publicSettings.platformNoticeNe.trim() || publicSettings.platformNoticeEn.trim()
      : publicSettings.platformNoticeEn.trim() || publicSettings.platformNoticeNe.trim();
  const showPublicNotice = publicSettings.maintenanceBannerEnabled && noticeText.length > 0;

  const closeMenu = () => setMenuOpen(false);
  const handleSignOut = async () => {
    closeMenu();
    await signOut();
    navigate('/', { replace: true });
  };

  return (
    <div className="flex min-h-screen flex-col bg-canvas text-ink-primary">
      <a href="#main-content" className="skip-link">
        {t.meta.skipToContent}
      </a>

      {/* Solid flat crimson civic stripe framing the top of the portal. */}
      <div className="h-1 w-full bg-crimson" aria-hidden="true" />

      {/* Desktop utility bar keeping secondary links calm and separated from main navigation. */}
      <div className="hidden lg:block border-b border-border-subtle bg-surface-muted">
        <div className="portal-container flex h-10 items-center justify-between gap-6 text-xs text-ink-secondary">
          <p className="font-medium whitespace-nowrap">
            {t.meta.portalUtilityLabel}
          </p>
          <div className="flex items-center gap-5">
            <Link
              to="/about"
              className="whitespace-nowrap hover:text-crimson transition-colors duration-150"
            >
              {t.nav.about}
            </Link>
            <Link
              to="/design-system"
              className="whitespace-nowrap hover:text-crimson transition-colors duration-150"
            >
              {t.nav.designSystem}
            </Link>
            <Link
              to="/status"
              className="whitespace-nowrap hover:text-crimson transition-colors duration-150"
            >
              {t.nav.environment}
            </Link>
            <span className="h-3.5 w-px bg-border-default" aria-hidden="true" />
            {isAuthenticated ? (
              <div className="flex items-center gap-4">
                <Link
                  to="/dashboard"
                  className="font-semibold text-civic-blue whitespace-nowrap hover:text-crimson transition-colors duration-150"
                >
                  {t.account.dashboardNavLabel}
                </Link>
                <Link
                  to="/profile"
                  className="whitespace-nowrap hover:text-crimson transition-colors duration-150"
                >
                  {t.account.profileNavLabel}
                </Link>
                <button
                  type="button"
                  onClick={handleSignOut}
                  className="cursor-pointer font-medium text-ink-secondary whitespace-nowrap hover:text-crimson transition-colors duration-150"
                >
                  {t.account.signOut}
                </button>
              </div>
            ) : (
              <Link
                to="/login"
                className="font-semibold text-civic-blue whitespace-nowrap hover:text-crimson transition-colors duration-150"
              >
                {t.nav.loginRegister}
              </Link>
            )}
          </div>
        </div>
      </div>

      {/* Sticky single-row primary navigation bar respecting mobile sticky-height limits. */}
      <header className="sticky top-0 z-[var(--z-sticky)] border-b border-border-subtle bg-surface">
        <div className="portal-container flex h-[var(--layout-header-height)] items-center justify-between gap-3 lg:gap-6">
          <Link
            to="/"
            onClick={closeMenu}
            className="inline-flex min-h-[44px] items-center gap-2 sm:gap-2.5 font-display text-[0.95rem] sm:text-lg font-bold tracking-tight text-ink-primary whitespace-nowrap shrink-0"
          >
            <NepalMark className="h-6 w-6 sm:h-7 sm:w-7" />
            <span>{t.meta.siteShortTitle}</span>
          </Link>

          <nav
            aria-label="Primary"
            className="hidden lg:flex items-center gap-5"
          >
            <NavLink to="/" end className="portal-nav-link">
              {t.nav.home}
            </NavLink>
            <NavLink to="/categories" className="portal-nav-link">
              {t.nav.categories}
            </NavLink>
            <NavLink to="/articles" className="portal-nav-link">
              {t.nav.articles}
            </NavLink>
            <NavLink to="/posters" className="portal-nav-link">
              {t.nav.posters}
            </NavLink>
            <NavLink to="/campaigns" className="portal-nav-link">
              {t.nav.campaigns}
            </NavLink>
            <NavLink to="/community" className="portal-nav-link">
              {t.nav.community}
            </NavLink>
            <NavLink to="/donate" className="portal-nav-link">
              {t.nav.donate}
            </NavLink>
          </nav>

          <div className="flex items-center gap-2.5 shrink-0">
            <LanguageSwitcher />
            <div className="hidden lg:block">
              <Link
                to="/report"
                className={getButtonClasses('primary', 'md')}
              >
                {locale === 'ne' ? t.nav.reportIssue : 'Report an complain'}
              </Link>
            </div>
            <button
              type="button"
              onClick={() => setMenuOpen((prev) => !prev)}
              aria-expanded={menuOpen}
              aria-controls="mobile-nav-drawer"
              aria-label={menuOpen ? t.meta.menuClose : t.meta.menuOpen}
              className="inline-flex lg:hidden h-11 w-11 items-center justify-center rounded-[var(--radius-sm)] border border-border-default bg-surface text-ink-primary hover:bg-surface-muted cursor-pointer transition-colors duration-150"
            >
              {menuOpen ? (
                <X className="h-5 w-5" aria-hidden="true" />
              ) : (
                <Menu className="h-5 w-5" aria-hidden="true" />
              )}
            </button>
          </div>
        </div>

        {/* Full-access mobile navigation drawer exposing every portal link with 44px targets. */}
        {menuOpen ? (
          <nav
            id="mobile-nav-drawer"
            aria-label="Mobile"
            className="lg:hidden border-t border-border-subtle bg-surface max-h-[calc(100vh-5rem)] overflow-y-auto"
          >
            <div className="portal-container flex flex-col py-3">
              {[
                { to: '/', label: t.nav.home, end: true },
                { to: '/about', label: t.nav.about },
                { to: '/categories', label: t.nav.categories },
                { to: '/articles', label: t.nav.articles },
                { to: '/posters', label: t.nav.posters },
                { to: '/campaigns', label: t.nav.campaigns },
                { to: '/community', label: t.nav.community },
                { to: '/donate', label: t.nav.donate },
                { to: '/design-system', label: t.nav.designSystem },
                { to: '/status', label: t.nav.environment },
              ].map((link) => (
                <NavLink
                  key={link.to}
                  to={link.to}
                  end={link.end}
                  onClick={closeMenu}
                  className="flex min-h-[44px] items-center border-b border-border-subtle text-sm font-medium text-ink-primary hover:text-crimson"
                >
                  {link.label}
                </NavLink>
              ))}
              <div className="flex flex-col gap-2.5 pt-4 pb-2">
                <Link
                  to="/report"
                  onClick={closeMenu}
                  className={getButtonClasses('primary', 'md', true)}
                >
                  {t.nav.reportIssue}
                </Link>
                {isAuthenticated ? (
                  <>
                    <Link
                      to="/dashboard"
                      onClick={closeMenu}
                      className={getButtonClasses('secondary', 'md', true)}
                    >
                      {t.account.dashboardNavLabel}
                    </Link>
                    <button
                      type="button"
                      onClick={handleSignOut}
                      className={getButtonClasses('ghost', 'md', true)}
                    >
                      {t.account.signOut}
                    </button>
                  </>
                ) : (
                  <Link
                    to="/login"
                    onClick={closeMenu}
                    className={getButtonClasses('secondary', 'md', true)}
                  >
                    {t.nav.loginRegister}
                  </Link>
                )}
              </div>
            </div>
          </nav>
        ) : null}
      </header>

      {showPublicNotice ? (
        <div
          role="status"
          className="border-b border-warning-border bg-warning-soft py-2.5 text-sm text-ink-primary"
        >
          <div className="portal-container flex items-start gap-2.5">
            <Info className="mt-0.5 h-4 w-4 shrink-0 text-warning" aria-hidden="true" />
            <p className="font-medium">{noticeText}</p>
          </div>
        </div>
      ) : null}

      <main id="main-content" tabIndex={-1} className="flex-1 focus:outline-none">
        {children}
      </main>

      {/* Civic portal footer with structured links and conditional configured social channels. */}
      <footer className="border-t border-border-default bg-surface">
        <div className="portal-container py-12">
          <div className="grid grid-cols-1 gap-8 sm:grid-cols-2 lg:grid-cols-12">
            <div className="sm:col-span-2 lg:col-span-5">
              <div className="flex items-center gap-2.5">
                <NepalMark className="h-6 w-6" />
                <span className="font-display text-base font-bold text-ink-primary">
                  {t.meta.siteTitle}
                </span>
              </div>
              <p className="mt-3 max-w-md text-sm leading-relaxed text-ink-secondary">
                {t.meta.footerNote}
              </p>
              {socialLinks.length > 0 ? (
                <div className="mt-5">
                  <h2 className="font-sans text-xs font-semibold text-ink-muted">
                    {t.nav.socialHeading}
                  </h2>
                  <ul className="mt-2 flex flex-wrap gap-4">
                    {socialLinks.map((social) => (
                      <li key={social.id}>
                        <a
                          href={social.href}
                          target="_blank"
                          rel="noopener noreferrer"
                          aria-label={`${social.label} ${t.meta.externalLinkHint}`}
                          className="inline-flex min-h-[44px] sm:min-h-[36px] items-center gap-1.5 text-sm font-medium text-civic-blue hover:text-crimson transition-colors duration-150"
                        >
                          <span>{social.label}</span>
                          <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
                        </a>
                      </li>
                    ))}
                  </ul>
                </div>
              ) : null}
            </div>

            <div className="lg:col-span-2">
              <h2 className="font-sans text-xs font-semibold text-ink-muted">
                {t.nav.platformHeading}
              </h2>
              <ul className="mt-3 flex flex-col gap-0.5">
                <li>
                  <Link
                    to="/about"
                    className="inline-flex min-h-[44px] sm:min-h-[36px] items-center text-sm text-ink-secondary hover:text-crimson transition-colors duration-150"
                  >
                    {t.nav.about}
                  </Link>
                </li>
                <li>
                  <Link
                    to="/contact"
                    className="inline-flex min-h-[44px] sm:min-h-[36px] items-center text-sm text-ink-secondary hover:text-crimson transition-colors duration-150"
                  >
                    {t.nav.contact}
                  </Link>
                </li>
                <li>
                  <Link
                    to="/login"
                    className="inline-flex min-h-[44px] sm:min-h-[36px] items-center text-sm text-ink-secondary hover:text-crimson transition-colors duration-150"
                  >
                    {t.nav.loginRegister}
                  </Link>
                </li>
              </ul>
            </div>

            <div className="lg:col-span-3">
              <h2 className="font-sans text-xs font-semibold text-ink-muted">
                {t.nav.resourcesHeading}
              </h2>
              <ul className="mt-3 flex flex-col gap-0.5">
                <li>
                  <Link
                    to="/categories"
                    className="inline-flex min-h-[44px] sm:min-h-[36px] items-center text-sm text-ink-secondary hover:text-crimson transition-colors duration-150"
                  >
                    {t.nav.categories}
                  </Link>
                </li>
                <li>
                  <Link
                    to="/articles"
                    className="inline-flex min-h-[44px] sm:min-h-[36px] items-center text-sm text-ink-secondary hover:text-crimson transition-colors duration-150"
                  >
                    {t.nav.articles}
                  </Link>
                </li>
                <li>
                  <Link
                    to="/posters"
                    className="inline-flex min-h-[44px] sm:min-h-[36px] items-center text-sm text-ink-secondary hover:text-crimson transition-colors duration-150"
                  >
                    {t.nav.posters}
                  </Link>
                </li>
                <li>
                  <Link
                    to="/campaigns"
                    className="inline-flex min-h-[44px] sm:min-h-[36px] items-center text-sm text-ink-secondary hover:text-crimson transition-colors duration-150"
                  >
                    {t.nav.campaigns}
                  </Link>
                </li>
                <li>
                  <Link
                    to="/impact"
                    className="inline-flex min-h-[44px] sm:min-h-[36px] items-center text-sm text-ink-secondary hover:text-crimson transition-colors duration-150"
                  >
                    {t.campaigns.openImpactDashboard}
                  </Link>
                </li>
                <li>
                  <Link
                    to="/donate"
                    className="inline-flex min-h-[44px] sm:min-h-[36px] items-center text-sm text-ink-secondary hover:text-crimson transition-colors duration-150"
                  >
                    {t.nav.donate}
                  </Link>
                </li>
                <li>
                  <Link
                    to="/community"
                    className="inline-flex min-h-[44px] sm:min-h-[36px] items-center text-sm text-ink-secondary hover:text-crimson transition-colors duration-150"
                  >
                    {t.nav.community}
                  </Link>
                </li>
              </ul>
            </div>

            <div className="lg:col-span-2">
              <h2 className="font-sans text-xs font-semibold text-ink-muted">
                {t.nav.legalHeading}
              </h2>
              <ul className="mt-3 flex flex-col gap-0.5">
                <li>
                  <Link
                    to="/privacy"
                    className="inline-flex min-h-[44px] sm:min-h-[36px] items-center text-sm text-ink-secondary hover:text-crimson transition-colors duration-150"
                  >
                    {t.nav.privacy}
                  </Link>
                </li>
                <li>
                  <Link
                    to="/terms"
                    className="inline-flex min-h-[44px] sm:min-h-[36px] items-center text-sm text-ink-secondary hover:text-crimson transition-colors duration-150"
                  >
                    {t.nav.terms}
                  </Link>
                </li>
                <li>
                  <Link
                    to="/accessibility"
                    className="inline-flex min-h-[44px] sm:min-h-[36px] items-center text-sm text-ink-secondary hover:text-crimson transition-colors duration-150"
                  >
                    {t.nav.accessibility}
                  </Link>
                </li>
              </ul>
            </div>
          </div>

          <div className="mt-10 flex flex-col gap-2 border-t border-border-subtle pt-6 text-xs text-ink-muted sm:flex-row sm:items-center sm:justify-between">
            <p>
              © {new Date().getFullYear()} {t.meta.copyright}
            </p>
            <p>{t.meta.civicDisclaimer}</p>
          </div>
        </div>
      </footer>
    </div>
  );
}
