"use client";

import React, { useState } from "react";
import { TornSeam } from "../ui/TornSeam";
import { SplitButton } from "../ui/SplitButton";
import { whatsapp } from "../studio";

const SERVICES_LIST = [
  {
    slug: "web-development",
    num: "01",
    eyebrow: "Digital presence",
    title: "Web platforms",
    desc: "Websites, stores, and customer portals engineered with Next.js and React—built for speed, conversion, and effortless content updates.",
    tags: ["Strategy", "UX/UI", "Next.js & React"],
    image: "/images/service-acc-1.jpg",
  },
  {
    slug: "software-development",
    num: "02",
    eyebrow: "Operational leverage",
    title: "Custom software",
    desc: "Purpose-built internal tools, client portals, and APIs that replace spreadsheet handoffs and connect directly to your existing stack.",
    tags: ["Architecture", "Automation", "Integrations"],
    image: "/images/service-acc-2.jpg",
  },
  {
    slug: "mobile-development",
    num: "03",
    eyebrow: "Always within reach",
    title: "Mobile products",
    desc: "iOS and Android applications with native speed, biometric sign-in, offline sync, and push notifications.",
    tags: ["iOS", "Android", "Product design"],
    image: "/images/service-acc-3.jpg",
  },
  {
    slug: "ai-automation",
    num: "04",
    eyebrow: "Intelligence that works",
    title: "AI automation",
    desc: "Autonomous LangGraph and WhatsApp agents wired into your CRM and ERP—resolving tickets and routing decisions with human-in-the-loop guardrails.",
    tags: ["AI agents", "RAG", "Workflows"],
    image: "/images/service-acc-4.jpg",
  },
  {
    slug: "erp-solutions",
    num: "05",
    eyebrow: "One source of truth",
    title: "Vault ERP",
    desc: "Connected multi-branch inventory, procurement, payroll, and general ledger accounting so teams trace every sale from warehouse to ledger.",
    tags: ["Inventory", "Finance", "Reporting"],
    image: "/images/service-acc-5.jpg",
  },
  {
    slug: "digital-marketing",
    num: "06",
    eyebrow: "Momentum by design",
    title: "Growth systems",
    desc: "Technical SEO, high-converting landing pages, and 4K product motion films that turn attention into measurable pipeline.",
    tags: ["SEO", "Content", "Campaigns"],
    image: "/images/service-acc-6.jpg",
  },
];

