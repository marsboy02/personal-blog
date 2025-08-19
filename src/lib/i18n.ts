export const locales = ['en', 'ko', 'ja'] as const;
export type Locale = typeof locales[number];

export const defaultLocale: Locale = 'ko';

export function isValidLocale(locale: string): locale is Locale {
  return locales.includes(locale as Locale);
}

export function getLocaleFromPathname(pathname: string): Locale | null {
  const segments = pathname.split('/');
  const firstSegment = segments[1];
  
  if (isValidLocale(firstSegment)) {
    return firstSegment;
  }
  
  return null;
}

export function removeLocaleFromPathname(pathname: string): string {
  const locale = getLocaleFromPathname(pathname);
  if (locale) {
    return pathname.slice(`/${locale}`.length) || '/';
  }
  return pathname;
}