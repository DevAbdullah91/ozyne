import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import { SmoothScroll } from "@/components/SmoothScroll";
import { ServicesPageContent } from "@/components/sections/ServicesPageContent";

export default function ServicesPage() {
  return (
    <>
      <SmoothScroll />
      <Header />
      <ServicesPageContent />
      <Footer />
    </>
  );
}
