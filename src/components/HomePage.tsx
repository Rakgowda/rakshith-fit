import { getContent, type Locale } from "@/content/i18n";
import { Navbar } from "./Navbar";
import { Hero } from "./Hero";
import { About } from "./About";
import { HowItWorks } from "./HowItWorks";
import { Programs } from "./Programs";
import { QuizSection } from "./QuizSection";
import { Testimonials } from "./Testimonials";
import { Faq } from "./Faq";
import { Contact } from "./Contact";
import { Footer } from "./Footer";

/** The home page, in any language. */
export function HomePage({ lang }: { lang: Locale }) {
  const c = getContent(lang);
  return (
    <>
      <Navbar c={c} lang={lang} path="/" />
      <main id="main" tabIndex={-1} className="flex-1 focus:outline-none">
        <Hero c={c} />
        <About c={c} />
        <HowItWorks c={c} />
        <Programs c={c} />
        <QuizSection c={c} />
        {c.testimonials.length > 0 ? <Testimonials c={c} /> : null}
        <Faq c={c} />
        <Contact c={c} />
      </main>
      <Footer c={c} lang={lang} path="/" />
    </>
  );
}
