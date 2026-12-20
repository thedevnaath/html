export const LOCALES = ['en', 'es', 'ja', 'fr', 'de', 'pt', 'ko', 'it'] as const;
export type Locale = (typeof LOCALES)[number];

export const DEFAULT_LOCALE: Locale = 'en';

export const NON_DEFAULT_LOCALES = LOCALES.filter((l): l is Exclude<Locale, 'en'> => l !== 'en');

export interface LocaleMeta {
  code: Locale;
  shortCode: string;
  nativeName: string;
  englishName: string;
  htmlLang: string;
  hreflang: string;
  ogLocale: string;
  dir: 'ltr';
}

export const LOCALE_META: Record<Locale, LocaleMeta> = {
  en: {
    code: 'en',
    shortCode: 'EN',
    nativeName: 'English',
    englishName: 'English',
    htmlLang: 'en',
    hreflang: 'en',
    ogLocale: 'en_US',
    dir: 'ltr',
  },
  es: {
    code: 'es',
    shortCode: 'ES',
    nativeName: 'Español',
    englishName: 'Spanish',
    htmlLang: 'es',
    hreflang: 'es',
    ogLocale: 'es_ES',
    dir: 'ltr',
  },
  ja: {
    code: 'ja',
    shortCode: 'JA',
    nativeName: '日本語',
    englishName: 'Japanese',
    htmlLang: 'ja',
    hreflang: 'ja',
    ogLocale: 'ja_JP',
    dir: 'ltr',
  },
  fr: {
    code: 'fr',
    shortCode: 'FR',
    nativeName: 'Français',
    englishName: 'French',
    htmlLang: 'fr',
    hreflang: 'fr',
    ogLocale: 'fr_FR',
    dir: 'ltr',
  },
  de: {
    code: 'de',
    shortCode: 'DE',
    nativeName: 'Deutsch',
    englishName: 'German',
    htmlLang: 'de',
    hreflang: 'de',
    ogLocale: 'de_DE',
    dir: 'ltr',
  },
  pt: {
    code: 'pt',
    shortCode: 'PT',
    nativeName: 'Português',
    englishName: 'Portuguese',
    htmlLang: 'pt',
    hreflang: 'pt',
    ogLocale: 'pt_BR',
    dir: 'ltr',
  },
  ko: {
    code: 'ko',
    shortCode: 'KO',
    nativeName: '한국어',
    englishName: 'Korean',
    htmlLang: 'ko',
    hreflang: 'ko',
    ogLocale: 'ko_KR',
    dir: 'ltr',
  },
  it: {
    code: 'it',
    shortCode: 'IT',
    nativeName: 'Italiano',
    englishName: 'Italian',
    htmlLang: 'it',
    hreflang: 'it',
    ogLocale: 'it_IT',
    dir: 'ltr',
  },
};

export function isValidLocale(value: string | undefined | null): value is Locale {
  return Boolean(value && (LOCALES as readonly string[]).includes(value));
}

export function getLocaleFromPathname(pathname: string): Locale {
  const seg = pathname.split('/').filter(Boolean)[0];
  return isValidLocale(seg) ? seg : DEFAULT_LOCALE;
}

export function stripLocalePrefix(pathname: string): string {
  const parts = pathname.split('/').filter(Boolean);
  if (parts.length > 0 && isValidLocale(parts[0]) && parts[0] !== DEFAULT_LOCALE) {
    parts.shift();
  }
  const joined = parts.join('/');
  return joined ? `/${joined}/` : '/';
}

export function localizePath(pathname: string, locale: Locale): string {
  // Preserve hash fragments when localizing links like '/#tools'
  const hashIdx = pathname.indexOf('#');
  const hash = hashIdx >= 0 ? pathname.slice(hashIdx) : '';
  const rawPath = hashIdx >= 0 ? pathname.slice(0, hashIdx) : pathname;
  const basePath = stripLocalePrefix(rawPath || '/');
  if (locale === DEFAULT_LOCALE) {
    return `${basePath}${hash}`;
  }
  const prefix = `/${locale}`;
  return `${basePath === '/' ? `${prefix}/` : `${prefix}${basePath}`}${hash}`;
}

export function getAlternateHreflangLinks(
  pathname: string,
  siteUrlBase: string,
): Array<{ hreflang: string; href: string }> {
  const base = siteUrlBase.replace(/\/+$/, '');
  const unlocalized = stripLocalePrefix(pathname);
  const links = LOCALES.map((loc) => ({
    hreflang: LOCALE_META[loc].hreflang,
    href: `${base}${localizePath(unlocalized, loc)}`,
  }));
  // x-default points to the default English fallback URL for unmatched languages
  links.push({
    hreflang: 'x-default',
    href: `${base}${localizePath(unlocalized, DEFAULT_LOCALE)}`,
  });
  return links;
}

