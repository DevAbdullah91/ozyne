"use client";

import React, { useEffect, useRef, useState } from "react";
import { TornSeam } from "../ui/TornSeam";
import { SummitHero } from "../ui/SummitHero";
import { TeamScrollCards } from "../ui/TeamScrollCards";
import { TechStackHub } from "../ui/TechStackHub";
import { ArchitecturalCta } from "../ui/ArchitecturalCta";

const TEAM_MEMBERS = [
  {
    name: "Abdullah Tariq",
    role: "Founder & Principal Architect",
    bio: "Obsessed with clean system boundaries, fast APIs, and products that feel effortless.",
    image: "/images/team-1.jpg",
    x: "https://x.com/ozynesolutions",
    linkedin: "https://linkedin.com/company/ozynesolutions",
  },
  {
    name: "Ayesha Siddiqui",
    role: "Head of AI & Automation",
    bio: "Designs autonomous LangGraph & WhatsApp agent pipelines that actually hold up in production.",
    image: "/images/team-2.jpg",
    x: "https://x.com/ozynesolutions",
    linkedin: "https://linkedin.com/company/ozynesolutions",
  },
  {
    name: "Hamza Raza",
    role: "Lead Product Designer",
    bio: "Collects typography specimens and turns complex ERP workflows into calm interfaces.",
    image: "/images/team-3.jpg",
    x: "https://x.com/ozynesolutions",
    linkedin: "https://linkedin.com/company/ozynesolutions",
  },
  {
    name: "Zoya Khan",
    role: "VP of Engineering",
    bio: "Keeps Next.js, Go, and PostgreSQL shipping on a two-week cadence across 18 countries.",
    image: "/images/team-4.jpg",
    x: "https://x.com/ozynesolutions",
    linkedin: "https://linkedin.com/company/ozynesolutions",
  },
  {
    name: "Bilal Ahmed",
    role: "Vault ERP Lead",
    bio: "Connects multi-branch inventory, payroll, and general ledgers into one live source of truth.",
    image: "/images/team-5.jpg",
    x: "https://x.com/ozynesolutions",
    linkedin: "https://linkedin.com/company/ozynesolutions",
  },
];

function ScrollTextReveal({
  text,
  className = "",
}: {
  text: string;
  className?: string;
}) {
  const containerRef = useRef<HTMLParagraphElement>(null);
  const [progress, setProgress] = useState(0);
  const words = text.split(" ");

  useEffect(() => {
    const el = containerRef.current;
    if (!el) return;

    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)");
    if (reduced.matches) {
      setProgress(1);
      return;
    }

    let raf = 0;
    const update = () => {
      raf = 0;
      const rect = el.getBoundingClientRect();
      const vh = window.innerHeight || 900;
      const start = vh * 0.82;
      const end = vh * 0.22;
      const p = Math.min(1, Math.max(0, (start - rect.top) / (start - end)));
      setProgress(p);
    };

    const onScroll = () => {
      if (!raf) raf = requestAnimationFrame(update);
    };

    update();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
    };
  }, []);

  return (
    <p ref={containerRef} className={className}>
      {words.map((word, idx) => {
        const wordStart = idx / words.length;
        const wordEnd = (idx + 1) / words.length;
        const localP = Math.min(
          1,
          Math.max(0, (progress - wordStart) / Math.max(0.001, wordEnd - wordStart))
        );
        const opacity = 0.16 + localP * 0.84;
        return (
          <span
            key={`${word}-${idx}`}
            className="inline-block transition-opacity duration-150 ease-out"
            style={{ opacity }}
          >
            {word}
            {idx < words.length - 1 ? "\u00A0" : ""}
          </span>
        );
      })}
    </p>
  );
}

