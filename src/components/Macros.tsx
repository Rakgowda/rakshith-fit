import { foods, macrosSection } from "@/content/site";
import { Container, SectionHeading } from "./ui";
import { MacroTable } from "./MacroTable";

export function Macros() {
  return (
    <section id="macros" className="border-t border-line/60 bg-panel/60 py-20 sm:py-28">
      <Container>
        <SectionHeading eyebrow={macrosSection.eyebrow} title={macrosSection.title} intro={macrosSection.intro} />
        <MacroTable foods={foods} />
        <p className="mt-4 text-sm text-muted">{macrosSection.note}</p>
      </Container>
    </section>
  );
}
