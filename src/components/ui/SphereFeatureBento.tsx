"use client";

import React, { useEffect, useState } from "react";
import type { ServiceDetailItem } from "../studio";
import type { ServiceRichContent } from "../serviceDetailsCopy";

interface SphereFeatureBentoProps {
  service: ServiceDetailItem;
  rich: ServiceRichContent;
}

const REGIONS = [
  {
    code: "PK",
    city: "Karachi HQ",
    metric: "150+ Builds",
    sub: "Kolachi IT Park Core Team",
    note: "Senior engineers & product leads",
  },
  {
    code: "AE",
    city: "Dubai, UAE",
    metric: "< 1.2s Edge",
    sub: "MENA Cloud & ERP Nodes",
    note: "English & Arabic regional rollout",
  },
  {
    code: "GB",
    city: "London, UK",
    metric: "99.98% SLA",
    sub: "GDPR & Enterprise Billing",
    note: "Live support across EMEA hours",
  },
  {
    code: "US",
    city: "San Francisco",
    metric: "14d Sprints",
    sub: "AWS, Vercel & Stripe Stack",
    note: "Seamless US timezone sync",
  },
];

const WHEEL_POOL = [
  { name: "Ozyne Core", icon: "/images/ozyne-logo-mark.png" },
  { name: "Next.js", icon: "/icons/stack/nextjs.svg" },
  { name: "OpenAI", icon: "/icons/stack/openai.svg" },
  { name: "Stripe", icon: "/icons/stack/stripe.svg" },
  { name: "PostgreSQL", icon: "/icons/stack/postgres.svg" },
  { name: "WhatsApp", icon: "/icons/stack/whatsapp.svg" },
  { name: "Figma", icon: "/icons/stack/figma.svg" },
];

