import React from "react";

const FRONT_ITEMS = [
  "Client-centric approach at each method",
  "Proven track record of success",
  "Highly skilled with creative engineering",
  "End-to-end AI & Vault ERP automation",
  "Two-week sprint releases with full transparency",
];

const BACK_ITEMS = [
  "150+ projects delivered across 18 countries",
  "Enterprise-grade cloud & security architecture",
  "Proven track record of success",
  "Highly skilled with creative engineering",
  "Direct collaboration with senior engineers",
];

function NodeClusterIcon({ colored = true }: { colored?: boolean }) {
  return (
    <svg
      width="18"
      height="18"
      viewBox="0 0 20 20"
      fill="none"
      aria-hidden="true"
      className="shrink-0"
    >
      {colored ? (
        <>
          <defs>
            <linearGradient
              id="tickerNodeGrad"
              x1="2"
              y1="2"
              x2="18"
              y2="18"
              gradientUnits="userSpaceOnUse"
            >
              <stop offset="0%" stopColor="#38bdf8" />
              <stop offset="52%" stopColor="#5dffc0" />
              <stop offset="100%" stopColor="#bef264" />
            </linearGradient>
          </defs>
          <path
            d="M12.5 4.5L7 8.5L13 11.5L7.5 15.5"
            stroke="url(#tickerNodeGrad)"
            strokeWidth="1.8"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <circle cx="12.5" cy="4.5" r="2.1" fill="#38bdf8" />
          <circle cx="7" cy="8.5" r="2.1" fill="#5dffc0" />
          <circle cx="13" cy="11.5" r="2.1" fill="#86efac" />
          <circle cx="7.5" cy="15.5" r="2.1" fill="#bef264" />
        </>
      ) : (
        <>
          <path
            d="M12.5 4.5L7 8.5L13 11.5L7.5 15.5"
            stroke="currentColor"
            strokeWidth="1.8"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <circle cx="12.5" cy="4.5" r="2" fill="currentColor" />
          <circle cx="7" cy="8.5" r="2" fill="currentColor" />
          <circle cx="13" cy="11.5" r="2" fill="currentColor" />
          <circle cx="7.5" cy="15.5" r="2" fill="currentColor" />
        </>
      )}
    </svg>
  );
}

export function CrissCrossTicker() {
  return (
    <section
      aria-label="Ozyne Studio Highlights"
      className="relative z-0 overflow-x-clip bg-transparent py-72 lg:py-96 select-none"
    >
      <div className="mx-auto max-w-1440 px-16 lg:px-80 mb-36 flex flex-col gap-10">
        <span className="font-sans text-[13px] font-semibold uppercase tracking-[0.06em] text-[#5dffc0]">
          Why Teams Choose Ozyne
        </span>
        <h2 className="font-display text-headline-10 font-medium text-white">
          Engineered for <span className="brand-gradient">lasting momentum.</span>
        </h2>
      </div>
      {/* Subtle cyan-emerald ambient glow behind the ribbon intersection */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 h-140 w-[min(90vw,780px)] rounded-full bg-[radial-gradient(ellipse,rgba(56,189,248,0.14)_0%,rgba(93,255,192,0.12)_45%,transparent_75%)] blur-2xl"
      />

      <div className="relative flex min-h-[150px] sm:min-h-[190px] items-center justify-center">
        {/* BACK RIBBON: Subtle muted slate-white text on dark band, tilted slightly clockwise/shallow */}
        <div
          aria-hidden="true"
          className="absolute left-1/2 w-[130vw] -translate-x-1/2 rotate-[2.6deg] sm:rotate-[3.2deg] border-y border-white/[0.08] bg-[#0e1916]/95 py-14 sm:py-16 shadow-[0_14px_40px_rgba(0,0,0,0.45)]"
        >
          <div className="flex w-max animate-marquee-reverse items-center">
            {[0, 1, 2].map((loop) => (
              <div key={loop} className="flex items-center">
                {BACK_ITEMS.map((text, idx) => (
                  <span
                    key={`${loop}-${idx}`}
                    className="inline-flex items-center gap-14 px-24 sm:px-32 font-display text-[16px] sm:text-[18.5px] font-medium tracking-[-0.01em] text-[#c8dbd4]/70 whitespace-nowrap"
                  >
                    <span className="text-[#b8d4c9]/65">
                      <NodeClusterIcon colored={false} />
                    </span>
                    <span>{text}</span>
                  </span>
                ))}
              </div>
            ))}
          </div>
        </div>

        {/* FRONT RIBBON: Elevated dark charcoal-emerald band tilted diagonally upward with cyan → mint → lime gradient text */}
        <div className="relative z-10 w-[130vw] -mx-[15vw] -rotate-[5.2deg] sm:-rotate-[6.4deg] border-y border-[#5dffc0]/20 bg-[#121c19] py-16 sm:py-18 shadow-[0_22px_55px_rgba(0,0,0,0.72)]">
          <div className="flex w-max animate-marquee-slow items-center hover:[animation-play-state:paused]">
            {[0, 1, 2].map((loop) => (
              <div key={loop} className="flex items-center">
                {FRONT_ITEMS.map((text, idx) => (
                  <span
                    key={`${loop}-${idx}`}
                    className="inline-flex items-center gap-14 px-24 sm:px-32 font-display text-[17px] sm:text-[20px] font-medium tracking-[-0.015em] whitespace-nowrap"
                  >
                    <NodeClusterIcon colored />
                    <span
                      className="bg-clip-text text-transparent"
                      style={{
                        backgroundImage:
                          "linear-gradient(90deg, #56ccf2 0%, #5dffc0 52%, #c9f269 100%)",
                      }}
                    >
                      {text}
                    </span>
                  </span>
                ))}
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
