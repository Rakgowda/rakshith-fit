import type { Metadata } from "next";
import Link from "next/link";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { MacroTable } from "@/components/MacroTable";
import { ProteinCalculator, type ProteinExample } from "@/components/ProteinCalculator";
import { BmrCalculator } from "@/components/BmrCalculator";
import { WaterCalculator } from "@/components/WaterCalculator";
import { MealBuilder } from "@/components/MealBuilder";
import { SavedNotice } from "@/components/calculator-kit";
import { ArrowIcon, Container, SectionHeading, buttonStyles } from "@/components/ui";
import { bmrCalculator, foods, macrosPage, mealBuilder, proteinCalculator, waterCalculator } from "@/content/site";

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
  openGraph: {
    title: macrosPage.metaTitle,
    description: macrosPage.metaDescription,
    url: "/macros",
  },
};

export default function MacrosPage() {
  return (
    <>
      <Navbar />
      <main id="main" tabIndex={-1} className="flex-1 focus:outline-none">
        {/* All the tools share one set of numbers (calc-store.ts): typed once,
            used everywhere, and saved on the visitor's device. */}
        <section id="protein" className="py-16 sm:py-24">
          <Container>
            <nav aria-label="On this page" className="mb-10 flex flex-wrap gap-2 text-sm">
              {[
                { href: "#protein", label: "Protein calculator" },
                { href: "#bmr", label: "BMR & calories" },
                { href: "#water", label: "Water" },
                { href: "#meal", label: "Meal builder" },
                { href: "#table", label: "Food macros" },
              ].map((l) => (
                <a
                  key={l.href}
                  href={l.href}
                  className="rounded-full border border-line px-4 py-1.5 text-muted transition hover:border-fg hover:text-fg"
                >
                  {l.label}
                </a>
              ))}
            </nav>
            <SavedNotice />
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

        <section id="bmr" className="border-t border-line/60 bg-subtle py-16 sm:py-24">
          <Container>
            <SectionHeading eyebrow={bmrCalculator.eyebrow} title={bmrCalculator.title} intro={bmrCalculator.intro} />
            <BmrCalculator activityLevels={bmrCalculator.activityLevels} goals={bmrCalculator.goals} />
            <p className="mt-4 text-sm text-muted">{bmrCalculator.note}</p>
          </Container>
        </section>
        <section id="water" className="border-t border-line/60 py-16 sm:py-24">
          <Container>
            <SectionHeading
              eyebrow={waterCalculator.eyebrow}
              title={waterCalculator.title}
              intro={waterCalculator.intro}
            />
            <WaterCalculator
              mlPerKg={waterCalculator.mlPerKg}
              exercise={waterCalculator.exercise}
              climate={waterCalculator.climate}
              glassMl={waterCalculator.glassMl}
            />
            <p className="mt-4 text-sm text-muted">{waterCalculator.note}</p>
          </Container>
        </section>
        <section id="meal" className="border-t border-line/60 bg-subtle py-16 sm:py-24">
          <Container>
            <SectionHeading eyebrow={mealBuilder.eyebrow} title={mealBuilder.title} intro={mealBuilder.intro} />
            <MealBuilder protein={proteinCalculator} bmr={bmrCalculator} defaultGrams={mealBuilder.defaultGrams} />
            <p className="mt-4 text-sm text-muted">{mealBuilder.note}</p>
          </Container>
        </section>

        <section id="table" className="border-t border-line/60 py-16 sm:py-24">
          <Container>
            <SectionHeading eyebrow={macrosPage.eyebrow} title={macrosPage.title} intro={macrosPage.intro} />
            <MacroTable foods={foods} defaultGrams={mealBuilder.defaultGrams} />
            <p className="mt-4 text-sm text-muted">{macrosPage.note}</p>

            <div
              data-reveal
              className="mt-16 flex flex-col gap-6 rounded-3xl border border-line bg-surface p-8 sm:flex-row sm:items-center sm:justify-between"
            >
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
