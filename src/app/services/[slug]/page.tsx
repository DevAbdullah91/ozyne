import { notFound } from "next/navigation";
import Link from "next/link";
import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import { SmoothScroll } from "@/components/SmoothScroll";
import { TornSeam } from "@/components/ui/TornSeam";
import { SplitButton } from "@/components/ui/SplitButton";
import { whatsapp } from "@/components/studio";

const SERVICE_DETAILS = [
  {
    slug: "web-development",
    num: "01",
    eyebrow: "Digital presence",
    title: "Web platforms",
    headline: "Fast, conversion-focused web platforms built to scale.",
    desc: "Websites, stores, and customer portals engineered with Next.js and React—built for speed, conversion, and effortless content updates.",
    tags: ["Strategy", "UX/UI", "Next.js & React"],
    image: "/images/service-acc-1.jpg",
    deliverables: [
      "Next.js 16 App Router & Edge Performance",
      "Responsive UI & Custom Motion Systems",
      "Headless CMS & Technical SEO Architecture",
      "Analytics, Funnel & Conversion Wiring",
    ],
    timeline: "4–6 Weeks",
    cadence: "2-Week Sprints",
  },
  {
    slug: "software-development",
    num: "02",
    eyebrow: "Operational leverage",
    title: "Custom software",
    headline: "Internal tools and APIs wired into your real workflow.",
    desc: "Purpose-built internal tools, client portals, and APIs that replace spreadsheet handoffs and connect directly to your existing stack.",
    tags: ["Architecture", "Automation", "Integrations"],
    image: "/images/service-acc-2.jpg",
    deliverables: [
      "System Architecture & REST/GraphQL APIs",
      "Role-Based Internal Portals & Dashboards",
      "Legacy & Third-Party ERP/CRM Integrations",
      "Automated QA, CI/CD & Documentation",
    ],
    timeline: "6–8 Weeks",
    cadence: "2-Week Sprints",
  },
  {
    slug: "mobile-development",
    num: "03",
    eyebrow: "Always within reach",
    title: "Mobile products",
    headline: "Native-speed iOS and Android apps your customers love.",
    desc: "iOS and Android applications with native speed, biometric sign-in, offline sync, and push notifications.",
    tags: ["iOS", "Android", "Product design"],
    image: "/images/service-acc-3.jpg",
    deliverables: [
      "iOS & Android Native / React Native Builds",
      "Biometric Sign-In & Real-Time Push Alerts",
      "Offline-First Sync & Local State",
      "App Store & Google Play Release Management",
    ],
    timeline: "6–10 Weeks",
    cadence: "2-Week Sprints",
  },
  {
    slug: "ai-automation",
    num: "04",
    eyebrow: "Intelligence that works",
    title: "AI automation",
    headline: "Autonomous agents that work inside your business tools.",
    desc: "Autonomous LangGraph and WhatsApp agents wired into your CRM and ERP—resolving tickets and routing decisions with human-in-the-loop guardrails.",
    tags: ["AI agents", "RAG", "Workflows"],
    image: "/images/service-acc-4.jpg",
    deliverables: [
      "LangGraph & GPT-4o Multi-Agent Pipelines",
      "Private Knowledge Base (RAG) Indexing",
      "Human-in-the-Loop Approval Gates",
      "WhatsApp, Slack, CRM & ERP Tool Calling",
    ],
    timeline: "3–5 Weeks",
    cadence: "2-Week Sprints",
  },
  {
    slug: "erp-solutions",
    num: "05",
    eyebrow: "One source of truth",
    title: "Vault ERP",
    headline: "Unified inventory, orders, payroll, and general ledger.",
    desc: "Connected multi-branch inventory, procurement, payroll, and general ledger accounting so teams trace every sale from warehouse to ledger.",
    tags: ["Inventory", "Finance", "Reporting"],
    image: "/images/service-acc-5.jpg",
    deliverables: [
      "Multi-Branch Inventory & Order Routing",
      "Automated General Ledger & Reconciliation",
      "Payroll, Attendance & Vendor Disbursements",
      "Executive Live Cashflow & Margin Reports",
    ],
    timeline: "4–8 Weeks",
    cadence: "Phased Rollout",
  },
  {
    slug: "digital-marketing",
    num: "06",
    eyebrow: "Momentum by design",
    title: "Growth systems",
    headline: "Launch narratives and acquisition funnels that convert.",
    desc: "Technical SEO, high-converting landing pages, and 4K product motion films that turn attention into measurable pipeline.",
    tags: ["SEO", "Content", "Campaigns"],
    image: "/images/service-acc-6.jpg",
    deliverables: [
      "Technical SEO & Search Authority",
      "High-Converting Campaign Landing Pages",
      "4K Product Launch & Explainer Motion",
      "Full-Funnel Revenue Attribution",
    ],
    timeline: "2–4 Weeks",
    cadence: "Monthly Retainer",
  },
];

