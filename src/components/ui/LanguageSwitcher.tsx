import { Globe } from 'lucide-react';
import { useI18n } from '../../i18n/I18nContext';

/** Renders a single compact accessible control that toggles between English and Nepali. */
export function LanguageSwitcher() {
  const { locale, t, toggleLocale } = useI18n();
  const nextLabel =
    locale === 'en' ? t.meta.switchToNepali : t.meta.switchToEnglish;
  const ariaLabel =
    locale === 'en'
      ? `${t.meta.languageLabel}: ${t.meta.switchToNepali}`
      : `${t.meta.languageLabel}: ${t.meta.switchToEnglish}`;

  return (
    <button
      type="button"
      onClick={toggleLocale}
      aria-label={ariaLabel}
      lang={locale === 'en' ? 'ne' : 'en'}
      className="inline-flex min-h-[44px] items-center gap-1.5 sm:gap-2 rounded-[var(--radius-sm)] border border-civic-blue bg-surface px-3 sm:px-4 py-2 text-sm font-semibold text-civic-blue whitespace-nowrap shrink-0 hover:bg-civic-blue hover:text-ink-inverse transition-colors duration-150 cursor-pointer"
    >
      <Globe className="h-4 w-4 shrink-0" aria-hidden="true" />
      <span>{nextLabel}</span>
    </button>
  );
}
