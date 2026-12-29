"use client";

import React, { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { TornSeam } from "../ui/TornSeam";
import { SplitButton } from "../ui/SplitButton";
import { whatsapp } from "../studio";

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
      // Start revealing when top enters 82% of viewport, finish when top reaches 22%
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
    eyebrow: "01 · OUR STORY",
    title: "Started with clarity",
    body: "Founded in 2021 in Karachi with a simple premise: senior engineers and designers working directly with founders—turning messy ideas into dependable software without agency bloat.",
    image: "/images/service-acc-1.jpg",
  },
  {
    eyebrow: "02 · OUR CRAFT",
    title: "Built for real operations",
    body: "We launched Vault ERP and autonomous AI agent pipelines so growing teams can trace every order, invoice, and customer conversation from one unified system.",
    image: "/images/service-acc-2.jpg",
  },
  {
    eyebrow: "03 · OUR REACH",
    title: "Shipped worldwide",
    body: "Today our pods ship every two weeks across 18 countries—partnering with ambitious teams in Pakistan, Dubai, London, and San Francisco.",
    image: "/images/service-acc-3.jpg",
  },
];

function ScrollStorySection() {
  const trackRef = useRef<HTMLDivElement>(null);
  const [activeIdx, setActiveIdx] = useState(0);
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    const el = trackRef.current;
    if (!el) return;

    let raf = 0;
    const update = () => {
      raf = 0;
      const rect = el.getBoundingClientRect();
      const scrollable = Math.max(1, el.offsetHeight - window.innerHeight);
      const p = Math.min(1, Math.max(0, -rect.top / scrollable));
      setProgress(p);
      const idx = Math.min(
        STORY_CARDS.length - 1,
        Math.floor(p * STORY_CARDS.length)
      );
      setActiveIdx(idx);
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
    <section
      id="about-story"
      ref={trackRef}
      className="seam-room relative lg:min-h-[260vh]"
      style={{ backgroundColor: "#ffffff", color: "#0b1f19" }}
    >
      <div className="lg:sticky lg:top-0 lg:flex lg:min-h-screen lg:items-center lg:justify-center px-16 py-72 lg:px-80 lg:py-48">
        <div className="mx-auto w-full max-w-1160">
          {/* Desktop: Pinned Single-Stage Scroll Cards */}
          <div className="relative hidden lg:block h-560 w-full">
            {STORY_CARDS.map((card, idx) => {
              const isActive = idx === activeIdx;
              const isPast = idx < activeIdx;
              return (
                <article
                  key={card.eyebrow}
                  aria-hidden={!isActive}
                  className="absolute inset-0 grid grid-cols-12 gap-48 rounded-[24px] border border-[#0b1f19]/12 bg-[#f6faf8] p-40 shadow-[0_24px_60px_rgba(11,31,25,0.08)] transition-all duration-700 ease-[cubic-bezier(.22,1,.36,1)]"
                  style={{
                    opacity: isActive ? 1 : 0,
                    transform: isActive
                      ? "translateY(0) scale(1)"
                      : isPast
                        ? "translateY(-28px) scale(0.97)"
                        : "translateY(28px) scale(0.97)",
                    pointerEvents: isActive ? "auto" : "none",
                  }}
                >
                  {/* Left: Eyebrow + Hairline at top, Title + Body at bottom */}
                  <div className="col-span-6 flex flex-col justify-between py-8">
                    <div className="flex items-center gap-16">
                      <span className="shrink-0 font-sans text-[12px] font-semibold tracking-[0.08em] uppercase text-[#0d8a63]">
                        {card.eyebrow}
                      </span>
                      <span className="h-[1px] flex-1 bg-[#0b1f19]/15" />
                    </div>

                    <div className="flex flex-col gap-16">
                      <h2 className="font-display text-[44px] font-semibold leading-[1.06] tracking-[-0.03em] text-[#0b1f19]">
                        {card.title}
                      </h2>
                      <p className="font-sans text-[17px] leading-[1.6] text-[#3c5249] max-w-440">
                        {card.body}
                      </p>
                      <div className="flex items-center gap-8 pt-8">
                        {STORY_CARDS.map((_, dotIdx) => (
                          <span
                            key={dotIdx}
                            className={`h-6 rounded-full transition-all duration-300 ${
                              dotIdx === activeIdx
                                ? "w-28 bg-[#0d8a63]"
                                : "w-6 bg-[#0b1f19]/20"
                            }`}
                          />
                        ))}
                      </div>
                    </div>
                  </div>

                  {/* Right: Tall Rounded Image */}
                  <div className="col-span-6 overflow-hidden rounded-[18px] bg-[#e6f7f0]">
                    <img
                      src={card.image}
                      alt={card.title}
                      className="size-full object-cover"
                    />
                  </div>
                </article>
              );
            })}
          </div>

          {/* Mobile / Tablet: Clean Stacked Story Cards */}
          <div className="flex flex-col gap-24 lg:hidden">
            {STORY_CARDS.map((card) => (
              <article
                key={card.eyebrow}
                className="flex flex-col gap-24 rounded-[20px] border border-[#0b1f19]/12 bg-[#f6faf8] p-24"
              >
                <div className="aspect-[4/3] w-full overflow-hidden rounded-[14px]">
                  <img
                    src={card.image}
                    alt={card.title}
                    className="size-full object-cover"
                  />
                </div>
                <div className="flex flex-col gap-10">
                  <span className="font-sans text-[12px] font-semibold tracking-[0.08em] uppercase text-[#0d8a63]">
                    {card.eyebrow}
                  </span>
                  <h2 className="font-display text-[30px] font-semibold leading-[1.1] text-[#0b1f19]">
                    {card.title}
                  </h2>
                  <p className="font-sans text-[15.5px] leading-[1.6] text-[#3c5249]">
                    {card.body}
                  </p>
                </div>
              </article>
            ))}
          </div>

          {/* Subtle scroll progress bar */}
          <div className="hidden lg:block mt-20 h-[2px] w-full overflow-hidden rounded-full bg-[#0b1f19]/10">
            <div
              className="h-full bg-[#0d8a63] transition-all duration-150"
              style={{ width: `${Math.round(progress * 100)}%` }}
            />
          </div>
        </div>
      </div>
    </section>
  );
}

