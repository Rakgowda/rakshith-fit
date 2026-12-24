import { programQuiz, programs, site } from "@/content/site";
import { ProgramQuiz } from "./ProgramQuiz";
import { Container, SectionHeading } from "./ui";

// Quiz answers give points to plans by name. A typo in site.ts fails the
// build instead of quietly never suggesting that plan.
const names = new Set(programs.map((p) => p.name));
for (const q of programQuiz.questions)
  for (const o of q.options)
    for (const name of Object.keys(o.points ?? {}))
      if (!names.has(name)) throw new Error(`programQuiz answer gives points to "${name}", which isn't a program`);

export function QuizSection() {
  const { eyebrow, title, intro, questions, ...text } = programQuiz;
  return (
    <section id="quiz" className="bg-subtle py-20 sm:py-28">
      <Container>
        <SectionHeading center eyebrow={eyebrow} title={title} intro={intro} />
        <ProgramQuiz programs={programs} questions={questions} whatsapp={site.contact.whatsapp} text={text} />
      </Container>
    </section>
  );
}
