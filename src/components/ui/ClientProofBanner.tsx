import React from "react";

interface MetricTile {
  value: string;
  label: string;
}

interface ClientProofBannerProps {
  id?: string;
  eyebrow?: string;
  quote?: string;
  attribution?: string;
  metrics?: MetricTile[];
}

const DEFAULT_METRICS: MetricTile[] = [
  {
    value: "88.4%",
    label: "requests resolved automatically (up from 24%)",
  },
  {
    value: "$42M+",
    label: "in client platform & order volume",
  },
  {
    value: "14 → 2",
    label: "days to ship working sprint updates",
  },
];

export function ClientProofBanner({
  id = "about-proof",
  eyebrow = "ALREADY TRUSTED ACROSS 150+ SHIPPED PLATFORMS",
  quote = "“Ozyne’s workflows close requests overnight that used to sit in inboxes for two weeks.”",
  attribution = "— Head of Operations at a multi-branch distribution partner",
  metrics = DEFAULT_METRICS,
}: ClientProofBannerProps) {
  return (
    <section
      id={id}
      className="relative px-12 py-48 sm:px-24 lg:px-40 lg:py-64"
      style={{ backgroundColor: "#f6d37a", color: "#06130f" }}
    >
      <div className="relative mx-auto max-w-1440 border border-[#06130f]/25">
        {/* Architectural Corner Registration Dots matching reference */}
        <span
          aria-hidden="true"
          className="pointer-events-none absolute -top-[5px] -left-[5px] size-9 rounded-full bg-[#06130f]"
        />
        <span
          aria-hidden="true"
          className="pointer-events-none absolute -top-[5px] -right-[5px] size-9 rounded-full bg-[#06130f]"
        />

        {/* Centered Pull-Quote Panel */}
        <div className="flex flex-col items-center justify-center px-20 py-56 text-center sm:px-48 sm:py-72 lg:px-80 lg:py-96">
          <p className="font-sans text-[12px] sm:text-[13px] font-semibold tracking-[0.08em] uppercase text-[#06130f]/80">
            {eyebrow}
          </p>

          <blockquote className="mt-28 sm:mt-36 max-w-[22ch] font-display text-[32px] sm:text-[46px] lg:text-[60px] font-medium leading-[1.08] tracking-[-0.03em] text-[#06130f] text-balance">
            {quote}
          </blockquote>

          <p className="mt-24 sm:mt-32 font-sans text-[15px] sm:text-[17px] font-medium text-[#06130f]/80">
            {attribution}
          </p>
        </div>

        {/* Full-Width Horizontal Divider + 3 Equal Metric Columns */}
        <div className="grid grid-cols-1 border-t border-[#06130f]/25 divide-y divide-[#06130f]/25 md:grid-cols-3 md:divide-y-0 md:divide-x">
          {metrics.map((item) => (
            <div
              key={item.label}
              className="flex min-h-160 flex-col justify-between gap-32 p-24 sm:min-h-188 sm:p-32 lg:min-h-220 lg:p-40"
            >
              <p className="font-display text-[42px] sm:text-[50px] lg:text-[58px] font-medium leading-none tracking-[-0.03em] text-[#06130f] tabular-nums">
                {item.value}
              </p>
              <p className="font-sans text-[14.5px] sm:text-[15.5px] font-medium text-[#06130f]/80">
                {item.label}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
