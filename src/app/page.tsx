import { Navbar } from "@/components/Navbar";
import { Hero } from "@/components/Hero";
import { About } from "@/components/About";
import { HowItWorks } from "@/components/HowItWorks";
import { Programs } from "@/components/Programs";
import { QuizSection } from "@/components/QuizSection";
import { Testimonials } from "@/components/Testimonials";
import { Faq } from "@/components/Faq";
import { Contact } from "@/components/Contact";
import { Footer } from "@/components/Footer";
import { testimonials } from "@/content/site";

export default function Home() {
  return (
    <>
      <Navbar />
      <main id="main" tabIndex={-1} className="flex-1 focus:outline-none">
        <Hero />
        <About />
        <HowItWorks />
        <Programs />
        <QuizSection />
        {testimonials.length > 0 ? <Testimonials /> : null}
        <Faq />
        <Contact />
      </main>
      <Footer />
    </>
  );
}
