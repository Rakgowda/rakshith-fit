import type { NextConfig } from "next";

// Set STATIC_EXPORT=1 to build a plain HTML/CSS/JS site into ./out
// (for hosts without Node, like GitHub Pages, Netlify or cPanel).
// Leave it unset on Vercel.
const isStaticExport = process.env.STATIC_EXPORT === "1";

// Sub-folder the site is served from, e.g. "/rakshith-fit" for
// https://rakgowda.github.io/rakshith-fit/. Leave empty on your own domain.
const basePath = process.env.BASE_PATH ?? "";

const nextConfig: NextConfig = {
  ...(isStaticExport
    ? {
        output: "export",
        // Writes /macros as macros/index.html, which every static host serves.
        trailingSlash: true,
        images: { unoptimized: true },
        ...(basePath ? { basePath, assetPrefix: basePath } : {}),
      }
    : {}),
  turbopack: {
    rules: {
      "*.css": {
        loaders: ["@tailwindcss/turbopack"],
        as: "*.css",
      },
    },
  },
};

export default nextConfig;