export function AboutPageContent() {
  const [activeMember, setActiveMember] = useState(2);
  const [contactSent, setContactSent] = useState(false);
  const currentMember = TEAM_MEMBERS[activeMember];

  return (
    <main className="overflow-x-clip bg-off-white text-ink">
      {/* SECTION 1: EDITORIAL HERO (Dark BG) */}
      <section
        id="about-hero"
        className="relative isolate flex min-h-screen flex-col justify-between overflow-hidden bg-[#06130f] px-16 pt-128 pb-48 lg:px-80 lg:pt-160 lg:pb-64"
      >
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -top-120 right-0 size-520 rounded-full opacity-15 blur-3xl"
          style={{
            background:
              "radial-gradient(circle, rgba(93,255,192,0.4) 0%, rgba(124,92,255,0.15) 50%, transparent 75%)",
          }}
        />
        <div className="mx-auto w-full max-w-1440 relative z-10 flex flex-1 flex-col justify-between gap-48">
          <div className="flex flex-col gap-28 max-w-1160 pt-16 lg:pt-32">
            <h1 className="font-display text-[48px] sm:text-[68px] lg:text-[86px] font-normal leading-[1.03] tracking-[-0.035em] text-[#5dffc0]">
              Crafting digital systems for ambitious brands &amp; teams to
              scale their vision globally.
            </h1>

            <p className="font-sans text-[19px] sm:text-[22px] leading-[1.55] text-ghost-grey max-w-760">
              We build software that is more than just clean interfaces. It
              works, it automates, and it represents your business in the most
              modern way possible. Let&apos;s build something extraordinary
              together.
            </p>

            <div className="flex flex-wrap items-center gap-16 pt-8">
              <SplitButton
                left="Book a Call"
                right="Free strategy"
                href="/#contact"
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

          {/* Bottom Role Pills + Hairline + Location */}
          <div className="flex flex-col gap-16 pt-24">
            <div className="flex flex-wrap items-center gap-8">
              {["AI Automation", "Vault ERP", "Web & Mobile"].map((role) => (
                <span
                  key={role}
                  className="rounded-full border border-white/12 bg-white/[0.02] px-16 py-7 font-sans text-[13px] font-medium text-ghost-grey"
                >
                  {role}
                </span>
              ))}
            </div>
            <div className="h-[1px] w-full bg-white/10" />
            <p className="font-sans text-[13.5px] text-mid-grey">
              Based in Karachi, Pakistan — working globally across 18 countries.
            </p>
          </div>
        </div>
      </section>

      {/* SECTION 2: SCROLL TEXT REVEAL MANIFESTO (Dark BG) */}
      <section
        id="about-manifesto"
        className="seam-room relative bg-[#081a15] px-16 py-72 lg:px-80 lg:py-112"
      >
        <div className="mx-auto max-w-1200 flex flex-col gap-28 lg:gap-40">
          <div className="flex flex-col gap-14">
            <span className="inline-flex w-fit items-center gap-8 rounded-full border border-[#5dffc0]/30 bg-[#0d2b22] px-14 py-5 font-sans text-[13px] font-semibold text-[#5dffc0]">
              <span className="size-6 rounded-full bg-[#5dffc0]" />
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
            <span aria-hidden="true" className="text-[#5dffc0]">
              ↓
            </span>
          </div>
        </div>
      </section>

      <TornSeam topColor="#06130f" bottomColor="#ffffff" seed={1} />

      {/* SECTION 3: TEAM SHOWCASE PRO (WHITE CONTRAST BREAK) */}
      <section
        id="about-team"
        className="relative px-16 py-72 lg:px-80 lg:py-112"
        style={{ backgroundColor: "#ffffff", color: "#0b1f19" }}
      >
        <div className="mx-auto max-w-1200 flex flex-col gap-40 lg:gap-48">
          {/* Top Bar: "Meet the team" left, "01 / 05" right */}
          <div className="flex items-center justify-between border-b border-[#0b1f19]/10 pb-16">
            <span className="font-sans text-[14px] font-medium text-[#3c5249]">
              Meet the team
            </span>
            <span className="font-sans text-[14px] font-medium tabular-nums text-[#3c5249]">
              {String(activeMember + 1).padStart(2, "0")} /{" "}
              {String(TEAM_MEMBERS.length).padStart(2, "0")}
            </span>
          </div>

          {/* Main Stage: Large Portrait Left + Editorial Profile Right */}
          <div className="grid grid-cols-1 items-center gap-36 lg:grid-cols-12 lg:gap-64">
            {/* Left: Large Portrait */}
            <div className="lg:col-span-5">
              <div className="relative aspect-[4/5] w-full max-w-440 overflow-hidden rounded-[24px] bg-[#f2f7f4] shadow-[0_24px_60px_rgba(11,31,25,0.12)]">
                <img
                  key={currentMember.image}
                  src={currentMember.image}
                  alt={currentMember.name}
                  className="size-full object-cover object-top transition-opacity duration-300"
                />
              </div>
            </div>

            {/* Right: Profile Details */}
            <div className="lg:col-span-7 flex flex-col items-start gap-16">
              <span className="font-sans text-[14px] font-medium text-[#3c5249]">
                Say hello to
              </span>

              <h2 className="font-display text-[42px] sm:text-[54px] lg:text-[64px] font-semibold leading-[1.04] tracking-[-0.03em] text-[#0b1f19]">
                {currentMember.name}
              </h2>

              <div className="flex items-center gap-10">
                <span className="size-8 rounded-full bg-[#0d8a63]" />
                <span className="font-sans text-[13.5px] font-semibold tracking-[0.05em] uppercase text-[#3c5249]">
                  {currentMember.role}
                </span>
              </div>

              <p className="font-sans text-[17px] sm:text-[19px] leading-[1.6] text-[#3c5249] max-w-520 pt-4">
                {currentMember.bio}
              </p>

              <div className="flex items-center gap-16 pt-8">
                <a
                  href={currentMember.x}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="font-sans text-[14px] font-semibold text-[#0b1f19] hover:text-[#0d8a63] transition-colors"
                >
                  X ↗
                </a>
                <a
                  href={currentMember.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="font-sans text-[14px] font-semibold text-[#0b1f19] hover:text-[#0d8a63] transition-colors"
                >
                  LinkedIn ↗
                </a>
              </div>
            </div>
          </div>

          {/* Bottom Interactive Avatar Dock */}
          <div className="flex items-center justify-center gap-12 pt-12">
            <button
              type="button"
              aria-label="Previous team member"
              onClick={() =>
                setActiveMember((prev) =>
                  prev === 0 ? TEAM_MEMBERS.length - 1 : prev - 1
                )
              }
              className="flex size-44 shrink-0 items-center justify-center rounded-full border border-[#0b1f19]/12 bg-white text-[#0b1f19] shadow-sm transition-colors hover:border-[#0d8a63] hover:bg-[#0d8a63] hover:text-white cursor-pointer"
            >
              <span aria-hidden="true">←</span>
            </button>

            <div className="flex items-center gap-8 rounded-full border border-[#0b1f19]/10 bg-[#f6faf8] p-6 shadow-sm">
              {TEAM_MEMBERS.map((member, idx) => {
                const isActive = idx === activeMember;
                return (
                  <button
                    key={member.name}
                    type="button"
                    onClick={() => setActiveMember(idx)}
                    aria-label={`Select ${member.name}, ${member.role}`}
                    aria-pressed={isActive}
                    className={`relative size-42 sm:size-48 shrink-0 overflow-hidden rounded-full transition-all duration-300 cursor-pointer ${
                      isActive
                        ? "ring-2 ring-[#0d8a63] ring-offset-2 ring-offset-[#f6faf8] scale-110"
                        : "opacity-75 hover:opacity-100 hover:scale-110"
                    }`}
                  >
                    <img
                      src={member.image}
                      alt={member.name}
                      className="size-full object-cover object-top"
                    />
                  </button>
                );
              })}
            </div>

            <button
              type="button"
              aria-label="Next team member"
              onClick={() =>
                setActiveMember((prev) =>
                  prev === TEAM_MEMBERS.length - 1 ? 0 : prev + 1
                )
              }
              className="flex size-44 shrink-0 items-center justify-center rounded-full border border-[#0b1f19]/12 bg-white text-[#0b1f19] shadow-sm transition-colors hover:border-[#0d8a63] hover:bg-[#0d8a63] hover:text-white cursor-pointer"
            >
              <span aria-hidden="true">→</span>
            </button>
          </div>
        </div>
      </section>

      <TornSeam topColor="#ffffff" bottomColor="#081a15" seed={2} />

      {/* SECTION 4: OUR VALUES (STAGGERED 4-BLOCK ARCHITECTURAL GRID) */}
      <section
        id="about-principles"
        className="seam-room relative bg-[#081a15] px-16 py-72 lg:px-80 lg:py-112"
      >
        <div className="mx-auto max-w-1440 flex flex-col gap-44 lg:gap-56">
          {/* Top-Left Eyebrow + Heading */}
          <div className="flex flex-col gap-14 max-w-760">
            <span className="h-[3px] w-48 bg-[#5dffc0]" />
            <div className="flex items-center gap-8 font-sans text-[14px] font-semibold tracking-[0.06em] uppercase text-white">
              <span className="text-[#5dffc0]">04</span>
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
                bg: "#8AF5CC",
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

      <TornSeam topColor="#081a15" bottomColor="#ffffff" seed={3} />

      {/* SECTION 5: OUR STORY — PINNED SCROLL CARDS (White BG) */}
      <ScrollStorySection />

      <TornSeam topColor="#ffffff" bottomColor="#09201b" seed={4} />

      {/* SECTION 6: CONTACT US */}
      <section
        id="about-cta"
        className="relative bg-[#09201b] px-16 py-72 lg:px-80 lg:py-112"
      >
        <div className="mx-auto max-w-1440 grid grid-cols-1 gap-40 rounded-[28px] border border-[#5dffc0]/20 bg-[#06130f] p-28 sm:p-48 lg:grid-cols-12 lg:gap-56 lg:p-64">
          {/* Left: Editorial Copy & Direct Channels */}
          <div className="lg:col-span-6 flex flex-col justify-between gap-32">
            <div className="flex flex-col gap-16">
              <span className="inline-flex w-fit items-center gap-8 rounded-full border border-[#5dffc0]/30 bg-[#0d2b22] px-14 py-5 font-sans text-[13px] font-semibold text-[#5dffc0]">
                <span className="size-6 rounded-full bg-[#5dffc0]" />
                Contact Us
              </span>
              <h2 className="font-display text-headline-10 font-semibold text-white">
                Make the next move{" "}
                <span className="brand-gradient">a better one.</span>
              </h2>
              <p className="text-body-20 text-ghost-grey max-w-520">
                Tell us what you&apos;re building or automating—we&apos;ll reply
                within one business day with a clear plan.
              </p>
            </div>

            <div className="flex flex-col gap-16 border-t border-white/10 pt-24">
              <div className="flex flex-wrap items-center gap-16">
                <a
                  href="mailto:contact@ozynesolutions.com"
                  className="font-sans text-[15px] font-semibold text-white hover:text-[#5dffc0] transition-colors"
                >
                  contact@ozynesolutions.com ↗
                </a>
                <a
                  href={whatsapp}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-8 rounded-full border border-white/15 bg-white/5 px-18 py-8 font-sans text-[14px] font-semibold text-white transition-colors hover:border-[#5dffc0]/50 hover:bg-white/10"
                >
                  <span>WhatsApp us</span>
                  <span aria-hidden="true">↗</span>
                </a>
              </div>
              <p className="font-sans text-[13.5px] text-mid-grey">
                Karachi · Dubai · London · San Francisco
              </p>
            </div>
          </div>

          {/* Right: Quick Project Inquiry Form */}
          <div className="lg:col-span-6">
            {contactSent ? (
              <div className="flex h-full min-h-320 flex-col items-start justify-center gap-16 rounded-[20px] border border-[#5dffc0]/30 bg-[#0b1f19] p-32">
                <span className="inline-flex size-44 items-center justify-center rounded-full bg-[#5dffc0] text-[20px] font-bold text-[#06130f]">
                  ✓
                </span>
                <h3 className="font-display text-[28px] font-semibold text-white">
                  Message received.
                </h3>
                <p className="font-sans text-[16px] leading-[1.55] text-ghost-grey">
                  Our senior engineering team will review your brief and get
                  back to you within one business day.
                </p>
                <button
                  type="button"
                  onClick={() => setContactSent(false)}
                  className="font-sans text-[14px] font-semibold text-[#5dffc0] hover:underline cursor-pointer"
                >
                  Send another message
                </button>
              </div>
            ) : (
              <form
                onSubmit={(e) => {
                  e.preventDefault();
                  setContactSent(true);
                }}
                className="flex flex-col gap-16 rounded-[20px] border border-white/10 bg-[#0b1f19] p-24 sm:p-32"
              >
                <div className="grid grid-cols-1 gap-16 sm:grid-cols-2">
                  <label className="flex flex-col gap-8">
                    <span className="font-sans text-[13.5px] font-semibold text-ghost-grey">
                      Your name
                    </span>
                    <input
                      type="text"
                      required
                      placeholder="Abdullah Tariq"
                      className="rounded-[12px] border border-white/12 bg-[#06130f] px-16 py-12 font-sans text-[15px] text-white placeholder:text-mid-grey/60 focus:border-[#5dffc0] focus:outline-none"
                    />
                  </label>
                  <label className="flex flex-col gap-8">
                    <span className="font-sans text-[13.5px] font-semibold text-ghost-grey">
                      Work email
                    </span>
                    <input
                      type="email"
                      required
                      placeholder="you@company.com"
                      className="rounded-[12px] border border-white/12 bg-[#06130f] px-16 py-12 font-sans text-[15px] text-white placeholder:text-mid-grey/60 focus:border-[#5dffc0] focus:outline-none"
                    />
                  </label>
                </div>

                <label className="flex flex-col gap-8">
                  <span className="font-sans text-[13.5px] font-semibold text-ghost-grey">
                    What are we building?
                  </span>
                  <textarea
                    rows={4}
                    required
                    placeholder="Tell us about your product, AI workflow, or timeline..."
                    className="resize-none rounded-[12px] border border-white/12 bg-[#06130f] px-16 py-12 font-sans text-[15px] text-white placeholder:text-mid-grey/60 focus:border-[#5dffc0] focus:outline-none"
                  />
                </label>

                <div className="pt-4">
                  <SplitButton
                    submit
                    left="Send message"
                    right="24h reply"
                    variant="light"
                    accentDot
                  />
                </div>
              </form>
            )}
          </div>
        </div>
      </section>
    </main>
  );
}
