"use client";

import React, { useEffect, useState } from "react";
import { BrandLogo } from "../ui/BrandLogo";

interface PillarSlide {
  num: string;
  pill: string;
  titleWhite: string;
  titleAccent: string;
  identitySub: string;
  identityTitle: string;
  codeSymbol: string;
  codeLabel: string;
  orbitTitle: string;
  orbitSub: string;
  sigWhite: string;
  sigAccent: string;
  footerLeft: string;
  footerRight: string;
  coinTop: string;
  coinRight: string;
  coinBottom: string;
}

const PILLARS: PillarSlide[] = [
  {
    num: "001",
    pill: "AI & ERP Ecosystem",
    titleWhite: "Ozyne",
    titleAccent: "Vault",
    identityTitle: "Unified Core",
    identitySub: "Ozyne Solutions",
    codeSymbol: "OZN",
    codeLabel: "Ozyne Studio",
    orbitTitle: "In sync",
    orbitSub: "AI + ERP System · 01",
    sigWhite: "Ozyne",
    sigAccent: "Vault.",
    footerLeft: "OZN · Architecture Overview",
    footerRight: "Enterprise Edition",
    coinTop: "AI",
    coinRight: "ERP",
    coinBottom: "API",
  },
  {
    num: "002",
    pill: "Autonomous Agents",
    titleWhite: "Agent",
    titleAccent: "Swarm",
    identityTitle: "24/7 AI Ops",
    identitySub: "WhatsApp & Voice",
    codeSymbol: "88%",
    codeLabel: "Tasks Automated",
    orbitTitle: "In orbit",
    orbitSub: "Multi-Agent Mesh · 02",
    sigWhite: "Smart",
    sigAccent: "Agents.",
    footerLeft: "AI · Autonomous Workflows",
    footerRight: "Production Ready",
    coinTop: "LLM",
    coinRight: "RAG",
    coinBottom: "BOT",
  },
  {
    num: "003",
    pill: "Web & Mobile Apps",
    titleWhite: "Digital",
    titleAccent: "Scale",
    identityTitle: "Native Speed",
    identitySub: "iOS · Android · Web",
    codeSymbol: "150+",
    codeLabel: "Shipped Products",
    orbitTitle: "Global",
    orbitSub: "Cloud Edge · 03",
    sigWhite: "Built",
    sigAccent: "Fast.",
    footerLeft: "Web · Full-Stack Engineering",
    footerRight: "18 Countries",
    coinTop: "WEB",
    coinRight: "APP",
    coinBottom: "AWS",
  },
  {
    num: "004",
    pill: "Brand & Product UI",
    titleWhite: "Design",
    titleAccent: "Craft",
    identityTitle: "Visual Identity",
    identitySub: "Systems & Motion",
    codeSymbol: "2 Wk",
    codeLabel: "Sprint Releases",
    orbitTitle: "Refined",
    orbitSub: "Design System · 04",
    sigWhite: "Pure",
    sigAccent: "Craft.",
    footerLeft: "UI · Brand & Interface",
    footerRight: "Studio Edition",
    coinTop: "FIG",
    coinRight: "3D",
    coinBottom: "UX",
  },
];

