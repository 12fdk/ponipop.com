import { getEntry } from "astro:content";
import type { Locale } from "./i18n";

/** The site copy of one locale (src/content/copy/<locale>.yaml). Fails the build if it is missing. */
export async function getCopy(locale: Locale) {
  const entry = await getEntry("copy", locale);
  if (!entry) throw new Error(`No copy for locale "${locale}": add src/content/copy/${locale}.yaml`);
  return entry.data;
}