export function generateStaticParams() {
  return SERVICE_DETAILS.map((s) => ({ slug: s.slug }));
}

export default async function ServiceDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const service = SERVICE_DETAILS.find((s) => s.slug === slug);
  if (!service) notFound();

  return (
    <>
      <SmoothScroll />
      <Header />
      <main className="overflow-x-clip bg-off-white text-ink">
        {/* HERO (Dark BG) */}
        <section className="seam-room relative isolate overflow-hidden bg-[#06130f] px-16 pt-128 pb-72 lg:px-80 lg:pt-160 lg:pb-104">
          <div className="mx-auto max-w-1440 flex flex-col gap-24">
            <Link
              href="/services"
              className="inline-flex w-fit items-center gap-8 font-sans text-[14px] font-semibold text-[#5dffc0] hover:underline"
            >
              <span aria-hidden="true">←</span>
              <span>All services</span>
            </Link>

            <span className="inline-flex w-fit items-center gap-8 rounded-full border border-[#5dffc0]/30 bg-[#0d2b22] px-14 py-6 font-sans text-[13px] font-semibold text-[#5dffc0]">
              {service.num} · {service.eyebrow}
            </span>

            <h1 className="font-display text-[48px] sm:text-[68px] lg:text-[84px] font-normal leading-[1.03] tracking-[-0.035em] text-[#5dffc0] max-w-1160">
              {service.headline}
            </h1>

            <p className="font-sans text-[19px] sm:text-[22px] leading-[1.55] text-ghost-grey max-w-760">
              {service.desc}
            </p>

            <div className="flex flex-wrap items-center gap-16 pt-8">
              <SplitButton
                left={`Start ${service.title}`}
                right="24h reply"
                href="/contact"
                variant="light"
                accentDot
              />
              <SplitButton
                left="Let's Chat"
                right="WhatsApp"
                href={whatsapp}
                variant="dark"
              />
            </div>
          </div>
        </section>

        <TornSeam topColor="#06130f" bottomColor="#ffffff" seed={1} />

        {/* DELIVERABLES & VISUAL (White BG) */}
        <section
          className="seam-room relative px-16 py-72 lg:px-80 lg:py-112"
          style={{ backgroundColor: "#ffffff", color: "#0b1f19" }}
        >
          <div className="mx-auto max-w-1440 grid grid-cols-1 items-center gap-48 lg:grid-cols-12 lg:gap-64">
            <div className="lg:col-span-6 flex flex-col gap-28">
              <div className="flex flex-col gap-12">
                <span className="font-sans text-[13px] font-semibold uppercase tracking-[0.06em] text-[#0d8a63]">
                  What&apos;s Included
                </span>
                <h2 className="font-display text-headline-10 font-semibold text-[#0b1f19]">
                  {service.title} deliverables
                </h2>
              </div>

              <ul className="flex flex-col divide-y divide-[#0b1f19]/12 border-y border-[#0b1f19]/12">
                {service.deliverables.map((item, idx) => (
                  <li
                    key={item}
                    className="flex items-center gap-16 py-18 font-sans text-[17px] font-medium text-[#0b1f19]"
                  >
                    <span className="font-sans text-[13px] font-semibold text-[#0d8a63] tabular-nums">
                      {String(idx + 1).padStart(2, "0")}
                    </span>
                    <span>{item}</span>
                  </li>
                ))}
              </ul>

              <div className="flex flex-wrap gap-24 pt-4">
                <div>
                  <p className="font-sans text-[12.5px] font-semibold uppercase tracking-[0.05em] text-[#3c5249]">
                    Typical Timeline
                  </p>
                  <p className="font-display text-[24px] font-semibold text-[#0b1f19]">
                    {service.timeline}
                  </p>
                </div>
                <div>
                  <p className="font-sans text-[12.5px] font-semibold uppercase tracking-[0.05em] text-[#3c5249]">
                    Delivery Cadence
                  </p>
                  <p className="font-display text-[24px] font-semibold text-[#0b1f19]">
                    {service.cadence}
                  </p>
                </div>
              </div>
            </div>

            <div className="lg:col-span-6">
              <div className="relative aspect-[4/3] w-full overflow-hidden rounded-[24px] bg-[#f2f7f4] shadow-[0_24px_60px_rgba(11,31,25,0.12)]">
                <img
                  src={service.image}
                  alt={service.title}
                  className="size-full object-cover"
                />
              </div>
            </div>
          </div>
        </section>

        <TornSeam topColor="#ffffff" bottomColor="#081a15" seed={2} />

        {/* SECTION 3: HOW WE BUILD IT (Dark BG) */}
        <section className="seam-room relative bg-[#081a15] px-16 py-72 text-white lg:px-80 lg:py-112">
          <div className="mx-auto max-w-1440 flex flex-col gap-40">
            <div className="flex flex-col gap-12 max-w-680">
              <span className="font-sans text-[13px] font-semibold uppercase tracking-[0.06em] text-[#5dffc0]">
                03 · Delivery Process
              </span>
              <h2 className="font-display text-headline-10 font-semibold text-white">
                How we ship{" "}
                <span className="brand-gradient">{service.title}.</span>
              </h2>
            </div>

            <div className="grid grid-cols-1 gap-24 md:grid-cols-3">
              {[
                {
                  step: "01",
                  title: "Discovery & Architecture",
                  desc: "We map user flows, data models, and edge cases before writing production code.",
                },
                {
                  step: "02",
                  title: "Two-Week Sprints",
                  desc: "You review working builds every 14 days in a shared Slack or WhatsApp channel.",
                },
                {
                  step: "03",
                  title: "Launch & Handover",
                  desc: "Automated QA, monitoring, clean documentation, and zero-downtime deployment.",
                },
              ].map((item) => (
                <article
                  key={item.step}
                  className="flex flex-col gap-16 rounded-[20px] border border-white/10 bg-[#0b1f19] p-28"
                >
                  <span className="inline-flex size-40 items-center justify-center rounded-full bg-[#5dffc0] font-display text-[14px] font-semibold text-[#06130f]">
                    {item.step}
                  </span>
                  <h3 className="font-display text-[22px] font-semibold text-white">
                    {item.title}
                  </h3>
                  <p className="font-sans text-[15.5px] leading-[1.6] text-ghost-grey">
                    {item.desc}
                  </p>
                </article>
              ))}
            </div>
          </div>
        </section>

        <TornSeam topColor="#081a15" bottomColor="#ffffff" seed={3} />

        {/* SECTION 4: OZYNE INTEGRATION & WORKFLOW HUB (White BG) */}
        <section
          className="seam-room relative px-16 py-72 lg:px-80 lg:py-112"
          style={{ backgroundColor: "#ffffff", color: "#0b1f19" }}
        >
          <div className="mx-auto max-w-1200 flex flex-col items-center gap-48">
            {/* Centered Header */}
            <div className="flex flex-col items-center gap-14 text-center max-w-720">
              <h2 className="font-display text-headline-10 font-semibold text-[#0b1f19]">
                Connect your tools,{" "}
                <span className="text-[#0d8a63]">scale your operations</span>
              </h2>
              <p className="font-sans text-[17px] leading-[1.55] text-[#3c5249] max-w-520">
                We integrate with the platforms your team already uses, while
                managing the complex engineering behind the scenes.
              </p>
            </div>

            {/* Hub & Spoke Diagram */}
            <div className="relative w-full flex flex-col items-center gap-24 lg:flex-row lg:justify-between lg:gap-16">
              {/* Left Tools */}
              <div className="flex flex-row flex-wrap justify-center gap-12 lg:flex-col lg:w-220">
                {[service.tags[0] || "Next.js", "PostgreSQL"].map((tool) => (
                  <div
                    key={tool}
                    className="flex items-center gap-10 rounded-[14px] border border-[#0b1f19]/12 bg-[#f6faf8] px-20 py-14 shadow-sm"
                  >
                    <span className="size-8 rounded-full bg-[#0d8a63]" />
                    <span className="font-sans text-[15px] font-semibold text-[#0b1f19]">
                      {tool}
                    </span>
                  </div>
                ))}
              </div>

              {/* Center Ozyne Core Pill */}
              <div className="relative z-10 flex items-center gap-12 rounded-full bg-[#0b1f19] px-32 py-16 text-white shadow-[0_18px_40px_rgba(11,31,25,0.24)] ring-4 ring-[#e6f7f0]">
                <span className="size-10 rounded-full bg-[#5dffc0]" />
                <span className="font-display text-[20px] font-semibold tracking-[-0.02em]">
                  Ozyne Core
                </span>
              </div>

              {/* Right Tools */}
              <div className="flex flex-row flex-wrap justify-center gap-12 lg:flex-col lg:w-220">
                {[service.tags[1] || "AWS & Vercel", "LangGraph AI"].map((tool) => (
                  <div
                    key={tool}
                    className="flex items-center gap-10 rounded-[14px] border border-[#0b1f19]/12 bg-[#f6faf8] px-20 py-14 shadow-sm"
                  >
                    <span className="size-8 rounded-full bg-[#0d8a63]" />
                    <span className="font-sans text-[15px] font-semibold text-[#0b1f19]">
                      {tool}
                    </span>
                  </div>
                ))}
              </div>
            </div>

            {/* Bottom 3 Feature Cards with Mini UI Previews */}
            <div className="grid w-full grid-cols-1 gap-20 md:grid-cols-3">
              {/* Card 1 */}
              <article className="flex flex-col justify-between gap-24 rounded-[20px] border border-[#0b1f19]/12 bg-[#f6faf8] p-24">
                <div className="flex flex-col gap-6">
                  <h3 className="font-display text-[19px] font-semibold text-[#0b1f19]">
                    Client-facing portal
                  </h3>
                  <p className="font-sans text-[14px] leading-[1.5] text-[#3c5249]">
                    Live sprint visibility and direct access to your dedicated
                    engineering pod.
                  </p>
                </div>
                <div className="rounded-[14px] border border-[#0b1f19]/10 bg-white p-16 shadow-xs">
                  <p className="font-sans text-[12px] font-medium text-[#3c5249]">
                    Sprint Velocity
                  </p>
                  <p className="font-display text-[32px] font-semibold text-[#0b1f19]">
                    14 <span className="text-[15px] font-sans text-[#0d8a63]">d / release</span>
                  </p>
                </div>
              </article>

              {/* Card 2 */}
              <article className="flex flex-col justify-between gap-24 rounded-[20px] border border-[#0b1f19]/12 bg-[#f6faf8] p-24">
                <div className="flex flex-col gap-6">
                  <h3 className="font-display text-[19px] font-semibold text-[#0b1f19]">
                    Sprint collaboration
                  </h3>
                  <p className="font-sans text-[14px] leading-[1.5] text-[#3c5249]">
                    Track architecture, UI design, engineering, and QA in real
                    time.
                  </p>
                </div>
                <div className="flex flex-col gap-8 rounded-[14px] border border-[#0b1f19]/10 bg-white p-16 shadow-xs">
                  {[
                    ["Architecture", "w-4/5 bg-[#0d8a63]"],
                    ["UI & Motion", "w-3/5 bg-[#5dffc0]"],
                    ["Engineering", "w-11/12 bg-[#0b1f19]"],
                  ].map(([label, bar]) => (
                    <div key={label} className="flex flex-col gap-4">
                      <span className="font-sans text-[12px] font-medium text-[#3c5249]">
                        {label}
                      </span>
                      <div className="h-6 w-full rounded-full bg-[#e6f7f0]">
                        <div className={`h-6 rounded-full ${bar}`} />
                      </div>
                    </div>
                  ))}
                </div>
              </article>

              {/* Card 3 */}
              <article className="flex flex-col justify-between gap-24 rounded-[20px] border border-[#0b1f19]/12 bg-[#f6faf8] p-24">
                <div className="flex flex-col gap-6">
                  <h3 className="font-display text-[19px] font-semibold text-[#0b1f19]">
                    Transparent delivery
                  </h3>
                  <p className="font-sans text-[14px] leading-[1.5] text-[#3c5249]">
                    Full source ownership, automated testing, and predictable
                    milestones.
                  </p>
                </div>
                <div className="grid grid-cols-2 gap-10 rounded-[14px] border border-[#0b1f19]/10 bg-white p-16 shadow-xs">
                  {[
                    ["99.98%", "Uptime"],
                    ["100%", "Code owned"],
                  ].map(([num, sub]) => (
                    <div key={sub}>
                      <p className="font-display text-[24px] font-semibold text-[#0b1f19]">
                        {num}
                      </p>
                      <p className="font-sans text-[12px] text-[#3c5249]">
                        {sub}
                      </p>
                    </div>
                  ))}
                </div>
              </article>
            </div>
          </div>
        </section>

        <TornSeam topColor="#ffffff" bottomColor="#06130f" seed={4} />

        {/* SECTION 5: EDITORIAL 3-PHOTO SHOWCASE (Dark BG) */}
        <section className="seam-room relative bg-[#06130f] px-16 py-72 text-white lg:px-80 lg:py-112">
          <div className="mx-auto max-w-1200 flex flex-col gap-36 lg:gap-44">
            <div className="flex flex-col gap-12 max-w-920">
              <span className="font-sans text-[14px] font-medium text-[#5dffc0]">
                Dedicated engineering pods · {service.cadence}
              </span>
              <h2 className="font-display text-[38px] sm:text-[52px] lg:text-[64px] font-normal leading-[1.04] tracking-[-0.03em] text-white">
                Experience the freedom of senior-led delivery.
              </h2>
            </div>

            {/* 3 Asymmetric Rounded Photos */}
            <div className="grid grid-cols-1 gap-16 sm:grid-cols-3 lg:grid-cols-12">
              <div className="lg:col-span-5 overflow-hidden rounded-[20px] h-260 sm:h-320">
                <img
                  src="/images/service-acc-1.jpg"
                  alt={`${service.title} workspace`}
                  className="size-full object-cover"
                />
              </div>
              <div className="lg:col-span-3 overflow-hidden rounded-[20px] h-260 sm:h-320">
                <img
                  src="/images/service-acc-2.jpg"
                  alt={`${service.title} engineering`}
                  className="size-full object-cover"
                />
              </div>
              <div className="lg:col-span-4 overflow-hidden rounded-[20px] h-260 sm:h-320">
                <img
                  src="/images/service-acc-3.jpg"
                  alt={`${service.title} collaboration`}
                  className="size-full object-cover"
                />
              </div>
            </div>

            {/* Bottom CTA Left + Description Right */}
            <div className="flex flex-col items-start justify-between gap-24 pt-8 lg:flex-row lg:items-center">
              <SplitButton
                left="Book a strategy call"
                right="24h reply"
                href="/contact"
                variant="light"
                accentDot
              />
              <p className="font-sans text-[15.5px] leading-[1.6] text-ghost-grey max-w-520">
                Unlock a focused, senior engineering pod for your{" "}
                {service.title.toLowerCase()} roadmap. Designed for founders and
                enterprise teams who want predictable velocity without agency
                bloat.
              </p>
            </div>
          </div>
        </section>

        {/* SECTION 6: CLOSING CTA (Dark BG) */}
        <section className="relative bg-[#09201b] px-16 py-72 lg:px-80 lg:py-112">
          <div className="mx-auto max-w-1440 flex flex-col items-start justify-between gap-32 rounded-[28px] border border-[#5dffc0]/20 bg-[#06130f] p-32 sm:p-56 lg:flex-row lg:items-center">
            <div className="flex flex-col gap-16 max-w-680">
              <span className="inline-flex w-fit items-center gap-8 rounded-full border border-[#5dffc0]/30 bg-[#0d2b22] px-14 py-5 font-sans text-[13px] font-semibold text-[#5dffc0]">
                Start {service.title}
              </span>
              <h2 className="font-display text-headline-10 font-semibold text-white">
                Ready to scope{" "}
                <span className="brand-gradient">your build?</span>
              </h2>
              <p className="text-body-20 text-ghost-grey">
                Tell us your timeline and goals—we&apos;ll reply within one
                business day.
              </p>
            </div>
            <SplitButton
              left="Book a strategy call"
              right="Contact us"
              href="/contact"
              variant="light"
              accentDot
            />
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}
