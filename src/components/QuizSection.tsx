import { programQuiz as baseQuiz, programs as basePrograms, site } from "@/content/site";
import type { Content } from "@/content/i18n";
import { ProgramQuiz } from "./ProgramQuiz";
import { Container, SectionHeading } from "./ui";

// Quiz answers give points to plans by name. A typo in site.ts fails the
// build instead of quietly never suggesting that plan.
const ids = new Set(basePrograms.map((p) => p.id));
for (const q of baseQuiz.questions)
  for (const o of q.options)
    for (const name of Object.keys(o.points ?? {}))
      if (!ids.has(name)) throw new Error(`programQuiz answer gives points to "${name}", which isn't a program id`);

export function QuizSection({ c }: { c: Content }) {
  const { eyebrow, title, intro, questions, ...text } = c.programQuiz;
  return (
    <section id="quiz" className="bg-subtle py-20 sm:py-28">
      <Container>
        <SectionHeading center eyebrow={eyebrow} title={title} intro={intro} />
        <ProgramQuiz programs={c.programs} questions={questions} whatsapp={site.contact.whatsapp} text={text} />
      </Container>
    </section>
  );
}
