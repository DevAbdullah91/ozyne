import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import { FloatingChrome } from "@/components/FloatingChrome";
import { Minimap } from "@/components/Minimap";
import { SmoothScroll } from "@/components/SmoothScroll";
import { TornSeam } from "@/components/ui/TornSeam";
import { HeroSection } from "@/components/sections/HeroSection";
import { EstimateSection } from "@/components/sections/EstimateSection";
import { BenefitsSection } from "@/components/sections/BenefitsSection";
import { IdeSection } from "@/components/sections/IdeSection";
import { ShowcaseSection } from "@/components/sections/ShowcaseSection";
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
        <TornSeam topColor="#09201b" bottomColor="#040e0c" seed={1} />
        <BenefitsSection />
        <TornSeam topColor="#040e0c" bottomColor="#09201b" seed={2} />
        <IdeSection />
        <TornSeam topColor="#09201b" bottomColor="#040e0c" seed={3} />
        <ShowcaseSection />
        <TornSeam topColor="#040e0c" bottomColor="#09201b" seed={4} />
        <PricingSection />
        <TornSeam topColor="#09201b" bottomColor="#040e0c" seed={5} />
        <FaqSection />
      </main>
      <Footer />
      <Minimap />
      <FloatingChrome />
    </>
  );
}
