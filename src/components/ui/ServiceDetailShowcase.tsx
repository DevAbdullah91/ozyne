"use client";

import React, { useState } from "react";
import Link from "next/link";
import type { ServiceDetailItem } from "../studio";
import type { ServiceRichContent } from "../serviceDetailsCopy";
import { TornSeam } from "./TornSeam";

interface ServiceDetailShowcaseProps {
  service: ServiceDetailItem;
  rich: ServiceRichContent;
  relatedServices: ServiceDetailItem[];
}

function FeatureGlyph({ idx }: { idx: number }) {
  switch (idx % 9) {
    case 0:
      return (
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" className="size-20">
          <rect x="4" y="3" width="16" height="18" rx="2" />
          <path d="M8 7h8M8 11h8M8 15h5" />
        </svg>
      );
    case 1:
      return (
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" className="size-20">
          <path d="M12 3l9 16H3L12 3z" />
        </svg>
      );
    case 2:
      return (
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" className="size-20">
          <path d="M12 2L2 7l10 5 10-5-10-5zM2 17l10 5 10-5M2 12l10 5 10-5" />
        </svg>
      );
    case 3:
      return (
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" className="size-20">
          <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z" />
          <path d="M14 2v6h6M12 18v-6M9 15l3-3 3 3" />
        </svg>
      );
    case 4:
      return (
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" className="size-20">
          <path d="M3 10l9-7 9 7v10a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z" />
          <path d="M9 22V12h6v10" />
        </svg>
      );
    case 5:
      return (
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" className="size-20">
          <path d="M12 20v-9M12 11c-2.8 0-5-2.2-5-5 2.8 0 5 2.2 5 5zM12 14c2.8 0 5-2.2 5-5-2.8 0-5 2.2-5 5z" />
        </svg>
      );
    case 6:
      return (
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" className="size-20">
          <rect x="3" y="4" width="14" height="6" rx="1.5" />
          <path d="M17 7h2a2 2 0 0 1 2 2v2a2 2 0 0 1-2 2h-7v3" />
          <rect x="10" y="16" width="4" height="5" rx="1" />
        </svg>
      );
    case 7:
      return (
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" className="size-20">
          <circle cx="6" cy="12" r="2.5" />
          <circle cx="18" cy="6" r="2.5" />
          <circle cx="18" cy="18" r="2.5" />
          <path d="M8.3 10.9l7.4-3.8M8.3 13.1l7.4 3.8" />
        </svg>
      );
    default:
      return (
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" className="size-20">
          <circle cx="12" cy="12" r="9" />
          <path d="M3 12h18M12 3a14 14 0 0 1 0 18M12 3a14 14 0 0 0 0 18" />
        </svg>
      );
  }
}

