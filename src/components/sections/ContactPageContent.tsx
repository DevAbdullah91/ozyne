"use client";

import React, { useState } from "react";
import { TornSeam } from "../ui/TornSeam";
import { SplitButton } from "../ui/SplitButton";
import { whatsapp } from "../studio";

const SERVICES_OPTIONS = [
  "AI Automation",
  "Vault ERP",
  "Web Platform",
  "Mobile App",
  "Custom Software",
  "Brand & UI",
];

const TIMELINES = ["ASAP (2–4 wks)", "1–2 months", "3+ months", "Exploring"];

export function ContactPageContent() {
  const [selectedService, setSelectedService] = useState("AI Automation");
  const [selectedTimeline, setSelectedTimeline] = useState("1–2 months");
  const [sent, setSent] = useState(false);

  return (
    <main className="overflow-x-clip bg-off-white text-ink">
      {/* SECTION 1: EDITORIAL HERO (Dark BG) */}
      <section
        id="contact-hero"
        className="seam-room relative isolate overflow-hidden bg-[#06130f] px-16 pt-128 pb-72 lg:px-80 lg:pt-160 lg:pb-104"
      >
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -top-120 right-0 size-520 rounded-full opacity-15 blur-3xl"
          style={{
            background:
              "radial-gradient(circle, rgba(93,255,192,0.4) 0%, rgba(124,92,255,0.15) 50%, transparent 75%)",
          }}
        />
        <div className="mx-auto max-w-1440 relative z-10 flex flex-col gap-24">
          <span className="inline-flex w-fit items-center gap-8 rounded-full border border-[#5dffc0]/30 bg-[#0d2b22] px-14 py-6 font-sans text-[13px] font-semibold text-[#5dffc0]">
            <span className="size-6 rounded-full bg-[#5dffc0]" />
            Ozyne Solutions · Contact
          </span>

          <h1 className="font-display text-[54px] sm:text-[76px] lg:text-[98px] font-normal leading-[1.01] tracking-[-0.035em] text-[#5dffc0] max-w-1200">
            Let&apos;s make the next move clear.
          </h1>

          <p className="font-sans text-[20px] sm:text-[24px] leading-[1.55] text-ghost-grey max-w-820">
            Tell us what you are building, where the friction is, and what a
            better outcome looks like. We&apos;ll reply within one business day
            with a clear plan.
          </p>
        </div>
      </section>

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
                              ? "bg-[#0b1f19] text-[#5dffc0]"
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

      {/* SECTION 3: WHAT HAPPENS NEXT (Dark BG) */}
      <section
        id="contact-process"
        className="seam-room relative bg-[#06130f] px-16 py-72 text-white lg:px-80 lg:py-112"
      >
        <div className="mx-auto max-w-1440 flex flex-col gap-40 lg:gap-56">
          <div className="flex flex-col gap-14 max-w-680">
            <span className="inline-flex w-fit items-center gap-8 rounded-full border border-[#5dffc0]/30 bg-[#0d2b22] px-14 py-5 font-sans text-[13px] font-semibold text-[#5dffc0]">
              <span className="size-6 rounded-full bg-[#5dffc0]" />
              What Happens Next
            </span>
            <h2 className="font-display text-headline-10 font-semibold text-white">
              From first message{" "}
              <span className="brand-gradient">to first sprint.</span>
            </h2>
          </div>

          <div className="grid grid-cols-1 gap-24 md:grid-cols-3">
            {[
              {
                step: "01",
                time: "Within 24 hours",
                title: "Brief review & reply",
                desc: "A senior architect reviews your goals and replies with initial questions or a calendar link—no sales scripts.",
              },
              {
                step: "02",
                time: "30-min call",
                title: "Architecture & scope",
                desc: "We map the fastest path to launch, align on stack and milestones, and flag any hidden technical risks early.",
              },
              {
                step: "03",
                time: "Week 1 kickoff",
                title: "Dedicated pod",
                desc: "You get a shared Slack/WhatsApp channel with your engineers and designers, shipping production builds every two weeks.",
              },
            ].map((item) => (
              <article
                key={item.step}
                className="flex flex-col justify-between gap-24 rounded-[22px] border border-white/10 bg-[#0b1f19] p-28 sm:p-32"
              >
                <div className="flex items-center justify-between">
                  <span className="inline-flex size-42 items-center justify-center rounded-full bg-[#5dffc0] font-display text-[15px] font-semibold text-[#06130f]">
                    {item.step}
                  </span>
                  <span className="font-sans text-[13px] font-semibold text-[#5dffc0]">
                    {item.time}
                  </span>
                </div>
                <div className="flex flex-col gap-10">
                  <h3 className="font-display text-[24px] font-semibold text-white">
                    {item.title}
                  </h3>
                  <p className="font-sans text-[15.5px] leading-[1.6] text-ghost-grey">
                    {item.desc}
                  </p>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>
    </main>
  );
}
