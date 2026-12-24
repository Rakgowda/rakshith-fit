import { en, type Content } from "./en";
import { hi } from "./hi";
import { kn } from "./kn";

export type { Content };

/** Languages the site is in. English is at /, the others at /kn/ and /hi/. */
export const locales = ["en", "kn", "hi"] as const;
export type Locale = (typeof locales)[number];
export const isLocale = (v: string): v is Locale => (locales as readonly string[]).includes(v);

/** Each language's name, written in that language, for the switcher. */
export const localeNames: Record<Locale, string> = { en: "English", kn: "ಕನ್ನಡ", hi: "हिन्दी" };
export const ogLocales: Record<Locale, string> = { en: "en_IN", kn: "kn_IN", hi: "hi_IN" };

const content: Record<Locale, Content> = { en, kn, hi };
export const getContent = (locale: Locale) => content[locale];

/** A site path in a language: "/macros" → "/kn/macros", "/#about" → "/kn/#about". */
export function localeHref(locale: Locale, path: string) {
  if (locale === "en") return path;
  if (path === "/") return `/${locale}`;
  return `/${locale}${path}`;
}

/** Fills {name} placeholders in a piece of text. */
export function fill(text: string, values: Record<string, string | number>) {
  return text.replace(/\{(\w+)\}/g, (m, key: string) => (key in values ? String(values[key]) : m));
}
