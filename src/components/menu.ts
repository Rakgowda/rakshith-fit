import { localeHref, type Content, type Locale } from "@/content/i18n";
import { sitePath } from "@/app/seo";

/** Menu links in a language, without "Results" while there are no client stories. */
export function menuFor(c: Content, lang: Locale) {
  return c.nav
    .filter((item) => item.href !== "/#results" || c.testimonials.length > 0)
    .map((item) => ({ label: item.label, href: localeHref(lang, item.href) }));
}

/**
 * A page's full address in another language, for the language links. They
 * are plain links (each language has its own root layout, so switching
 * reloads the page anyway), and plain links don't get the base path added.
 */
export const languageHref = (lang: Locale, path: string) =>
  `${process.env.NEXT_PUBLIC_BASE_PATH ?? ""}${sitePath(lang, path)}`;
