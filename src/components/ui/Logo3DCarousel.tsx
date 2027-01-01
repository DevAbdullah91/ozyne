"use client";

import React, { useEffect, useMemo, useRef, useState } from "react";

interface Logo3DCarouselProps {
  items: string[];
  itemHeight?: number;
  gap?: number;
  speed?: number;
  direction?: "left" | "right";
  maxBlur?: number;
  blurEnd?: number;
  pauseOnHover?: boolean;
  easingResponsiveness?: number;
  enableDrag?: boolean;
  minScale?: number;
  maxScale?: number;
  className?: string;
}

interface LogoSprite {
  canvas: HTMLCanvasElement;
  baseWidth: number;
  baseHeight: number;
}

const VIRTUAL_SPAN = 4840;
const OVERSAMPLE = 4;

function drawGeometricMark(
  ctx: CanvasRenderingContext2D,
  kind: number,
  cx: number,
  cy: number,
  size: number,
) {
  const r = size * 0.42;
  ctx.save();
  ctx.translate(cx, cy);
  ctx.strokeStyle = "#ffffff";
  ctx.fillStyle = "#eab34b";
  ctx.lineWidth = Math.max(1.8, size * 0.09);
  ctx.lineCap = "round";
  ctx.lineJoin = "round";

  switch (kind % 8) {
    case 0: {
      // Orbit ring + gold core
      ctx.beginPath();
      ctx.ellipse(0, 0, r * 1.12, r * 0.52, -0.45, 0, Math.PI * 2);
      ctx.stroke();
      ctx.beginPath();
      ctx.arc(0, 0, r * 0.34, 0, Math.PI * 2);
      ctx.fill();
      break;
    }
    case 1: {
      // Architectural prism
      ctx.beginPath();
      ctx.moveTo(0, -r);
      ctx.lineTo(r * 0.9, r * 0.4);
      ctx.lineTo(0, r);
      ctx.lineTo(-r * 0.9, r * 0.4);
      ctx.closePath();
      ctx.stroke();
      ctx.beginPath();
      ctx.arc(0, -r * 0.1, r * 0.24, 0, Math.PI * 2);
      ctx.fill();
      break;
    }
    case 2: {
      // Twin stacked chevrons
      ctx.beginPath();
      ctx.moveTo(-r * 0.85, -r * 0.15);
      ctx.lineTo(0, -r * 0.85);
      ctx.lineTo(r * 0.85, -r * 0.15);
      ctx.stroke();
      ctx.strokeStyle = "#eab34b";
      ctx.beginPath();
      ctx.moveTo(-r * 0.85, r * 0.55);
      ctx.lineTo(0, -r * 0.15);
      ctx.lineTo(r * 0.85, r * 0.55);
      ctx.stroke();
      break;
    }
    case 3: {
      // Hexagonal node
      ctx.beginPath();
      for (let i = 0; i < 6; i++) {
        const a = (Math.PI / 3) * i - Math.PI / 6;
        const x = Math.cos(a) * r * 0.92;
        const y = Math.sin(a) * r * 0.92;
        if (i === 0) ctx.moveTo(x, y);
        else ctx.lineTo(x, y);
      }
      ctx.closePath();
      ctx.stroke();
      ctx.beginPath();
      ctx.arc(0, 0, r * 0.3, 0, Math.PI * 2);
      ctx.fill();
      break;
    }
    case 4: {
      // Modular 2x2 grid with gold anchor
      const s = r * 0.52;
      const g = r * 0.22;
      ctx.fillStyle = "#ffffff";
      ctx.beginPath();
      ctx.roundRect(-s - g * 0.5, -s - g * 0.5, s, s, 2);
      ctx.roundRect(g * 0.5, g * 0.5, s, s, 2);
      ctx.roundRect(-s - g * 0.5, g * 0.5, s, s, 2);
      ctx.fill();
      ctx.fillStyle = "#eab34b";
      ctx.beginPath();
      ctx.roundRect(g * 0.5, -s - g * 0.5, s, s, 2);
      ctx.fill();
      break;
    }
    case 5: {
      // Signal arcs
      ctx.beginPath();
      ctx.arc(0, 0, r * 0.26, 0, Math.PI * 2);
      ctx.fill();
      ctx.beginPath();
      ctx.arc(0, 0, r * 0.65, -0.9, 0.9);
      ctx.stroke();
      ctx.beginPath();
      ctx.arc(0, 0, r * 0.65, Math.PI - 0.9, Math.PI + 0.9);
      ctx.stroke();
      break;
    }
    case 6: {
      // Diamond compass
      ctx.beginPath();
      ctx.moveTo(0, -r);
      ctx.lineTo(r * 0.9, 0);
      ctx.lineTo(0, r);
      ctx.lineTo(-r * 0.9, 0);
      ctx.closePath();
      ctx.stroke();
      ctx.beginPath();
      ctx.arc(0, 0, r * 0.25, 0, Math.PI * 2);
      ctx.fill();
      break;
    }
    default: {
      // Summit bars
      const w = r * 0.34;
      ctx.fillStyle = "#ffffff";
      ctx.fillRect(-r * 0.85, r * 0.1, w, r * 0.75);
      ctx.fillRect(-w * 0.5, -r * 0.35, w, r * 1.2);
      ctx.fillStyle = "#eab34b";
      ctx.fillRect(r * 0.85 - w, -r * 0.85, w, r * 1.7);
      break;
    }
  }

  ctx.restore();
}

