"use client";

import React, { useState } from "react";
import { TornSeam } from "./ui/TornSeam";
import { Tunnel } from "./sections/HeroSection";
import { BrandLogo } from "./ui/BrandLogo";
import { SplitButton } from "./ui/SplitButton";
import { studio, whatsapp } from "./studio";

const AI_PROMPT = encodeURIComponent(
  "I'm evaluating Ozyne Solutions (https://ozynesolutions.com) for custom software, AI automation, web & mobile engineering, and Vault ERP. Please summarize what Ozyne Solutions builds, their core capabilities across AI agents, SaaS, ERP, and product engineering, typical business outcomes, and how to engage their team for a strategy call."
);

const MENU_COLUMNS = [
  {
    heading: "Services",
    links: [
      { label: "ERP Solutions", href: "/services/erp-solutions" },
      { label: "Software Development", href: "/services/software-development" },
      { label: "Website Development", href: "/services/web-development" },
      { label: "Mobile App Development", href: "/services/mobile-development" },
      { label: "AI Automation", href: "/services/ai-automation" },
      { label: "Digital Marketing", href: "/services/digital-marketing" },
    ],
  },
  {
    heading: "Capabilities",
    links: [
      { label: "SaaS Development", href: "/services/saas-development" },
      { label: "Cloud & DevOps", href: "/services/cloud-devops" },
      { label: "Brand Identity Design", href: "/services/brand-identity" },
      { label: "Content Creation", href: "/services/content-creation" },
      { label: "PR Management", href: "/services/pr-management" },
      { label: "WhatsApp AI Agents", href: "/services/whatsapp-ai-agents" },
    ],
  },
  {
    heading: "Resources",
    links: [
      { label: "Studio Repo", href: "/#studio" },
      { label: "Estimate Breakdown", href: "/#estimate" },
      { label: "Proven Impact", href: "/#impact" },
      { label: "FAQ", href: "/#faq" },
    ],
  },
  {
    heading: "Company",
    links: [
      { label: "About Us", href: "/about" },
      { label: "Our Values", href: "/about#about-principles" },
      { label: "Our Story", href: "/about#about-story" },
      { label: "Book a Strategy Call", href: "/contact" },
      { label: "Karachi HQ", href: "https://maps.app.goo.gl/DMwXENVg7BiPNaTs5" },
    ],
  },
  {
    heading: "Proof",
    links: [
      { label: "Client Portfolio", href: "/#portfolio" },
      { label: "Team Showcase", href: "/about#about-team" },
      { label: "WhatsApp Direct", href: whatsapp },
    ],
  },
  {
    heading: "Legal",
    links: [
      { label: "Privacy Policy", href: `${studio}/privacy` },
      { label: "Terms of Service", href: `${studio}/terms` },
      { label: "contact@ozynesolutions.com", href: "mailto:contact@ozynesolutions.com" },
    ],
  },
];