export function SphereFeatureBento({
  service,
  rich,
}: SphereFeatureBentoProps) {
  const [activeDoc, setActiveDoc] = useState(0);
  const [activeRegion, setActiveRegion] = useState(1);
  const [activeWheel, setActiveWheel] = useState(0);
  const [paused, setPaused] = useState(false);

  // Merge service-specific tools cleanly to the top of the vertical stack wheel
  const wheelItems = React.useMemo(() => {
    const merged = [...rich.tools];
    for (const extra of WHEEL_POOL) {
      if (!merged.some((m) => m.icon === extra.icon)) {
        merged.push(extra);
      }
    }
    return merged.slice(0, 6);
  }, [rich.tools]);

  useEffect(() => {
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduced || paused) return;

    const timer = setInterval(() => {
      setActiveDoc((prev) => (prev + 1) % 4);
      setActiveRegion((prev) => (prev + 1) % REGIONS.length);
      setActiveWheel((prev) => (prev + 1) % wheelItems.length);
    }, 2600);

    return () => clearInterval(timer);
  }, [paused, wheelItems.length]);

  const prevWheel =
    wheelItems[(activeWheel - 1 + wheelItems.length) % wheelItems.length];
  const currWheel = wheelItems[activeWheel % wheelItems.length];
  const nextWheel = wheelItems[(activeWheel + 1) % wheelItems.length];

  const currentReg = REGIONS[activeRegion];

  return (
    <section
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
      className="relative bg-[#06130f] px-16 py-72 text-white lg:px-80 lg:py-112"
    >
      <div className="mx-auto max-w-1280 flex flex-col gap-36 lg:gap-48">
        {/* Top Clean Asymmetric Display Heading matching reference */}
        <h2 className="max-w-[18ch] font-display text-[38px] sm:text-[50px] lg:text-[58px] font-medium leading-[1.06] tracking-[-0.03em] text-white">
          A complete {service.title.toLowerCase()} system built in,{" "}
          <span className="text-[#f6d37a]">not bolted on</span>
        </h2>

        {/* Bento Grid: 2 Top Equal Interactive Cards + 1 Full-Width Bottom Wheel Card */}
        <div className="grid grid-cols-1 gap-16 lg:grid-cols-2">
          {/* LEFT CARD: Interactive Verification Engine Radar */}
          <article className="flex flex-col justify-between rounded-[20px] border border-white/8 bg-[#0b1f19] p-28 sm:p-36 min-h-420">
            {/* Interactive Optical Radar Frame */}
            <div className="relative flex h-240 w-full items-center justify-center overflow-hidden rounded-[14px] bg-[#071611] border border-white/6">
              {/* Four Mini Spec Documents positioned around the center crosshair */}
              {[
                { label: rich.deliverables[0]?.title.split(" ").slice(0, 2).join(" ") || "Architecture", pos: "top-18 left-20 sm:left-32" },
                { label: rich.deliverables[1]?.title.split(" ").slice(0, 2).join(" ") || "Workflows", pos: "top-18 right-20 sm:right-32" },
                { label: rich.deliverables[2]?.title.split(" ").slice(0, 2).join(" ") || "Security", pos: "bottom-18 left-20 sm:left-32" },
                { label: rich.deliverables[3]?.title.split(" ").slice(0, 2).join(" ") || "Reporting", pos: "bottom-18 right-20 sm:right-32" },
              ].map((doc, idx) => {
                const isLit = idx === activeDoc;
                return (
                  <button
                    key={doc.label}
                    type="button"
                    onClick={() => setActiveDoc(idx)}
                    className={`absolute ${doc.pos} w-116 sm:w-132 rounded-[10px] border px-12 py-10 text-left transition-all duration-500 cursor-pointer ${
                      isLit
                        ? "border-[#eab34b]/60 bg-[#0d2b22] shadow-[0_0_24px_rgba(234,179,75,0.2)] scale-105"
                        : "border-white/8 bg-[#091b15]/80 opacity-55 hover:opacity-90"
                    }`}
                  >
                    <div className="flex items-center justify-between gap-6">
                      <span className="truncate font-sans text-[11px] font-semibold text-white/90">
                        {doc.label}
                      </span>
                      <span
                        className={`size-6 shrink-0 rounded-full transition-colors ${
                          isLit ? "bg-[#eab34b]" : "bg-white/25"
                        }`}
                      />
                    </div>
                    <div className="mt-8 space-y-4">
                      <span className="block h-3 w-4/5 rounded-full bg-white/15" />
                      <span className="block h-3 w-3/5 rounded-full bg-white/10" />
                    </div>
                    {isLit && (
                      <span className="mt-8 inline-block rounded-[4px] bg-[#eab34b] px-6 py-2 font-sans text-[10px] font-bold text-[#06130f]">
                        Verified
                      </span>
                    )}
                  </button>
                );
              })}

              {/* Center Glowing Crosshair Reticle */}
              <div
                aria-hidden="true"
                className="relative flex size-64 items-center justify-center"
              >
                <span
                  className="absolute h-28 w-[2px] -top-16 rounded-full transition-opacity duration-500"
                  style={{
                    background:
                      "linear-gradient(to top, #eab34b, transparent)",
                    opacity: activeDoc < 2 ? 1 : 0.25,
                  }}
                />
                <span
                  className="absolute h-28 w-[2px] -bottom-16 rounded-full transition-opacity duration-500"
                  style={{
                    background:
                      "linear-gradient(to bottom, #eab34b, transparent)",
                    opacity: activeDoc >= 2 ? 1 : 0.25,
                  }}
                />
                <span
                  className="absolute w-28 h-[2px] -left-16 rounded-full transition-opacity duration-500"
                  style={{
                    background:
                      "linear-gradient(to left, #ffffff, transparent)",
                    opacity: activeDoc % 2 === 0 ? 1 : 0.25,
                  }}
                />
                <span
                  className="absolute w-28 h-[2px] -right-16 rounded-full transition-opacity duration-500"
                  style={{
                    background:
                      "linear-gradient(to right, #ffffff, transparent)",
                    opacity: activeDoc % 2 === 1 ? 1 : 0.25,
                  }}
                />
                <span className="size-8 rounded-full border border-[#eab34b] bg-[#06130f]" />
              </div>
            </div>

            {/* Card Footer Narrative */}
            <div className="pt-28">
              <h3 className="font-display text-[22px] sm:text-[24px] font-semibold tracking-[-0.02em] text-white">
                Smart workflow checks
              </h3>
              <p className="mt-8 font-sans text-[15px] leading-[1.6] text-white/70">
                Every workflow in {service.title.toLowerCase()} is reviewed cleanly before launch, tested against edge cases, and logged with clear audit trails.
              </p>
            </div>
          </article>

          {/* RIGHT CARD: Global Region & Delivery Tick Ruler */}
          <article className="flex flex-col justify-between rounded-[20px] border border-white/8 bg-[#0b1f19] p-28 sm:p-36 min-h-420">
            <div className="relative flex h-240 w-full flex-col items-center justify-center overflow-hidden rounded-[14px] bg-[#071611] border border-white/6 px-20">
              {/* Highlighted Big Metric */}
              <div className="text-center">
                <p className="font-display text-[28px] sm:text-[34px] font-semibold tracking-[-0.025em] text-white tabular-nums">
                  {currentReg.metric}
                </p>
                <p className="mt-2 font-sans text-[13px] font-medium text-white/55">
                  {currentReg.sub}
                </p>
              </div>

              {/* Horizontal Ruler Bar + Needle */}
              <div className="relative my-18 flex w-full max-w-380 items-center justify-between px-8">
                {Array.from({ length: 29 }).map((_, i) => {
                  const isCenter = i === 14;
                  const isMedium = i % 7 === 0;
                  return (
                    <span
                      key={i}
                      className={`block w-[1.5px] rounded-full transition-colors ${
                        isCenter
                          ? "h-18 bg-[#eab34b] shadow-[0_0_12px_rgba(234,179,75,0.8)]"
                          : isMedium
                            ? "h-10 bg-white/30"
                            : "h-6 bg-white/12"
                      }`}
                    />
                  );
                })}
              </div>

              {/* Region Selector Pills */}
              <div className="flex flex-wrap items-center justify-center gap-8">
                {REGIONS.map((reg, idx) => {
                  const isSel = idx === activeRegion;
                  return (
                    <button
                      key={reg.code}
                      type="button"
                      onClick={() => setActiveRegion(idx)}
                      className={`inline-flex items-center gap-6 rounded-[8px] border px-10 py-5 font-sans text-[12px] font-semibold transition-all cursor-pointer ${
                        isSel
                          ? "border-[#eab34b]/60 bg-[#0d2b22] text-white shadow-sm scale-105"
                          : "border-white/8 bg-[#0b1f19]/60 text-white/50 hover:text-white/85"
                      }`}
                    >
                      <span
                        className={`size-6 rounded-full ${
                          isSel ? "bg-[#eab34b]" : "bg-white/25"
                        }`}
                      />
                      <span>{reg.code}</span>
                    </button>
                  );
                })}
              </div>

              <p className="mt-14 font-sans text-[12.5px] text-white/55">
                {currentReg.city} · {currentReg.note}
              </p>
            </div>

            {/* Card Footer Narrative */}
            <div className="pt-28">
              <h3 className="font-display text-[22px] sm:text-[24px] font-semibold tracking-[-0.02em] text-white">
                Built across 18 countries
              </h3>
              <p className="mt-8 font-sans text-[15px] leading-[1.6] text-white/70">
                Direct engineering collaboration across Karachi, Dubai, London, and San Francisco—reliable local delivery without timezone gaps.
              </p>
            </div>
          </article>

          {/* BOTTOM FULL-WIDTH CARD: Integrations Vertical Wheel */}
          <article className="lg:col-span-2 grid grid-cols-1 items-center gap-32 rounded-[20px] border border-white/8 bg-[#0b1f19] p-28 sm:p-44 lg:grid-cols-12">
            <div className="lg:col-span-6 flex h-full flex-col justify-between gap-28">
              <div className="flex flex-col items-start gap-16">
                <span className="inline-flex items-center gap-8 rounded-[6px] border border-white/12 bg-[#06130f] px-12 py-5 font-sans text-[12px] font-semibold text-white/80">
                  <span className="size-6 rounded-full bg-[#eab34b]" />
                  Integrations
                </span>

                <h3 className="font-display text-[32px] sm:text-[42px] font-medium leading-[1.06] tracking-[-0.03em] text-white">
                  Keep your stack.
                  <br />
                  Just add <span className="text-[#f6d37a]">Ozyne.</span>
                </h3>
              </div>

              <p className="font-sans text-[16px] leading-[1.6] text-white/70 max-w-440">
                Connects cleanly to the billing, cloud, database, and AI tools
                you already run:{" "}
                <span className="text-white/95 font-medium">
                  {rich.tools.map((t) => t.name).join(", ")}
                </span>{" "}
                and beyond.
              </p>
            </div>

            {/* Right Interactive Vertical Stack Slot + Tick Ruler */}
            <div className="lg:col-span-6 relative flex h-260 items-center justify-center gap-28 overflow-hidden rounded-[16px] bg-[#071611] border border-white/6 px-20">
              {/* Vertical 3-Tile Roll Slot */}
              <div className="flex flex-col items-center gap-12">
                {/* Top Faded Previous Icon */}
                <button
                  type="button"
                  onClick={() =>
                    setActiveWheel(
                      (prev) => (prev - 1 + wheelItems.length) % wheelItems.length,
                    )
                  }
                  aria-label={`Select ${prevWheel.name}`}
                  className="flex size-68 items-center justify-center rounded-[16px] border border-white/15 bg-white/90 p-16 opacity-25 transition-all hover:opacity-65 cursor-pointer"
                >
                  <img
                    src={prevWheel.icon}
                    alt=""
                    className="size-full object-contain"
                  />
                </button>

                {/* Center Spotlight Tile */}
                <div className="flex size-92 items-center justify-center rounded-[22px] border border-[#eab34b]/55 bg-white p-20 shadow-[0_18px_40px_rgba(0,0,0,0.45)] ring-4 ring-[#eab34b]/15 transition-all duration-300">
                  <img
                    src={currWheel.icon}
                    alt={currWheel.name}
                    className="size-full object-contain"
                  />
                </div>

                {/* Bottom Faded Next Icon */}
                <button
                  type="button"
                  onClick={() =>
                    setActiveWheel((prev) => (prev + 1) % wheelItems.length)
                  }
                  aria-label={`Select ${nextWheel.name}`}
                  className="flex size-68 items-center justify-center rounded-[16px] border border-white/15 bg-white/90 p-16 opacity-25 transition-all hover:opacity-65 cursor-pointer"
                >
                  <img
                    src={nextWheel.icon}
                    alt=""
                    className="size-full object-contain"
                  />
                </button>
              </div>

              {/* Active Label + Right Vertical Ruler Indicator */}
              <div className="hidden sm:flex flex-col items-start gap-6 min-w-120">
                <span className="font-sans text-[11.5px] font-semibold uppercase tracking-[0.08em] text-[#f6d37a]">
                  Connected
                </span>
                <span className="font-display text-[20px] font-semibold text-white">
                  {currWheel.name}
                </span>
              </div>

              {/* Right Edge Vertical Ruler Ticks */}
              <div
                aria-hidden="true"
                className="pointer-events-none absolute right-14 inset-y-24 flex flex-col items-end justify-between"
              >
                {Array.from({ length: 13 }).map((_, i) => (
                  <span
                    key={i}
                    className={`block h-[1.5px] rounded-full ${
                      i === 6
                        ? "w-18 bg-[#eab34b] shadow-[0_0_10px_rgba(234,179,75,0.9)]"
                        : i % 3 === 0
                          ? "w-10 bg-white/30"
                          : "w-6 bg-white/15"
                    }`}
                  />
                ))}
              </div>
            </div>
          </article>
        </div>
      </div>
    </section>
  );
}
