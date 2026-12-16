import type { NextConfig } from "next";

// Set STATIC_EXPORT=1 to build a plain HTML/CSS/JS site into ./out
// (for hosts without Node, like Netlify Drop, GitHub Pages or cPanel).
// Leave it unset on Vercel.
const isStaticExport = process.env.STATIC_EXPORT === "1";

const nextConfig: NextConfig = {
  ...(isStaticExport ? { output: "export", images: { unoptimized: true } } : {}),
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
