import { notFound } from "next/navigation";
import { Noto_Sans_Devanagari, Noto_Sans_Kannada } from "next/font/google";
import { isLocale, type Locale } from "@/content/i18n";
import { RootShell } from "../root-shell";
import { rootMetadata } from "../seo";

// Kannada pages at /kn and /kn/macros, Hindi at /hi and /hi/macros.
// English is in ../(en).

// Inter and Oswald have no Kannada or Devanagari letters, so the page falls
// back to these (see --font-script in globals.css).
const kannada = Noto_Sans_Kannada({ variable: "--font-script", subsets: ["kannada"], preload: false });
const devanagari = Noto_Sans_Devanagari({ variable: "--font-script", subsets: ["devanagari"], preload: false });
const fonts: Record<Exclude<Locale, "en">, string> = { kn: kannada.variable, hi: devanagari.variable };

export const dynamicParams = false;
export const generateStaticParams = () => [{ lang: "kn" }, { lang: "hi" }];
export { viewport } from "../root-shell";

export async function generateMetadata({ params }: LayoutProps<"/[lang]">) {
  const { lang } = await params;
  return isLocale(lang) ? rootMetadata(lang) : {};
}

export default async function LanguageLayout({ children, params }: LayoutProps<"/[lang]">) {
  const { lang } = await params;
  if (!isLocale(lang) || lang === "en") notFound();
  return (
    <RootShell lang={lang} fontClassName={fonts[lang]}>
      {children}
    </RootShell>
  );
}
