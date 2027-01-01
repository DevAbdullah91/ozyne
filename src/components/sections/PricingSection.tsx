"use client";
import { useState } from "react";
import { BrandLogo } from "../ui/BrandLogo";
import { SplitButton } from "../ui/SplitButton";
import { studio, whatsapp } from "../studio";
export function PricingSection() {
  const [edition, setEdition] = useState<"call" | "chat">("call");
  const features =
    edition === "call"
      ? [
          "Meet the technical team",
          "Discuss your product and goals",
          "Review technical requirements",
          "Compare milestones and timelines",
          "Request a project estimate",
        ]
      : [
          "Chat with our team on WhatsApp",
          "Share your project brief",
          "Tell us your preferred timeline",
          "Ask about a service",
          "Arrange a follow-up call",
        ];
  return (
    <div
      id="contact"
      data-page-builder-section="pricingSection"
      className="seam-room bg-off-white px-16 py-72 text-ink lg:px-80 lg:py-112"
    >
      <div className="mx-auto max-w-1440 flex flex-col gap-48 lg:gap-64">
        <div className="flex flex-col gap-24 lg:flex-row lg:items-end lg:justify-between">
          <h2 className="text-headline-10 font-medium">
            Start with a free
            <br />
            <span className="brand-gradient">strategy call.</span>
          </h2>
          <a
            className="font-sans font-medium text-body-10 text-accent hover:underline"
            href="mailto:contact@ozynesolutions.com"
          >
            contact@ozynesolutions.com
          </a>
        </div>
        <div className="ticket">
          <div className="rounded-4 grid grid-cols-1 lg:grid-cols-12 bg-off-white text-ink ring-1 ring-white/10">
            <div className="lg:col-span-7 flex flex-col justify-between gap-32 p-24 lg:p-48 border-b lg:border-b-0 lg:border-r border-white/10">
              <div className="flex items-center justify-between font-sans text-caption-20 font-semibold text-ghost-grey">
                <span className="inline-flex items-center gap-10">
                  <BrandLogo variant="mark" className="size-24" />
                  <span>Ozyne Solutions</span>
                </span>
                <span className="text-accent">Karachi · PK</span>
              </div>
              <div className="price font-medium tracking-tighter">
                <span className="sr-only">150+</span>
                {["1", "5", "0"].map((digit, i) => (
                  <span key={i} aria-hidden className="price-wheel">
                    {["0", "2", "7", digit].map((n, j) => (
                      <span key={j}>{n}</span>
                    ))}
                  </span>
                ))}
                <span aria-hidden>+</span>
              </div>
              <p className="font-sans text-body-10 font-medium text-ghost-grey">
                Projects delivered across 18 countries
              </p>
            </div>
            {/* Right Features & CTA Column */}
            <div className="lg:col-span-5 flex flex-col justify-between gap-32 p-24 lg:p-48">
              <ul className="flex flex-col gap-16">
                {features.map((feat, idx) => (
                  <li
                    key={feat}
                    className="flex items-baseline gap-16 border-b border-white/10 pb-12 text-body-10"
                  >
                    <span className="font-sans text-caption-20 font-bold text-accent tabular-nums">
                      0{idx + 1}
                    </span>
                    <span className="text-ink">{feat}</span>
                  </li>
                ))}
              </ul>

              <div className="flex flex-col gap-16">
                <div className="flex flex-wrap items-center justify-between gap-12">
                  <span className="font-sans text-caption-20 font-medium text-ghost-grey/80">
                    Channel
                  </span>
                  <div className="flex items-center gap-4 rounded-8 bg-black/25 p-4 font-sans text-caption-10 font-semibold">
                    <button
                      type="button"
                      onClick={() => setEdition("call")}
                      className={`rounded-4 px-12 py-6 transition-colors cursor-pointer ${
                        edition === "call"
                          ? "bg-off-white text-ink"
                          : "text-ink/65 hover:text-ink"
                      }`}
                    >
                      Call
                    </button>
                    <button
                      type="button"
                      onClick={() => setEdition("chat")}
                      className={`rounded-4 px-12 py-6 transition-colors cursor-pointer ${
                        edition === "chat"
                          ? "bg-off-white text-ink"
                          : "text-ink/65 hover:text-ink"
                      }`}
                    >
                      WhatsApp
                    </button>
                  </div>
                </div>

                <SplitButton
                  left={edition === "call" ? "Book" : "Start"}
                  right={edition === "call" ? "a call" : "chat"}
                  href={edition === "call" ? "/contact" : whatsapp}
                  variant="light"
                  size="md"
                  accentDot
                />
              </div>
            </div>
          </div>
        </div>

        <p>
          Prefer to call directly?{" "}
          <a href="tel:+923198491566" className="underline">
            +92 319 8491566
          </a>
        </p>
      </div>
    </div>
  );
}
