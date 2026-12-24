import type { Metadata } from "next";
import { getContent, localeHref, locales, ogLocales, type Locale } from "@/content/i18n";
import { site } from "@/content/site";
import { ogImage } from "./og";

// Static builds use trailing slashes (see next.config.ts), so match them.
const slash = process.env.STATIC_EXPORT === "1";

/** A page's address in a language, as the built site serves it. */
export function sitePath(lang: Locale, path: string) {
  const p = localeHref(lang, path);
  return slash && !p.endsWith("/") ? `${p}/` : p;
}

/** Defaults for every page in a language: title, description, share card. */
export function rootMetadata(lang: Locale): Metadata {
  const c = getContent(lang);
  return {
    metadataBase: new URL(site.url),
    title: { default: c.meta.title, template: `%s | ${site.brand}` },
    description: c.meta.description,
    icons: { apple: `${process.env.NEXT_PUBLIC_BASE_PATH ?? ""}/apple-touch-icon.png` },
    appleWebApp: { capable: true, title: site.brand, statusBarStyle: "default" },
    twitter: { card: "summary_large_image", images: [ogImage.path] },
  };
}

/**
 * One page's metadata: its own address, the same page in the other
 * languages (so search engines show people the right one) and the share card.
 */
export function pageMetadata(
  lang: Locale,
  path: "/" | "/macros",
  { title, description }: { title?: string; description?: string } = {},
): Metadata {
  const c = getContent(lang);
  const url = sitePath(lang, path);
  return {
    ...(title ? { title } : {}),
    ...(description ? { description } : {}),
    alternates: {
      canonical: url,
      languages: {
        ...Object.fromEntries(locales.map((l) => [l, sitePath(l, path)])),
        "x-default": sitePath("en", path),
      },
    },
    openGraph: {
      title: title ?? c.meta.title,
      description: description ?? c.meta.description,
      url,
      siteName: site.brand,
      type: "website",
      locale: ogLocales[lang],
      alternateLocale: locales.filter((l) => l !== lang).map((l) => ogLocales[l]),
      images: [{ url: ogImage.path, ...ogImage.size, alt: ogImage.alt, type: "image/png" }],
    },
  };
}
