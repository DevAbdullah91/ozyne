"use client";

import React, { useEffect, useState } from "react";
import { BrandLogo } from "./ui/BrandLogo";
import { OdometerText } from "./ui/OdometerText";

const NAV_ITEMS = [
  { label: "Services", href: "/services" },
  { label: "About", href: "/about" },
  { label: "Portfolio", href: "/#portfolio" },
  { label: "Contact", href: "/contact", dot: true },
  { label: "FAQ", href: "/#faq" },
];

const MARQUEE_TEXT =
  "Ozyne Solutions   /   AI automation   ·   Web & mobile   ·   Vault ERP   /   Book a free strategy call";

export function Header() {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [activeHash, setActiveHash] = useState("");

  useEffect(() => {
    const sections = document.querySelectorAll<HTMLElement>(
      "[data-page-builder-section]"
    );
    const editor = document.getElementById("studio");
    let raf = 0;

    const update = () => {
      raf = 0;
      let current = "";
      sections.forEach((el) => {
        if (!el.id) return;
        const rect = el.getBoundingClientRect();
        if (rect.top < innerHeight * 0.5 && rect.bottom > innerHeight * 0.5) {
          current = "#" + el.id;
        }
      });
      setActiveHash(current);

      if (editor) {
        const box = editor.getBoundingClientRect();
        document.body.toggleAttribute(
          "data-editor",
          box.top < innerHeight * 0.08 && box.bottom > innerHeight * 0.92
        );
      }
    };

    const schedule = () => {
      if (!raf) raf = requestAnimationFrame(update);
    };

    update();
    window.addEventListener("scroll", schedule, { passive: true });
    window.addEventListener("resize", schedule);
    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener("scroll", schedule);
      window.removeEventListener("resize", schedule);
      document.body.removeAttribute("data-editor");
    };
  }, []);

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
          <div className="rounded-4 hidden flex-col gap-6 overflow-hidden bg-off-white p-6 ring-1 ring-white/10 lg:flex w-fit">
            <ul className="text-[15px] font-medium relative flex items-center font-sans">
              <li className="mr-8">
                <a
                  aria-label="Home"
                  className="flex aspect-square h-full items-center text-ink"
                  href="/"
                >
                  <BrandLogo className="shrink-0 size-34" />
                </a>
              </li>
              {NAV_ITEMS.map((item) => (
                <li key={item.label} className="relative shrink-0">
                  <a
                    aria-current={
                      activeHash === item.href ? "location" : undefined
                    }
                    className="relative z-1 flex h-36 items-center px-14 whitespace-nowrap rounded-3 transition-colors duration-300 [--odometer-progress:0] motion-safe:hover:[--odometer-progress:1] text-ink/85 hover:text-ink"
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
              className="flex w-0 min-w-full h-26 items-center overflow-hidden rounded-2 bg-accent font-sans text-[13px] font-semibold text-black-deep hover:bg-white transition-colors"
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
          <div className="rounded-4 flex flex-col gap-4 overflow-hidden bg-off-white p-4 ring-1 ring-white/10 lg:hidden">
            <div className="flex items-center justify-between gap-16">
              <a
                aria-label="Home"
                className="flex items-center text-ink"
                href="#"
              >
                <BrandLogo className="shrink-0 size-24" />
              </a>
              <button
                className="flex items-center justify-between w-116 text-ink font-sans font-medium text-ui"
                aria-expanded={mobileOpen}
                onClick={() => setMobileOpen(!mobileOpen)}
              >
                Menu
                <span className="grid place-items-center size-24 bg-black/10 text-ui-20">
                  {mobileOpen ? "×" : "+"}
                </span>
              </button>
            </div>
            <a
              href="#contact"
              className="block w-152 overflow-hidden bg-ghost-grey text-ui font-sans font-semibold text-black-deep"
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
              <ul className="flex flex-col gap-6 border-t border-white/10 pt-10 pb-6 font-sans font-medium text-body-10">
                {NAV_ITEMS.map((item) => (
                  <li key={item.label}>
                    <a
                      href={item.href}
                      onClick={() => setMobileOpen(false)}
                      className="block px-10 py-8 text-ink/90 hover:text-accent"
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
