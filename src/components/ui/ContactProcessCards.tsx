"use client";

import React, { useEffect, useState } from "react";

const FEED_MESSAGES = [
  {
    name: "Abdullah Tariq",
    msg: "Architecture & sprint milestones mapped",
    time: "12m ago",
    avatar: "/images/team-1.jpg",
    side: "left" as const,
  },
  {
    name: "Ayesha Siddiqui",
    msg: "AI agent guardrails & API spec verified",
    time: "Just now",
    avatar: "/images/team-2.jpg",
    side: "right" as const,
  },
  {
    name: "Zoya Khan",
    msg: "Repo, CI pipeline & staging environment live",
    time: "Just now",
    avatar: "/images/team-4.jpg",
    side: "left" as const,
  },
  {
    name: "Hamza Raza",
    msg: "Design tokens & interactive flows shared",
    time: "Just now",
    avatar: "/images/team-3.jpg",
    side: "right" as const,
  },
];

const POD_CHANNELS = [
  { id: "whatsapp", label: "WhatsApp", icon: "/icons/stack/whatsapp.svg", invert: false },
  { id: "figma", label: "Figma", icon: "/icons/stack/figma.svg", invert: false },
  { id: "ozyne", label: "Ozyne Core", icon: "/images/ozyne-logo-mark.png", invert: false },
  { id: "nextjs", label: "Next.js", icon: "/icons/stack/nextjs.svg", invert: false },
  { id: "vercel", label: "Vercel", icon: "/icons/stack/vercel.svg", invert: false },
];

