"use client";

import { useEffect, useRef } from "react";

export function TornSeam({
  seed = 1,
  below = false,
  inFlow = false,
  topColor = "#ffffff",
  bottomColor,
}: {
  seed?: number;
  below?: boolean;
  inFlow?: boolean;
  topColor?: string;
  bottomColor?: string;
}) {
  const ref = useRef<HTMLCanvasElement>(null);
  useEffect(() => {
    const el = ref.current!;
    const ctx = el.getContext("2d")!;
    let lastW = 0;
    let lastH = 0;
    function render(force = false) {
      const w = el.clientWidth,
        h = el.clientHeight;
      if (!w || !h) return;
      if (!force && lastW === w && lastH === h) return;
      lastW = w;
      lastH = h;
      el.width = w;
      el.height = h;
      ctx.clearRect(0, 0, w, h);

      const toWhite = bottomColor === "#ffffff";
      const fromWhite =
        topColor === "#ffffff" && !!bottomColor && bottomColor !== "#ffffff";
      const light = topColor === "#ffffff" && !fromWhite;

      // Top fill vs Bottom fill across the jagged edge
      const topFill = inFlow
        ? topColor || "#ffffff"
        : fromWhite
          ? "#ffffff"
          : toWhite
            ? topColor
            : topColor || "#06130f";
      const botFill = inFlow
        ? bottomColor || "#06130f"
        : toWhite
          ? "#ffffff"
          : bottomColor || "#0c2620";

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
          if (inFlow) {
            const d = y / h - edge;
            const isBottom = d + (rand() - 0.5) * 0.14 > 0;
            ctx.fillStyle = isBottom ? botFill : topFill;
            ctx.fillRect(x, y, 8, 14);
            if (rand() < 0.88 - Math.abs(d) * 3.8) {
              const isDarkTile = (isBottom ? botFill : topFill) === "#06130f" || (isBottom ? botFill : topFill) === "#081a15";
              ctx.fillStyle = isDarkTile ? "#2fae88" : "#087b55";
              ctx.fillText(
                text[(x / 8 + 7 * y + seed) % text.length],
                x + 1,
                y + 10,
              );
            }
          } else if (toWhite || fromWhite) {
            const d = y / h - edge;
            const isBottom = d + (rand() - 0.5) * 0.108 > 0;
            if (toWhite) {
              if (isBottom || d > -0.06) {
                ctx.fillStyle = isBottom ? botFill : topFill;
                ctx.fillRect(x, y, 8, 14);
              }
            } else {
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
          } else if (bottomColor && topColor) {
            const d = y / h - edge;
            const isBottom = d + (rand() - 0.5) * 0.108 > 0;
            ctx.fillStyle = isBottom ? botFill : topFill;
            ctx.fillRect(x, y, 8, 14);
            if (rand() < 0.93 - Math.abs(d) * 3.7) {
              ctx.fillStyle = isBottom ? "#2fae88" : "#087b55";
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
    render(true);
    const observer = new ResizeObserver(() => render(false));
    const visibility = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          render(true);
          observer.observe(el);
        } else observer.unobserve(el);
      },
      { rootMargin: "900px 0px" },
    );
    visibility.observe(el);
    return () => {
      visibility.disconnect();
      observer.disconnect();
    };
  }, [seed, inFlow, topColor, bottomColor]);

  if (inFlow) {
    return (
      <div
        aria-hidden
        data-seam
        data-seam-inflow="true"
        className="relative z-10 w-full overflow-hidden pointer-events-none select-none"
        style={{
          height: "clamp(108px, 11vw, 154px)",
          marginBlock: "-1px",
          backgroundColor: bottomColor || "#06130f",
        }}
      >
        <canvas ref={ref} className="block size-full" />
      </div>
    );
  }

  return (
    <div
      aria-hidden
      data-seam
      data-seam-below={below || undefined}
      className="relative z-10 h-0 pointer-events-none"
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
