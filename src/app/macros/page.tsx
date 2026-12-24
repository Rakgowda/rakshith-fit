import type { Metadata } from "next";
import Link from "next/link";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { MacroTable } from "@/components/MacroTable";
import { ProteinCalculator, type ProteinExample } from "@/components/ProteinCalculator";
import { ArrowIcon, Container, SectionHeading, buttonStyles } from "@/components/ui";
import { foods, macrosPage, proteinCalculator } from "@/content/site";

// Look up the calculator's example foods in the table, so their numbers
// always match. A typo in site.ts fails the build instead of showing nothing.
const examples: ProteinExample[] = proteinCalculator.examples.map(({ name, state, ...rest }) => {
  const food = foods.find((f) => f.name === name && f.state === state);
  if (!food) throw new Error(`proteinCalculator example "${name} (${state})" isn't in the foods list`);
  return { ...food, ...rest };
});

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
            <SectionHeading
              as="h1"
              eyebrow={proteinCalculator.eyebrow}
              title={proteinCalculator.title}
              intro={proteinCalculator.intro}
            />
            <ProteinCalculator
              goals={proteinCalculator.goals}
              examples={examples}
              height={proteinCalculator.height}
              age={proteinCalculator.age}
            />
            <p className="mt-4 text-sm text-muted">{proteinCalculator.note}</p>
          </Container>
        </section>

        <section id="table" className="border-t border-line/60 bg-subtle py-16 sm:py-24">
          <Container>
            <SectionHeading eyebrow={macrosPage.eyebrow} title={macrosPage.title} intro={macrosPage.intro} />
            <MacroTable foods={foods} />
            <p className="mt-4 text-sm text-muted">{macrosPage.note}</p>

            <div data-reveal className="mt-16 flex flex-col gap-6 rounded-3xl border border-line bg-surface p-8 sm:flex-row sm:items-center sm:justify-between">
              <div>
                <h2 className="font-display text-2xl font-semibold uppercase">{macrosPage.cta.title}</h2>
                <p className="mt-2 max-w-xl text-muted">{macrosPage.cta.body}</p>
              </div>
              <Link href="/#contact" className={`${buttonStyles.primary} shrink-0`}>
                {macrosPage.cta.label}
                <ArrowIcon />
              </Link>
            </div>
          </Container>
        </section>
      </main>
      <Footer />
    </>
  );
}