export function ContactProcessCards() {
  const [activePod, setActivePod] = useState(2);
  const [activeFeedOffset, setActiveFeedOffset] = useState(0);

  // Subtle auto-play transitions matching Framer Motion Feature Cards
  useEffect(() => {
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduced) return;

    const podTimer = setInterval(() => {
      setActivePod((prev) => (prev + 1) % POD_CHANNELS.length);
    }, 2400);

    const feedTimer = setInterval(() => {
      setActiveFeedOffset((prev) => (prev + 1) % FEED_MESSAGES.length);
    }, 2800);

    return () => {
      clearInterval(podTimer);
      clearInterval(feedTimer);
    };
  }, []);

  const orderedFeed = [
    FEED_MESSAGES[activeFeedOffset % FEED_MESSAGES.length],
    FEED_MESSAGES[(activeFeedOffset + 1) % FEED_MESSAGES.length],
    FEED_MESSAGES[(activeFeedOffset + 2) % FEED_MESSAGES.length],
  ];

  return (
    <section
      id="contact-process"
      className="seam-room relative overflow-hidden bg-[#06130f] px-16 py-72 text-white lg:px-80 lg:py-112"
    >
      {/* Inline keyframe animations for arc orbit and vertical pulse line */}
      <style>{`
        @keyframes ozArcOrbitA {
          0%   { transform: translate(-118px, 34px) scale(0.84) rotate(-8deg); opacity: 0; }
          15%  { opacity: 1; }
          50%  { transform: translate(0px, -16px) scale(1.06) rotate(0deg); opacity: 1; }
          85%  { opacity: 1; }
          100% { transform: translate(118px, 34px) scale(0.84) rotate(8deg); opacity: 0; }
        }
        @keyframes ozArcOrbitB {
          0%   { transform: translate(-118px, 34px) scale(0.84); opacity: 0; }
          15%  { opacity: 1; }
          50%  { transform: translate(0px, -16px) scale(1.06); opacity: 1; }
          85%  { opacity: 1; }
          100% { transform: translate(118px, 34px) scale(0.84); opacity: 0; }
        }
        @keyframes ozDashFlow {
          to { stroke-dashoffset: -24; }
        }
        @media (prefers-reduced-motion: reduce) {
          .oz-motion-orbit, .oz-motion-dash { animation: none !important; }
        }
      `}</style>

      <div className="mx-auto max-w-1440 flex flex-col gap-44 lg:gap-56">
        {/* Centered Header with Hairline-Flanked Eyebrow */}
        <header className="mx-auto flex max-w-760 flex-col items-center text-center gap-16">
          <div className="flex w-full max-w-440 items-center gap-12">
            <span
              aria-hidden="true"
              className="h-[1px] flex-1 bg-gradient-to-r from-transparent to-[#eab34b]/45"
            />
            <span className="inline-flex items-center gap-8 rounded-[8px] border border-[#eab34b]/35 bg-[#0b1f19] px-14 py-6 font-sans text-[12px] font-semibold tracking-[0.08em] uppercase text-[#f6d37a] shadow-[0_4px_16px_rgba(0,0,0,0.28)]">
              <span className="size-6 rounded-full bg-[#eab34b]" />
              What Happens Next
            </span>
            <span
              aria-hidden="true"
              className="h-[1px] flex-1 bg-gradient-to-l from-transparent to-[#eab34b]/45"
            />
          </div>

          <h2 className="font-display text-[38px] sm:text-[50px] lg:text-[62px] font-semibold leading-[1.05] tracking-[-0.03em] text-white">
            From first message{" "}
            <span className="text-[#f6d37a]">to first sprint.</span>
          </h2>

          <p className="font-sans text-[16.5px] sm:text-[18px] leading-[1.55] text-ghost-grey max-w-560">
            Three clear steps from initial brief to scoped architecture and a
            dedicated shipping pod—without breaking momentum.
          </p>
        </header>

        {/* 3 Motion Feature Cards */}
        <div className="grid grid-cols-1 gap-24 lg:grid-cols-3">
          {/* CARD 1: Curved Glowing Orbital Arc ("Brief review & reply") */}
          <article className="group flex flex-col rounded-[24px] border border-white/12 bg-[#0b1f19] p-24 sm:p-28 shadow-[0_24px_60px_rgba(0,0,0,0.35)] transition-all duration-300 hover:-translate-y-1 hover:border-[#eab34b]/40">
            <div className="flex items-center justify-between">
              <span className="font-sans text-[14px] font-semibold text-white/90">
                01 · Discovery
              </span>
              <span className="rounded-full bg-[#06130f] border border-[#eab34b]/25 px-10 py-3 font-sans text-[12px] font-semibold text-[#f6d37a]">
                Within 24h
              </span>
            </div>

            {/* Interactive Motion Stage: Luminous Arc + Moving Tool Orbs */}
            <div className="relative my-20 flex h-240 w-full items-center justify-center overflow-hidden rounded-[18px] border border-white/8 bg-[#06130f]">
              {/* Subtle Architectural Grid */}
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 opacity-25"
                style={{
                  backgroundImage:
                    "linear-gradient(to right, rgba(255,255,255,0.06) 1px, transparent 1px), linear-gradient(to bottom, rgba(255,255,255,0.06) 1px, transparent 1px)",
                  backgroundSize: "28px 28px",
                }}
              />

              {/* Warm Gold Arch Halo */}
              <svg
                viewBox="0 0 360 190"
                fill="none"
                aria-hidden="true"
                className="pointer-events-none absolute inset-x-0 bottom-0 w-full h-180"
              >
                <defs>
                  <linearGradient id="ozArchGrad" x1="0%" y1="50%" x2="100%" y2="50%">
                    <stop offset="0%" stopColor="rgba(234,179,75,0.05)" />
                    <stop offset="50%" stopColor="rgba(234,179,75,0.42)" />
                    <stop offset="100%" stopColor="rgba(234,179,75,0.05)" />
                  </linearGradient>
                </defs>
                <path
                  d="M -20 175 Q 180 28 380 175"
                  stroke="url(#ozArchGrad)"
                  strokeWidth="36"
                  strokeLinecap="round"
                />
                <path
                  d="M -20 175 Q 180 28 380 175"
                  stroke="rgba(246,211,122,0.45)"
                  strokeWidth="1.5"
                  strokeDasharray="6 6"
                />
              </svg>

              {/* Moving Tool Badge 1 along the Arc */}
              <div
                className="oz-motion-orbit absolute top-[82px] flex size-48 items-center justify-center rounded-full border border-[#eab34b]/60 bg-white p-10 shadow-[0_0_24px_rgba(234,179,75,0.45)]"
                style={{
                  animation: "ozArcOrbitA 5.2s ease-in-out infinite",
                }}
              >
                <img
                  src="/icons/stack/openai.svg"
                  alt=""
                  className="size-full object-contain"
                />
              </div>

              {/* Moving Tool Badge 2 staggered on the Arc */}
              <div
                className="oz-motion-orbit absolute top-[82px] flex size-48 items-center justify-center rounded-full border border-[#eab34b]/60 bg-white p-10 shadow-[0_0_24px_rgba(234,179,75,0.45)]"
                style={{
                  animation: "ozArcOrbitB 5.2s ease-in-out -2.6s infinite",
                }}
              >
                <img
                  src="/icons/stack/nextjs.svg"
                  alt=""
                  className="size-full object-contain"
                />
              </div>

              <span className="relative z-10 mt-84 rounded-full border border-white/12 bg-[#0b1f19]/90 px-14 py-6 font-sans text-[13px] font-medium text-white/90">
                Senior Architect Brief Review
              </span>
            </div>

            <div className="mt-auto flex flex-col items-center text-center gap-10 pt-8">
              <span
                aria-hidden="true"
                className="mb-4 h-[1px] w-96 bg-gradient-to-r from-transparent via-white/25 to-transparent"
              />
              <h3 className="font-display text-[23px] font-semibold tracking-[-0.02em] text-white">
                Brief review &amp; reply
              </h3>
              <p className="font-sans text-[15px] leading-[1.55] text-ghost-grey max-w-[32ch]">
                A senior architect reviews your goals and replies with initial
                questions or a calendar link—no sales scripts.
              </p>
            </div>
          </article>

          {/* CARD 2: Live Flowing Team & Scope Stream ("Architecture & scope") */}
          <article className="group flex flex-col rounded-[24px] border border-white/12 bg-[#0b1f19] p-24 sm:p-28 shadow-[0_24px_60px_rgba(0,0,0,0.35)] transition-all duration-300 hover:-translate-y-1 hover:border-[#eab34b]/40">
            <div className="flex items-center justify-between">
              <span className="font-sans text-[14px] font-semibold text-white/90">
                02 · Blueprint
              </span>
              <span className="rounded-full bg-[#06130f] border border-[#eab34b]/25 px-10 py-3 font-sans text-[12px] font-semibold text-[#f6d37a]">
                30-min call
              </span>
            </div>

            {/* Interactive Motion Stage: Alternating Message Flow Cards */}
            <div
              className="relative my-20 flex h-240 w-full flex-col justify-center gap-10 overflow-hidden rounded-[18px] border border-[#087b55]/35 p-16"
              style={{
                background:
                  "radial-gradient(circle at 50% 35%, rgba(8,123,85,0.45) 0%, #071913 78%)",
              }}
            >
              {/* Soft Grid Texture */}
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 opacity-20"
                style={{
                  backgroundImage:
                    "linear-gradient(to right, rgba(255,255,255,0.08) 1px, transparent 1px), linear-gradient(to bottom, rgba(255,255,255,0.08) 1px, transparent 1px)",
                  backgroundSize: "18px 18px",
                }}
              />

              <div className="relative z-10 flex flex-col gap-10">
                {orderedFeed.map((item, idx) => {
                  const isHighlighted = item.side === "right";
                  return (
                    <div
                      key={`${item.name}-${idx}`}
                      className={`flex items-center gap-10 rounded-[12px] px-12 py-9 shadow-[0_8px_20px_rgba(0,0,0,0.22)] transition-all duration-500 ${
                        isHighlighted
                          ? "ml-24 border border-[#eab34b]/50 bg-[#eab34b] text-[#06130f]"
                          : "mr-24 border border-white/15 bg-white text-[#06130f]"
                      }`}
                      style={{
                        opacity: idx === 2 ? 0.58 : 1,
                        transform: `translateY(${idx === 0 ? -2 : 0}px)`,
                      }}
                    >
                      <img
                        src={item.avatar}
                        alt=""
                        className="size-32 shrink-0 rounded-full object-cover object-top ring-1 ring-black/15"
                      />
                      <div className="min-w-0 flex-1">
                        <div className="flex items-center justify-between gap-8">
                          <span className="truncate font-display text-[13px] font-semibold">
                            {item.name}
                          </span>
                          <span className="shrink-0 font-sans text-[11px] opacity-75">
                            {item.time}
                          </span>
                        </div>
                        <p className="truncate font-sans text-[12px] font-medium opacity-85">
                          {item.msg}
                        </p>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>

            <div className="mt-auto flex flex-col items-center text-center gap-10 pt-8">
              <span
                aria-hidden="true"
                className="mb-4 h-[1px] w-96 bg-gradient-to-r from-transparent via-white/25 to-transparent"
              />
              <h3 className="font-display text-[23px] font-semibold tracking-[-0.02em] text-white">
                Architecture &amp; scope
              </h3>
              <p className="font-sans text-[15px] leading-[1.55] text-ghost-grey max-w-[32ch]">
                We map the fastest path to launch, align on stack and
                milestones, and flag any hidden technical risks early.
              </p>
            </div>
          </article>

          {/* CARD 3: Command Center -> Active Channel Hub ("Dedicated pod") */}
          <article className="group flex flex-col rounded-[24px] border border-white/12 bg-[#0b1f19] p-24 sm:p-28 shadow-[0_24px_60px_rgba(0,0,0,0.35)] transition-all duration-300 hover:-translate-y-1 hover:border-[#eab34b]/40">
            <div className="flex items-center justify-between">
              <span className="font-sans text-[14px] font-semibold text-white/90">
                03 · Execution
              </span>
              <span className="rounded-full bg-[#06130f] border border-[#eab34b]/25 px-10 py-3 font-sans text-[12px] font-semibold text-[#f6d37a]">
                Week 1 kickoff
              </span>
            </div>

            {/* Interactive Motion Stage: Command Hub + Pulsing Connector + Channel Dock */}
            <div className="relative my-20 flex h-240 w-full flex-col items-center justify-center overflow-hidden rounded-[18px] border border-white/8 bg-[#06130f] px-16">
              {/* Top Command Center Box */}
              <div className="relative z-10 w-full max-w-260 rounded-[14px] border border-[#087b55]/50 bg-[#0d241c] px-16 py-12 shadow-[0_10px_28px_rgba(0,0,0,0.35)]">
                <div className="flex items-center justify-between">
                  <span className="font-display text-[15px] font-semibold text-white">
                    Pod Command Center
                  </span>
                  <span className="size-7 rounded-full bg-[#eab34b] animate-pulse" />
                </div>
                <p className="mt-4 font-sans text-[12.5px] leading-[1.4] text-ghost-grey">
                  Calm overview of your active sprint, staging previews, and
                  daily engineering sync.
                </p>
              </div>

              {/* Animated Dashed Pulse Connector */}
              <svg
                width="12"
                height="34"
                viewBox="0 0 12 34"
                fill="none"
                aria-hidden="true"
                className="shrink-0"
              >
                <line
                  x1="6"
                  y1="0"
                  x2="6"
                  y2="34"
                  stroke="#eab34b"
                  strokeWidth="2"
                  strokeDasharray="4 4"
                  className="oz-motion-dash"
                  style={{ animation: "ozDashFlow 1.1s linear infinite" }}
                />
              </svg>

              {/* Glowing 5-Channel Active Pod Dock */}
              <div className="relative z-10 flex items-center justify-center gap-8 rounded-full border border-[#087b55]/50 bg-[#09291e] px-12 py-8 shadow-[0_12px_30px_rgba(8,123,85,0.28)]">
                {POD_CHANNELS.map((ch, idx) => {
                  const isActive = idx === activePod;
                  return (
                    <button
                      key={ch.id}
                      type="button"
                      onClick={() => setActivePod(idx)}
                      onMouseEnter={() => setActivePod(idx)}
                      aria-label={ch.label}
                      className={`flex items-center justify-center rounded-full bg-white transition-all duration-300 cursor-pointer ${
                        isActive
                          ? "size-46 p-8 ring-3 ring-[#eab34b] shadow-[0_0_20px_rgba(234,179,75,0.55)] scale-105"
                          : "size-36 p-7 opacity-75 hover:opacity-100"
                      }`}
                    >
                      <img
                        src={ch.icon}
                        alt=""
                        className="size-full object-contain"
                      />
                    </button>
                  );
                })}
              </div>
            </div>

            <div className="mt-auto flex flex-col items-center text-center gap-10 pt-8">
              <span
                aria-hidden="true"
                className="mb-4 h-[1px] w-96 bg-gradient-to-r from-transparent via-white/25 to-transparent"
              />
              <h3 className="font-display text-[23px] font-semibold tracking-[-0.02em] text-white">
                Dedicated pod
              </h3>
              <p className="font-sans text-[15px] leading-[1.55] text-ghost-grey max-w-[32ch]">
                You get a shared Slack &amp; WhatsApp channel with your
                engineers and designers, shipping production builds every two
                weeks.
              </p>
            </div>
          </article>
        </div>
      </div>
    </section>
  );
}
