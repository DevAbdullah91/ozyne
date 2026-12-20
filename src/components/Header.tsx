"use client";

import React, { useState } from "react";
import { BrandLogo } from "./ui/BrandLogo";
import { OdometerText } from "./ui/OdometerText";

const NAV_ITEMS = [
  { label: "Services", href: "#services" },
  { label: "Studio", href: "#studio" },
  { label: "Portfolio", href: "#portfolio" },
  { label: "Contact", href: "#contact", dot: true },
  { label: "FAQ", href: "#faq" },
  { label: "Insights", href: "https://ozynesolutions.com/insights" },
];

const MARQUEE_TEXT =
  "Ozyne Solutions   /   AI automation   ·   Web & mobile   ·   Vault ERP   /   Book a free strategy call   ↗";

export function Header() {
  const [mobileOpen, setMobileOpen] = useState(false);

  return (
    <header
      data-site-chrome="true"
      className="pointer-events-none fixed inset-x-0 top-0 z-40 flex justify-start p-8 lg:justify-center lg:p-16"
    >
      <nav aria-label="Primary">
        <div
          className="rounded-8 ring-black-deep p-6 shadow-lg ring transition-colors duration-300 lg:p-8 bg-black-deep pointer-events-auto"
          style={{
            backgroundImage:
              "repeating-conic-gradient(rgba(255,255,255,0.22) 0% 25%, transparent 0% 50%)",
            backgroundSize: "4px 4px",
          }}
        >
          {/* Desktop Pill */}
          <div className="rounded-4 hidden flex-col gap-4 overflow-hidden bg-black p-4 ring-1 ring-white/10 lg:flex w-fit">
            <ul className="text-caption-10 relative flex items-center font-mono uppercase">
              <li className="mr-4">
                <a
                  aria-label="Home"
                  className="flex aspect-square h-full items-center text-white"
                  href="#"
                >
                  <BrandLogo />
                </a>
              </li>
              {NAV_ITEMS.map((item) => (
                <li key={item.label} className="relative shrink-0">
                  <a
                    className="relative z-1 flex h-30 items-center px-12 whitespace-nowrap transition-colors duration-300 [--odometer-progress:0] motion-safe:hover:[--odometer-progress:1] text-white/65 hover:text-white"
                    href={item.href}
                  >
                    <OdometerText text={item.label} />
                    {item.dot && (
                      <span
                        aria-hidden="true"
                        className="ml-4 -mt-8 size-4 rounded-full bg-accent"
                      />
                    )}
                  </a>
                </li>
              ))}
            </ul>

            {/* Marquee Announcement Strip */}
            <a
              href="#contact"
              className="flex w-0 min-w-full h-18 items-center overflow-hidden rounded-2 bg-off-white font-mono text-[11px] text-black uppercase hover:bg-white transition-colors"
            >
              <div className="flex whitespace-nowrap animate-marquee">
                {[0, 1, 2, 3].map((i) => (
                  <span key={i} className="px-12">
                    {MARQUEE_TEXT}
                  </span>
                ))}
              </div>
            </a>
          </div>

          {/* Mobile Pill */}
          <div className="rounded-4 flex flex-col gap-4 overflow-hidden bg-black p-4 ring-1 ring-white/10 lg:hidden">
            <div className="flex items-center justify-between gap-16">
              <a
                aria-label="Home"
                className="flex items-center text-white"
                href="#"
              >
                <BrandLogo className="shrink-0 size-24" />
              </a>
              <button
                className="flex items-center justify-between w-116 text-white font-mono text-ui"
                aria-expanded={mobileOpen}
                onClick={() => setMobileOpen(!mobileOpen)}
              >
                Menu
                <span className="grid place-items-center size-24 bg-white/10 text-ui-20">
                  {mobileOpen ? "×" : "+"}
                </span>
              </button>
            </div>
            <a
              href="#contact"
              className="block w-152 overflow-hidden bg-ghost-grey text-ui font-mono uppercase"
            >
              <span className="flex w-max animate-marquee">
                {[0, 1].map((i) => (
                  <span key={i} className="px-12">
                    {MARQUEE_TEXT}
                  </span>
                ))}
              </span>
            </a>
            {mobileOpen && (
              <ul className="flex flex-col gap-4 border-t border-white/10 pt-8 pb-4 font-mono text-caption-10 uppercase">
                {NAV_ITEMS.map((item) => (
                  <li key={item.label}>
                    <a
                      href={item.href}
                      onClick={() => setMobileOpen(false)}
                      className="block px-8 py-6 text-white/75 hover:text-white"
                    >
                      {item.label}
                    </a>
                  </li>
                ))}
              </ul>
            )}
          </div>
        </div>
      </nav>
    </header>
  );
}
