import type { Metadata } from "next";
import Link from "next/link";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { MacroTable } from "@/components/MacroTable";
import { Container, SectionHeading, buttonStyles } from "@/components/ui";
import { foods, macrosPage } from "@/content/site";

export const metadata: Metadata = {
  title: macrosPage.metaTitle,
  description: macrosPage.metaDescription,
  alternates: { canonical: "/macros" },
  openGraph: { title: macrosPage.metaTitle, description: macrosPage.metaDescription, url: "/macros" },
};

export default function MacrosPage() {
  return (
    <>
      <Navbar />
      <main id="main" tabIndex={-1} className="flex-1 focus:outline-none">
        <section className="py-16 sm:py-24">
          <Container>
            <SectionHeading as="h1" eyebrow={macrosPage.eyebrow} title={macrosPage.title} intro={macrosPage.intro} />
            <MacroTable foods={foods} />
            <p className="mt-4 text-sm text-muted">{macrosPage.note}</p>

            <div className="mt-16 flex flex-col gap-6 rounded-3xl border border-line bg-panel p-8 sm:flex-row sm:items-center sm:justify-between">
              <div>
                <h2 className="font-display text-2xl font-semibold uppercase">{macrosPage.cta.title}</h2>
                <p className="mt-2 max-w-xl text-muted">{macrosPage.cta.body}</p>
              </div>
              <Link href="/#contact" className={`${buttonStyles.primary} shrink-0`}>
                {macrosPage.cta.label}
                <span aria-hidden="true">→</span>
              </Link>
            </div>
          </Container>
        </section>
      </main>
      <Footer />
    </>
  );
}
