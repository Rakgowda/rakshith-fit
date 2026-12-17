import { Navbar } from "@/components/Navbar";
import { Hero } from "@/components/Hero";
import { About } from "@/components/About";
import { HowItWorks } from "@/components/HowItWorks";
import { Programs } from "@/components/Programs";
import { Testimonials } from "@/components/Testimonials";
import { Macros } from "@/components/Macros";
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
        {testimonials.length > 0 ? <Testimonials /> : null}
        <Macros />
        <Faq />
        <Contact />
      </main>
      <Footer />
    </>
  );
}
