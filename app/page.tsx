import { Contact } from "@/components/Contact";
import { FAQ } from "@/components/FAQ";
import { Footer } from "@/components/Footer";
import { Hero } from "@/components/Hero";
import { HowItWorks } from "@/components/HowItWorks";
import { QuoteForm } from "@/components/QuoteForm";
import { Services } from "@/components/Services";
import { StickyCall } from "@/components/StickyCall";
import { Testimonials } from "@/components/Testimonials";
import { TopBar } from "@/components/TopBar";
import { WhyChooseUs } from "@/components/WhyChooseUs";

export default function Page() {
  return (
    <div id="top" className="relative min-h-screen bg-bg text-ink pad-sticky">
      <TopBar />
      <main>
        <Hero />
        <Services />
        <WhyChooseUs />
        <HowItWorks />
        <QuoteForm />
        <Testimonials />
        <FAQ />
        <Contact />
      </main>
      <Footer />
      <StickyCall />
    </div>
  );
}
