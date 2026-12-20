"use client";

import { useEffect, useRef } from "react";

export function TornSeam({
  seed = 1,
  below = false,
  topColor = "#09201b",
}: {
  seed?: number;
  below?: boolean;
  topColor?: string;
  bottomColor?: string;
}) {
  const ref = useRef<HTMLCanvasElement>(null);
  useEffect(() => {
    const el = ref.current!;
    const ctx = el.getContext("2d")!;
    function render() {
      const w = el.clientWidth,
        h = el.clientHeight;
      if (el.width === w && el.height === h) return;
      el.width = w;
      el.height = h;
      const light = topColor === "#09201b";
      const paper = "#09201b",
        ink = "#040e0c";
      const text =
        "OZYNE SOLUTIONS   VAULT ERP   DESIGN   AI AUTOMATION   WEB   MOBILE   CLOUD   ";
      let n = seed;
      const rand = () => (n = (n * 16807) % 2147483647) / 2147483647;
      ctx.font = "bold 9px monospace";
      for (let x = 0; x < w; x += 8) {
        const edge =
          0.49 +
          0.055 * Math.sin(x / 89 + seed) +
          0.034 * Math.cos(x / 22) +
          0.04 * rand();
        for (let y = 0; y < h; y += 14) {
          const d = (y / h - edge) * (light ? 1 : -1);
          const dark = d + (rand() - 0.5) * 0.108 > 0;
          if (!dark || d < 0.06) {
            ctx.fillStyle = dark ? ink : paper;
            ctx.fillRect(x, y, 8, 14);
          }
          if (rand() < 0.93 - Math.abs(d) * 3.7) {
            ctx.fillStyle = dark ? "#35c69b" : "#6ed5af";
            ctx.fillText(
              text[(x / 8 + 7 * y + seed) % text.length],
              x + 1,
              y + 10,
            );
          }
        }
      }
    }
    const observer = new ResizeObserver(render);
    const visibility = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) observer.observe(el);
        else observer.unobserve(el);
      },
      { rootMargin: "900px 0px" },
    );
    visibility.observe(el);
    return () => {
      visibility.disconnect();
      observer.disconnect();
    };
  }, [seed, topColor]);
  return (
    <div
      aria-hidden
      data-seam
      data-seam-below={below || undefined}
      className="relative z-1 h-0 pointer-events-none"
    >
      <canvas
        ref={ref}
        className="absolute left-0 w-full"
        style={{
          height: "calc(var(--seam) + 2px)",
          top: below
            ? "-1px"
            : topColor === "#09201b"
              ? "-1px"
              : "calc(-1 * var(--seam))",
        }}
      />
    </div>
  );
}