function buildSprites(
  items: string[],
  baseHeight: number,
  fontFamily: string,
): LogoSprite[] {
  if (typeof document === "undefined") return [];

  const measureCanvas = document.createElement("canvas");
  const measureCtx = measureCanvas.getContext("2d");
  if (!measureCtx) return [];

  const fontSize = baseHeight * 0.66;
  const iconSize = baseHeight * 0.68;
  const iconGap = baseHeight * 0.36;
  const padX = baseHeight * 0.25;

  return items.map((label, idx) => {
    measureCtx.font = `600 ${fontSize}px ${fontFamily}`;
    const textWidth = Math.ceil(measureCtx.measureText(label).width);
    const baseWidth = Math.ceil(padX * 2 + iconSize + iconGap + textWidth);

    const offscreen = document.createElement("canvas");
    offscreen.width = Math.max(1, Math.ceil(baseWidth * OVERSAMPLE));
    offscreen.height = Math.max(1, Math.ceil(baseHeight * OVERSAMPLE));

    const ctx = offscreen.getContext("2d");
    if (ctx) {
      ctx.scale(OVERSAMPLE, OVERSAMPLE);
      ctx.imageSmoothingEnabled = true;
      ctx.imageSmoothingQuality = "high";

      const markCenterX = padX + iconSize * 0.5;
      const centerY = baseHeight * 0.5;
      drawGeometricMark(ctx, idx, markCenterX, centerY, iconSize);

      ctx.font = `600 ${fontSize}px ${fontFamily}`;
      ctx.fillStyle = "#ffffff";
      ctx.textBaseline = "middle";
      ctx.textAlign = "left";
      ctx.fillText(label, padX + iconSize + iconGap, centerY + 0.5);
    }

    return {
      canvas: offscreen,
      baseWidth,
      baseHeight,
    };
  });
}

function warp3D(
  offsetX: number,
  halfWidth: number,
  scaleMid: number,
  scaleAmp: number,
  freq: number,
  invFreq: number,
  minScale: number,
) {
  if (Math.abs(offsetX) <= halfWidth) {
    return {
      warpedX:
        scaleMid * offsetX + scaleAmp * invFreq * Math.sin(offsetX * freq),
      finalScale: scaleMid + scaleAmp * Math.cos(offsetX * freq),
    };
  }
  const sign = Math.sign(offsetX);
  return {
    warpedX: scaleMid * halfWidth * sign + minScale * (offsetX - sign * halfWidth),
    finalScale: minScale,
  };
}

