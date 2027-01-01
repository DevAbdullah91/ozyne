"use client";

import React, { useState } from "react";
import { TornSeam } from "../ui/TornSeam";
import { SplitButton } from "../ui/SplitButton";
import { SummitHero } from "../ui/SummitHero";
import { ArchitecturalCta } from "../ui/ArchitecturalCta";
import { SERVICE_CATALOG } from "../studio";

export function ServicesPageContent() {
  const [openIdx, setOpenIdx] = useState(0);

  return (
    <main className="overflow-x-clip bg-off-white text-ink">
      {/* SECTION 1: FULL-SCREEN EDITORIAL SUMMIT HERO */}
      <SummitHero
        id="services-hero"
        badge="Ozyne Capabilities · Built for Scale"
        titlePrefix="Systems that move"
        titleAccent="ambitious"
        titleSuffix="businesses forward."
        subtitle="We run an integrated engineering motion across web, AI automation, and Vault ERP so your operations scale without friction."
        ctaLabel="Start a project"
        ctaHref="/contact"
        bottomPill="150+ Products Shipped Across 18 Countries"
        bottomItems={[
          "ApexPay",
          "Vault ERP",
          "OmniFlow AI",
          "FlowMetrics",
          "Vespera",
          "Solace Cyber",
          "Aura Maison",
          "Ozyne Cloud",
        ]}
      />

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
              12 Core Disciplines · Every Capability Your Growth Needs
            </span>
            <h2 className="font-display text-headline-10 font-semibold text-[#0b1f19]">
              Choose a capability to explore.
            </h2>
          </div>

          <div className="flex flex-col divide-y divide-[#0b1f19]/12 border-y border-[#0b1f19]/12">
            {SERVICE_CATALOG.map((srv, idx) => {
              const isOpen = idx === openIdx;
              return (
                <div key={srv.slug} className="py-24 lg:py-32">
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
                          {srv.body} {srv.detail}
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

      <TornSeam topColor="#ffffff" bottomColor="#06130f" seed={2} />

      {/* SECTION 3: ARCHITECTURAL SKY CLOSING CTA (Dark BG) */}
      <ArchitecturalCta id="services-cta" />
    </main>
  );
}
