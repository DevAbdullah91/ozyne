import React from "react";
import Link from "next/link";
import { Logo3DCarousel } from "./Logo3DCarousel";

interface SummitHeroProps {
  id?: string;
  badge: string;
  titlePrefix: string;
  titleAccent: string;
  titleSuffix?: string;
  subtitle: string;
  ctaLabel: string;
  ctaHref: string;
  backHref?: string;
  backLabel?: string;
  bottomPill: string;
  bottomItems: string[];
}

export function SummitHero({
  id,
  badge,
  titlePrefix,
  titleAccent,
  titleSuffix = "",
  subtitle,
  ctaLabel,
  ctaHref,
  backHref,
  backLabel,
  bottomPill,
  bottomItems,
}: SummitHeroProps) {
  return (
    <section
      id={id}
      className="seam-room relative isolate flex min-h-screen flex-col justify-between overflow-hidden bg-[#06130f] pt-140 pb-48 lg:pt-168 lg:pb-64"
    >
      {/* AI-Generated Mountain Summit Background Image */}
      <img
        src="/images/services-hero-bg.jpg"
        alt=""
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 size-full object-cover object-center"
      />

      {/* Subtle Blueprint Architectural Grid */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 opacity-35"
        style={{
          backgroundImage:
            "linear-gradient(to right, rgba(255,255,255,0.06) 1px, transparent 1px), linear-gradient(to bottom, rgba(255,255,255,0.06) 1px, transparent 1px)",
          backgroundSize: "72px 72px",
        }}
      />

      {/* Soft Atmospheric Mist & Seamless #06130f Melt at Bottom */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0"
        style={{
          background:
            "linear-gradient(180deg, rgba(6,19,15,0.45) 0%, rgba(6,19,15,0.14) 42%, rgba(6,19,15,0.55) 74%, #06130f 100%)",
        }}
      />

      {/* Centered Headline Stack */}
      <div className="relative z-10 mx-auto my-auto flex w-full max-w-1040 flex-col items-center px-16 text-center pt-24 pb-40">
        {backHref && backLabel && (
          <Link
            href={backHref}
            className="mb-14 inline-flex items-center gap-8 font-sans text-[13.5px] font-semibold text-[#f6d37a] hover:underline"
          >
            <span aria-hidden="true">←</span>
            <span>{backLabel}</span>
          </Link>
        )}

        <div className="mb-20 inline-flex items-center gap-8 rounded-[6px] bg-[#06130f]/80 px-14 py-6 backdrop-blur-xs border border-white/15">
          <span className="size-7 rounded-[2px] bg-[#eab34b]" />
          <span className="font-sans text-[12px] font-semibold tracking-[0.08em] uppercase text-white">
            {badge}
          </span>
        </div>

        <h1 className="font-display text-[44px] sm:text-[62px] lg:text-[78px] font-medium leading-[1.03] tracking-[-0.03em] text-white drop-shadow-[0_4px_24px_rgba(0,0,0,0.35)]">
          {titlePrefix}{" "}
          <span className="text-[#f6d37a]">{titleAccent}</span>
          {titleSuffix ? ` ${titleSuffix}` : ""}
        </h1>

        <p className="mt-20 max-w-620 font-sans text-[18px] sm:text-[20px] leading-[1.55] text-white/90 drop-shadow-[0_2px_12px_rgba(0,0,0,0.4)]">
          {subtitle}
        </p>

        <div className="mt-28 flex flex-wrap items-center justify-center gap-14">
          <a
            href={ctaHref}
            className="inline-flex items-center gap-8 rounded-[8px] bg-white px-24 py-14 font-sans text-[15px] font-semibold text-[#06130f] shadow-[0_12px_32px_rgba(0,0,0,0.28)] transition-transform hover:scale-[1.03]"
          >
            <span>{ctaLabel}</span>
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
              <path d="M7 17L17 7M17 7H7M17 7V17" />
            </svg>
          </a>
        </div>
      </div>

      {/* Bottom 3D Logo Carousel Bar */}
      <div className="relative z-10 mx-auto w-full max-w-1440 px-16 flex flex-col items-center gap-24 pt-24">
        <span className="rounded-[6px] bg-[#06130f]/80 px-14 py-5 font-sans text-[11.5px] font-semibold tracking-[0.08em] uppercase text-white/90 backdrop-blur-xs border border-white/12">
          {bottomPill}
        </span>

        <div className="w-full py-6">
          <Logo3DCarousel
            items={bottomItems}
            itemHeight={46}
            gap={52}
            speed={44}
            maxBlur={4}
            blurEnd={50}
            maxScale={1.85}
            minScale={0.28}
            pauseOnHover={true}
            enableDrag={true}
            easingResponsiveness={4}
          />
        </div>
      </div>
    </section>
  );
}
