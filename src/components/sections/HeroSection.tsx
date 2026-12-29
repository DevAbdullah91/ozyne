"use client";

import React, { useEffect, useRef } from "react";
import { SplitButton } from "../ui/SplitButton";
import { OdometerText } from "../ui/OdometerText";
import { BrandLogo } from "../ui/BrandLogo";

const clamp = (n: number) => Math.min(1, Math.max(0, n));

export function Tunnel({ ending = false }: { ending?: boolean }) {
  const ref = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const tunnel = ref.current!;
    const stage = tunnel.parentElement!;
    const track = stage.parentElement!;
    const copy = stage.querySelector<HTMLElement>(
      ending ? ".outro-copy" : ".hero-copy",
    )!;
    const rings = tunnel.querySelectorAll<HTMLElement>(".tunnel-ring");
    const motion = matchMedia("(prefers-reduced-motion: reduce)");
    let frame = 0;
    let visible = false;
    let lastTop = NaN;
    let width = 0,
      height = 0,
      distance = 1;

    function draw() {
      frame = 0;
      if (!visible) return;
      const desktop = innerWidth >= 1024 && !motion.matches && !ending;
      const top = track.getBoundingClientRect().top;
      if (top === lastTop) return;
      lastTop = top;
      const p = desktop ? clamp(-top / distance) : 0;
      const exit = ending ? (motion.matches ? 1 : clamp(-top / distance)) : 0;
      const slide = clamp(p / 0.31);
      const hidden = p >= 0.95;
      stage.toggleAttribute("data-lit", hidden);
      const inert = ending ? exit < 0.28 : slide > 0.85;
      if (copy.inert !== inert) copy.inert = inert;
      tunnel.toggleAttribute("data-moving", !hidden);
      if (hidden) return;

      const edge = desktop
        ? (width / 2 + 8) * (1 - slide * slide * (3 - 2 * slide))
        : 0;
      const radius = Math.min(
        width * 0.48,
        Math.max(218, Math.min(height * 0.33, width * 0.19)),
      );
      const hole = ending
        ? radius * (1 - (1 - exit) ** 2)
        : Math.hypot(width, height) * 0.53 * clamp((p - 0.36) / 0.585) ** 1.85;
      // Keep the overlapping estimate covered until the tunnel opens.
      if (!ending) stage.toggleAttribute("data-reveal", hole > 0);
      if (ending) copy.style.setProperty("--radius", hole + "px");
      else copy.style.setProperty("--slide", String(slide));
      tunnel.style.clipPath = edge ? "inset(0 0 0 " + edge + "px)" : "none";
      tunnel.style.maskImage = ending
        ? "none"
        : hole > 0
          ? "radial-gradient(circle,transparent " +
            hole +
            "px,black " +
            (hole + 1) +
            "px)"
          : "none";

      // Each layer holds alternating rings. Only their transforms change on scroll.
      const zoom =
        Math.max(1, Math.hypot(width - edge, height) / 1950) *
        (ending ? 1.38 + exit * 0.25 : Math.exp(p * 1.9));
      rings.forEach((ring, i) => {
        const turn = (i ? -1 : 1) * p * 1.15;
        ring.style.transform =
          "translate3d(" +
          edge / 2 +
          "px,0,0) rotate(" +
          turn +
          "rad) scale(" +
          zoom +
          ")";
      });
    }
    function schedule() {
      if (visible && !frame) frame = requestAnimationFrame(draw);
    }
    function measure() {
      width = tunnel.clientWidth;
      height = tunnel.clientHeight;
      distance = Math.max(1, track.offsetHeight - height);
      lastTop = NaN;
      schedule();
    }
    function pointer(e: PointerEvent) {
      if (!visible || motion.matches || e.pointerType !== "mouse") return;
      tunnel.style.setProperty(
        "--drift-x",
        (e.clientX / innerWidth - 0.5) * 16 + "px",
      );
      tunnel.style.setProperty(
        "--drift-y",
        (e.clientY / innerHeight - 0.5) * 16 + "px",
      );
    }
    const observer = new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting;
      if (visible) measure();
      else tunnel.removeAttribute("data-moving");
    });
    observer.observe(tunnel);
    window.addEventListener("pointermove", pointer);
    window.addEventListener("scroll", schedule, { passive: true });
    window.addEventListener("resize", measure);
    motion.addEventListener("change", measure);
    return () => {
      observer.disconnect();
      cancelAnimationFrame(frame);
      window.removeEventListener("pointermove", pointer);
      window.removeEventListener("scroll", schedule);
      window.removeEventListener("resize", measure);
      motion.removeEventListener("change", measure);
    };
  }, [ending]);
  return (
    <div aria-hidden ref={ref} className="tunnel">
      <div className="tunnel-ring">
        <div />
      </div>
      <div className="tunnel-ring">
        <div />
      </div>
    </div>
  );
}

export function HeroSection() {
  return (
    <div className="dive-track" data-page-builder-section="mainHeroSection">
      <div className="hero-stage">
        <div className="hero-copy">
          <div className="inline-flex items-center gap-10">
            <BrandLogo variant="mark" className="size-22" />
            <p className="text-caption-20 font-sans font-semibold text-accent">
              Ozyne Solutions · Karachi, Pakistan
            </p>
          </div>
          <h1 className="text-headline-20 font-medium mt-20">
            Digital platforms
            <br />
            <span className="brand-gradient">&amp; AI systems.</span>
          </h1>
          <p className="text-body-20 text-dark-grey mt-32">
            We build web platforms, mobile apps and custom software for startups
            and enterprises. Our AI agents and Vault ERP connect the work behind
            the scenes, from customer support to inventory and billing.
          </p>
          <div className="mt-32 flex flex-wrap gap-8">
            <SplitButton
              left="Start"
              right="a project"
              href="#contact"
              accentDot
            />
            <a
              className="work-link inline-flex items-center rounded-8 px-20 lg:px-24 font-sans font-semibold text-body-10 h-48 hover:[--odometer-progress:1]"
              href="#portfolio"
            >
              <OdometerText text="Our work" />
            </a>
          </div>
          <a className="cue" href="#estimate">
            <i />
            Scroll to dive in
          </a>
        </div>
        <Tunnel />
      </div>
    </div>
  );
}
