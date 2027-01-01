import React from "react";
import Link from "next/link";

interface ArchitecturalCtaProps {
  id?: string;
  ctaHref?: string;
}

export function ArchitecturalCta({
  id = "services-cta",
  ctaHref = "/contact",
}: ArchitecturalCtaProps) {
  return (
    <section
      id={id}
      className="seam-room relative isolate flex min-h-560 flex-col items-center justify-center overflow-hidden bg-[#06130f] px-16 py-96 lg:min-h-680 lg:px-80 lg:py-128"
    >
      {/* AI-Generated Architectural Pavilion Background */}
      <img
        src="/images/services-cta-bg.jpg"
        alt=""
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 size-full object-cover object-bottom"
      />

      {/* Atmospheric Scrim: Smooth #06130f melt top & bottom so centered text pops */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0"
        style={{
          background:
            "linear-gradient(180deg, #06130f 0%, rgba(6,19,15,0.42) 22%, rgba(6,19,15,0.22) 48%, rgba(6,19,15,0.72) 78%, #06130f 100%)",
        }}
      />

      <div className="relative z-10 mx-auto flex max-w-880 flex-col items-center text-center">
        <div className="mb-20 inline-flex items-center gap-8 rounded-[6px] bg-[#06130f]/80 px-14 py-6 backdrop-blur-xs border border-white/15">
          <span className="size-7 rounded-[2px] bg-[#eab34b]" />
          <span className="font-sans text-[12px] font-semibold tracking-[0.08em] uppercase text-white">
            What&apos;s Your Next Move?
          </span>
        </div>

        <h2 className="font-display text-[38px] sm:text-[54px] lg:text-[68px] font-medium leading-[1.06] tracking-[-0.03em] text-white drop-shadow-[0_4px_24px_rgba(0,0,0,0.45)]">
          Your engineering foundation is your edge. Let&apos;s{" "}
          <span className="text-[#f6d37a]">put it to work.</span>
        </h2>

        <p className="mt-18 max-w-560 font-sans text-[17px] sm:text-[19px] leading-[1.55] text-white/90 drop-shadow-[0_2px_12px_rgba(0,0,0,0.45)]">
          Ambitious teams are already shipping faster with custom systems and
          AI—share your goals and get a plan within 24 hours.
        </p>

        <Link
          href={ctaHref}
          className="mt-28 inline-flex items-center gap-8 rounded-[8px] bg-white px-24 py-14 font-sans text-[15px] font-semibold text-[#06130f] shadow-[0_12px_32px_rgba(0,0,0,0.32)] transition-transform hover:scale-[1.03]"
        >
          <span>Start a conversation</span>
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
        </Link>
      </div>
    </section>
  );
}
