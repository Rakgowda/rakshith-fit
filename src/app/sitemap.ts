import type { MetadataRoute } from "next";
import { site } from "@/content/site";
import { locales } from "@/content/i18n";
import { sitePath } from "./seo";

// Needed for STATIC_EXPORT builds.
export const dynamic = "force-static";

// Both pages in every language, each listing its translations.
export default function sitemap(): MetadataRoute.Sitemap {
  const pages = [
    { path: "/", priority: 1 },
    { path: "/macros", priority: 0.7 },
  ];
  return pages.flatMap(({ path, priority }) =>
    locales.map((lang) => ({
      url: `${site.url}${sitePath(lang, path)}`,
      changeFrequency: "monthly" as const,
      priority: lang === "en" ? priority : priority - 0.1,
      alternates: {
        languages: Object.fromEntries(locales.map((l) => [l, `${site.url}${sitePath(l, path)}`])),
      },
    })),
  );
}
