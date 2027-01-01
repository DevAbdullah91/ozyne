import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import { SmoothScroll } from "@/components/SmoothScroll";
import { TornSeam } from "@/components/ui/TornSeam";
import { CrissCrossTicker } from "@/components/ui/CrissCrossTicker";
import { HeroSection } from "@/components/sections/HeroSection";
import { EstimateSection } from "@/components/sections/EstimateSection";
import { BenefitsSection } from "@/components/sections/BenefitsSection";
import { IdeSection } from "@/components/sections/IdeSection";
import { ShowcaseSection } from "@/components/sections/ShowcaseSection";
import { StatsSection } from "@/components/sections/StatsSection";
import { PricingSection } from "@/components/sections/PricingSection";
import { FaqSection } from "@/components/sections/FaqSection";

export default function Home() {
  return (
    <>
      <SmoothScroll />
      <Header />
      <main>
        <HeroSection />
        <EstimateSection />
        <CrissCrossTicker />
        <TornSeam topColor="#ffffff" bottomColor="#0b1f19" seed={2} />
        <BenefitsSection />
        <TornSeam topColor="#0b1f19" bottomColor="#ffffff" seed={3} />
        <IdeSection />
        <TornSeam topColor="#ffffff" bottomColor="#0b1f19" seed={4} />
        <ShowcaseSection />
        <TornSeam topColor="#0b1f19" bottomColor="#ffffff" seed={5} />
        <StatsSection />
        <TornSeam topColor="#ffffff" bottomColor="#0b1f19" seed={6} />
        <PricingSection />
        <TornSeam topColor="#0b1f19" bottomColor="#ffffff" seed={7} />
        <FaqSection />
        <TornSeam topColor="#ffffff" bottomColor="#0b1f19" seed={8} />
      </main>
      <Footer />
    </>
  );
}
