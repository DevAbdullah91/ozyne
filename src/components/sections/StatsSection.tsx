"use client";

import React, { useId, useState } from "react";

export interface ImpactStatItem {
  value: string;
  label: string;
  category: string;
  description: string;
  ctaLabel: string;
  link: string;
  accent: string;
  cardInk?: string;
  cardMuted?: string;
  cardButtonBg?: string;
  cardButtonInk?: string;
}

const OZYNE_STATS: ImpactStatItem[] = [
  {
    value: "88.4%",
    label: "Workflows automated.",
    category: "01 · AI Agents",
    description:
      "Autonomous LangGraph & WhatsApp agents resolve tickets, match invoices, and route ops 24/7.",
    ctaLabel: "Explore AI results",
    link: "#portfolio",
    accent: "#eab34b",
  },
  {
    value: "$42M+",
    label: "Daily volume processed.",
    category: "02 · Scale & FinTech",
    description:
      "Low-latency Go & Next.js platforms engineered for cross-border payments and enterprise traffic.",
    ctaLabel: "View case studies",
    link: "#portfolio",
    accent: "#f3ede0",
  },
  {
    value: "14 d",
    label: "Sprint release cadence.",
    category: "03 · Fast Delivery",
    description:
      "Direct collaboration with senior engineers shipping production-ready builds every two weeks.",
    ctaLabel: "Start a project",
    link: "#contact",
    accent: "#0b241d",
    cardInk: "#ffffff",
    cardMuted: "#b9d4c9",
    cardButtonBg: "#eab34b",
    cardButtonInk: "#06130f",
  },
  {
    value: "150+",
    label: "Products shipped globally.",
    category: "04 · Track Record",
    description:
      "Trusted by startups and enterprise teams across Pakistan, the US, the UK, and the UAE.",
    ctaLabel: "Book a strategy call",
    link: "#contact",
    accent: "#dce8e2",
  },
];

function Arrow({ size = 18 }: { size?: number }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.8"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      focusable="false"
    >
      <path d="M5 19 19 5M8 5h11v11" />
    </svg>
  );
}

