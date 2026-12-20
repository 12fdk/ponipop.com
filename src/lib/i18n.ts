import { url } from "./url";

/**
 * The site's languages. English is the default and has unprefixed URLs (/parents/);
 * every other locale lives under its code (/da/parents/). Adding one: docs/architecture.md §5.
 */
export const locales = ["en"] as const;
export type Locale = (typeof locales)[number];
export const defaultLocale: Locale = "en";

/** BCP 47 tag for <html lang> and JSON-LD inLanguage. */
export const localeTag: Record<Locale, string> = { en: "en" };

/** The site path of a page in a locale, without the base: localePath("da", "/parents/") → "/da/parents/". */
export function localePath(locale: Locale | string, path = "/"): string {
  const p = path.startsWith("/") ? path : `/${path}`;
  return locale === defaultLocale ? p : `/${locale}${p}`;
}

/** localePath plus the base path: the href to use in a link. */
export function localeUrl(locale: Locale, path = "/"): string {
  return url(localePath(locale, path));
}
