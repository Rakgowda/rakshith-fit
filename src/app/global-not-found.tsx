import type { Metadata } from "next";
import { Inter, Oswald } from "next/font/google";
import { localeNames, locales } from "@/content/i18n";
import { site } from "@/content/site";
import "./globals.css";

// Shown for any address that isn't a page. The site has one root layout per
// language, so this page brings its own <html> (see next.config.ts).

const body = Inter({ variable: "--font-body", subsets: ["latin"] });
const heading = Oswald({ variable: "--font-heading", subsets: ["latin"] });
const base = process.env.NEXT_PUBLIC_BASE_PATH ?? "";

export const metadata: Metadata = {
  title: `Page not found | ${site.brand}`,
  robots: { index: false },
};

export default function GlobalNotFound() {
  return (
    <html lang="en" className={`${body.variable} ${heading.variable} h-full antialiased`}>
      <body className="flex min-h-full flex-col items-center justify-center gap-6 px-6 text-center font-sans">
        <p className="text-sm font-semibold tracking-[0.2em] text-accent uppercase">404</p>
        <h1 className="font-display text-4xl font-semibold uppercase">Page not found</h1>
        <p className="max-w-md text-muted">That page doesn&apos;t exist, or it has moved.</p>
        <nav className="flex flex-wrap justify-center gap-3">
          {locales.map((l) => (
            <a
              key={l}
              href={l === "en" ? `${base}/` : `${base}/${l}/`}
              lang={l}
              className="rounded-full border border-line px-5 py-2.5 text-sm transition hover:border-fg"
            >
              {l === "en" ? "Home" : localeNames[l]}
            </a>
          ))}
        </nav>
      </body>
    </html>
  );
}
