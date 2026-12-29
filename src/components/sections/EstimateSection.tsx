"use client";

import React, { useEffect, useRef } from "react";
import { BrandLogo } from "../ui/BrandLogo";

const DAYS = [
  [
    "Discovery & strategy",
    "Scope & milestones",
    "System architecture",
    "Wireframes",
    "Launch roadmap",
  ],
  [
    "Design & prototyping",
    "Interface design",
    "Clickable prototype",
    "Design system",
    "Responsive layouts",
  ],
  [
    "Development",
    "Application code",
    "API integrations",
    "Cloud deployment",
    "QA & security tests",
  ],
  [
    "Launch & support",
    "Production release",
    "Live monitoring",
    "Performance review",
    "Ongoing support",
  ],
].map(([day, ...items], i) => ({
  day,
  hours: "Phase 0" + (i + 1),
  tasks: items.map((label, j) => ({ label, hrs: "0" + (j + 1) })),
}));
export function EstimateSection() {
  const track = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const el = track.current!;
    const receipt = el.querySelector<HTMLElement>(".receipt")!;
    const digits = el.querySelectorAll<HTMLElement>(".digits i");
    const rows = el.querySelectorAll<HTMLElement>(".receipt li");
    const reduced = matchMedia("(prefers-reduced-motion: reduce)");
    const copy = el.querySelector<HTMLElement>(".estimate-copy")!;
    let height = 0,
      copyHeight = 0,
      previous = NaN;
    let offsets: number[] = [];
    let raf = 0;
    function measure() {
      height = receipt.offsetHeight;
      copyHeight = copy.clientHeight;
      offsets = Array.from(rows, (row) => row.offsetTop);
      previous = NaN;
      update();
    }
    function paint() {
      raf = 0;
      const rect = el.getBoundingClientRect();
      const desktop = innerWidth >= 1024;
      const start = desktop ? innerHeight * 1.2 : 0;
      const distance = desktop
        ? innerHeight * 2.05
        : Math.min(600, rect.height - innerHeight);
      const p = reduced.matches
        ? 1
        : Math.min(1, Math.max(0, (-rect.top - start) / Math.max(distance, 1)));
      const amount = Math.round(p * 4);
      if (previous === p) return;
      previous = p;
      digits[0].style.transform =
        "translateY(-" + Math.floor(amount / 10) + "em)";
      digits[1].style.transform = "translateY(-" + amount + "em)";
      const printed = Math.pow(p, 1.35);
      const remaining = (height - 84) * (1 - printed);
      receipt.parentElement!.style.height = desktop
        ? ""
        : height - remaining + "px";
      el.style.setProperty(
        "--rise",
        Math.max(0, copyHeight + height - remaining + 170 - innerHeight) + "px",
      );
      receipt.style.transform = desktop
        ? "translateY(" + remaining + "px)"
        : "";
      const line = height - remaining;
      rows.forEach((row, i) =>
        row.toggleAttribute(
          "data-print",
          p > 0 &&
            p < 1 &&
            offsets[i] <= line &&
            (offsets[i + 1] ?? Infinity) > line,
        ),
      );
      el.style.setProperty("--progress", String(p));
    }
    function update() {
      if (!raf) raf = requestAnimationFrame(paint);
    }
    const observer = new ResizeObserver(measure);
    observer.observe(receipt);
    observer.observe(copy);
    measure();
    window.addEventListener("scroll", update, { passive: true });
    window.addEventListener("resize", measure);
    reduced.addEventListener("change", update);
    return () => {
      observer.disconnect();
      cancelAnimationFrame(raf);
      window.removeEventListener("scroll", update);
      window.removeEventListener("resize", measure);
      reduced.removeEventListener("change", update);
    };
  }, []);
  return (
    <div
      ref={track}
      id="estimate"
      data-page-builder-section="estimateSection"
      data-dive-arrival
    >
      <div className="estimate-stage">
        <div className="estimate-copy">
          <h2 className="text-headline-10 font-medium">
            From the first call
            <br />
            to a live product.
          </h2>
          <p className="text-body-20 mt-24 text-dark-grey max-w-420">
            Follow a project through our studio. Each phase gives you something
            to review before the next one begins.
          </p>
          <div className="digits" aria-label="Four phases">
            {[1, 5].map((length) => (
              <i key={length} aria-hidden>
                {Array.from({ length }, (_, i) => (
                  <span key={i}>{i % 10}</span>
                ))}
              </i>
            ))}
          </div>
          <p className="font-sans font-medium text-caption-20">
            Delivery phases{" "}
            <small className="bg-black/5 px-8 py-2 rounded-4 font-semibold">Ozyne Solutions</small>
          </p>
        </div>
        <div className="printer">
          <div className="overflow-hidden">
            <div className="receipt">
              <div className="flex items-center justify-between">
                <span>Delivery plan</span>
                <span className="inline-flex items-center gap-6">
                  <BrandLogo variant="mark" className="size-16" />
                  Ozyne
                </span>
              </div>
              {DAYS.map((d) => (
                <ul key={d.day}>
                  <li>
                    {d.day}
                    <span>{d.hours}</span>
                  </li>
                  {d.tasks.map((t) => (
                    <li key={t.label}>
                      {t.label}
                      <b />
                      {t.hrs}
                    </li>
                  ))}
                </ul>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
