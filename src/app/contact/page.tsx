import { Footer } from "@/components/Footer";
import { Header } from "@/components/Header";
import { SmoothScroll } from "@/components/SmoothScroll";
import { ContactPageContent } from "@/components/sections/ContactPageContent";

export default function ContactPage() {
  return (
    <>
      <SmoothScroll />
      <Header />
      <ContactPageContent />
      <Footer />
    </>
  );
}