export function StatsSection({
  items = OZYNE_STATS,
  initialCard = 0,
  cardHeight = 380,
  gap = 14,
  radius = 24,
  padding = 30,
  ink = "#141816",
  mutedInk = "#2F3632",
  buttonBackground = "#141816",
  buttonInk = "#FFFFFF",
  animation = 0.55,
}: {
  items?: ImpactStatItem[];
  initialCard?: number;
  cardHeight?: number;
  gap?: number;
  radius?: number;
  padding?: number;
  ink?: string;
  mutedInk?: string;
  buttonBackground?: string;
  buttonInk?: string;
  animation?: number;
}) {
  const [active, setActive] = useState(initialCard);
  const rawId = useId().replace(/[^a-zA-Z0-9_-]/g, "");
  const scope = `impact-rail-${rawId}`;
  const selector = `.${scope}`;

  const numSize = 86;
  const titleSize = 27;

  // Exact ImpactRail container-query CSS adapted directly from the Framer module
  const css = [
    `${selector} { container-type: inline-size; container-name: impactRail; width: 100%; min-width: 0; box-sizing: border-box; }`,
    `${selector} .ir-rail { display: flex; flex-direction: row; align-items: stretch; gap: var(--ir-gap); width: 100%; min-width: 0; }`,
    `${selector} .ir-card { position: relative; isolation: isolate; overflow: hidden; min-width: 0; flex: 1 1 0%; height: var(--ir-height); box-sizing: border-box; box-shadow: 0 22px 50px rgba(0, 0, 0, 0.28); transition: flex-grow var(--ir-duration) cubic-bezier(.22,1,.36,1), height var(--ir-duration) cubic-bezier(.22,1,.36,1), transform 0.3s ease; }`,
    `${selector} .ir-card:not(.ir-active):hover { transform: translateY(-3px); }`,
    `${selector} .ir-card.ir-active { flex-grow: 2.25; }`,
    `${selector} .ir-head { position: absolute; top: var(--ir-pad); left: var(--ir-pad); right: var(--ir-pad); display: flex; align-items: center; justify-content: space-between; gap: 12px; pointer-events: none; }`,
    `${selector} .ir-eyebrow { font-family: var(--font-sans); font-size: 13px; font-weight: 600; letter-spacing: 0.02em; line-height: 1.2; }`,
    `${selector} .ir-arrow { width: 36px; height: 36px; min-width: 36px; border-radius: 50%; display: flex; align-items: center; justify-content: center; border: 1px solid var(--ir-arrow-border); transform: rotate(45deg); transition: transform var(--ir-duration) cubic-bezier(.22,1,.36,1), background-color 0.25s ease; }`,
    `${selector} .ir-active .ir-arrow { transform: rotate(0deg); background-color: rgba(20, 24, 22, 0.06); }`,
    `${selector} .ir-main { position: absolute; left: var(--ir-pad); right: var(--ir-pad); bottom: var(--ir-pad); pointer-events: none; transform: translateY(0); transition: transform var(--ir-duration) cubic-bezier(.22,1,.36,1); }`,
    `${selector} .ir-active .ir-main { transform: translateY(-116px); }`,
    `${selector} .ir-number { font-family: var(--font-display); font-weight: 600; line-height: 0.95; letter-spacing: -0.06em; white-space: nowrap; font-variant-numeric: tabular-nums; font-size: var(--ir-num-open); margin-bottom: 12px; transform: scale(.74); transform-origin: left bottom; transition: transform var(--ir-duration) cubic-bezier(.22,1,.36,1); }`,
    `${selector} .ir-active .ir-number { transform: scale(1); }`,
    `${selector} .ir-title { font-family: var(--font-sans); font-weight: 600; line-height: 1.16; letter-spacing: -0.025em; margin: 0; max-width: 220px; font-size: var(--ir-title-closed); transition: font-size var(--ir-duration) cubic-bezier(.22,1,.36,1), max-width var(--ir-duration) cubic-bezier(.22,1,.36,1); }`,
    `${selector} .ir-active .ir-title { max-width: 440px; font-size: var(--ir-title-open); }`,
    `${selector} .ir-toggle { position: absolute; inset: 0; z-index: 1; padding: 0; border: 0; background: transparent; color: inherit; cursor: pointer; border-radius: inherit; }`,
    `${selector} .ir-toggle:focus-visible, ${selector} .ir-link:focus-visible { outline: 3px solid currentColor; outline-offset: -5px; }`,
    `${selector} .ir-link { position: absolute; z-index: 2; inset: 0; padding: 0 var(--ir-pad) var(--ir-pad); box-sizing: border-box; cursor: pointer; display: flex; flex-direction: row; align-items: flex-end; justify-content: space-between; gap: 16px; color: inherit; text-decoration: none; opacity: 0; visibility: hidden; pointer-events: none; transform: translateY(8px); transition: opacity var(--ir-duration) ease, transform var(--ir-duration) cubic-bezier(.22,1,.36,1), visibility 0s linear var(--ir-duration); }`,
    `${selector} .ir-active .ir-link { opacity: 1; visibility: visible; pointer-events: auto; transform: translateY(0); transition: opacity var(--ir-duration) ease, transform var(--ir-duration) cubic-bezier(.22,1,.36,1), visibility 0s; }`,
    `${selector} .ir-desc { font-family: var(--font-sans); font-size: 15px; font-weight: 500; line-height: 1.48; max-width: 280px; min-width: 0; margin: 0; }`,
    `${selector} .ir-pill { display: inline-flex; align-items: center; justify-content: space-between; gap: 14px; white-space: nowrap; min-height: 44px; box-sizing: border-box; border-radius: 100px; padding: 0 18px; font-family: var(--font-sans); font-size: 13.5px; font-weight: 600; line-height: 1; box-shadow: 0 8px 20px rgba(0, 0, 0, 0.16); transition: transform var(--ir-duration) cubic-bezier(.22,1,.36,1); }`,
    `${selector} .ir-link:hover .ir-pill { transform: translateY(-3px); }`,
    `@container impactRail (max-width: 960px) {
      ${selector} .ir-link { flex-direction: column; align-items: flex-start; justify-content: flex-end; gap: 12px; }
      ${selector} .ir-active .ir-main { transform: translateY(-144px); }
      ${selector} .ir-number { font-size: var(--ir-num-open-tablet); transform: scale(.68); }
      ${selector} .ir-active .ir-number { transform: scale(1); }
      ${selector} .ir-title { font-size: var(--ir-title-tablet); }
      ${selector} .ir-active .ir-title { font-size: var(--ir-title-open); }
    }`,
    `@container impactRail (max-width: 720px) {
      ${selector} .ir-rail { flex-direction: column; }
      ${selector} .ir-card { flex: 0 0 auto; height: 210px; }
      ${selector} .ir-card.ir-active { height: 340px; }
      ${selector} .ir-main { bottom: var(--ir-pad); }
      ${selector} .ir-active .ir-main { transform: translateY(-136px); }
      ${selector} .ir-number { font-size: var(--ir-num-open-mobile); transform: scale(.72); }
      ${selector} .ir-active .ir-number { transform: scale(1); }
      ${selector} .ir-title { font-size: var(--ir-title-mobile); }
      ${selector} .ir-active .ir-title { font-size: var(--ir-title-open); }
    }`,
    `@container impactRail (max-width: 420px) {
      ${selector} .ir-card.ir-active { height: 390px; }
      ${selector} .ir-active .ir-main { transform: translateY(-158px); }
      ${selector} .ir-number { font-size: var(--ir-num-open-narrow); transform: scale(.8); }
      ${selector} .ir-active .ir-number { transform: scale(1); }
      ${selector} .ir-active .ir-title { font-size: var(--ir-title-open-narrow); }
    }`,
    `@media (prefers-reduced-motion: reduce) {
      ${selector} .ir-card, ${selector} .ir-main, ${selector} .ir-number, ${selector} .ir-title, ${selector} .ir-arrow, ${selector} .ir-link, ${selector} .ir-pill { transition: none !important; }
    }`,
  ].join("\n");

  const rootVars = {
    "--ir-duration": `${animation}s`,
    "--ir-height": `${cardHeight}px`,
    "--ir-pad": `${padding}px`,
    "--ir-gap": `${gap}px`,
    "--ir-arrow-border": `${ink}38`,
    "--ir-num-open": `${numSize}px`,
    "--ir-num-open-tablet": `${Math.round(numSize * 0.86)}px`,
    "--ir-num-open-mobile": `${Math.round(numSize * 0.86)}px`,
    "--ir-num-open-narrow": `${Math.round(numSize * 0.76)}px`,
    "--ir-title-closed": `${Math.round(titleSize * 0.76)}px`,
    "--ir-title-open": `${Math.round(titleSize * 1.05)}px`,
    "--ir-title-tablet": `${Math.round(titleSize * 0.74)}px`,
    "--ir-title-mobile": `${Math.round(titleSize * 0.78)}px`,
    "--ir-title-open-narrow": `${Math.round(titleSize * 0.9)}px`,
  } as React.CSSProperties;

  return (
    <section
      id="impact"
      aria-label="Ozyne Impact & Key Results"
      className="relative px-16 py-72 sm:px-32 lg:px-80 lg:py-112"
      style={{ backgroundColor: "#ffffff", color: "#06130f" }}
    >
      <div className="mx-auto max-w-1440 flex flex-col gap-36 lg:gap-48">
        {/* Clean Editorial Header */}
        <div className="flex flex-col gap-16 sm:flex-row sm:items-end sm:justify-between">
          <div className="flex flex-col gap-12 max-w-640">
            <span className="inline-flex w-fit items-center gap-8 rounded-full border border-[#0b1f19]/15 bg-[#f2f8f5] px-14 py-5 font-sans text-[13px] font-semibold text-[#087b55]">
              <span className="size-6 rounded-full bg-[#087b55]" />
              Proven Impact
            </span>
            <h2 className="text-headline-10 font-semibold text-[#06130f]">
              Numbers worth{" "}
              <span className="text-[#087b55]">exploring.</span>
            </h2>
          </div>
          <p className="text-body-10 text-[#31564b] max-w-380">
            Click any metric card to expand the story and outcomes behind our
            shipped platforms.
          </p>
        </div>

        {/* Exact Framer ImpactRail Expandable Stats Cards */}
        <div className={scope} style={rootVars}>
          <style>{css}</style>
          <div className="ir-rail" role="group" aria-label="Key results">
            {items.map((item, index) => {
              const expanded = index === active;
              const link = item.link.trim();
              const itemInk = item.cardInk ?? ink;
              const itemMuted = item.cardMuted ?? mutedInk;
              const itemBtnBg = item.cardButtonBg ?? buttonBackground;
              const itemBtnInk = item.cardButtonInk ?? buttonInk;

              const details = (
                <>
                  <p className="ir-desc" style={{ color: itemMuted }}>
                    {item.description}
                  </p>
                  {link && (
                    <span
                      className="ir-pill"
                      style={{
                        background: itemBtnBg,
                        color: itemBtnInk,
                      }}
                    >
                      <span>{item.ctaLabel}</span>
                      <Arrow size={15} />
                    </span>
                  )}
                </>
              );

              return (
                <article
                  key={item.category}
                  className={`ir-card${expanded ? " ir-active" : ""}`}
                  style={{
                    backgroundColor: item.accent,
                    color: itemInk,
                    borderRadius: radius,
                    "--ir-arrow-border": `${itemInk}38`,
                  } as React.CSSProperties}
                >
                  {!expanded && (
                    <button
                      type="button"
                      className="ir-toggle"
                      aria-pressed={expanded}
                      aria-label={`Show result: ${item.label}`}
                      onClick={() => setActive(index)}
                    />
                  )}

                  <div className="ir-head">
                    <span className="ir-eyebrow" style={{ color: itemInk }}>
                      {item.category}
                    </span>
                    <span className="ir-arrow" aria-hidden="true">
                      <Arrow size={17} />
                    </span>
                  </div>

                  <div className="ir-main">
                    <div className="ir-number" style={{ color: itemInk }}>
                      {item.value}
                    </div>
                    <h3 className="ir-title" style={{ color: itemInk }}>
                      {item.label}
                    </h3>
                  </div>

                  {link ? (
                    <a
                      className="ir-link"
                      href={link}
                      tabIndex={expanded ? 0 : -1}
                      aria-hidden={!expanded}
                      aria-label={`${item.ctaLabel}: ${item.label}`}
                    >
                      {details}
                    </a>
                  ) : (
                    <div
                      className="ir-link"
                      aria-hidden={!expanded}
                      style={{ cursor: "default", pointerEvents: "none" }}
                    >
                      {details}
                    </div>
                  )}
                </article>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