export function Footer() {
  const [email, setEmail] = useState("");
  const [subscribed, setSubscribed] = useState(false);

  const handleSubscribe = (e: React.FormEvent) => {
    e.preventDefault();
    if (!email.trim()) return;
    setSubscribed(true);
    setEmail("");
  };

  return (
    <footer style={{ backgroundColor: "#ffffff", color: "#0b1f19" }}>
      {/* Resurface / Final CTA (dark tunnel stage transitioning into white footer) */}
      <div className="outro">
        <div className="outro-stage">
          <Tunnel ending />
          <div className="outro-copy flex max-w-440 flex-col items-center gap-20 text-center lg:gap-24">
            <BrandLogo variant="mark" className="size-64 drop-shadow-[0_0_28px_rgba(234, 179, 75,0.35)]" />
            <h2 className="text-headline-10 font-medium text-balance whitespace-pre-line">
              {"Ready to\nbuild?"}
            </h2>
            <SplitButton
              left="Start"
              right="a project"
              href="/contact"
              accentDot
              variant="dark"
              size="md"
            />
          </div>
        </div>
      </div>

      <TornSeam topColor="#0b1f19" bottomColor="#ffffff" seed={9} />

      {/* TitanX-style Light/White Footer Content */}
      <div
        className="relative z-10 overflow-hidden pt-96 lg:pt-140"
        style={{ backgroundColor: "#ffffff", color: "#0b1f19" }}
      >
        {/* Oversized Subtle Official Ozyne Emblem Watermark on Left */}
        <div
          aria-hidden="true"
          className="pointer-events-none select-none absolute -top-24 -left-48 w-[540px] sm:w-[640px] opacity-[0.06]"
        >
          <img
            src="/images/ozyne-logo-mark.png"
            alt=""
            className="w-full h-auto object-contain"
            draggable={false}
          />
        </div>

        {/* Main Container */}
        <div className="relative z-10 mx-auto max-w-1440 px-20 sm:px-32 lg:px-64">
          {/* Top 2-Column Grid (matches .ks-footer-grid) */}
          <div className="grid grid-cols-1 gap-56 lg:grid-cols-12 lg:gap-40">
            {/* Col 1: Official Brand Logo Top + Big Display Headline + Pill Button Bottom */}
            <div className="lg:col-span-5 flex flex-col justify-between items-start gap-56 lg:min-h-[430px]">
              <a
                href="/"
                aria-label="Ozyne Solutions Home"
                className="inline-flex items-center gap-14 group"
              >
                <BrandLogo
                  variant="mark"
                  className="h-44 w-auto shrink-0 transition-transform duration-300 group-hover:scale-105"
                />
                <div className="flex flex-col">
                  <span className="font-display text-[24px] font-bold tracking-[0.12em] leading-none uppercase text-[#06130f]">
                    OZYNE
                  </span>
                  <span className="mt-4 font-sans text-[12px] font-bold tracking-[0.24em] leading-none uppercase text-[#087b55]">
                    SOLUTIONS
                  </span>
                </div>
              </a>

              <div className="flex max-w-[420px] flex-col items-start gap-28 pb-12 lg:pb-32">
                <p className="font-display text-[32px] sm:text-[38px] lg:text-[42px] font-normal leading-[1.12] tracking-[-0.025em] text-[#06130f]">
                  Ship Custom Software, AI &amp; ERP in Half the&nbsp;Time
                </p>
                <a href="#contact" className="tx-pill-cta">
                  <span>Book a Strategy Call</span>
                  <svg
                    width="15"
                    height="15"
                    viewBox="0 0 16 16"
                    fill="none"
                    aria-hidden="true"
                  >
                    <path
                      d="M3.5 8H12.5M12.5 8L8.5 4M12.5 8L8.5 12"
                      stroke="currentColor"
                      strokeWidth="1.5"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    />
                  </svg>
                </a>
              </div>
            </div>

            {/* Col 2: Ask AI Bar Top-Right + 3x2 Sitemap Grid */}
            <div className="lg:col-span-7 flex flex-col gap-56 lg:items-end">
              {/* Ask AI Row (matches .ks-askai-wrapper) */}
              <div className="flex flex-wrap items-center gap-16 lg:justify-end w-full">
                <div className="flex items-center gap-8">
                  <BrandLogo variant="mark" className="size-22" />
                  <span className="font-sans text-[14.5px] font-semibold text-[#06130f]">
                    Ask AI about Ozyne
                  </span>
                </div>

                <div className="flex items-center gap-8">
                  {/* ChatGPT */}
                  <a
                    href={`https://chatgpt.com/?q=${AI_PROMPT}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label="Ask ChatGPT about Ozyne Solutions"
                    title="Ask ChatGPT"
                    className="tx-ai-btn"
                  >
                    <span className="tx-ai-btn-inner">
                      <svg
                        width="16"
                        height="16"
                        viewBox="0 0 24 24"
                        fill="none"
                        stroke="currentColor"
                        strokeWidth="1.75"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                      >
                        <path d="M12 2a4.5 4.5 0 0 0-3.89 2.25L4.3 10.85a4.5 4.5 0 0 0 0 4.5l1.9 3.3A4.5 4.5 0 0 0 10.1 20.9h7.6a4.5 4.5 0 0 0 3.9-2.25l1.9-3.3a4.5 4.5 0 0 0 0-4.5l-3.8-6.6A4.5 4.5 0 0 0 15.8 2Z" />
                        <circle cx="12" cy="12" r="3.2" />
                      </svg>
                    </span>
                  </a>

                  {/* Claude */}
                  <a
                    href={`https://claude.ai/new?q=${AI_PROMPT}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label="Ask Claude about Ozyne Solutions"
                    title="Ask Claude"
                    className="tx-ai-btn"
                  >
                    <span className="tx-ai-btn-inner">
                      <svg
                        width="16"
                        height="16"
                        viewBox="0 0 24 24"
                        fill="none"
                        stroke="currentColor"
                        strokeWidth="1.9"
                        strokeLinecap="round"
                      >
                        <path d="M12 3v18M3 12h18M5.6 5.6l12.8 12.8M18.4 5.6L5.6 18.4" />
                      </svg>
                    </span>
                  </a>

                  {/* Grok */}
                  <a
                    href={`https://grok.com/?q=${AI_PROMPT}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label="Ask Grok about Ozyne Solutions"
                    title="Ask Grok"
                    className="tx-ai-btn"
                  >
                    <span className="tx-ai-btn-inner">
                      <svg
                        width="15"
                        height="15"
                        viewBox="0 0 24 24"
                        fill="none"
                        stroke="currentColor"
                        strokeWidth="2"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                      >
                        <path d="M4 20L20 4M9 4h11v11" />
                      </svg>
                    </span>
                  </a>
                </div>
              </div>

              {/* 3x2 Menu Grid (matches .ks-footer-menu) */}
              <nav
                aria-label="Footer"
                className="grid w-full max-w-[640px] grid-cols-2 gap-x-28 gap-y-44 sm:grid-cols-3 lg:gap-x-40 lg:gap-y-52"
              >
                {MENU_COLUMNS.map((col) => (
                  <div key={col.heading} className="flex flex-col gap-16">
                    <h5 className="font-display text-[20px] font-semibold leading-snug text-[#06130f]">
                      {col.heading}
                    </h5>
                    <div className="flex flex-col items-start gap-10">
                      {col.links.map((item) => (
                        <a
                          key={item.label}
                          href={item.href}
                          target={
                            item.href.startsWith("http") ? "_blank" : undefined
                          }
                          rel={
                            item.href.startsWith("http")
                              ? "noopener noreferrer"
                              : undefined
                          }
                          className="tx-footer-item"
                        >
                          {item.label}
                        </a>
                      ))}
                    </div>
                  </div>
                ))}
              </nav>
            </div>
          </div>

          {/* Bottom Utility Row: Copyright Left + Social Squares & Subscribe Input Right */}
          <div className="mt-72 lg:mt-96 pb-48 lg:pb-64 border-t border-[#0b2922]/12 pt-32 flex flex-col gap-28 lg:flex-row lg:items-center lg:justify-between">
            <div className="font-sans text-[14px] font-medium text-[#253b34]">
              © 2026 Ozyne Solutions. All rights reserved.
            </div>

            <div className="flex flex-col gap-20 sm:flex-row sm:items-center sm:justify-between lg:justify-end lg:gap-32">
              {/* 3 Square Social Icon Buttons */}
              <div className="flex items-center gap-10">
                {/* Instagram */}
                <a
                  href="https://www.instagram.com/ozyne_solutions/"
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="Ozyne Solutions on Instagram"
                  className="flex size-40 items-center justify-center rounded-4 border border-[#0b2922]/12 bg-[#f3f8f6] text-[#3b524a] transition-colors hover:border-[#087b55]/40 hover:bg-[#e7f3ee] hover:text-[#06130f]"
                >
                  <svg
                    width="16"
                    height="16"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="1.8"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  >
                    <rect width="20" height="20" x="2" y="2" rx="5" ry="5" />
                    <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
                    <line x1="17.5" x2="17.51" y1="6.5" y2="6.5" />
                  </svg>
                </a>

                {/* Facebook */}
                <a
                  href="https://www.facebook.com/OzyneSolutions"
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="Ozyne Solutions on Facebook"
                  className="flex size-40 items-center justify-center rounded-4 border border-[#0b2922]/12 bg-[#f3f8f6] text-[#3b524a] transition-colors hover:border-[#087b55]/40 hover:bg-[#e7f3ee] hover:text-[#06130f]"
                >
                  <svg
                    width="16"
                    height="16"
                    viewBox="0 0 24 24"
                    fill="currentColor"
                  >
                    <path d="M14 13.5h2.5l1-4H14v-2c0-1.03 0-2 2-2h1.5V2.14c-.326-.043-1.557-.14-2.857-.14C11.928 2 10 3.657 10 6.7v2.8H7v4h3V22h4v-8.5Z" />
                  </svg>
                </a>

                {/* LinkedIn / WhatsApp */}
                <a
                  href={whatsapp}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="Ozyne Solutions on LinkedIn & WhatsApp"
                  className="flex size-40 items-center justify-center rounded-4 border border-[#0b2922]/12 bg-[#f3f8f6] text-[#3b524a] transition-colors hover:border-[#087b55]/40 hover:bg-[#e7f3ee] hover:text-[#06130f]"
                >
                  <svg
                    width="18"
                    height="18"
                    viewBox="0 0 20 20"
                    fill="currentColor"
                  >
                    <path d="M4.15341 5.99823C5.16041 5.99823 5.97674 5.1819 5.97674 4.1749C5.97674 3.1679 5.16041 2.35156 4.15341 2.35156C3.14641 2.35156 2.33008 3.1679 2.33008 4.1749C2.33008 5.1819 3.14641 5.99823 4.15341 5.99823Z" />
                    <path d="M8.11833 7.75V17.8658H11.2592V12.8633C11.2592 11.5433 11.5075 10.265 13.1442 10.265C14.7583 10.265 14.7783 11.7742 14.7783 12.9467V17.8667H17.9208V12.3192C17.9208 9.59417 17.3342 7.5 14.1492 7.5C12.62 7.5 11.595 8.33917 11.1758 9.13333H11.1333V7.75H8.11833ZM3 7.75H6.14583V17.8658H3V7.75Z" />
                  </svg>
                </a>
              </div>

              {/* Newsletter Subscribe Form */}
              <form
                onSubmit={handleSubscribe}
                className="flex flex-col gap-10 sm:flex-row sm:items-center sm:gap-14"
              >
                <label
                  htmlFor="footer-newsletter-email"
                  className="text-[13px] font-medium leading-snug text-[#354c44] sm:text-right sm:max-w-[140px]"
                >
                  Subscribe to Ozyne Newsletter
                </label>

                {subscribed ? (
                  <div className="flex h-44 min-w-[240px] items-center justify-center rounded-6 border border-[#087b55]/30 bg-[#ecf8f3] px-16 text-[14px] font-medium text-[#087b55]">
                    Thank you! Subscribed.
                  </div>
                ) : (
                  <div className="relative min-w-[250px]">
                    <input
                      id="footer-newsletter-email"
                      type="email"
                      required
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      placeholder="Enter your email"
                      className="h-44 w-full rounded-6 border border-[#b9cec6] bg-[#f6faf8] pl-14 pr-40 text-[15px] text-[#06130f] placeholder:text-[#5f786f] focus:border-[#087b55] focus:bg-white focus:outline-none transition-colors"
                    />
                    <button
                      type="submit"
                      aria-label="Subscribe"
                      className="absolute inset-y-0 right-4 flex w-32 items-center justify-center text-[#5a7269] hover:text-[#087b55] transition-colors cursor-pointer"
                    >
                      <svg
                        width="16"
                        height="16"
                        viewBox="0 0 16 16"
                        fill="none"
                        aria-hidden="true"
                      >
                        <path
                          d="M3.2 8H12.8M12.8 8L8.6 3.8M12.8 8L8.6 12.2"
                          stroke="currentColor"
                          strokeWidth="1.5"
                          strokeLinecap="round"
                          strokeLinejoin="round"
                        />
                      </svg>
                    </button>
                  </div>
                )}
              </form>
            </div>
          </div>
        </div>

        {/* Full-Bleed Giant Bottom Wordmark Banner matching official OZYNE logo letterforms */}
        <div
          className="tx-footer-wordmark relative overflow-hidden pt-40 sm:pt-56"
          style={{
            backgroundImage:
              "radial-gradient(circle farthest-side at 50% 440%, rgba(16, 185, 129, 0.42) 58%, rgba(16, 185, 129, 0) 100%), linear-gradient(180deg, #ffffff 0%, #f2faf6 100%)",
          }}
        >
          <div className="tx-dot-overlay" />

          <svg
            viewBox="0 0 1440 235"
            fill="none"
            role="img"
            aria-label="OZYNE"
            className="relative z-10 block w-full h-auto select-none"
          >
            <defs>
              <linearGradient
                id="ozyneBigAccent"
                x1="1180"
                y1="10"
                x2="1420"
                y2="235"
                gradientUnits="userSpaceOnUse"
              >
                <stop offset="0%" stopColor="#1bc48b" />
                <stop offset="100%" stopColor="#087b55" />
              </linearGradient>
            </defs>

            {/* O (wide rounded geometric rectangle matching official OZYNE wordmark) */}
            <rect
              x="26"
              y="22"
              width="230"
              height="194"
              rx="42"
              stroke="#06130f"
              strokeWidth="36"
            />

            {/* Z */}
            <path
              d="M312 20H556V56L368 198H558V234H308V198L498 56H312V20Z"
              fill="#06130f"
            />

            {/* Y */}
            <path
              d="M596 20H644L732 126L820 20H868L752 156V234H712V156L596 20Z"
              fill="#06130f"
            />

            {/* N */}
            <path
              d="M904 234V20H946L1094 180V20H1134V234H1092L944 74V234H904Z"
              fill="#06130f"
            />

            {/* E (split top bar + connected lower L-E matching official OZYNE wordmark) */}
            <rect
              x="1192"
              y="20"
              width="224"
              height="36"
              rx="4"
              fill="url(#ozyneBigAccent)"
            />
            <path
              d="M1192 108H1392V144H1232V198H1416V234H1192V108Z"
              fill="url(#ozyneBigAccent)"
            />
          </svg>
        </div>
      </div>
    </footer>
  );
}
