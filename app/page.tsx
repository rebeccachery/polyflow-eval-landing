import { Nav } from "@/components/layout/Nav";
import { Footer } from "@/components/layout/Footer";
import { Hero } from "@/components/home/Hero";
import { FactsStrip } from "@/components/home/FactsStrip";
import { ProblemSection } from "@/components/home/ProblemSection";
import { HowItWorks } from "@/components/home/HowItWorks";
import { BenchmarkPreview } from "@/components/home/BenchmarkPreview";
import { WhyTrustSection } from "@/components/home/WhyTrustSection";
import { WhoItsFor } from "@/components/home/WhoItsFor";
import { SpeakersBand } from "@/components/home/SpeakersBand";
import { ContactSection } from "@/components/home/ContactSection";

export default function Home() {
  return (
    <>
      <Nav />
      <main>
        <Hero />
        <FactsStrip />
        <ProblemSection />
        <HowItWorks />
        <BenchmarkPreview />
        <WhyTrustSection />
        <WhoItsFor />
        <SpeakersBand />
        <ContactSection />
      </main>
      <Footer />
    </>
  );
}
