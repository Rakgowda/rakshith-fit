import type { ReactNode } from "react";
import type { Viewport } from "next";
import { Inter, Oswald } from "next/font/google";
import { site } from "@/content/site";
import { getContent, type Locale } from "@/content/i18n";
import { Analytics } from "@/components/Analytics";
import { RevealOnScroll } from "@/components/RevealOnScroll";
import { WhatsAppButton } from "@/components/WhatsAppButton";
import { ServiceWorker } from "@/components/InstallApp";
import { UiProvider } from "@/components/UiProvider";
import { ogImage } from "./og";
import "./globals.css";

const body = Inter({ variable: "--font-body", subsets: ["latin"] });
const heading = Oswald({ variable: "--font-heading", subsets: ["latin"] });

const base = process.env.NEXT_PUBLIC_BASE_PATH ?? "";

// Browser bar colour on phones: the page background, light or dark.
export const viewport: Viewport = {
  themeColor: [
    { media: "(prefers-color-scheme: light)", color: "#fafaf7" },
    { media: "(prefers-color-scheme: dark)", color: "#111312" },
  ],
};

// Runs before the page is drawn:
// - Turns on the scroll animations (see globals.css) so nothing flashes. If
//   the app's JavaScript hasn't started within 3 seconds, it turns them off
//   so nothing stays hidden.
// - Keeps the browser's "can be installed" event for the footer's Install
//   button (InstallApp.tsx), which can load later.
// - Remembers the language picked in the language menu (links marked
//   data-set-lang). On English pages, someone who picked Kannada or Hindi
//   before goes straight to the same page in that language.
const headScript = (lang: Locale) =>
  [
    "addEventListener('beforeinstallprompt',function(e){e.preventDefault();window.__installPrompt=e});",
    "if(!matchMedia('(prefers-reduced-motion: reduce)').matches){var d=document.documentElement;d.classList.add('reveal-ready');setTimeout(function(){if(!window.__revealStarted)d.classList.remove('reveal-ready')},3000)}",
    "document.addEventListener('click',function(e){var a=e.target.closest&&e.target.closest('[data-set-lang]');if(a)try{localStorage.setItem('rakshith-fit:lang',a.getAttribute('data-set-lang'))}catch(x){}});",
    lang === "en"
      ? `try{var l=localStorage.getItem('rakshith-fit:lang'),b=${JSON.stringify(base)},p=location.pathname;if((l==='kn'||l==='hi')&&p.indexOf(b)===0)location.replace(b+'/'+l+p.slice(b.length)+location.search+location.hash)}catch(x){}`
      : "",
  ].join("");

/** The <html> and <body> around every page, in one language. */
export function RootShell({
  lang,
  fontClassName = "",
  children,
}: {
  lang: Locale;
  // Extra fonts for the language's script (Kannada, Devanagari).
  fontClassName?: string;
  children: ReactNode;
}) {
  const c = getContent(lang);

  // Structured data so search engines can show the business, its prices and
  // where it is. Check it with Google's Rich Results Test.
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "ProfessionalService",
    name: site.brand,
    description: c.meta.description,
    url: site.url,
    inLanguage: lang,
    image: `${site.url}${ogImage.path}`,
    email: site.contact.email,
    telephone: `+${site.contact.whatsapp}`,
    address: { "@type": "PostalAddress", addressLocality: site.city, addressCountry: "IN" },
    areaServed: "Worldwide",
    founder: { "@type": "Person", name: site.coachName },
    sameAs: [site.contact.instagram, site.contact.youtube].filter(Boolean),
    makesOffer: c.programs.map((p) => ({
      "@type": "Offer",
      name: p.name,
      description: p.summary,
      price: p.price.replace(/[^\d.]/g, ""),
      priceCurrency: "INR",
    })),
    knowsAbout: ["Strength training", "Fat loss", "Posture", "Online personal training"],
  };

  return (
    <html
      lang={lang}
      className={`${body.variable} ${heading.variable} ${fontClassName} h-full antialiased`}
      // The script below adds a class here before React loads.
      suppressHydrationWarning
    >
      <head>
        <script dangerouslySetInnerHTML={{ __html: headScript(lang) }} />
        <Analytics />
      </head>
      <body className="flex min-h-full flex-col font-sans">
        <UiProvider ui={c.ui}>
          <a
            href="#main"
            className="sr-only z-[100] rounded-full bg-fg px-5 py-2.5 font-semibold text-canvas focus:not-sr-only focus:fixed focus:top-3 focus:left-3"
          >
            {c.ui.skipLink}
          </a>
          <script
            type="application/ld+json"
            dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd).replace(/</g, "\\u003c") }}
          />
          {children}
          <RevealOnScroll />
          <ServiceWorker />
          <WhatsAppButton
            whatsapp={site.contact.whatsapp}
            message={c.text.whatsappMessage}
            label={c.ui.whatsappButton}
          />
        </UiProvider>
      </body>
    </html>
  );
}
