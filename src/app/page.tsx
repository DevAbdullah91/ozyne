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
        <TornSeam topColor="#09201b" bottomColor="#040e0c" seed={1} />
        <BenefitsSection />
        <TornSeam topColor="#081a15" bottomColor="#ffffff" seed={2} />
        <IdeSection />
        <TornSeam topColor="#ffffff" bottomColor="#081a15" seed={3} />
        <ShowcaseSection />
        <StatsSection />
        <TornSeam topColor="#040e0c" bottomColor="#09201b" seed={4} />
        <PricingSection />
        <TornSeam topColor="#09201b" bottomColor="#040e0c" seed={5} />
        <FaqSection />
      </main>
      <Footer />
    </>
  );
}
