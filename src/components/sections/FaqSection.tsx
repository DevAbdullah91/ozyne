"use client";

import React, { useState } from "react";
import { SplitButton } from "../ui/SplitButton";

const FAQS = [
  {
    q: "What can Ozyne build for us?",
    a: [
      "We build web and mobile products, custom business software, Vault ERP systems and AI agents. Our designers and marketing team can also handle brand identity, content and launch campaigns.",
    ],
  },
  {
    q: "How long does a project take?",
    a: [
      "A focused website or first release of an app typically takes three to four weeks. More complex SaaS products and AI workflows often take six to eight weeks. We confirm timing once we understand the scope.",
    ],
  },
  {
    q: "Where is the team based?",
    a: [
      "Our headquarters is at Kolachi IT Park in Karachi, Pakistan. We coordinate meetings with teams in the US, Europe and the Gulf during their working hours.",
    ],
  },
  {
    q: "How do you price a project?",
    a: [
      "For a defined scope, we agree on a fixed budget and milestones. For ongoing development, we offer monthly engineering sprints. A free strategy call helps determine which model fits.",
    ],
  },
  {
    q: "Can you work with our existing app?",
    a: [
      "Yes. We can replace a slow or outdated application in stages, keeping the parts your customers rely on available during the migration.",
    ],
  },
  {
    q: "What technologies do you use?",
    a: [
      "We use React, Next.js and TypeScript for web interfaces, with Go, Node.js or Python services. Common data and hosting choices include PostgreSQL, Redis, AWS, Cloudflare and Vercel.",
    ],
  },
  {
    q: "What can an AI agent do?",
    a: [
      "An agent can check an order, update a record or schedule a delivery using tools you approve. We can add human review for sensitive decisions and uncertain results.",
    ],
  },
  {
    q: "How do you handle confidential information?",
    a: [
      "We can sign a mutual NDA before discovery. We use private repositories and can discuss private hosting or provider data retention requirements before connecting your systems.",
    ],
  },
  {
    q: "Who owns the finished product?",
    a: [
      "After the final milestone is paid, we transfer the source code, design files, repository ownership and relevant credentials to your team.",
    ],
  },
  {
    q: "What happens after launch?",
    a: [
      "Projects include 30 to 90 days of support for fixes, monitoring, performance and training. After that, we can arrange ongoing maintenance or hand over to your team.",
    ],
  },
];
export function FaqSection() {
  const [openIdx, setOpenIdx] = useState<number | null>(0);

  return (
    <section
      id="faq"
      data-page-builder-section="faqSection"
      className="relative isolate px-16 py-72 lg:px-80 lg:py-112"
      style={{ backgroundColor: "#ffffff", color: "#06130f" }}
    >
      <div className="mx-auto max-w-1440 grid grid-cols-1 gap-48 lg:grid-cols-12">
        {/* Sticky Left Column */}
        <div className="lg:col-span-4 flex flex-col gap-24 lg:sticky lg:top-120 lg:self-start">
          <h2 className="text-headline-10 font-medium text-balance text-[#06130f]">
            Working with Ozyne
          </h2>
          <SplitButton
            left="Start"
            right="a project"
            href="/contact"
            variant="dark"
            size="md"
          />
        </div>

        {/* Right Accordion Column */}
        <div className="lg:col-span-8 flex flex-col divide-y divide-[#0b1f19]/15 border-y border-[#0b1f19]/15">
          {FAQS.map((item, idx) => {
            const isOpen = openIdx === idx;
            const num = String(idx + 1).padStart(3, "0");
            return (
              <div key={item.q} className="py-20">
                <button
                  type="button"
                  onClick={() => setOpenIdx(isOpen ? null : idx)}
                  aria-expanded={isOpen}
                  className="flex w-full items-start justify-between gap-16 text-left cursor-pointer group"
                >
                  <div className="flex flex-wrap items-baseline gap-12">
                    <span className="font-sans text-caption-20 font-bold text-[#087b55] tabular-nums">
                      {num}
                    </span>
                    <span className="text-body-20 font-semibold text-[#06130f] group-hover:text-[#087b55] transition-colors">
                      {item.q}
                    </span>
                  </div>
                  <span className="font-sans text-body-20 font-semibold text-[#06130f]/80 shrink-0">
                    {isOpen ? "−" : "+"}
                  </span>
                </button>
                {isOpen && (
                  <div className="mt-16 flex flex-col gap-14 pr-16 lg:pr-24 text-body-10 text-[#31564b] leading-relaxed">
                    {item.a.map((para, pIdx) => (
                      <p key={pIdx}>{para}</p>
                    ))}
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
