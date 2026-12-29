"use client";

import { useEffect, useRef } from "react";

export function TornSeam({
  seed = 1,
  below = false,
  topColor = "#ffffff",
  bottomColor,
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

      const toWhite = bottomColor === "#ffffff";
      const fromWhite = topColor === "#ffffff" && !!bottomColor && bottomColor !== "#ffffff";
      const light = topColor === "#ffffff" && !fromWhite;

      // Top fill vs Bottom fill across the jagged edge
      const topFill = fromWhite ? "#ffffff" : toWhite ? topColor : "#06130f";
      const botFill = toWhite ? "#ffffff" : fromWhite ? bottomColor! : "#0c2620";

      const text =
        "OZYNE SOLUTIONS   VAULT ERP   DESIGN   AI AUTOMATION   WEB   MOBILE   CLOUD   ";
      let n = seed;
      const rand = () => (n = (n * 16807) % 2147483647) / 2147483647;
      ctx.font = "600 9px system-ui, sans-serif";
      for (let x = 0; x < w; x += 8) {
        const edge =
          0.49 +
          0.055 * Math.sin(x / 89 + seed) +
          0.034 * Math.cos(x / 22) +
          0.04 * rand();
        for (let y = 0; y < h; y += 14) {
          if (toWhite || fromWhite) {
            const d = y / h - edge;
            const isBottom = d + (rand() - 0.5) * 0.108 > 0;
            // Only paint the color extending into the neighbor so underlying content isn't covered unnecessarily
            if (toWhite) {
              if (isBottom || d > -0.06) {
                ctx.fillStyle = isBottom ? botFill : topFill;
                ctx.fillRect(x, y, 8, 14);
              }
            } else {
              // fromWhite: canvas sits below #studio (`top: -1px`), overlapping into dark ShowcaseSection
              if (!isBottom || d < 0.06) {
                ctx.fillStyle = isBottom ? botFill : topFill;
                ctx.fillRect(x, y, 8, 14);
              }
            }
            if (rand() < 0.93 - Math.abs(d) * 3.7) {
              const onWhite = (toWhite && isBottom) || (fromWhite && !isBottom);
              ctx.fillStyle = onWhite ? "#0d8a63" : "#2fae88";
              ctx.fillText(
                text[(x / 8 + 7 * y + seed) % text.length],
                x + 1,
                y + 10,
              );
            }
          } else {
            const d = (y / h - edge) * (light ? 1 : -1);
            const dark = d + (rand() - 0.5) * 0.108 > 0;
            if (!dark || d < 0.06) {
              ctx.fillStyle = dark ? botFill : topFill;
              ctx.fillRect(x, y, 8, 14);
            }
            if (rand() < 0.93 - Math.abs(d) * 3.7) {
              ctx.fillStyle = dark ? "#2fae88" : "#1d7a60";
              ctx.fillText(
                text[(x / 8 + 7 * y + seed) % text.length],
                x + 1,
                y + 10,
              );
            }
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
  }, [seed, topColor, bottomColor]);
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
            : topColor === "#ffffff"
              ? "-1px"
              : "calc(-1 * var(--seam))",
        }}
      />
    </div>
  );
}
