import type { Metadata, Viewport } from "next";
import { Inter, Oswald } from "next/font/google";
import { programs, site } from "@/content/site";
import { RevealOnScroll } from "@/components/RevealOnScroll";
import { ogImage } from "./og";
import "./globals.css";

const body = Inter({ variable: "--font-body", subsets: ["latin"] });
const heading = Oswald({ variable: "--font-heading", subsets: ["latin"] });

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: {
    default: `${site.brand} | Online Personal Training`,
    template: `%s | ${site.brand}`,
  },
  description: site.description,
  openGraph: {
    title: `${site.brand} | Online Personal Training`,
    description: site.description,
    url: site.url,
    siteName: site.brand,
    type: "website",
    images: [{ url: ogImage.path, ...ogImage.size, alt: ogImage.alt, type: "image/png" }],
  },
  twitter: { card: "summary_large_image", images: [ogImage.path] },
};

// Structured data so search engines can show the business, its prices and
// where it is. Built from site.ts; check it with Google's Rich Results Test.
const jsonLd = {
  "@context": "https://schema.org",
  "@type": "ProfessionalService",
  name: site.brand,
  description: site.description,
  url: site.url,
  image: `${site.url}${ogImage.path}`,
  email: site.contact.email,
  telephone: `+${site.contact.whatsapp}`,
  address: { "@type": "PostalAddress", addressLocality: site.city, addressCountry: "IN" },
  areaServed: "Worldwide",
  founder: { "@type": "Person", name: site.coachName },
  sameAs: [site.contact.instagram, site.contact.youtube].filter(Boolean),
  makesOffer: programs.map((p) => ({
    "@type": "Offer",
    name: p.name,
    description: p.summary,
    price: p.price.replace(/[^\d.]/g, ""),
    priceCurrency: "INR",
  })),
  knowsAbout: ["Strength training", "Fat loss", "Posture", "Online personal training"],
};

export const viewport: Viewport = {
  themeColor: "#fafaf7",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      className={`${body.variable} ${heading.variable} h-full antialiased`}
      // The script below adds a class here before React loads.
      suppressHydrationWarning
    >
      <head>
        {/* Turns on the scroll animations (see globals.css). Runs before the
            page is drawn so nothing flashes. If the app's JavaScript hasn't
            started within 3 seconds, it turns them off so nothing stays hidden. */}
        <script
          dangerouslySetInnerHTML={{
            __html:
              "if(!matchMedia('(prefers-reduced-motion: reduce)').matches){var d=document.documentElement;d.classList.add('reveal-ready');setTimeout(function(){if(!window.__revealStarted)d.classList.remove('reveal-ready')},3000)}",
          }}
        />
      </head>
      <body className="flex min-h-full flex-col font-sans">
        <a
          href="#main"
          className="sr-only z-[100] rounded-full bg-fg px-5 py-2.5 font-semibold text-canvas focus:not-sr-only focus:fixed focus:top-3 focus:left-3"
        >
          Skip to content
        </a>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd).replace(/</g, "\\u003c") }}
        />
        {children}
        <RevealOnScroll />
      </body>
    </html>
  );
}