export function IdeSection() {
  const [active, setActive] = useState(0);
  const [paused, setPaused] = useState(false);

  useEffect(() => {
    if (paused) return;
    const timer = setInterval(() => {
      setActive((prev) => (prev + 1) % PILLARS.length);
    }, 5200);
    return () => clearInterval(timer);
  }, [paused]);

  const slide = PILLARS[active];

  return (
    <section
      id="studio"
      data-page-builder-section="ideSection"
      aria-label="Ozyne Studio Ecosystem"
      className="relative z-2 px-16 py-72 sm:px-32 lg:px-80 lg:py-112"
      style={{ backgroundColor: "#ffffff", color: "#06130f" }}
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
    >
      <div className="mx-auto max-w-1440 flex flex-col gap-32">
        <div className="flex flex-col gap-12 max-w-760">
          <span className="font-sans text-[13px] font-semibold uppercase tracking-[0.06em] text-[#087b55]">
            Studio Ecosystem
          </span>
          <h2 className="font-display text-headline-10 font-semibold text-[#06130f]">
            Inside Ozyne Studio.
          </h2>
        </div>
        {/* Top Editorial Header Bar on Crisp White Background */}
        <div className="flex flex-wrap items-center justify-between gap-16 border-b border-[#06130f]/12 pb-20">
          <div className="flex items-center gap-12">
            <span className="flex size-40 items-center justify-center rounded-10 bg-[#071f19] p-6 shadow-[0_6px_18px_rgba(6,19,15,0.16)]">
              <BrandLogo variant="mark" className="size-full" />
            </span>
            <span className="font-display text-[23px] sm:text-[25px] font-bold tracking-tight text-[#06130f]">
              Ozyne Studio
            </span>
          </div>

          <div className="flex items-center gap-16">
            {/* Interactive Pillar Pills on White */}
            <div className="hidden md:flex items-center gap-6 rounded-full border border-[#06130f]/12 bg-[#f2f8f5] p-5">
              {PILLARS.map((p, idx) => (
                <button
                  key={p.num}
                  type="button"
                  onClick={() => setActive(idx)}
                  className={`rounded-full px-16 py-8 font-sans text-[14px] font-semibold transition-all cursor-pointer ${
                    idx === active
                      ? "bg-[#071f19] text-[#5dffc0] shadow-sm"
                      : "text-[#2c473e] hover:text-[#06130f]"
                  }`}
                >
                  {p.titleWhite} {p.titleAccent}
                </button>
              ))}
            </div>

            <span className="font-sans text-[15px] font-medium text-[#2c473e]">
              Digital Architecture &nbsp;·&nbsp;{" "}
              <strong className="text-[#087b55] font-bold">{slide.num}</strong>
            </span>
          </div>
        </div>

        {/* 5-Card Bento Grid on Crisp White Canvas */}
        <div className="grid grid-cols-1 gap-20 lg:grid-cols-12 lg:grid-rows-[minmax(340px,auto)_minmax(240px,auto)]">
          {/* CARD 01 (Top-Left): Soft Mint-Tinted Light Card with Concentric Emblem Badge */}
          <div className="lg:col-span-3 rounded-[24px] border border-[#06130f]/10 bg-[#f2f8f5] p-24 sm:p-28 text-[#071a14] flex flex-col justify-between gap-20 shadow-[0_14px_38px_rgba(6,19,15,0.06)] transition-transform duration-300 hover:-translate-y-1">
            <div className="font-sans text-[14px] font-semibold text-[#2c473e]">
              01 &nbsp;·&nbsp; Studio Identity
            </div>

            {/* Concentric Rings + Dark Core Circle with Official Ozyne Mark */}
            <div className="my-auto flex items-center justify-center py-8">
              <div className="relative flex size-[176px] items-center justify-center rounded-full border border-[#071a14]/15 bg-white/70">
                <span className="absolute -top-3 left-1/2 -translate-x-1/2 size-5 rounded-full bg-[#071a14]/70" />
                <span className="absolute -bottom-3 left-1/2 -translate-x-1/2 size-5 rounded-full bg-[#071a14]/70" />
                <div className="flex size-[154px] items-center justify-center rounded-full border border-[#071a14]/20">
                  <div className="flex size-[122px] items-center justify-center rounded-full bg-[#071f19] p-22 shadow-md">
                    <BrandLogo
                      variant="mark"
                      className="size-full drop-shadow-[0_0_16px_rgba(93,255,192,0.35)]"
                    />
                  </div>
                </div>
              </div>
            </div>

            <div className="border-t border-[#071a14]/12 pt-16 flex flex-col gap-4">
              <h3 className="font-display text-[22px] font-bold leading-tight text-[#061510]">
                {slide.identityTitle}
              </h3>
              <p className="font-sans text-[14px] font-semibold text-[#087b55]">
                {slide.identitySub}
              </p>
            </div>
          </div>

          {/* CENTER HERO CARD (Spans 2 Rows): Rich Deep Emerald Anchor Card + 3D Halftone Sphere & Floating Medallions */}
          <div
            className="lg:col-span-6 lg:row-span-2 relative overflow-hidden rounded-[26px] border border-[#06130f]/10 p-28 sm:p-40 flex flex-col justify-between gap-28 shadow-[0_24px_60px_rgba(6,19,15,0.18)]"
            style={{
              background:
                "radial-gradient(circle at 55% 60%, rgba(45, 168, 124, 0.34) 0%, rgba(13, 44, 34, 0.94) 54%, #071b15 100%)",
            }}
          >
            {/* Top Tag Pill + Giant 2-Line Display Headline */}
            <div className="relative z-10 flex flex-col items-start gap-20">
              <span className="inline-flex items-center gap-8 rounded-full bg-[#5dffc0] px-16 py-7 font-sans text-[13.5px] font-bold text-[#051712] shadow-[0_6px_20px_rgba(93,255,192,0.28)]">
                <span className="size-6 rounded-full bg-[#051712]" />
                {slide.pill}
              </span>

              <h2 className="font-display text-[52px] sm:text-[68px] xl:text-[78px] font-bold leading-[0.96] tracking-[-0.035em]">
                <span className="block text-white">{slide.titleWhite}</span>
                <span className="block text-[#5dffc0]">{slide.titleAccent}</span>
              </h2>
            </div>

            {/* 3D Textured Emerald Sphere + Floating Metallic Medallions SVG Illustration */}
            <div className="relative z-10 my-auto flex items-center justify-center py-8">
              <div className="relative w-full max-w-[400px] aspect-[1.08/1] flex items-center justify-center">
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute size-[270px] sm:size-[310px] rounded-full bg-[#5dffc0]/22 blur-3xl"
                />

                <svg
                  viewBox="0 0 420 380"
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
                      <stop offset="0%" stopColor="#b8ffe0" />
                      <stop offset="32%" stopColor="#5dffc0" />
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
                      <stop offset="0%" stopColor="#e9fbf3" />
                      <stop offset="50%" stopColor="#9fd4be" />
                      <stop offset="100%" stopColor="#4f8872" />
                    </linearGradient>

                    <linearGradient
                      id="coinRim"
                      x1="0%"
                      y1="100%"
                      x2="100%"
                      y2="0%"
                    >
                      <stop offset="0%" stopColor="#265242" />
                      <stop offset="100%" stopColor="#c5f5df" />
                    </linearGradient>
                  </defs>

                  <circle
                    cx="215"
                    cy="205"
                    r="132"
                    fill="url(#ozyneSphereGrad)"
                  />
                  <circle
                    cx="215"
                    cy="205"
                    r="132"
                    fill="url(#sphereHalftone)"
                  />
                  <circle
                    cx="215"
                    cy="205"
                    r="131"
                    stroke="#b8ffe0"
                    strokeOpacity="0.32"
                    strokeWidth="1.5"
                  />

                  {/* Top-Left Tilted Edge Token Bar */}
                  <g transform="translate(56, 98) rotate(-32)">
                    <rect
                      x="0"
                      y="0"
                      width="14"
                      height="68"
                      rx="6"
                      fill="url(#coinRim)"
                      stroke="#e9fbf3"
                      strokeWidth="1"
                    />
                  </g>

                  {/* Left Floating Medallion */}
                  <g transform="translate(115, 146) rotate(-14)">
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
                      rx="34"
                      ry="39"
                      stroke="#184737"
                      strokeOpacity="0.45"
                      strokeWidth="1.5"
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
                      fill="#082a1f"
                      fontSize="10"
                      fontWeight="700"
                      fontFamily="sans-serif"
                    >
                      {slide.coinTop}
                    </text>
                  </g>

                  {/* Bottom-Right Primary Floating Medallion */}
                  <g transform="translate(274, 252) rotate(16)">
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
                    <ellipse
                      cx="0"
                      cy="0"
                      rx="38"
                      ry="43"
                      stroke="#184737"
                      strokeOpacity="0.4"
                      strokeWidth="1.5"
                    />
                    <circle
                      cx="0"
                      cy="-3"
                      r="18"
                      stroke="#0b3b2b"
                      strokeWidth="5.5"
                    />
                    <path
                      d="M-12 7 C-2 6, 10 -1, 22 -16"
                      stroke="#0b3b2b"
                      strokeWidth="4"
                      strokeLinecap="round"
                    />
                    <text
                      x="0"
                      y="33"
                      textAnchor="middle"
                      fill="#082a1f"
                      fontSize="10.5"
                      fontWeight="700"
                      fontFamily="sans-serif"
                    >
                      {slide.coinRight}
                    </text>
                  </g>

                  {/* Far Bottom-Right Tilted Edge Coin */}
                  <g transform="translate(366, 286) rotate(28)">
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
                      stroke="#e9fbf3"
                      strokeWidth="2"
                    />
                    <text
                      x="0"
                      y="4"
                      textAnchor="middle"
                      fill="#0b3b2b"
                      fontSize="10"
                      fontWeight="700"
                      fontFamily="sans-serif"
                    >
                      {slide.coinBottom}
                    </text>
                  </g>
                </svg>
              </div>
            </div>

            {/* Bottom Caption Row inside Center Card */}
            <div className="relative z-10 flex items-center justify-between font-sans text-[14.5px] font-semibold text-[#d5efe4]">
              <span>Ozyne Solutions</span>
              <span>
                {slide.codeSymbol} &nbsp;·&nbsp; {slide.num}
              </span>
            </div>
          </div>

          {/* CARD 03 (Top-Right): Vibrant Mint Accent Card with Orbital Atom Blueprint Grid */}
          <div className="lg:col-span-3 rounded-[24px] border border-[#087b55]/20 bg-[#5dffc0] p-24 sm:p-28 text-[#061812] flex flex-col justify-between gap-20 shadow-[0_16px_42px_rgba(13,138,99,0.16)] transition-transform duration-300 hover:-translate-y-1">
            <div className="font-sans text-[14px] font-bold text-[#083024]">
              03 &nbsp;·&nbsp; Connected Mesh
            </div>

            <div className="my-auto flex items-center justify-center py-4">
              <svg
                viewBox="0 0 220 200"
                fill="none"
                aria-hidden="true"
                className="w-full max-w-[210px] h-auto"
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
                <circle cx="110" cy="100" r="5.5" fill="#5dffc0" />
              </svg>
            </div>

            <div className="flex flex-col gap-4 pt-8">
              <h3 className="font-display text-[28px] font-bold leading-none tracking-tight text-[#061812]">
                {slide.orbitTitle}
              </h3>
              <p className="font-sans text-[14px] font-semibold text-[#0b3b2c]">
                {slide.orbitSub}
              </p>
            </div>
          </div>

          {/* CARD 02 (Bottom-Left): Crisp Light Card with Bold Dark Emerald Metric & Status Pill */}
          <div className="lg:col-span-3 rounded-[24px] border border-[#06130f]/12 bg-[#f8fbf9] p-24 sm:p-28 flex flex-col justify-between gap-24 shadow-[0_14px_38px_rgba(6,19,15,0.06)] transition-transform duration-300 hover:-translate-y-1">
            <div className="font-sans text-[14px] font-semibold text-[#2c473e]">
              02 &nbsp;·&nbsp; Studio Benchmark
            </div>

            <div className="font-display text-[54px] sm:text-[62px] font-bold leading-none tracking-[-0.03em] text-[#06130f]">
              {slide.codeSymbol}
            </div>

            <div className="border-t border-[#06130f]/10 pt-16">
              <a
                href="#contact"
                className="flex items-center gap-10 rounded-12 bg-[#071f19] px-16 py-12 font-sans text-[14px] font-semibold text-white shadow-sm transition-colors hover:bg-[#0c352a]"
              >
                <span className="size-9 rounded-full bg-[#5dffc0] shadow-[0_0_10px_#5dffc0]" />
                <span>{slide.codeLabel}</span>
              </a>
            </div>
          </div>

          {/* CARD 04 (Bottom-Right): Crisp Light Signature Card + Interactive 4-Segment Switcher Bars */}
          <div className="lg:col-span-3 rounded-[24px] border border-[#06130f]/12 bg-[#f8fbf9] p-24 sm:p-28 flex flex-col justify-between gap-24 shadow-[0_14px_38px_rgba(6,19,15,0.06)]">
            <div className="font-sans text-[14px] font-semibold text-[#2c473e]">
              04 &nbsp;·&nbsp; Brand Signature
            </div>

            <div className="font-display text-[38px] sm:text-[42px] font-bold leading-[1.02] tracking-[-0.03em]">
              <span className="block text-[#06130f]">{slide.sigWhite}</span>
              <span className="block text-[#087b55]">{slide.sigAccent}</span>
            </div>

            {/* 4 Segmented Pill Progress / Switcher Bars */}
            <div
              role="tablist"
              aria-label="Switch studio showcase pillar"
              className="grid grid-cols-4 gap-8 pt-8"
            >
              {PILLARS.map((p, idx) => {
                const isCurrent = idx === active;
                return (
                  <button
                    key={p.num}
                    type="button"
                    role="tab"
                    aria-selected={isCurrent}
                    aria-label={`Show ${p.titleWhite} ${p.titleAccent}`}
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

        {/* Bottom Metadata Strip on White */}
        <div className="flex flex-wrap items-center justify-between gap-16 border-t border-[#06130f]/12 pt-20 font-sans text-[14.5px] font-medium text-[#355248]">
          <span>{slide.footerLeft}</span>
          <span>
            Ozyne Solutions &nbsp;·&nbsp;{" "}
            <strong className="font-semibold text-[#06130f]">
              {slide.footerRight}
            </strong>
          </span>
        </div>
      </div>
    </section>
  );
}
