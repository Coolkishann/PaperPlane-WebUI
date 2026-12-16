import { Hero } from "@/components/sections/hero";
import { TrustStats } from "@/components/sections/trust-stats";
import { HowItWorks } from "@/components/sections/how-it-works";
import { StackRow } from "@/components/sections/stack-row";
import { FeatureGrid } from "@/components/sections/feature-grid";
import { Security } from "@/components/sections/security";
import { AboutSection } from "@/components/sections/about-section";
import { FounderNote } from "@/components/sections/founder-note";
import { FaqSection } from "@/components/sections/faq-section";
import { FinalCta } from "@/components/sections/final-cta";

export default function Home() {
  return (
    <>
      <Hero />
      <StackRow />
      <TrustStats />
      <HowItWorks />
      <FeatureGrid />
      <Security />
      <AboutSection />
      <FounderNote />
      <FaqSection />
      <FinalCta />
    </>
  );
}
