"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";
import { BrandLogo } from "../ui/BrandLogo";

interface PillarSlide {
  num: string;
  tabLabel: string;
  badge: string;
  slug: string;
  titleWhite: string;
  titleAccent: string;
  benefitSummary: string;
  replacesTitle: string;
  replacesSub: string;
  metricValue: string;
  metricLabel: string;
  syncTitle: string;
  syncSub: string;
  guaranteeWhite: string;
  guaranteeAccent: string;
  guaranteeSub: string;
  footerNote: string;
  coinLeft: string;
  coinRight: string;
  coinEdge: string;
}

const PILLARS: PillarSlide[] = [
  {
    num: "01",
    tabLabel: "All-in-One ERP",
    badge: "Run daily operations cleanly",
    slug: "erp-solutions",
    titleWhite: "Billing & stock",
    titleAccent: "in sync.",
    benefitSummary:
      "Connect sales, warehouse stock, supplier bills, and payroll in one place so you never chase scattered spreadsheets.",
    replacesTitle: "No messy sheets",
    replacesSub: "Replaces double entry across stores",
    metricValue: "1 View",
    metricLabel: "Stock, staff & accounts live",
    syncTitle: "Matched",
    syncSub: "Orders, stock & accounts stay aligned",
    guaranteeWhite: "Owned",
    guaranteeAccent: "by you.",
    guaranteeSub: "Safe setup on your own accounts",
    footerNote: "Built so owners see profit clearly without waiting days for reports",
    coinLeft: "STOCK",
    coinRight: "VAULT",
    coinEdge: "CASH",
  },
  {
    num: "02",
    tabLabel: "AI Assistants",
    badge: "Save hours of manual replies",
    slug: "ai-automation",
    titleWhite: "Instant replies",
    titleAccent: "day & night.",
    benefitSummary:
      "Helpful assistants handle routine WhatsApp, email, and order questions using your exact rules—while your staff stay in charge.",
    replacesTitle: "Zero wait time",
    replacesSub: "Replies in English, Urdu & Arabic",
    metricValue: "88%",
    metricLabel: "Fewer repeat manual tasks",
    syncTitle: "Careful",
    syncSub: "Hands off to humans anytime needed",
    guaranteeWhite: "Strict",
    guaranteeAccent: "safety.",
    guaranteeSub: "Answers only from your approved docs",
    footerNote: "Designed to remove inbox busywork without annoying customers",
    coinLeft: "CHAT",
    coinRight: "OZYNE",
    coinEdge: "INBOX",
  },
  {
    num: "03",
    tabLabel: "Web & Mobile",
    badge: "Turn clicks into inquiries",
    slug: "web-development",
    titleWhite: "Sites & apps",
    titleAccent: "that convert.",
    benefitSummary:
      "Fast websites, stores, and iOS/Android apps built to load smoothly on phone data and guide buyers straight to a booking.",
    replacesTitle: "No slow loads",
    replacesSub: "Clean experience on phones & laptops",
    metricValue: "150+",
    metricLabel: "Products shipped in 18 countries",
    syncTitle: "Unified",
    syncSub: "Web portal & phone apps share live data",
    guaranteeWhite: "Built",
    guaranteeAccent: "fast.",
    guaranteeSub: "New working preview every 14 days",
    footerNote: "Crafted so every visitor immediately sees what you do and reaches out",
    coinLeft: "WEB",
    coinRight: "APPS",
    coinEdge: "CLOUD",
  },
  {
    num: "04",
    tabLabel: "Design & Brand",
    badge: "Stand out on first glance",
    slug: "brand-identity",
    titleWhite: "Clarity on",
    titleAccent: "every screen.",
    benefitSummary:
      "Distinct logos, readable typography, and clear visual layouts so new prospects trust your business within seconds.",
    replacesTitle: "No generic look",
    replacesSub: "Clear layouts people actually read",
    metricValue: "2 Wks",
    metricLabel: "To see clickable early screens",
    syncTitle: "Consistent",
    syncSub: "Same sharp style across web & decks",
    guaranteeWhite: "Clear",
    guaranteeAccent: "words.",
    guaranteeSub: "Friendly design without buzzwords",
    footerNote: "Shaped so buyers trust your brand before the first sales call",
    coinLeft: "LOGO",
    coinRight: "TYPE",
    coinEdge: "DECK",
  },
];

