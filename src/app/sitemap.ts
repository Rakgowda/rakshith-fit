import type { MetadataRoute } from "next";
import { site } from "@/content/site";

// Needed for STATIC_EXPORT builds.
export const dynamic = "force-static";

// Static builds use trailing slashes (see next.config.ts), so match them.
const slash = process.env.STATIC_EXPORT === "1" ? "/" : "";

export default function sitemap(): MetadataRoute.Sitemap {
  return [
    { url: site.url, changeFrequency: "monthly", priority: 1 },
    { url: `${site.url}/macros${slash}`, changeFrequency: "monthly", priority: 0.7 },
  ];
}