export function ServiceDetailShowcase({
  service,
  rich,
  relatedServices,
}: ServiceDetailShowcaseProps) {
  const [activeDeliverable, setActiveDeliverable] = useState(0);

  const currentDeliverable =
    rich.deliverables[activeDeliverable] || rich.deliverables[0];
  const rows = [
    rich.featureGrid.items.slice(0, 3),
    rich.featureGrid.items.slice(3, 6),
    rich.featureGrid.items.slice(6, 9),
  ];

  return (
    <>
      <TornSeam inFlow topColor="#06130f" bottomColor="#ffffff" seed={1} />

      {/* ===================================================================
          SECTION 2 (White BG): EDITORIAL REALITY CHECK + DELIVERABLE LEDGER
      ==================================================================== */}
      <section
        className="relative px-16 py-72 lg:px-80 lg:py-112"
        style={{ backgroundColor: "#ffffff", color: "#06130f" }}
      >
        <div className="mx-auto max-w-1440 flex flex-col gap-64 lg:gap-88">
          {/* Top Editorial Split: Honest Friction + Layered Visual Stage */}
          <div className="grid grid-cols-1 items-center gap-40 lg:grid-cols-12 lg:gap-64">
            <div className="lg:col-span-5 flex flex-col gap-22">
              <div className="flex items-center gap-10">
                <span className="h-[2px] w-28 bg-[#eab34b]" />
                <span className="font-sans text-[12.5px] font-semibold uppercase tracking-[0.08em] text-[#087b55]">
                  02 · Why It Matters
                </span>
              </div>

              <h2 className="font-display text-[34px] sm:text-[44px] lg:text-[50px] font-semibold leading-[1.06] tracking-[-0.03em] text-[#06130f]">
                {rich.painHeading}
              </h2>

              <p className="font-sans text-[17px] leading-[1.6] text-[#31564b]">
                {rich.painIntro}
              </p>

              {/* Hairline Editorial Friction Rows (no boxy wrappers) */}
              <ul className="mt-4 flex flex-col divide-y divide-[#06130f]/12 border-y border-[#06130f]/12">
                {rich.pains.map((pain, idx) => (
                  <li
                    key={pain}
                    className="flex items-baseline gap-14 py-14 font-sans text-[15.5px] leading-[1.55] text-[#06130f]"
                  >
                    <span className="font-display text-[13px] font-semibold text-[#eab34b] tabular-nums shrink-0">
                      0{idx + 1}
                    </span>
                    <span>{pain}</span>
                  </li>
                ))}
              </ul>
            </div>

            {/* Right Layered Photography & Floating Telemetry Readout */}
            <div className="lg:col-span-7 relative">
              <div className="relative aspect-[16/11] w-full overflow-hidden rounded-[28px] bg-[#06130f] shadow-[0_32px_72px_rgba(6,19,15,0.16)]">
                <img
                  src={service.image}
                  alt={service.title}
                  className="size-full object-cover"
                />
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-0"
                  style={{
                    background:
                      "linear-gradient(180deg, rgba(6,19,15,0.05) 35%, rgba(6,19,15,0.72) 100%)",
                  }}
                />

                {/* Bottom Overlay Architectural Strip */}
                <div className="absolute inset-x-16 bottom-16 sm:inset-x-28 sm:bottom-28 flex flex-wrap items-end justify-between gap-16 rounded-[18px] border border-white/15 bg-[#06130f]/82 px-20 py-16 backdrop-blur-md text-white">
                  <div className="flex items-center gap-24 sm:gap-36">
                    <div>
                      <p className="font-sans text-[11px] font-semibold uppercase tracking-[0.08em] text-white/65">
                        Typical Timeline
                      </p>
                      <p className="mt-2 font-display text-[22px] sm:text-[26px] font-semibold text-white">
                        {service.timeline}
                      </p>
                    </div>
                    <span
                      aria-hidden="true"
                      className="h-32 w-[1px] bg-white/15"
                    />
                    <div>
                      <p className="font-sans text-[11px] font-semibold uppercase tracking-[0.08em] text-white/65">
                        Delivery Rhythm
                      </p>
                      <p className="mt-2 font-display text-[22px] sm:text-[26px] font-semibold text-[#f6d37a]">
                        {service.cadence}
                      </p>
                    </div>
                  </div>

                  <span className="inline-flex items-center gap-8 rounded-full border border-[#eab34b]/35 bg-[#eab34b]/15 px-12 py-5 font-sans text-[12px] font-semibold text-[#f6d37a]">
                    <span className="size-6 rounded-full bg-[#eab34b]" />
                    Senior-led pod
                  </span>
                </div>
              </div>
            </div>
          </div>

          {/* Bottom Architectural Split: Interactive Deliverables Index + Live Spotlight */}
          <div className="grid grid-cols-1 gap-36 border-t border-[#06130f]/12 pt-52 lg:grid-cols-12 lg:gap-56">
            <div className="lg:col-span-5 flex flex-col justify-between gap-24">
              <div className="flex flex-col gap-10">
                <span className="font-sans text-[12.5px] font-semibold uppercase tracking-[0.08em] text-[#087b55]">
                  What You Get Instead
                </span>
                <h3 className="font-display text-[30px] sm:text-[38px] font-semibold leading-[1.08] tracking-[-0.025em] text-[#06130f]">
                  {rich.deliverablesHeading}
                </h3>
              </div>

              {/* Active Deliverable Spotlight Card (Single Crisp Emerald Focal Block) */}
              <div className="rounded-[22px] bg-[#06130f] p-28 text-white shadow-[0_24px_48px_rgba(6,19,15,0.14)]">
                <div className="flex items-center justify-between">
                  <span className="font-sans text-[12px] font-semibold uppercase tracking-[0.08em] text-[#eab34b]">
                    Included · {String(activeDeliverable + 1).padStart(2, "0")} /{" "}
                    {String(rich.deliverables.length).padStart(2, "0")}
                  </span>
                  <span className="size-8 rounded-full bg-[#eab34b]" />
                </div>
                <h4 className="mt-16 font-display text-[24px] font-semibold leading-[1.18] text-white">
                  {currentDeliverable.title}
                </h4>
                <p className="mt-10 font-sans text-[15.5px] leading-[1.6] text-white/80">
                  {currentDeliverable.detail}
                </p>
              </div>
            </div>

            {/* Right Clean Hairline Interactive Index */}
            <div className="lg:col-span-7 flex flex-col divide-y divide-[#06130f]/12 border-y border-[#06130f]/12">
              {rich.deliverables.map((item, idx) => {
                const isSelected = idx === activeDeliverable;
                return (
                  <button
                    key={item.title}
                    type="button"
                    onClick={() => setActiveDeliverable(idx)}
                    onMouseEnter={() => setActiveDeliverable(idx)}
                    className={`group flex w-full items-start justify-between gap-20 py-22 px-16 text-left transition-colors cursor-pointer ${
                      isSelected
                        ? "bg-[#f6faf8]"
                        : "bg-transparent hover:bg-[#f6faf8]/60"
                    }`}
                  >
                    <div className="flex items-baseline gap-20">
                      <span
                        className={`font-display text-[15px] font-semibold tabular-nums transition-colors ${
                          isSelected ? "text-[#087b55]" : "text-[#06130f]/45"
                        }`}
                      >
                        {String(idx + 1).padStart(2, "0")}
                      </span>
                      <div className="flex flex-col gap-6">
                        <span
                          className={`font-display text-[21px] sm:text-[24px] font-semibold tracking-[-0.02em] transition-colors ${
                            isSelected ? "text-[#06130f]" : "text-[#06130f]/75"
                          }`}
                        >
                          {item.title}
                        </span>
                        <span className="font-sans text-[15px] leading-[1.55] text-[#31564b] max-w-560">
                          {item.detail}
                        </span>
                      </div>
                    </div>

                    <span
                      aria-hidden="true"
                      className={`mt-4 flex size-32 shrink-0 items-center justify-center rounded-full border transition-all ${
                        isSelected
                          ? "border-[#eab34b] bg-[#eab34b] text-[#06130f]"
                          : "border-[#06130f]/15 text-[#06130f]/40 group-hover:border-[#06130f]"
                      }`}
                    >
                      <svg
                        width="13"
                        height="13"
                        viewBox="0 0 24 24"
                        fill="none"
                        stroke="currentColor"
                        strokeWidth="2.4"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                      >
                        <path d="M5 12h14M13 6l6 6-6 6" />
                      </svg>
                    </span>
                  </button>
                );
              })}
            </div>
          </div>
        </div>
      </section>

      <TornSeam inFlow topColor="#ffffff" bottomColor="#081a15" seed={2} />

      {/* ===================================================================
          SECTION 3 (Dark Emerald #081a15): ARCHITECTURAL 3×3 FEATURE MATRIX
          Modeled on minimalist dashed-divider editorial grid
      ==================================================================== */}
      <section className="relative bg-[#081a15] px-16 py-72 text-white lg:px-80 lg:py-112">
        <div className="mx-auto max-w-1440 flex flex-col gap-44 lg:gap-56">
          {/* Split Header: Square Eyebrow + Large Title Left, Copy Right */}
          <div className="grid grid-cols-1 items-end gap-24 lg:grid-cols-12 lg:gap-48">
            <div className="lg:col-span-7 flex flex-col gap-16">
              <div className="inline-flex items-center gap-10">
                <span
                  aria-hidden="true"
                  className="size-8 rounded-[2px] bg-[#eab34b]"
                />
                <span className="font-sans text-[12px] font-semibold uppercase tracking-[0.1em] text-white/65">
                  {rich.featureGrid.eyebrow}
                </span>
              </div>
              <h2 className="font-display text-[36px] sm:text-[48px] lg:text-[58px] font-medium leading-[1.06] tracking-[-0.03em] text-white">
                {rich.featureGrid.heading}
              </h2>
            </div>

            <div className="lg:col-span-5 lg:pb-6">
              <p className="font-sans text-[16.5px] sm:text-[18px] leading-[1.6] text-white/75 max-w-[42ch] lg:ml-auto">
                {rich.featureGrid.intro}
              </p>
            </div>
          </div>

          {/* 3×3 Feature Matrix separated cleanly by subtle dashed lines */}
          <div className="flex flex-col border-b border-dashed border-white/15">
            {rows.map((row, rowIdx) => (
              <div
                key={rowIdx}
                className="grid grid-cols-1 gap-36 border-t border-dashed border-white/15 py-32 sm:grid-cols-2 lg:grid-cols-3 lg:gap-48 lg:py-44"
              >
                {row.map((item, colIdx) => {
                  const globalIdx = rowIdx * 3 + colIdx;
                  return (
                    <article
                      key={item.title}
                      className="flex flex-col items-start"
                    >
                      <span
                        aria-hidden="true"
                        className="text-white/75"
                      >
                        <FeatureGlyph idx={globalIdx} />
                      </span>
                      <h3 className="mt-16 font-display text-[19px] sm:text-[20px] font-semibold tracking-[-0.015em] text-white">
                        {item.title}
                      </h3>
                      <p className="mt-8 font-sans text-[15px] leading-[1.6] text-white/70 max-w-[34ch]">
                        {item.desc}
                      </p>
                    </article>
                  );
                })}
              </div>
            ))}
          </div>
        </div>
      </section>

      <TornSeam inFlow topColor="#081a15" bottomColor="#ffffff" seed={3} />

      {/* ===================================================================
          SECTION 4 (White BG): ASYMMETRIC BENTO SHOWCASE + STACK + RELATED
      ==================================================================== */}
      <section
        className="relative px-16 py-72 lg:px-80 lg:py-112"
        style={{ backgroundColor: "#ffffff", color: "#06130f" }}
      >
        <div className="mx-auto max-w-1440 flex flex-col gap-52 lg:gap-68">
          {/* Editorial Section Header */}
          <div className="flex flex-col gap-16 lg:flex-row lg:items-end lg:justify-between">
            <div className="flex flex-col gap-12 max-w-720">
              <div className="flex items-center gap-10">
                <span className="h-[2px] w-28 bg-[#087b55]" />
                <span className="font-sans text-[12.5px] font-semibold uppercase tracking-[0.08em] text-[#087b55]">
                  04 · Built For Real Work
                </span>
              </div>
              <h2 className="font-display text-headline-10 font-semibold text-[#06130f]">
                {rich.useCasesHeading}
              </h2>
            </div>

            <p className="font-sans text-[17px] leading-[1.6] text-[#31564b] max-w-480">
              {rich.useCasesIntro}
            </p>
          </div>

          {/* Asymmetric Architectural Bento Grid */}
          <div className="grid grid-cols-1 gap-18 lg:grid-cols-12">
            {/* Left Dominant Anchor Block (Dark Emerald + Massive Stat) */}
            <article className="lg:col-span-7 flex flex-col justify-between gap-40 rounded-[26px] bg-[#06130f] p-32 sm:p-44 text-white shadow-[0_24px_60px_rgba(6,19,15,0.14)]">
              <div className="flex flex-wrap items-center justify-between gap-12">
                <span className="inline-flex items-center gap-8 rounded-full border border-[#eab34b]/35 bg-[#0d2b22] px-14 py-5 font-sans text-[12.5px] font-semibold text-[#f6d37a]">
                  <span className="size-6 rounded-full bg-[#eab34b]" />
                  {rich.useCases[0].label}
                </span>
                <span className="font-sans text-[12.5px] font-medium text-white/55">
                  Featured scenario
                </span>
              </div>

              <div className="flex flex-col gap-14">
                <h3 className="font-display text-[30px] sm:text-[38px] lg:text-[42px] font-semibold leading-[1.08] tracking-[-0.025em] text-white">
                  {rich.useCases[0].title}
                </h3>
                <p className="font-sans text-[16.5px] sm:text-[18px] leading-[1.6] text-white/80 max-w-520">
                  {rich.useCases[0].desc}
                </p>
              </div>

              <div className="flex flex-wrap items-end justify-between gap-20 border-t border-white/12 pt-24">
                <div>
                  <p className="font-display text-[48px] sm:text-[60px] font-semibold leading-none tracking-[-0.03em] text-[#f6d37a]">
                    {rich.stats[0].value}
                  </p>
                  <p className="mt-8 font-sans text-[14.5px] font-medium text-white/75">
                    {rich.stats[0].label}
                  </p>
                </div>

                <Link
                  href="/contact"
                  className="inline-flex items-center gap-8 rounded-full border border-white/20 bg-white/8 px-18 py-10 font-sans text-[13.5px] font-semibold text-white transition-colors hover:border-[#eab34b] hover:bg-[#eab34b] hover:text-[#06130f]"
                >
                  <span>Build this workflow</span>
                  <svg
                    width="14"
                    height="14"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2.2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    aria-hidden="true"
                  >
                    <path d="M7 17L17 7M17 7H7M17 7V17" />
                  </svg>
                </Link>
              </div>
            </article>

            {/* Right Asymmetric Stack */}
            <div className="lg:col-span-5 flex flex-col gap-18">
              {/* Top Warm Sand Block */}
              <article className="flex flex-1 flex-col justify-between gap-24 rounded-[26px] bg-[#f3ede0] p-28 sm:p-36 text-[#06130f]">
                <span className="inline-flex w-fit rounded-full border border-[#06130f]/15 bg-white px-12 py-4 font-sans text-[12px] font-semibold text-[#06130f]">
                  {rich.useCases[1].label}
                </span>
                <div className="flex flex-col gap-8">
                  <h3 className="font-display text-[24px] sm:text-[26px] font-semibold leading-[1.16] tracking-[-0.02em] text-[#06130f]">
                    {rich.useCases[1].title}
                  </h3>
                  <p className="font-sans text-[15px] leading-[1.58] text-[#31564b]">
                    {rich.useCases[1].desc}
                  </p>
                </div>
              </article>

              {/* Bottom Split Row: Pine Emerald + Champagne Gold Stat */}
              <div className="grid grid-cols-1 gap-18 sm:grid-cols-12">
                <article className="sm:col-span-7 flex flex-col justify-between gap-20 rounded-[24px] bg-[#0b241d] p-24 sm:p-28 text-white">
                  <span className="font-sans text-[12px] font-semibold uppercase tracking-[0.06em] text-[#f6d37a]">
                    {rich.useCases[2].label}
                  </span>
                  <div className="flex flex-col gap-8">
                    <h3 className="font-display text-[20px] font-semibold leading-[1.2] text-white">
                      {rich.useCases[2].title}
                    </h3>
                    <p className="font-sans text-[14.5px] leading-[1.55] text-white/80">
                      {rich.useCases[2].desc}
                    </p>
                  </div>
                </article>

                <div className="sm:col-span-5 flex flex-col justify-between gap-20 rounded-[24px] bg-[#eab34b] p-24 sm:p-28 text-[#06130f]">
                  <span className="size-8 rounded-full bg-[#06130f]" />
                  <div>
                    <p className="font-display text-[38px] sm:text-[42px] font-semibold leading-none tracking-[-0.03em]">
                      {rich.stats[1].value}
                    </p>
                    <p className="mt-10 font-sans text-[13.5px] font-semibold leading-[1.4] text-[#06130f]/85">
                      {rich.stats[1].label}
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Sleek Single-Bar Stack Lockup Strip */}
          <div className="grid grid-cols-1 items-center gap-24 border-y border-[#06130f]/12 py-28 lg:grid-cols-12">
            <p className="lg:col-span-4 font-sans text-[15px] font-medium leading-[1.5] text-[#31564b]">
              {rich.toolsNote}
            </p>
            <div className="lg:col-span-8 grid grid-cols-2 divide-y sm:divide-y-0 sm:grid-cols-4 sm:divide-x divide-[#06130f]/12">
              {rich.tools.map((tool) => (
                <div
                  key={tool.name}
                  className="flex items-center gap-12 px-16 py-12 sm:py-4"
                >
                  <img
                    src={tool.icon}
                    alt=""
                    aria-hidden="true"
                    className="size-28 shrink-0 object-contain"
                  />
                  <span className="font-display text-[15px] font-semibold text-[#06130f]">
                    {tool.name}
                  </span>
                </div>
              ))}
            </div>
          </div>

          {/* Clean Hairline Related Services Index (Zero generic boxes) */}
          <div className="flex flex-col gap-20">
            <div className="flex flex-wrap items-center justify-between gap-12">
              <span className="font-sans text-[13px] font-semibold uppercase tracking-[0.06em] text-[#087b55]">
                Explore Related Capabilities
              </span>
              <Link
                href="/services"
                className="font-sans text-[14px] font-semibold text-[#06130f] hover:text-[#087b55] transition-colors"
              >
                All 12 services
              </Link>
            </div>

            <div className="grid grid-cols-1 divide-y md:divide-y-0 md:grid-cols-3 md:divide-x divide-[#06130f]/12 border-y border-[#06130f]/12">
              {relatedServices.map((rel) => (
                <Link
                  key={rel.slug}
                  href={`/services/${rel.slug}`}
                  className="group flex flex-col justify-between gap-16 py-24 md:px-24 first:md:pl-0 last:md:pr-0 transition-colors hover:bg-[#f6faf8]"
                >
                  <div className="flex items-center justify-between">
                    <span className="font-sans text-[12px] font-semibold uppercase tracking-[0.06em] text-[#087b55]">
                      {rel.num} · {rel.eyebrow}
                    </span>
                    <svg
                      width="15"
                      height="15"
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="2.2"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      aria-hidden="true"
                      className="text-[#06130f]/45 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-[#06130f]"
                    >
                      <path d="M7 17L17 7M17 7H7M17 7V17" />
                    </svg>
                  </div>
                  <div className="flex flex-col gap-6">
                    <h3 className="font-display text-[22px] font-semibold text-[#06130f] group-hover:text-[#087b55] transition-colors">
                      {rel.title}
                    </h3>
                    <p className="font-sans text-[14.5px] leading-[1.55] text-[#31564b]">
                      {rel.body}
                    </p>
                  </div>
                </Link>
              ))}
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
