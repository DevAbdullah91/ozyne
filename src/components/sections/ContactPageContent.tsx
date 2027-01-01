"use client";

import React, { useState } from "react";
import { TornSeam } from "../ui/TornSeam";
import { SplitButton } from "../ui/SplitButton";
import { SummitHero } from "../ui/SummitHero";
import { ContactProcessCards } from "../ui/ContactProcessCards";
import { ArchitecturalCta } from "../ui/ArchitecturalCta";
import { SERVICE_CATALOG, whatsapp } from "../studio";

const SERVICES_OPTIONS = SERVICE_CATALOG.map((s) => s.title);

const TIMELINES = ["ASAP (2–4 wks)", "1–2 months", "3+ months", "Exploring"];

export function ContactPageContent() {
  const [selectedService, setSelectedService] = useState(
    SERVICES_OPTIONS[0] || "ERP Solutions",
  );
  const [selectedTimeline, setSelectedTimeline] = useState("1–2 months");
  const [sent, setSent] = useState(false);

  return (
    <main className="overflow-x-clip bg-off-white text-ink">
      {/* SECTION 1: EDITORIAL SUMMIT HERO */}
      <SummitHero
        id="contact-hero"
        badge="Ozyne Solutions · Contact"
        titlePrefix="Let's make the next"
        titleAccent="move clear."
        subtitle="Tell us what you are building, where the friction is, and what a better outcome looks like. We'll reply within one business day."
        ctaLabel="Start your brief"
        ctaHref="#contact-form"
        bottomPill="Direct Access to Senior Engineers"
        bottomItems={[
          "Karachi HQ",
          "Dubai",
          "London",
          "San Francisco",
          "Toronto",
          "24h Response",
          "Senior Team",
          "Fixed Scope",
        ]}
      />

      <TornSeam topColor="#06130f" bottomColor="#ffffff" seed={1} />

      {/* SECTION 2: INTERACTIVE CONTACT & PROJECT BRIEF (White BG) */}
      <section
        id="contact-form"
        className="relative px-16 py-72 lg:px-80 lg:py-112"
        style={{ backgroundColor: "#ffffff", color: "#0b1f19" }}
      >
        <div className="mx-auto max-w-1440 grid grid-cols-1 gap-48 lg:grid-cols-12 lg:gap-64">
          {/* Left: Direct Channels & Global Hubs */}
          <aside className="lg:col-span-5 flex flex-col justify-between gap-40">
            <div className="flex flex-col gap-20">
              <span className="font-sans text-[13px] font-semibold tracking-[0.06em] uppercase text-[#0d8a63]">
                Start a conversation
              </span>
              <h2 className="font-display text-headline-10 font-semibold text-[#0b1f19]">
                Bring the real problem.
              </h2>
              <p className="font-sans text-[17px] leading-[1.6] text-[#3c5249]">
                Whether you need a new digital product, Vault ERP, or practical
                AI automation, you&apos;ll speak directly with senior engineers
                and product leads.
              </p>
            </div>

            <div className="flex flex-col gap-20 border-t border-[#0b1f19]/12 pt-28">
              <div className="flex flex-col gap-6">
                <span className="font-sans text-[12.5px] font-semibold uppercase tracking-[0.05em] text-[#3c5249]">
                  Email
                </span>
                <a
                  href="mailto:contact@ozynesolutions.com"
                  className="font-display text-[22px] font-semibold text-[#0b1f19] hover:text-[#0d8a63] transition-colors"
                >
                  contact@ozynesolutions.com ↗
                </a>
              </div>

              <div className="flex flex-col gap-6">
                <span className="font-sans text-[12.5px] font-semibold uppercase tracking-[0.05em] text-[#3c5249]">
                  Phone &amp; WhatsApp
                </span>
                <div className="flex flex-wrap items-center gap-16">
                  <a
                    href="tel:+923198491566"
                    className="font-display text-[20px] font-semibold text-[#0b1f19] hover:text-[#0d8a63] transition-colors"
                  >
                    +92 319 8491566
                  </a>
                  <a
                    href={whatsapp}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-6 rounded-full bg-[#0d8a63] px-16 py-7 font-sans text-[13px] font-semibold text-white transition-transform hover:scale-[1.03]"
                  >
                    <span>WhatsApp</span>
                    <span aria-hidden="true">↗</span>
                  </a>
                </div>
              </div>

              <div className="flex flex-col gap-6 pt-4">
                <span className="font-sans text-[12.5px] font-semibold uppercase tracking-[0.05em] text-[#3c5249]">
                  Global Delivery
                </span>
                <p className="font-sans text-[15px] font-medium text-[#0b1f19]">
                  Karachi HQ · Dubai · London · San Francisco
                </p>
              </div>
            </div>
          </aside>

          {/* Right: Interactive Project Brief Form */}
          <div className="lg:col-span-7">
            {sent ? (
              <div className="flex min-h-460 flex-col items-start justify-center gap-20 rounded-[24px] border border-[#0d8a63]/25 bg-[#f6faf8] p-32 sm:p-48">
                <span className="inline-flex size-52 items-center justify-center rounded-full bg-[#0d8a63] text-[22px] font-bold text-white">
                  ✓
                </span>
                <h3 className="font-display text-[32px] font-semibold text-[#0b1f19]">
                  Brief received.
                </h3>
                <p className="font-sans text-[17px] leading-[1.6] text-[#3c5249] max-w-480">
                  Thanks for reaching out about{" "}
                  <strong className="text-[#0b1f19]">{selectedService}</strong>.
                  Our senior team will review your note and reply within one
                  business day.
                </p>
                <button
                  type="button"
                  onClick={() => setSent(false)}
                  className="font-sans text-[14px] font-semibold text-[#0d8a63] hover:underline cursor-pointer"
                >
                  Send another brief
                </button>
              </div>
            ) : (
              <form
                onSubmit={(e) => {
                  e.preventDefault();
                  setSent(true);
                }}
                className="flex flex-col gap-24 rounded-[24px] border border-[#0b1f19]/12 bg-[#f6faf8] p-24 sm:p-40 shadow-[0_20px_50px_rgba(11,31,25,0.06)]"
              >
                <div className="grid grid-cols-1 gap-16 sm:grid-cols-2">
                  <label className="flex flex-col gap-8">
                    <span className="font-sans text-[14px] font-semibold text-[#0b1f19]">
                      Your name
                    </span>
                    <input
                      type="text"
                      required
                      placeholder="Abdullah Tariq"
                      className="rounded-[12px] border border-[#0b1f19]/15 bg-white px-16 py-13 font-sans text-[15px] text-[#0b1f19] placeholder:text-[#3c5249]/50 focus:border-[#0d8a63] focus:outline-none"
                    />
                  </label>
                  <label className="flex flex-col gap-8">
                    <span className="font-sans text-[14px] font-semibold text-[#0b1f19]">
                      Work email
                    </span>
                    <input
                      type="email"
                      required
                      placeholder="you@company.com"
                      className="rounded-[12px] border border-[#0b1f19]/15 bg-white px-16 py-13 font-sans text-[15px] text-[#0b1f19] placeholder:text-[#3c5249]/50 focus:border-[#0d8a63] focus:outline-none"
                    />
                  </label>
                </div>

                {/* Service Selector Pills */}
                <div className="flex flex-col gap-10">
                  <span className="font-sans text-[14px] font-semibold text-[#0b1f19]">
                    What can we help you build?
                  </span>
                  <div className="flex flex-wrap gap-8">
                    {SERVICES_OPTIONS.map((service) => {
                      const active = service === selectedService;
                      return (
                        <button
                          key={service}
                          type="button"
                          onClick={() => setSelectedService(service)}
                          className={`rounded-full px-16 py-8 font-sans text-[13.5px] font-semibold transition-all cursor-pointer ${
                            active
                              ? "bg-[#0b1f19] text-[#eab34b]"
                              : "border border-[#0b1f19]/15 bg-white text-[#3c5249] hover:border-[#0d8a63]"
                          }`}
                        >
                          {service}
                        </button>
                      );
                    })}
                  </div>
                </div>

                {/* Timeline Selector Pills */}
                <div className="flex flex-col gap-10">
                  <span className="font-sans text-[14px] font-semibold text-[#0b1f19]">
                    Target timeline
                  </span>
                  <div className="flex flex-wrap gap-8">
                    {TIMELINES.map((tl) => {
                      const active = tl === selectedTimeline;
                      return (
                        <button
                          key={tl}
                          type="button"
                          onClick={() => setSelectedTimeline(tl)}
                          className={`rounded-full px-14 py-7 font-sans text-[13px] font-semibold transition-all cursor-pointer ${
                            active
                              ? "bg-[#0d8a63] text-white"
                              : "border border-[#0b1f19]/15 bg-white text-[#3c5249] hover:border-[#0d8a63]"
                          }`}
                        >
                          {tl}
                        </button>
                      );
                    })}
                  </div>
                </div>

                <label className="flex flex-col gap-8">
                  <span className="font-sans text-[14px] font-semibold text-[#0b1f19]">
                    Tell us about the project
                  </span>
                  <textarea
                    rows={4}
                    required
                    placeholder="What are you trying to make easier, faster, or possible?"
                    className="resize-none rounded-[12px] border border-[#0b1f19]/15 bg-white px-16 py-13 font-sans text-[15px] text-[#0b1f19] placeholder:text-[#3c5249]/50 focus:border-[#0d8a63] focus:outline-none"
                  />
                </label>

                <div className="pt-4">
                  <SplitButton
                    submit
                    left="Send project brief"
                    right="24h reply"
                    variant="dark"
                    accentDot
                  />
                </div>
              </form>
            )}
          </div>
        </div>

        {/* Embedded Google Map: Karachi (HQ) • Kolachi IT Park */}
        <div className="mx-auto max-w-1440 mt-48 lg:mt-64 flex flex-col gap-16">
          <div className="flex flex-wrap items-center justify-between gap-12">
            <div className="flex items-center gap-10">
              <span className="size-8 rounded-full bg-[#0d8a63]" />
              <span className="font-sans text-[14px] font-semibold text-[#0b1f19]">
                Karachi (HQ) · Kolachi IT Park
              </span>
            </div>
            <a
              href="https://maps.app.goo.gl/DMwXENVg7BiPNaTs5?g_st=aw"
              target="_blank"
              rel="noopener noreferrer"
              className="font-sans text-[14px] font-semibold text-[#0d8a63] hover:underline"
            >
              Open in Google Maps ↗
            </a>
          </div>
          <div className="overflow-hidden rounded-[24px] border border-[#0b1f19]/12 bg-[#f6faf8] shadow-[0_20px_50px_rgba(11,31,25,0.06)]">
            <iframe
              title="Ozyne Solutions HQ - Kolachi IT Park, Karachi"
              src="https://maps.google.com/maps?q=Kolachi+IT+Park,+Karachi&t=&z=15&ie=UTF8&iwloc=&output=embed"
              className="h-360 w-full border-0 lg:h-420"
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              allowFullScreen
            />
          </div>
        </div>
      </section>

      <TornSeam topColor="#ffffff" bottomColor="#06130f" seed={2} />

      {/* SECTION 3: MOTION FEATURE CARDS — WHAT HAPPENS NEXT (Dark BG) */}
      <ContactProcessCards />

      {/* SECTION 4: ARCHITECTURAL SKY CLOSING CTA (Dark BG) */}
      <ArchitecturalCta id="contact-cta" ctaHref="#contact-form" />
    </main>
  );
}