export function IdeSection() {
  const [active, setActive] = useState(0);
  const [paused, setPaused] = useState(false);

  useEffect(() => {
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduced || paused) return;
    const timer = setInterval(() => {
      setActive((prev) => (prev + 1) % PILLARS.length);
    }, 5600);
    return () => clearInterval(timer);
  }, [paused]);

  const slide = PILLARS[active];

  return (
    <section
      id="studio"
      data-page-builder-section="ideSection"
      aria-label="How Ozyne Helps Your Business"
      className="relative z-2 px-16 py-72 sm:px-32 lg:px-80 lg:py-112"
      style={{ backgroundColor: "#ffffff", color: "#06130f" }}
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
    >
      <div className="mx-auto max-w-1440 flex flex-col gap-32">
        {/* Clear Section Purpose Header */}
        <div className="flex flex-col gap-12 max-w-800">
          <span className="font-sans text-[13px] font-semibold uppercase tracking-[0.06em] text-[#087b55]">
            Why Businesses Work With Us
          </span>
          <h2 className="font-display text-headline-10 font-semibold text-[#06130f]">
            Four ways we make daily work simpler.
          </h2>
          <p className="font-sans text-[17px] sm:text-[18.5px] leading-[1.55] text-[#31564b] max-w-680">
            Select a focus area below to see the exact problem it solves, how
            your tools stay connected, and the real time your team gets back.
          </p>
        </div>

        {/* Top Control Strip on Crisp White Background */}
        <div className="flex flex-wrap items-center justify-between gap-16 border-b border-[#06130f]/12 pb-20">
          <div className="flex items-center gap-12">
            <span className="flex size-40 items-center justify-center rounded-10 bg-[#071f19] p-6 shadow-[0_6px_18px_rgba(6,19,15,0.16)]">
              <BrandLogo variant="mark" className="size-full" />
            </span>
            <span className="font-display text-[21px] sm:text-[23px] font-bold tracking-tight text-[#06130f]">
              Choose a focus
            </span>
          </div>

          <div className="flex flex-wrap items-center gap-16">
            <div className="flex flex-wrap items-center gap-6 rounded-full border border-[#06130f]/12 bg-[#f2f8f5] p-5">
              {PILLARS.map((p, idx) => (
                <button
                  key={p.num}
                  type="button"
                  onClick={() => setActive(idx)}
                  className={`rounded-full px-14 sm:px-18 py-8 font-sans text-[13.5px] sm:text-[14px] font-semibold transition-all cursor-pointer ${
                    idx === active
                      ? "bg-[#071f19] text-[#eab34b] shadow-sm"
                      : "text-[#2c473e] hover:text-[#06130f]"
                  }`}
                >
                  {p.tabLabel}
                </button>
              ))}
            </div>

            <span className="hidden sm:inline font-sans text-[14.5px] font-medium text-[#2c473e]">
              Focus &nbsp;·&nbsp;{" "}
              <strong className="text-[#087b55] font-bold">{slide.num} / 04</strong>
            </span>
          </div>
        </div>

        {/* 5-Card Bento Grid with Clear Benefits */}
        <div className="grid grid-cols-1 gap-20 lg:grid-cols-12 lg:grid-rows-[minmax(340px,auto)_minmax(240px,auto)]">
          {/* CARD 01 (Top-Left): What Problem This Removes */}
          <div className="lg:col-span-3 rounded-[24px] border border-[#06130f]/10 bg-[#f2f8f5] p-24 sm:p-28 text-[#071a14] flex flex-col justify-between gap-20 shadow-[0_14px_38px_rgba(6,19,15,0.06)] transition-transform duration-300 hover:-translate-y-1">
            <div className="font-sans text-[13.5px] font-semibold text-[#2c473e]">
              01 &nbsp;·&nbsp; What It Fixes
            </div>

            <div className="my-auto flex items-center justify-center py-8">
              <div className="relative flex size-[164px] items-center justify-center rounded-full border border-[#071a14]/15 bg-white/75">
                <span className="absolute -top-3 left-1/2 -translate-x-1/2 size-5 rounded-full bg-[#071a14]/70" />
                <span className="absolute -bottom-3 left-1/2 -translate-x-1/2 size-5 rounded-full bg-[#071a14]/70" />
                <div className="flex size-[142px] items-center justify-center rounded-full border border-[#071a14]/20">
                  <div className="flex size-[112px] items-center justify-center rounded-full bg-[#071f19] p-20 shadow-md">
                    <BrandLogo
                      variant="mark"
                      className="size-full drop-shadow-[0_0_16px_rgba(234,179,75,0.35)]"
                    />
                  </div>
                </div>
              </div>
            </div>

            <div className="border-t border-[#071a14]/12 pt-16 flex flex-col gap-6">
              <h3 className="font-display text-[22px] font-bold leading-tight text-[#061510]">
                {slide.replacesTitle}
              </h3>
              <p className="font-sans text-[14.5px] leading-[1.45] font-medium text-[#087b55]">
                {slide.replacesSub}
              </p>
            </div>
          </div>

          {/* CENTER HERO CARD: Clear Benefit Statement + Visual Sphere + Direct Link */}
          <div
            className="lg:col-span-6 lg:row-span-2 relative overflow-hidden rounded-[26px] border border-[#06130f]/10 p-28 sm:p-40 flex flex-col justify-between gap-20 shadow-[0_24px_60px_rgba(6,19,15,0.18)]"
            style={{
              background:
                "radial-gradient(circle at 55% 65%, rgba(45, 168, 124, 0.34) 0%, rgba(13, 44, 34, 0.94) 56%, #071b15 100%)",
            }}
          >
            <div className="relative z-10 flex flex-col items-start gap-16">
              <span className="inline-flex items-center gap-8 rounded-full bg-[#eab34b] px-16 py-7 font-sans text-[13px] font-bold text-[#051712] shadow-[0_6px_20px_rgba(234,179,75,0.28)]">
                <span className="size-6 rounded-full bg-[#051712]" />
                {slide.badge}
              </span>

              <h3 className="font-display text-[44px] sm:text-[58px] xl:text-[66px] font-bold leading-[0.98] tracking-[-0.035em]">
                <span className="block text-white">{slide.titleWhite}</span>
                <span className="block text-[#eab34b]">{slide.titleAccent}</span>
              </h3>

              <p className="font-sans text-[16.5px] sm:text-[18px] leading-[1.55] text-white/90 max-w-480">
                {slide.benefitSummary}
              </p>
            </div>

            {/* 3D Textured Emerald Sphere + Clear Feature Coins */}
            <div className="relative z-10 my-auto flex items-center justify-center">
              <div className="relative w-full max-w-[360px] aspect-[1.12/1] flex items-center justify-center">
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute size-[240px] sm:size-[270px] rounded-full bg-[#eab34b]/22 blur-3xl"
                />

                <svg
                  viewBox="0 0 420 370"
                  fill="none"
                  aria-hidden="true"
                  className="w-full h-full drop-shadow-[0_28px_45px_rgba(0,0,0,0.55)]"
                >
                  <defs>
                    <radialGradient
                      id="ozyneSphereGrad"
                      cx="38%"
                      cy="32%"
                      r="68%"
                    >
                      <stop offset="0%" stopColor="#f6e7c1" />
                      <stop offset="32%" stopColor="#eab34b" />
                      <stop offset="68%" stopColor="#127856" />
                      <stop offset="100%" stopColor="#05241a" />
                    </radialGradient>

                    <pattern
                      id="sphereHalftone"
                      width="8"
                      height="8"
                      patternUnits="userSpaceOnUse"
                      patternTransform="rotate(22)"
                    >
                      <circle
                        cx="3"
                        cy="3"
                        r="1.45"
                        fill="#041b13"
                        fillOpacity="0.28"
                      />
                    </pattern>

                    <linearGradient
                      id="coinFace"
                      x1="0%"
                      y1="0%"
                      x2="100%"
                      y2="100%"
                    >
                      <stop offset="0%" stopColor="#ffffff" />
                      <stop offset="55%" stopColor="#f6e7c1" />
                      <stop offset="100%" stopColor="#d4a03c" />
                    </linearGradient>

                    <linearGradient
                      id="coinRim"
                      x1="0%"
                      y1="100%"
                      x2="100%"
                      y2="0%"
                    >
                      <stop offset="0%" stopColor="#0d3b2d" />
                      <stop offset="100%" stopColor="#f6d37a" />
                    </linearGradient>
                  </defs>

                  <circle
                    cx="215"
                    cy="195"
                    r="128"
                    fill="url(#ozyneSphereGrad)"
                  />
                  <circle
                    cx="215"
                    cy="195"
                    r="128"
                    fill="url(#sphereHalftone)"
                  />
                  <circle
                    cx="215"
                    cy="195"
                    r="127"
                    stroke="#f6e7c1"
                    strokeOpacity="0.35"
                    strokeWidth="1.5"
                  />

                  <g transform="translate(115, 138) rotate(-14)">
                    <ellipse
                      cx="4"
                      cy="6"
                      rx="46"
                      ry="52"
                      fill="#072219"
                      fillOpacity="0.55"
                    />
                    <ellipse
                      cx="0"
                      cy="0"
                      rx="45"
                      ry="51"
                      fill="url(#coinFace)"
                      stroke="url(#coinRim)"
                      strokeWidth="4"
                    />
                    <ellipse
                      cx="0"
                      cy="0"
                      rx="22"
                      ry="10"
                      stroke="#0d3829"
                      strokeWidth="2"
                    />
                    <circle cx="0" cy="0" r="4.5" fill="#0d3829" />
                    <text
                      x="0"
                      y="27"
                      textAnchor="middle"
                      fill="#06130f"
                      fontSize="10"
                      fontWeight="700"
                      fontFamily="sans-serif"
                    >
                      {slide.coinLeft}
                    </text>
                  </g>

                  <g transform="translate(274, 242) rotate(16)">
                    <ellipse
                      cx="5"
                      cy="8"
                      rx="52"
                      ry="58"
                      fill="#04150f"
                      fillOpacity="0.6"
                    />
                    <ellipse
                      cx="0"
                      cy="0"
                      rx="50"
                      ry="56"
                      fill="url(#coinFace)"
                      stroke="url(#coinRim)"
                      strokeWidth="4.5"
                    />
                    <circle
                      cx="0"
                      cy="-3"
                      r="17"
                      stroke="#0b3b2b"
                      strokeWidth="5"
                    />
                    <path
                      d="M-11 6 C-2 5, 9 -1, 20 -15"
                      stroke="#0b3b2b"
                      strokeWidth="4"
                      strokeLinecap="round"
                    />
                    <text
                      x="0"
                      y="33"
                      textAnchor="middle"
                      fill="#06130f"
                      fontSize="10.5"
                      fontWeight="700"
                      fontFamily="sans-serif"
                    >
                      {slide.coinRight}
                    </text>
                  </g>

                  <g transform="translate(364, 276) rotate(28)">
                    <ellipse
                      cx="5"
                      cy="4"
                      rx="22"
                      ry="48"
                      fill="url(#coinRim)"
                    />
                    <ellipse
                      cx="0"
                      cy="0"
                      rx="21"
                      ry="47"
                      fill="url(#coinFace)"
                      stroke="#ffffff"
                      strokeWidth="2"
                    />
                    <text
                      x="0"
                      y="4"
                      textAnchor="middle"
                      fill="#06130f"
                      fontSize="9.5"
                      fontWeight="700"
                      fontFamily="sans-serif"
                    >
                      {slide.coinEdge}
                    </text>
                  </g>
                </svg>
              </div>
            </div>

            {/* Clear Bottom Action Row */}
            <div className="relative z-10 flex flex-wrap items-center justify-between gap-12 border-t border-white/12 pt-16 font-sans text-[14.5px] font-semibold text-white">
              <Link
                href={`/services/${slide.slug}`}
                className="inline-flex items-center gap-8 text-[#f6d37a] hover:underline"
              >
                <span>See how {slide.tabLabel} works</span>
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
              <span className="text-white/75">
                {slide.metricValue} &nbsp;·&nbsp; Pillar {slide.num}
              </span>
            </div>
          </div>

          {/* CARD 03 (Top-Right Gold Card): How Systems Work Together */}
          <div className="lg:col-span-3 rounded-[24px] border border-[#087b55]/20 bg-[#eab34b] p-24 sm:p-28 text-[#061812] flex flex-col justify-between gap-20 shadow-[0_16px_42px_rgba(13,138,99,0.16)] transition-transform duration-300 hover:-translate-y-1">
            <div className="font-sans text-[13.5px] font-bold text-[#083024]">
              03 &nbsp;·&nbsp; Everything Stays Connected
            </div>

            <div className="my-auto flex items-center justify-center py-4">
              <svg
                viewBox="0 0 220 200"
                fill="none"
                aria-hidden="true"
                className="w-full max-w-[196px] h-auto"
              >
                <g stroke="#061812" strokeOpacity="0.16" strokeWidth="1">
                  <rect x="16" y="12" width="188" height="176" />
                  <line x1="63" y1="12" x2="63" y2="188" />
                  <line x1="110" y1="12" x2="110" y2="188" />
                  <line x1="157" y1="12" x2="157" y2="188" />
                  <line x1="16" y1="56" x2="204" y2="56" />
                  <line x1="16" y1="100" x2="204" y2="100" />
                  <line x1="16" y1="144" x2="204" y2="144" />
                  <circle cx="110" cy="100" r="76" />
                </g>

                <g stroke="#061812" strokeWidth="1.6">
                  <ellipse
                    cx="110"
                    cy="100"
                    rx="82"
                    ry="30"
                    transform="rotate(-12 110 100)"
                  />
                  <ellipse
                    cx="110"
                    cy="100"
                    rx="82"
                    ry="30"
                    transform="rotate(48 110 100)"
                  />
                  <ellipse
                    cx="110"
                    cy="100"
                    rx="82"
                    ry="30"
                    transform="rotate(108 110 100)"
                  />
                </g>

                <circle cx="42" cy="94" r="4.5" fill="#061812" />
                <circle cx="152" cy="154" r="4.5" fill="#061812" />
                <circle cx="136" cy="36" r="3.5" fill="#061812" />

                <circle cx="110" cy="100" r="14" fill="#061812" />
                <circle cx="110" cy="100" r="5.5" fill="#eab34b" />
              </svg>
            </div>

            <div className="flex flex-col gap-6 pt-8">
              <h3 className="font-display text-[26px] font-bold leading-none tracking-tight text-[#061812]">
                {slide.syncTitle}
              </h3>
              <p className="font-sans text-[14.5px] leading-[1.45] font-semibold text-[#0b3b2c]">
                {slide.syncSub}
              </p>
            </div>
          </div>

          {/* CARD 02 (Bottom-Left): Measurable Time & Outcome */}
          <div className="lg:col-span-3 rounded-[24px] border border-[#06130f]/12 bg-[#f8fbf9] p-24 sm:p-28 flex flex-col justify-between gap-20 shadow-[0_14px_38px_rgba(6,19,15,0.06)] transition-transform duration-300 hover:-translate-y-1">
            <div className="font-sans text-[13.5px] font-semibold text-[#2c473e]">
              02 &nbsp;·&nbsp; Typical Result
            </div>

            <div className="font-display text-[50px] sm:text-[58px] font-bold leading-none tracking-[-0.03em] text-[#06130f]">
              {slide.metricValue}
            </div>

            <div className="border-t border-[#06130f]/10 pt-16">
              <Link
                href="/contact"
                className="flex items-center gap-10 rounded-12 bg-[#071f19] px-16 py-12 font-sans text-[14px] font-semibold text-white shadow-sm transition-colors hover:bg-[#0c352a]"
              >
                <span className="size-8 shrink-0 rounded-full bg-[#eab34b] shadow-[0_0_10px_#eab34b]" />
                <span>{slide.metricLabel}</span>
              </Link>
            </div>
          </div>

          {/* CARD 04 (Bottom-Right): Clear Client Guarantee + Switcher */}
          <div className="lg:col-span-3 rounded-[24px] border border-[#06130f]/12 bg-[#f8fbf9] p-24 sm:p-28 flex flex-col justify-between gap-20 shadow-[0_14px_38px_rgba(6,19,15,0.06)]">
            <div className="font-sans text-[13.5px] font-semibold text-[#2c473e]">
              04 &nbsp;·&nbsp; Your Peace of Mind
            </div>

            <div>
              <div className="font-display text-[34px] sm:text-[38px] font-bold leading-[1.02] tracking-[-0.03em]">
                <span className="block text-[#06130f]">
                  {slide.guaranteeWhite}
                </span>
                <span className="block text-[#087b55]">
                  {slide.guaranteeAccent}
                </span>
              </div>
              <p className="mt-8 font-sans text-[14px] font-medium text-[#31564b]">
                {slide.guaranteeSub}
              </p>
            </div>

            <div
              role="tablist"
              aria-label="Switch business focus pillar"
              className="grid grid-cols-4 gap-8 pt-6"
            >
              {PILLARS.map((p, idx) => {
                const isCurrent = idx === active;
                return (
                  <button
                    key={p.num}
                    type="button"
                    role="tab"
                    aria-selected={isCurrent}
                    aria-label={`Show ${p.tabLabel}`}
                    onClick={() => setActive(idx)}
                    className={`h-8 rounded-full transition-all cursor-pointer ${
                      isCurrent
                        ? "bg-[#087b55] shadow-[0_2px_10px_rgba(8,123,85,0.35)]"
                        : idx === (active + 1) % PILLARS.length
                          ? "bg-[#06130f] hover:bg-[#087b55]"
                          : "bg-[#06130f]/16 hover:bg-[#06130f]/35"
                    }`}
                  />
                );
              })}
            </div>
          </div>
        </div>

        {/* Bottom Purpose Strip */}
        <div className="flex flex-wrap items-center justify-between gap-16 border-t border-[#06130f]/12 pt-20 font-sans text-[14.5px] font-medium text-[#355248]">
          <span>{slide.footerNote}</span>
          <Link
            href="/contact"
            className="inline-flex items-center gap-8 font-semibold text-[#06130f] hover:text-[#087b55] transition-colors"
          >
            <span>Book a free 30-min call</span>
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
              <path d="M5 12h14M13 6l6 6-6 6" />
            </svg>
          </Link>
        </div>
      </div>
    </section>
  );
}
