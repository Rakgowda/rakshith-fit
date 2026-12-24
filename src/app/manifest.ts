import type { MetadataRoute } from "next";
import { site } from "@/content/site";

// Lets visitors install the site as an app ("Add to Home screen"). With the
// service worker (src/app/sw.js/route.ts) it also works offline.
export const dynamic = "force-static";

const base = process.env.NEXT_PUBLIC_BASE_PATH ?? "";

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: `${site.brand}: ${site.coachName}`,
    short_name: site.brand,
    description: site.description,
    start_url: `${base}/`,
    scope: `${base}/`,
    display: "standalone",
    background_color: "#fafaf7",
    theme_color: "#161616",
    icons: [
      { src: `${base}/icon-192.png`, sizes: "192x192", type: "image/png", purpose: "any" },
      { src: `${base}/icon-512.png`, sizes: "512x512", type: "image/png", purpose: "any" },
      { src: `${base}/icon-512.png`, sizes: "512x512", type: "image/png", purpose: "maskable" },
    ],
    shortcuts: [
      { name: "Nutrition calculators", short_name: "Nutrition", url: `${base}/macros/` },
      { name: "Book a free consult", short_name: "Consult", url: `${base}/#contact` },
    ],
  };
}