export function Logo3DCarousel({
  items,
  itemHeight = 46,
  gap = 54,
  speed = 42,
  direction = "left",
  maxBlur = 4,
  blurEnd = 50,
  pauseOnHover = true,
  easingResponsiveness = 4,
  enableDrag = true,
  minScale = 0.25,
  maxScale = 1.9,
  className = "",
}: Logo3DCarouselProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);

  const offsetRef = useRef(0);
  const isHoverRef = useRef(false);
  const isDraggingRef = useRef(false);
  const lastDragXRef = useRef(0);

  const configRef = useRef({
    gap,
    speed,
    direction,
    maxBlur,
    blurEnd,
    pauseOnHover,
    easingResponsiveness,
    minScale,
    maxScale,
  });
  configRef.current = {
    gap,
    speed,
    direction,
    maxBlur,
    blurEnd,
    pauseOnHover,
    easingResponsiveness,
    minScale,
    maxScale,
  };

  const [containerWidth, setContainerWidth] = useState(0);
  const [sprites, setSprites] = useState<LogoSprite[]>([]);

  const baseHeight = itemHeight / maxScale;
  const blurPad = Math.ceil(maxBlur) * 3;
  const canvasHeight = itemHeight + blurPad * 2;

  const safeItems = useMemo(
    () => (items.length > 0 ? items : ["Ozyne Solutions"]),
    [items],
  );

  // Measure container width dynamically
  useEffect(() => {
    const el = containerRef.current;
    if (!el) return;
    const ro = new ResizeObserver(([entry]) => {
      if (entry) setContainerWidth(entry.contentRect.width);
    });
    ro.observe(el);
    return () => ro.disconnect();
  }, []);

  // Build crisp 4x offscreen canvas sprites once document fonts are ready
  useEffect(() => {
    let active = true;
    const renderSprites = () => {
      if (!active) return;
      const rootStyle = getComputedStyle(document.documentElement);
      const displayFont =
        rootStyle.getPropertyValue("--font-bricolage").trim() ||
        `"Bricolage Grotesque", "Plus Jakarta Sans", sans-serif`;
      const built = buildSprites(safeItems, baseHeight, displayFont);
      if (active) setSprites(built);
    };

    renderSprites();
    if (document.fonts && document.fonts.ready) {
      document.fonts.ready.then(renderSprites);
    }

    return () => {
      active = false;
    };
  }, [safeItems, baseHeight]);

  const { renderCount, precalculatedWidths } = useMemo(() => {
    if (sprites.length === 0) {
      return { renderCount: 0, precalculatedWidths: [] as number[] };
    }
    const widths = sprites.map((s) => s.baseWidth || baseHeight * 3);
    const groupWidth = widths.reduce((sum, w) => sum + w + gap, 0);
    const reps = Math.max(2, Math.ceil(VIRTUAL_SPAN / Math.max(groupWidth, 1)));
    return {
      renderCount: reps * sprites.length,
      precalculatedWidths: widths,
    };
  }, [sprites, baseHeight, gap]);

  // 60fps 3D cylindrical projection + progressive depth-of-field blur
  useEffect(() => {
    const canvas = canvasRef.current;
    const container = containerRef.current;
    if (!canvas || !container || containerWidth === 0 || sprites.length === 0 || renderCount === 0) {
      return;
    }

    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)");
    let rafId = 0;
    let lastTime = performance.now();
    let isVisible = false;
    let paintedOnce = false;
    let lastOffset = offsetRef.current;
    let currentSpeed =
      configRef.current.pauseOnHover && isHoverRef.current
        ? 0
        : configRef.current.speed;

    const halfWidth = containerWidth / 2;
    const freq = Math.PI / halfWidth;
    const invFreq = halfWidth / Math.PI;

    const positions = new Float32Array(renderCount);
    let totalSpan = 0;
    let maxItemWidth = 0;
    for (let i = 0; i < renderCount; i++) {
      const idx = i % sprites.length;
      const w = precalculatedWidths[idx] || baseHeight * 3;
      if (w > maxItemWidth) maxItemWidth = w;
      positions[i] = totalSpan;
      totalSpan += w + configRef.current.gap;
    }
    const startShift = -maxItemWidth * 2;

    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    canvas.width = Math.max(1, Math.floor(containerWidth * dpr));
    canvas.height = Math.max(1, Math.floor(canvasHeight * dpr));
    ctx.scale(dpr, dpr);
    ctx.imageSmoothingEnabled = true;
    ctx.imageSmoothingQuality = "high";

    const drawFrame = (now: number) => {
      if (!isVisible && !reducedMotion.matches) return;

      const cfg = configRef.current;
      const scaleAmp = (cfg.maxScale - cfg.minScale) / 2;
      const scaleMid = cfg.minScale + scaleAmp;
      const scaleSpan = Math.max(0.01, cfg.maxScale - cfg.minScale);
      const blurLimit = halfWidth * (cfg.blurEnd / 100);
      const dirSign = cfg.direction === "right" ? -1 : 1;

      const dtMs = now - lastTime;
      lastTime = now;
      const dt = Math.min(dtMs / 1000, 0.05);

      if (!reducedMotion.matches) {
        const targetSpeed =
          (cfg.pauseOnHover && isHoverRef.current) || isDraggingRef.current
            ? 0
            : cfg.speed;
        currentSpeed +=
          (targetSpeed - currentSpeed) * cfg.easingResponsiveness * dt;
        offsetRef.current += currentSpeed * dt * dirSign;
      }

      const moved = Math.abs(offsetRef.current - lastOffset) > 0.001;
      if (
        Math.abs(currentSpeed) < 0.01 &&
        !moved &&
        paintedOnce &&
        !reducedMotion.matches
      ) {
        rafId = requestAnimationFrame(drawFrame);
        return;
      }

      paintedOnce = true;
      lastOffset = offsetRef.current;
      const scroll = offsetRef.current;

      ctx.clearRect(0, 0, containerWidth, canvasHeight);

      for (let i = 0; i < renderCount; i++) {
        const idx = i % sprites.length;
        const sprite = sprites[idx];
        const w = precalculatedWidths[idx] || sprite.baseWidth;

        let localX = (positions[i] - scroll - startShift) % totalSpan;
        if (localX < 0) localX += totalSpan;

        const centerOffset = localX + startShift + w / 2 - halfWidth;
        const { warpedX, finalScale } = warp3D(
          centerOffset,
          halfWidth,
          scaleMid,
          scaleAmp,
          freq,
          invFreq,
          cfg.minScale,
        );

        const drawX = halfWidth + warpedX - w / 2;
        const distFromCenter = Math.abs(centerOffset);

        let blur = 0;
        if (cfg.maxBlur > 0) {
          if (blurLimit <= 0 || distFromCenter >= blurLimit) {
            blur = cfg.maxBlur;
          } else {
            const norm = distFromCenter / blurLimit;
            blur = norm * norm * (3 - 2 * norm) * cfg.maxBlur;
          }
        }

        const alpha =
          0.42 + 0.58 * Math.max(0, Math.min(1, (finalScale - cfg.minScale) / scaleSpan));

        const drawCenterX = drawX + w / 2;
        const drawCenterY = canvasHeight / 2;

        ctx.save();
        ctx.translate(drawCenterX, drawCenterY);
        ctx.scale(finalScale, finalScale);
        ctx.rotate(0.001);
        ctx.globalAlpha = alpha;

        const compensatedBlur = blur / finalScale;
        ctx.filter =
          compensatedBlur > 0.12 ? `blur(${compensatedBlur.toFixed(2)}px)` : "none";

        ctx.drawImage(sprite.canvas, -w / 2, -baseHeight / 2, w, baseHeight);
        ctx.restore();
      }

      if (!reducedMotion.matches) {
        rafId = requestAnimationFrame(drawFrame);
      }
    };

    if (reducedMotion.matches) {
      isVisible = true;
      drawFrame(performance.now());
      return;
    }

    const io = new IntersectionObserver(([entry]) => {
      if (entry.isIntersecting) {
        isVisible = true;
        lastTime = performance.now();
        if (!rafId) rafId = requestAnimationFrame(drawFrame);
      } else {
        isVisible = false;
        if (rafId) {
          cancelAnimationFrame(rafId);
          rafId = 0;
        }
      }
    });
    io.observe(container);

    return () => {
      io.disconnect();
      if (rafId) cancelAnimationFrame(rafId);
    };
  }, [containerWidth, sprites, renderCount, precalculatedWidths, baseHeight, canvasHeight]);

  const handlePointerDown = (e: React.PointerEvent<HTMLDivElement>) => {
    if (!enableDrag || sprites.length === 0) return;
    isDraggingRef.current = true;
    lastDragXRef.current = e.clientX;
    e.currentTarget.setPointerCapture(e.pointerId);
    if (containerRef.current) containerRef.current.style.cursor = "grabbing";
  };

  const handlePointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    if (!enableDrag || !isDraggingRef.current) return;
    const dx = e.clientX - lastDragXRef.current;
    lastDragXRef.current = e.clientX;
    offsetRef.current -= dx;
  };

  const handlePointerUp = (e: React.PointerEvent<HTMLDivElement>) => {
    if (!enableDrag) return;
    isDraggingRef.current = false;
    if (e.currentTarget.hasPointerCapture(e.pointerId)) {
      e.currentTarget.releasePointerCapture(e.pointerId);
    }
    if (containerRef.current) containerRef.current.style.cursor = "grab";
  };

  return (
    <div
      ref={containerRef}
      onPointerEnter={() => {
        isHoverRef.current = true;
      }}
      onPointerLeave={() => {
        isHoverRef.current = false;
      }}
      onPointerDown={handlePointerDown}
      onPointerMove={handlePointerMove}
      onPointerUp={handlePointerUp}
      onPointerCancel={handlePointerUp}
      aria-label={safeItems.join(", ")}
      className={className}
      style={{
        width: "100%",
        height: itemHeight,
        position: "relative",
        overflow: "visible",
        cursor: enableDrag ? "grab" : "default",
        touchAction: enableDrag ? "pan-y" : "auto",
        userSelect: "none",
        WebkitUserSelect: "none",
      }}
    >
      <canvas
        ref={canvasRef}
        style={{
          width: "100%",
          height: canvasHeight,
          position: "absolute",
          top: -blurPad,
          left: 0,
          pointerEvents: "none",
          display: "block",
          WebkitMaskImage:
            "linear-gradient(to right, transparent 0%, black 14%, black 86%, transparent 100%)",
          maskImage:
            "linear-gradient(to right, transparent 0%, black 14%, black 86%, transparent 100%)",
        }}
      />
    </div>
  );
}