const STORY_CARDS = [
  {
    num: "01",
    year: "2021 · Karachi Origin",
    title: "Started with clarity",
    stat: "Day 1",
    statLabel: "Senior-led teams only",
    body: "Founded in 2021 in Karachi with a simple premise: senior engineers and designers working directly with founders—turning messy ideas into dependable software without agency bloat.",
    image: "/images/service-acc-1.jpg",
  },
  {
    num: "02",
    year: "2023 · Vault ERP & AI",
    title: "Built for real operations",
    stat: "88.4%",
    statLabel: "Manual repeat work automated",
    body: "We launched Vault ERP and autonomous AI assistants so growing teams can trace every order, invoice, warehouse movement, and customer message from one clear system.",
    image: "/images/service-acc-2.jpg",
  },
  {
    num: "03",
    year: "Today · Worldwide",
    title: "Shipped across 18 countries",
    stat: "150+",
    statLabel: "Live products delivered",
    body: "Today our pods ship working updates every two weeks across 18 countries—partnering closely with ambitious companies in Pakistan, Dubai, London, and San Francisco.",
    image: "/images/service-acc-3.jpg",
  },
];

function ScrollStorySection() {
  const [activeIdx, setActiveIdx] = useState(0);
  const current = STORY_CARDS[activeIdx] || STORY_CARDS[0];

  return (
    <section
      id="about-story"
      className="relative px-16 py-72 lg:px-80 lg:py-112"
      style={{ backgroundColor: "#ffffff", color: "#06130f" }}
    >
      <div className="mx-auto max-w-1440 flex flex-col gap-44 lg:gap-56">
        {/* Top Editorial Header */}
        <div className="flex flex-col gap-16 lg:flex-row lg:items-end lg:justify-between border-b border-[#06130f]/12 pb-32">
          <div className="flex flex-col gap-12 max-w-720">
            <div className="flex items-center gap-10">
              <span className="h-[2px] w-28 bg-[#087b55]" />
              <span className="font-sans text-[12.5px] font-semibold uppercase tracking-[0.08em] text-[#087b55]">
                04 · Our Story
              </span>
            </div>
            <h2 className="font-display text-headline-10 font-semibold text-[#06130f]">
              From a focused Karachi studio to teams{" "}
              <span className="text-[#087b55]">worldwide.</span>
            </h2>
          </div>

          <p className="font-sans text-[16.5px] sm:text-[18px] leading-[1.6] text-[#31564b] max-w-480">
            Three key chapters that shaped how we design, engineer, and stand
            behind every product we build.
          </p>
        </div>

        {/* Interactive Two-Column Story Stage */}
        <div className="grid grid-cols-1 items-stretch gap-32 lg:grid-cols-12 lg:gap-48">
          {/* Left: Clickable Hairline Chapter Selector */}
          <div className="lg:col-span-5 flex flex-col justify-between gap-24">
            <div className="flex flex-col divide-y divide-[#06130f]/12 border-y border-[#06130f]/12">
              {STORY_CARDS.map((card, idx) => {
                const isSelected = idx === activeIdx;
                return (
                  <button
                    key={card.num}
                    type="button"
                    onClick={() => setActiveIdx(idx)}
                    className={`group flex w-full items-start justify-between gap-16 py-24 px-16 text-left transition-colors cursor-pointer ${
                      isSelected
                        ? "bg-[#f6faf8]"
                        : "bg-transparent hover:bg-[#f6faf8]/60"
                    }`}
                  >
                    <div className="flex items-baseline gap-16">
                      <span
                        className={`font-display text-[15px] font-semibold tabular-nums transition-colors ${
                          isSelected ? "text-[#087b55]" : "text-[#06130f]/40"
                        }`}
                      >
                        {card.num}
                      </span>
                      <div className="flex flex-col gap-6">
                        <span className="font-sans text-[12px] font-semibold uppercase tracking-[0.06em] text-[#087b55]">
                          {card.year}
                        </span>
                        <span
                          className={`font-display text-[22px] sm:text-[26px] font-semibold tracking-[-0.02em] transition-colors ${
                            isSelected ? "text-[#06130f]" : "text-[#06130f]/65"
                          }`}
                        >
                          {card.title}
                        </span>
                      </div>
                    </div>

                    <span
                      aria-hidden="true"
                      className={`mt-6 flex size-32 shrink-0 items-center justify-center rounded-full border transition-all ${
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

            {/* Active Story Metric & Prev/Next Controls */}
            <div className="flex flex-wrap items-center justify-between gap-16 rounded-[20px] bg-[#f3ede0] px-24 py-20">
              <div>
                <p className="font-display text-[32px] font-semibold leading-none text-[#06130f]">
                  {current.stat}
                </p>
                <p className="mt-4 font-sans text-[13.5px] font-medium text-[#31564b]">
                  {current.statLabel}
                </p>
              </div>

              <div className="flex items-center gap-8">
                <button
                  type="button"
                  aria-label="Previous story chapter"
                  onClick={() =>
                    setActiveIdx((prev) =>
                      prev === 0 ? STORY_CARDS.length - 1 : prev - 1,
                    )
                  }
                  className="flex size-40 items-center justify-center rounded-full border border-[#06130f]/20 bg-white text-[#06130f] hover:border-[#06130f] transition-colors cursor-pointer"
                >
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
                  >
                    <path d="M19 12H5M11 18l-6-6 6-6" />
                  </svg>
                </button>
                <button
                  type="button"
                  aria-label="Next story chapter"
                  onClick={() =>
                    setActiveIdx((prev) => (prev + 1) % STORY_CARDS.length)
                  }
                  className="flex size-40 items-center justify-center rounded-full bg-[#06130f] text-white hover:bg-[#087b55] transition-colors cursor-pointer"
                >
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
                  >
                    <path d="M5 12h14M13 6l6 6-6 6" />
                  </svg>
                </button>
              </div>
            </div>
          </div>

          {/* Right: Sleek Dark Emerald Editorial Stage */}
          <article className="lg:col-span-7 flex flex-col justify-between overflow-hidden rounded-[28px] bg-[#06130f] text-white shadow-[0_28px_64px_rgba(6,19,15,0.16)]">
            <div className="relative aspect-[16/9] w-full overflow-hidden">
              <img
                key={current.image}
                src={current.image}
                alt={current.title}
                className="size-full object-cover"
              />
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-0"
                style={{
                  background:
                    "linear-gradient(180deg, rgba(6,19,15,0.1) 35%, #06130f 100%)",
                }}
              />
              <span className="absolute top-20 left-20 inline-flex items-center gap-8 rounded-full border border-white/15 bg-[#06130f]/80 px-14 py-6 font-sans text-[12px] font-semibold text-[#f6d37a] backdrop-blur-xs">
                <span className="size-6 rounded-full bg-[#eab34b]" />
                {current.year}
              </span>
            </div>

            <div className="flex flex-col gap-14 px-28 pb-32 pt-16 sm:px-40 sm:pb-40">
              <div className="flex items-center justify-between">
                <h3 className="font-display text-[28px] sm:text-[34px] font-semibold leading-[1.1] tracking-[-0.025em] text-white">
                  {current.title}
                </h3>
                <span className="font-sans text-[13px] font-semibold text-[#eab34b] tabular-nums">
                  {current.num} / 03
                </span>
              </div>
              <p className="font-sans text-[16.5px] sm:text-[17.5px] leading-[1.6] text-white/80 max-w-620">
                {current.body}
              </p>
            </div>
          </article>
        </div>
      </div>
    </section>
  );
}

export function AboutPageContent() {
  return (
    <main className="overflow-x-clip bg-off-white text-ink">
      {/* SECTION 1: EDITORIAL SUMMIT HERO */}
      <SummitHero
        id="about-hero"
        badge="Ozyne Solutions · About Us"
        titlePrefix="We build the systems"
        titleAccent="ambitious teams"
        titleSuffix="grow into."
        subtitle="We build software that is more than just clean interfaces. It works, it automates, and it represents your business in the most modern way possible."
        ctaLabel="Book a Call"
        ctaHref="/contact"
        bottomPill="Based in Karachi, Pakistan — Working Globally"
        bottomItems={[
          "AI Automation",
          "Vault ERP",
          "Web & Mobile",
          "ApexPay",
          "OmniFlow AI",
          "FlowMetrics",
          "150+ Products",
          "18 Countries",
        ]}
      />

      <TornSeam inFlow topColor="#06130f" bottomColor="#ffffff" seed={1} />

      {/* SECTION 2: CMS SCROLL CARDS — TEAM STACK (WHITE CONTRAST BREAK) */}
      <TeamScrollCards
        id="about-team"
        eyebrow="Ozyne Leadership · Meet the Team"
        heading={"Meet our\nbuilders."}
        members={TEAM_MEMBERS}
      />

      <TornSeam inFlow topColor="#ffffff" bottomColor="#06130f" seed={2} />

      {/* SECTION 3: SCROLL TEXT REVEAL MANIFESTO (Dark BG) */}
      <section
        id="about-manifesto"
        className="relative overflow-hidden bg-[#06130f] px-16 py-72 lg:px-80 lg:py-112"
      >
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -top-80 left-1/2 -translate-x-1/2 h-240 w-[min(92vw,960px)] rounded-full opacity-30 blur-3xl"
          style={{
            background:
              "radial-gradient(ellipse, rgba(234,179,75,0.18) 0%, rgba(13,138,99,0.16) 50%, transparent 75%)",
          }}
        />
        <div className="relative z-10 mx-auto max-w-1200 flex flex-col gap-28 lg:gap-40">
          <div className="flex flex-col gap-14">
            <span className="inline-flex w-fit items-center gap-8 rounded-full border border-[#eab34b]/30 bg-[#0d2b22] px-14 py-5 font-sans text-[13px] font-semibold text-[#eab34b]">
              <span className="size-6 rounded-full bg-[#eab34b]" />
              Our Philosophy
            </span>
            <h2 className="font-display text-headline-10 font-semibold text-white">
              Software built for{" "}
              <span className="brand-gradient">lasting clarity.</span>
            </h2>
          </div>

          <ScrollTextReveal
            text="Ozyne Solutions builds the digital backbone ambitious companies grow into. From autonomous AI agents and Vault ERP to high-converting web and mobile products, we turn complex operations into calm, dependable software—shipped in focused two-week sprints."
            className="font-display text-[30px] sm:text-[42px] lg:text-[54px] font-medium leading-[1.18] tracking-[-0.025em] text-white"
          />

          <div className="flex items-center gap-12 pt-8 font-sans text-[13.5px] font-medium text-mid-grey">
            <span>Scroll to reveal</span>
            <span aria-hidden="true" className="text-[#eab34b]">
              ↓
            </span>
          </div>
        </div>
      </section>

      <TornSeam inFlow topColor="#06130f" bottomColor="#ffffff" seed={3} />

      {/* SECTION 4: INTERACTIVE OUR STORY SHOWCASE (White BG) */}
      <ScrollStorySection />

      <TornSeam inFlow topColor="#ffffff" bottomColor="#081a15" seed={4} />

      {/* SECTION 5: OUR VALUES (STAGGERED 4-BLOCK ARCHITECTURAL GRID) */}
      <section
        id="about-principles"
        className="relative bg-[#081a15] px-16 py-72 lg:px-80 lg:py-112"
      >
        <div className="mx-auto max-w-1440 flex flex-col gap-44 lg:gap-56">
          {/* Top-Left Eyebrow + Heading */}
          <div className="flex flex-col gap-14 max-w-760">
            <span className="h-[3px] w-48 bg-[#eab34b]" />
            <div className="flex items-center gap-8 font-sans text-[14px] font-semibold tracking-[0.06em] uppercase text-white">
              <span className="text-[#eab34b]">05</span>
              <span>· Our Values</span>
            </div>
            <h2 className="font-display text-headline-10 font-semibold text-white">
              Principles behind{" "}
              <span className="brand-gradient">every build.</span>
            </h2>
          </div>

          {/* 4 Stepped / Staggered Value Blocks */}
          <div className="grid grid-cols-1 gap-16 sm:grid-cols-2 lg:grid-cols-4 lg:items-start lg:gap-0">
            {[
              {
                title: "Clarity",
                desc: "We make complex systems legible before writing code—so every sprint ships measurable value.",
                bg: "#E6F7F0",
                fg: "#0b1f19",
                offset: "lg:mt-0",
                icon: (
                  <svg viewBox="0 0 100 100" fill="none" stroke="currentColor" strokeWidth="4.5" strokeLinecap="round" strokeLinejoin="round" className="size-104">
                    <path d="M50 16 L82 48 L50 80 L18 48 Z" />
                    <path d="M26 24 L40 38 M74 24 L60 38 M34 74 L50 58 L66 74" />
                  </svg>
                ),
              },
              {
                title: "Velocity",
                desc: "Two-week sprint cadences with senior engineers—no agency layers, no handoff bottlenecks.",
                bg: "#16A34A",
                fg: "#ffffff",
                offset: "lg:mt-36",
                icon: (
                  <svg viewBox="0 0 100 100" fill="none" stroke="currentColor" strokeWidth="4.5" strokeLinecap="round" strokeLinejoin="round" className="size-104">
                    <path d="M50 14 V86" />
                    <path d="M50 38 L24 68 H76 Z" />
                    <path d="M32 22 L50 38 L68 22 M32 82 L50 68 L68 82" />
                  </svg>
                ),
              },
              {
                title: "Craft",
                desc: "Every interface, API, and AI workflow is engineered for speed, resilience, and long-term scale.",
                bg: "#f6d37a",
                fg: "#0b1f19",
                offset: "lg:mt-72",
                icon: (
                  <svg viewBox="0 0 100 100" fill="none" stroke="currentColor" strokeWidth="4.5" strokeLinecap="round" strokeLinejoin="round" className="size-104">
                    <path d="M50 14 L80 50 L50 86 L20 50 Z" />
                    <rect x="40" y="40" width="20" height="20" rx="3" />
                    <path d="M50 32 V40 M50 60 V68" />
                  </svg>
                ),
              },
              {
                title: "Ownership",
                desc: "We build alongside your team as partners—leaving you with a stronger operating layer.",
                bg: "#0d2b22",
                fg: "#ffffff",
                offset: "lg:mt-108",
                icon: (
                  <svg viewBox="0 0 100 100" fill="none" stroke="currentColor" strokeWidth="4.5" strokeLinecap="round" strokeLinejoin="round" className="size-104">
                    <path d="M50 22 L76 50 L50 78 L24 50 Z" />
                    <path d="M24 26 L76 74 M76 26 L24 74" />
                    <path d="M24 26 H34 M66 26 H76 M24 74 H34 M66 74 H76" />
                  </svg>
                ),
              },
            ].map((val) => (
              <article
                key={val.title}
                className={`flex min-h-400 flex-col justify-between p-28 sm:p-36 transition-transform duration-300 hover:-translate-y-1 ${val.offset}`}
                style={{ backgroundColor: val.bg, color: val.fg }}
              >
                <h3 className="font-display text-[28px] sm:text-[32px] font-semibold tracking-[-0.02em]">
                  {val.title}
                </h3>

                <div className="my-auto flex items-center justify-center py-24">
                  {val.icon}
                </div>

                <p className="font-sans text-[16px] sm:text-[17px] font-medium leading-[1.55]">
                  {val.desc}
                </p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <TornSeam inFlow topColor="#081a15" bottomColor="#ffffff" seed={5} />

      {/* SECTION 6: TECH STACK & AI TOOLS (SUPER RESOURCE HUB - WHITE BG) */}
      <TechStackHub />

      <TornSeam inFlow topColor="#ffffff" bottomColor="#06130f" seed={6} />

      {/* SECTION 7: ARCHITECTURAL SKY CLOSING CTA (Dark BG) */}
      <ArchitecturalCta id="about-cta" />
    </main>
  );
}
