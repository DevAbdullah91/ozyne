"use client";

import React, { useEffect, useRef, useState } from "react";
import { BrandLogo } from "./BrandLogo";

const MODULES = [
  {
    code: "01",
    name: "Web Platforms",
    metric: "60fps",
    sub: "Next.js 16 · Edge",
  },
  {
    code: "02",
    name: "AI Automation",
    metric: "88.4%",
    sub: "LangGraph · RAG",
  },
  {
    code: "03",
    name: "Vault ERP",
    metric: "100%",
    sub: "Live Ledger Sync",
  },
  {
    code: "04",
    name: "Mobile & Cloud",
    metric: "99.98%",
    sub: "iOS · Android · AWS",
  },
];

export function MotionHeroVisual({
  focusLabel,
}: {
  focusLabel?: string;
}) {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const [activeIdx, setActiveIdx] = useState(0);

  // Cycle active telemetry module continuously
  useEffect(() => {
    const timer = setInterval(() => {
      setActiveIdx((prev) => (prev + 1) % MODULES.length);
    }, 2600);
    return () => clearInterval(timer);
  }, []);

  // 60fps Canvas Motion Graphics Particle & Data Stream Loop
  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const motionQuery = window.matchMedia("(prefers-reduced-motion: reduce)");
    let raf = 0;
    let width = 0;
    let height = 0;

    const nodes = Array.from({ length: 26 }, (_, i) => ({
      x: ((i * 73) % 100) / 100,
      y: ((i * 41) % 100) / 100,
      vx: (((i % 5) - 2) * 0.0007) || 0.0005,
      vy: ((((i + 2) % 5) - 2) * 0.0007) || -0.0005,
      r: (i % 3) + 1.4,
      gold: i % 3 === 0,
    }));

    const resize = () => {
      const rect = canvas.getBoundingClientRect();
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      width = Math.max(1, rect.width);
      height = Math.max(1, rect.height);
      canvas.width = width * dpr;
      canvas.height = height * dpr;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };

    resize();
    let t = 0;

    const frame = () => {
      t += 0.016;
      ctx.clearRect(0, 0, width, height);

      // Update nodes
      if (!motionQuery.matches) {
        for (const n of nodes) {
          n.x += n.vx;
          n.y += n.vy;
          if (n.x < 0.04 || n.x > 0.96) n.vx *= -1;
          if (n.y < 0.04 || n.y > 0.96) n.vy *= -1;
        }
      }

      // Draw subtle architectural connection lines
      for (let i = 0; i < nodes.length; i++) {
        const a = nodes[i];
        const ax = a.x * width;
        const ay = a.y * height;
        for (let j = i + 1; j < nodes.length; j++) {
          const b = nodes[j];
          const bx = b.x * width;
          const by = b.y * height;
          const dist = Math.hypot(ax - bx, ay - by);
          if (dist < 130) {
            const alpha = (1 - dist / 130) * 0.22;
            ctx.strokeStyle =
              a.gold || b.gold
                ? `rgba(234, 179, 75, ${alpha.toFixed(3)})`
                : `rgba(13, 138, 99, ${(alpha * 1.25).toFixed(3)})`;
            ctx.lineWidth = 1;
            ctx.beginPath();
            ctx.moveTo(ax, ay);
            ctx.lineTo(bx, by);
            ctx.stroke();
          }
        }
      }

      // Draw glowing nodes & pulsing data packets
      for (const n of nodes) {
        const nx = n.x * width;
        const ny = n.y * height;
        ctx.fillStyle = n.gold ? "#eab34b" : "#10b981";
        ctx.beginPath();
        ctx.arc(nx, ny, n.r, 0, Math.PI * 2);
        ctx.fill();
      }

      // Subtle orbiting sweep beam around center
      const cx = width * 0.5;
      const cy = height * 0.44;
      const grad = ctx.createRadialGradient(cx, cy, 10, cx, cy, width * 0.46);
      grad.addColorStop(0, "rgba(234, 179, 75, 0.14)");
      grad.addColorStop(0.5, "rgba(13, 138, 99, 0.09)");
      grad.addColorStop(1, "transparent");
      ctx.fillStyle = grad;
      ctx.fillRect(0, 0, width, height);

      if (!motionQuery.matches) {
        raf = requestAnimationFrame(frame);
      }
    };

    frame();
    window.addEventListener("resize", resize);
    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener("resize", resize);
    };
  }, []);

  const current = MODULES[activeIdx];

  return (
    <div className="relative flex w-full flex-col justify-between overflow-hidden rounded-[28px] border border-[#eab34b]/25 bg-[#081a15] p-24 sm:p-32 shadow-[0_28px_80px_rgba(0,0,0,0.55)] min-h-420 sm:min-h-480">
      {/* Live 60fps Particle Canvas */}
      <canvas
        ref={canvasRef}
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 size-full"
      />

      {/* Top Telemetry Bar */}
      <div className="relative z-10 flex items-center justify-between gap-12">
        <div className="inline-flex items-center gap-8 rounded-full border border-[#eab34b]/30 bg-[#06130f]/80 px-14 py-6 backdrop-blur-xs">
          <span className="size-7 rounded-full bg-[#eab34b] animate-pulse" />
          <span className="font-sans text-[12.5px] font-semibold text-[#eab34b]">
            {focusLabel ? `${focusLabel} · Live` : "Ozyne Engine · Active"}
          </span>
        </div>

        <span className="font-sans text-[13px] font-semibold tabular-nums text-ghost-grey">
          {current.code} / 0{MODULES.length}
        </span>
      </div>

      {/* Center Rotating Motion Graphics Rings & Core */}
      <div className="relative z-10 my-24 flex items-center justify-center">
        <div className="relative flex size-220 sm:size-260 items-center justify-center">
          {/* Outer Rotating Champagne Gold Ring */}
          <svg
            viewBox="0 0 240 240"
            className="absolute inset-0 size-full animate-[spin_22s_linear_infinite]"
            aria-hidden="true"
          >
            <circle
              cx="120"
              cy="120"
              r="112"
              fill="none"
              stroke="#eab34b"
              strokeWidth="1.25"
              strokeOpacity="0.45"
              strokeDasharray="10 8"
            />
            <circle cx="120" cy="8" r="4" fill="#eab34b" />
          </svg>

          {/* Inner Counter-Rotating Emerald Ring */}
          <svg
            viewBox="0 0 240 240"
            className="absolute inset-16 size-[calc(100%-32px)] animate-[spin_15s_linear_infinite_reverse]"
            aria-hidden="true"
          >
            <circle
              cx="120"
              cy="120"
              r="104"
              fill="none"
              stroke="#10b981"
              strokeWidth="1.5"
              strokeOpacity="0.55"
              strokeDasharray="24 14"
            />
            <circle cx="224" cy="120" r="3.5" fill="#f6d37a" />
          </svg>

          {/* Glowing Center Medallion */}
          <div className="relative flex size-108 sm:size-120 items-center justify-center rounded-full border border-[#eab34b]/40 bg-[#06130f]/95 p-24 shadow-[0_0_45px_rgba(234,179,75,0.22)]">
            <BrandLogo variant="mark" className="size-full" />
          </div>
        </div>
      </div>

      {/* Bottom Interactive Live Module Cards */}
      <div className="relative z-10 grid grid-cols-2 gap-10 sm:grid-cols-4">
        {MODULES.map((mod, idx) => {
          const isActive = idx === activeIdx;
          return (
            <button
              key={mod.code}
              type="button"
              onClick={() => setActiveIdx(idx)}
              className={`flex flex-col gap-4 rounded-[14px] border p-12 text-left transition-all duration-300 cursor-pointer ${
                isActive
                  ? "border-[#eab34b] bg-[#eab34b]/12 shadow-[0_8px_24px_rgba(234,179,75,0.14)]"
                  : "border-white/10 bg-[#06130f]/75 hover:border-white/25"
              }`}
            >
              <div className="flex items-center justify-between gap-4">
                <span className="font-sans text-[11px] font-semibold text-mid-grey">
                  {mod.code}
                </span>
                <span
                  className={`font-display text-[15px] font-bold ${
                    isActive ? "text-[#eab34b]" : "text-white"
                  }`}
                >
                  {mod.metric}
                </span>
              </div>
              <p className="font-sans text-[13px] font-semibold text-white truncate">
                {mod.name}
              </p>
              <p className="font-sans text-[11px] text-ghost-grey/80 truncate">
                {mod.sub}
              </p>
            </button>
          );
        })}
      </div>
    </div>
  );
}
