import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import { SmoothScroll } from "@/components/SmoothScroll";
import { AboutPageContent } from "@/components/sections/AboutPageContent";

export default function AboutPage() {
  return (
    <>
      <SmoothScroll />
      <Header />
      <AboutPageContent />
      <Footer />
    </>
  );
}
