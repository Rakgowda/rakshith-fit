import Link from "next/link";
import { en } from "@/content/en";
import { getContent, localeHref, type Locale } from "@/content/i18n";
import { Navbar } from "./Navbar";
import { Footer } from "./Footer";
import { MacroTable } from "./MacroTable";
import { ProteinCalculator, type ProteinExample } from "./ProteinCalculator";
import { BmrCalculator } from "./BmrCalculator";
import { WaterCalculator } from "./WaterCalculator";
import { MealBuilder } from "./MealBuilder";
import { SavedNotice } from "./calculator-kit";
import { ArrowIcon, Container, SectionHeading, buttonStyles } from "./ui";

/**
 * Looks up the protein calculator's example foods in the food table, so
 * their numbers always match. The English list names them; the other
 * languages follow it by position. A typo fails the build.
 */
function proteinExamples(lang: Locale): ProteinExample[] {
  const c = getContent(lang);
  return en.proteinCalculator.examples.map(({ name, state }, i) => {
    const id = en.foods.find((f) => f.name === name && f.state === state)?.id;
    const food = c.foods.find((f) => f.id === id);
    if (!food) throw new Error(`proteinCalculator example "${name} (${state})" isn't in the foods list`);
    // Only the piece names ("egg", "eggs") are translated.
    const example = c.proteinCalculator.examples[i];
    return { ...food, ...("piece" in example ? { piece: example.piece } : {}) };
  });
}

/** The nutrition page (calculators and food table), in any language. */
export function NutritionPage({ lang }: { lang: Locale }) {
  const c = getContent(lang);
  const { bmrCalculator, foods, macrosPage, mealBuilder, proteinCalculator, waterCalculator } = c;
  const t = c.ui.nutrition;
  return (
    <>
      <Navbar c={c} lang={lang} path="/macros" />
      <main id="main" tabIndex={-1} className="flex-1 focus:outline-none">
        {/* All the tools share one set of numbers (calc-store.ts): typed once,
            used everywhere, and saved on the visitor's device. */}
        <section id="protein" className="py-16 sm:py-24">
          <Container>
            <nav aria-label={t.onThisPage} className="mb-10 flex flex-wrap gap-2 text-sm">
              {(["protein", "bmr", "water", "meal", "table"] as const)
                .map((id) => ({ href: `#${id}`, label: t.jump[id] }))
                .map((l) => (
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
              examples={proteinExamples(lang)}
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
            <MealBuilder
              foods={foods}
              protein={proteinCalculator}
              bmr={bmrCalculator}
              defaultGrams={mealBuilder.defaultGrams}
            />
            <p className="mt-4 text-sm text-muted">{mealBuilder.note}</p>
          </Container>
        </section>

        <section id="table" className="border-t border-line/60 py-16 sm:py-24">
          <Container>
            <SectionHeading eyebrow={macrosPage.eyebrow} title={macrosPage.title} intro={macrosPage.intro} />
            <MacroTable foods={foods} categoryNames={c.categories} defaultGrams={mealBuilder.defaultGrams} />
            <p className="mt-4 text-sm text-muted">{macrosPage.note}</p>

            <div
              data-reveal
              className="mt-16 flex flex-col gap-6 rounded-3xl border border-line bg-surface p-8 sm:flex-row sm:items-center sm:justify-between"
            >
              <div>
                <h2 className="font-display text-2xl font-semibold uppercase">{macrosPage.cta.title}</h2>
                <p className="mt-2 max-w-xl text-muted">{macrosPage.cta.body}</p>
              </div>
              <Link href={localeHref(lang, "/#contact")} className={`${buttonStyles.primary} shrink-0`}>
                {macrosPage.cta.label}
                <ArrowIcon />
              </Link>
            </div>
          </Container>
        </section>
      </main>
      <Footer c={c} lang={lang} path="/macros" />
    </>
  );
}
