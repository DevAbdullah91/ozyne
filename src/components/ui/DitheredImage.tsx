"use client";

import React, { useEffect, useRef } from "react";

interface DitheredImageProps {
  src: string;
  alt: string;
  width?: number;
  height?: number;
  className?: string;
}

const BAYER_4X4 = [
  [0, 8, 2, 10],
  [12, 4, 14, 6],
  [3, 11, 1, 9],
  [15, 7, 13, 5],
];

export function DitheredImage({
  src,
  alt,
  width = 628,
  height = 353,
  className = "",
}: DitheredImageProps) {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const img = new Image();
    img.crossOrigin = "anonymous";

    img.onload = () => {
      // Downscale slightly for crisp halftone/ordered-dither look
      const w = Math.min(width, 320);
      const h = Math.max(1, Math.round((height / width) * w));
      canvas.width = w;
      canvas.height = h;
      ctx.drawImage(img, 0, 0, w, h);

      const imageData = ctx.getImageData(0, 0, w, h);
      const data = imageData.data;

      for (let y = 0; y < h; y++) {
        for (let x = 0; x < w; x++) {
          const i = (y * w + x) * 4;
          const lum =
            0.299 * data[i] + 0.587 * data[i + 1] + 0.114 * data[i + 2];
          const threshold = ((BAYER_4X4[y % 4][x % 4] + 0.5) / 16) * 255;
          const val = lum > threshold ? 225 : 22;
          data[i] = val;
          data[i + 1] = val;
          data[i + 2] = val;
          data[i + 3] = 255;
        }
      }
      ctx.putImageData(imageData, 0, 0);
    };
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting) return;
        observer.disconnect();
        img.src = src;
      },
      { rootMargin: "800px 0px" },
    );
    observer.observe(canvas);
    return () => {
      observer.disconnect();

      img.onload = null;
    };
  }, [src, width, height]);

  return (
    <div className={`relative overflow-hidden bg-black-dim ${className}`}>
      <img
        src={src}
        alt={alt}
        className="size-full object-cover"
        loading="lazy"
      />
      {width > 100 ? (
        <img
          className="ascii-art pointer-events-none absolute inset-0 size-full object-cover transition-opacity duration-500 ease-out group-hover:opacity-0"
          alt=""
          loading="lazy"
          decoding="async"
          src={src + ".ascii.webp"}
        />
      ) : (
        <canvas
          ref={canvasRef}
          role="img"
          aria-label={alt}
          width={width}
          height={height}
          className="pointer-events-none absolute inset-0 size-full object-cover transition-opacity duration-500 ease-out motion-reduce:transition-none group-hover:opacity-0 group-data-[active=true]:opacity-0"
        />
      )}
    </div>
  );
}