export function ServicesPageContent() {
  const [openIdx, setOpenIdx] = useState(0);

  return (
    <main className="overflow-x-clip bg-off-white text-ink">
      {/* SECTION 1: FULL-SCREEN EDITORIAL HERO (Dark BG) */}
      <section
        id="services-hero"
        className="seam-room relative isolate flex min-h-screen flex-col justify-center overflow-hidden bg-[#06130f] px-16 pt-128 pb-72 lg:px-80 lg:pt-160 lg:pb-104"
      >
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -top-120 right-0 size-520 rounded-full opacity-15 blur-3xl"
          style={{
            background:
              "radial-gradient(circle, rgba(93,255,192,0.4) 0%, rgba(124,92,255,0.15) 50%, transparent 75%)",
          }}
        />
        <div className="mx-auto w-full max-w-1440 relative z-10 flex flex-col gap-28">
          <span className="inline-flex w-fit items-center gap-8 rounded-full border border-[#5dffc0]/30 bg-[#0d2b22] px-14 py-6 font-sans text-[13px] font-semibold text-[#5dffc0]">
            <span className="size-6 rounded-full bg-[#5dffc0]" />
            Ozyne Solutions · Capabilities
          </span>

          <h1 className="font-display text-[48px] sm:text-[68px] lg:text-[88px] font-normal leading-[1.02] tracking-[-0.035em] text-[#5dffc0] max-w-1160">
            Systems that move the business forward.
          </h1>

          <p className="font-sans text-[19px] sm:text-[22px] leading-[1.55] text-ghost-grey max-w-760">
            Strategy, design, engineering, and AI automation in one senior
            team—built around what your business needs next.
          </p>

          <div className="flex flex-wrap items-center gap-16 pt-8">
            <SplitButton
              left="Start a project"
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

      {/* SECTION 2: INTERACTIVE SERVICES ACCORDION (White BG) */}
      <section
        id="services-list"
        className="relative px-16 py-72 lg:px-80 lg:py-112"
        style={{ backgroundColor: "#ffffff", color: "#0b1f19" }}
      >
        <div className="mx-auto max-w-1440 flex flex-col gap-40 lg:gap-56">
          <div className="flex flex-col gap-14 max-w-760">
            <span className="font-sans text-[13px] font-semibold tracking-[0.06em] uppercase text-[#0d8a63]">
              06 Core Capabilities
            </span>
            <h2 className="font-display text-headline-10 font-semibold text-[#0b1f19]">
              Choose a capability to explore.
            </h2>
          </div>

          <div className="flex flex-col divide-y divide-[#0b1f19]/12 border-y border-[#0b1f19]/12">
            {SERVICES_LIST.map((srv, idx) => {
              const isOpen = idx === openIdx;
              return (
                <div key={srv.num} className="py-24 lg:py-32">
                  <button
                    type="button"
                    aria-expanded={isOpen}
                    onClick={() => setOpenIdx(isOpen ? -1 : idx)}
                    className="flex w-full items-center justify-between gap-16 text-left cursor-pointer group"
                  >
                    <div className="flex items-baseline gap-16 sm:gap-28">
                      <span className="font-sans text-[14px] font-semibold text-[#0d8a63] tabular-nums">
                        {srv.num}
                      </span>
                      <span className="font-display text-[28px] sm:text-[38px] font-semibold tracking-[-0.025em] text-[#0b1f19] group-hover:text-[#0d8a63] transition-colors">
                        {srv.title}
                      </span>
                    </div>

                    <span
                      className={`flex size-44 shrink-0 items-center justify-center rounded-full border transition-all duration-300 ${
                        isOpen
                          ? "rotate-45 border-[#0d8a63] bg-[#0d8a63] text-white"
                          : "border-[#0b1f19]/20 text-[#0b1f19] group-hover:border-[#0d8a63]"
                      }`}
                    >
                      +
                    </span>
                  </button>

                  {isOpen && (
                    <div className="mt-28 grid grid-cols-1 items-center gap-32 lg:grid-cols-12 lg:gap-48">
                      <div className="lg:col-span-7 flex flex-col items-start gap-20 lg:pl-48">
                        <span className="font-sans text-[13px] font-semibold uppercase tracking-[0.06em] text-[#0d8a63]">
                          {srv.eyebrow}
                        </span>
                        <p className="font-sans text-[17px] sm:text-[19px] leading-[1.6] text-[#3c5249] max-w-600">
                          {srv.desc}
                        </p>
                        <div className="flex flex-wrap gap-8">
                          {srv.tags.map((tag) => (
                            <span
                              key={tag}
                              className="rounded-full border border-[#0b1f19]/12 bg-[#f6faf8] px-14 py-6 font-sans text-[13px] font-semibold text-[#0b1f19]"
                            >
                              {tag}
                            </span>
                          ))}
                        </div>
                        <div className="pt-4">
                          <SplitButton
                            left={`Explore ${srv.title}`}
                            right="View details"
                            href={`/services/${srv.slug}`}
                            variant="dark"
                            accentDot
                          />
                        </div>
                      </div>

                      <div className="lg:col-span-5">
                        <div className="relative aspect-[4/3] w-full overflow-hidden rounded-[20px] bg-[#f2f7f4] shadow-[0_20px_50px_rgba(11,31,25,0.1)]">
                          <img
                            src={srv.image}
                            alt={srv.title}
                            className="size-full object-cover"
                          />
                        </div>
                      </div>
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      </section>

      <TornSeam topColor="#ffffff" bottomColor="#09201b" seed={2} />

      {/* SECTION 3: CLOSING CTA (Dark BG) */}
      <section
        id="services-cta"
        className="seam-room relative bg-[#09201b] px-16 py-72 lg:px-80 lg:py-112"
      >
        <div className="mx-auto max-w-1440 flex flex-col items-start justify-between gap-32 rounded-[28px] border border-[#5dffc0]/20 bg-[#06130f] p-32 sm:p-56 lg:flex-row lg:items-center">
          <div className="flex flex-col gap-16 max-w-680">
            <span className="inline-flex w-fit items-center gap-8 rounded-full border border-[#5dffc0]/30 bg-[#0d2b22] px-14 py-5 font-sans text-[13px] font-semibold text-[#5dffc0]">
              Ready to build
            </span>
            <h2 className="font-display text-headline-10 font-semibold text-white">
              Build the system{" "}
              <span className="brand-gradient">your next stage needs.</span>
            </h2>
            <p className="text-body-20 text-ghost-grey">
              Share your goals and timeline—our senior engineering team will
              reply within one business day.
            </p>
          </div>

          <SplitButton
            left="Start a conversation"
            right="Contact us"
            href="/contact"
            variant="light"
            accentDot
          />
        </div>
      </section>
    </main>
  );
}
