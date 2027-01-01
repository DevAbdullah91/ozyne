import { notFound } from "next/navigation";
import type { Metadata } from "next";
import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import { SmoothScroll } from "@/components/SmoothScroll";
import { TornSeam } from "@/components/ui/TornSeam";
import { SummitHero } from "@/components/ui/SummitHero";
import { ServiceDetailShowcase } from "@/components/ui/ServiceDetailShowcase";
import { SphereFeatureBento } from "@/components/ui/SphereFeatureBento";
import { ClientProofBanner } from "@/components/ui/ClientProofBanner";
import { ArchitecturalCta } from "@/components/ui/ArchitecturalCta";
import { SERVICE_CATALOG } from "@/components/studio";
import { SERVICE_RICH_CONTENT } from "@/components/serviceDetailsCopy";

export function generateStaticParams() {
  return SERVICE_CATALOG.map((s) => ({ slug: s.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const service = SERVICE_CATALOG.find((s) => s.slug === slug);
  const rich = SERVICE_RICH_CONTENT[slug];
  if (!service) return {};
  return {
    title: `${service.title} — Ozyne Solutions`,
    description: rich ? rich.heroSubtitle : service.body,
  };
}

export default async function ServiceDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const service = SERVICE_CATALOG.find((s) => s.slug === slug);
  const rich = SERVICE_RICH_CONTENT[slug];
  if (!service || !rich) notFound();

  const relatedServices = rich.relatedSlugs
    .map((rSlug) => SERVICE_CATALOG.find((s) => s.slug === rSlug))
    .filter((item): item is NonNullable<typeof item> => Boolean(item));

  return (
    <>
      <SmoothScroll />
      <Header />
      <main className="overflow-x-clip bg-off-white text-ink">
        {/* SECTION 1: SUMMIT HERO (Dark BG) */}
        <SummitHero
          badge={`${service.num} · ${service.title}`}
          titlePrefix={rich.heroTitlePrefix}
          titleAccent={rich.heroTitleAccent}
          subtitle={rich.heroSubtitle}
          ctaLabel={`Talk about ${service.title}`}
          ctaHref="/contact"
          backHref="/services"
          backLabel="All 12 services"
          bottomPill={`${service.timeline} · ${service.cadence}`}
          bottomItems={[
            ...service.tags,
            ...rich.tools.map((t) => t.name),
            "Ozyne Solutions",
          ]}
        />

        {/* SECTIONS 2, 3 & 4: EDITORIAL LEDGER, INTERACTIVE TIMELINE & ASYMMETRIC BENTO */}
        <ServiceDetailShowcase
          service={service}
          rich={rich}
          relatedServices={relatedServices}
        />

        <TornSeam inFlow topColor="#ffffff" bottomColor="#06130f" seed={4} />

        {/* SECTION 5: INTERACTIVE ENGINE, GLOBAL RULER & STACK WHEEL (Dark BG) */}
        <SphereFeatureBento service={service} rich={rich} />

        <TornSeam inFlow topColor="#06130f" bottomColor="#f6d37a" seed={5} />

        {/* SECTION 6: SWISS CLIENT PROOF QUOTE & 3-METRIC STRIP (Champagne Gold BG) */}
        <ClientProofBanner
          id="service-proof"
          eyebrow={rich.proof.eyebrow}
          quote={rich.proof.quote}
          attribution={rich.proof.attribution}
          metrics={rich.proof.metrics}
        />

        <TornSeam inFlow topColor="#f6d37a" bottomColor="#06130f" seed={6} />

        {/* SECTION 7: ARCHITECTURAL SKY CLOSING CTA (Dark BG) */}
        <ArchitecturalCta id="service-detail-cta" />
      </main>
      <Footer />
    </>
  );
}
