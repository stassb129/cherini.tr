export type Locale = 'tr' | 'en' | 'ru';

// Keep the Russian dictionary and rendering available for later reactivation.
export const SHOW_RUSSIAN = false;
export const visibleLocales: readonly Locale[] = SHOW_RUSSIAN ? ['tr', 'en', 'ru'] : ['tr', 'en'];

export function getVisibleLocale(saved: string | null): Locale {
  return visibleLocales.find(locale => locale === saved) ?? 'tr';
}
