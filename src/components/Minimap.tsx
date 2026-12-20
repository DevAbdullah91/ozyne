"use client";

import { useEffect, useRef } from "react";

export function Minimap() {
  const ref = useRef<HTMLCanvasElement>(null);
  useEffect(() => {
    const canvas = ref.current!;
    const ctx = canvas.getContext("2d")!;
    const sections = document.querySelectorAll<HTMLElement>(
      "[data-page-builder-section],footer",
    );
    const editor = document.getElementById("studio")!;
    const links = document.querySelectorAll<HTMLAnchorElement>(
      'header a[href^="#"]',
    );
    let raf = 0;
    function draw() {
      raf = 0;
      const w = canvas.width,
        h = canvas.height;
      ctx.fillStyle = "#0f4c3d90";
      ctx.clearRect(0, 0, w, h);
      ctx.fillRect(0, 0, w, h);
      let active = "";
      sections.forEach((el) => {
        const rect = el.getBoundingClientRect();
        const hero = el.classList.contains("dive-track");
        if (
          rect.bottom <= 0 ||
          rect.top >= innerHeight ||
          (el.id === "estimate" && innerWidth >= 1024 && scrollY < innerHeight)
        )
          return;
        if (rect.top < innerHeight * 0.5 && rect.bottom > innerHeight * 0.5)
          active = el.id;
        const items = el.querySelectorAll(
          "h1,h2,h3,p,li,article,pre,canvas,.ascii-art,.tunnel,.digits,.ticket,button,.receipt",
        );
        ctx.fillStyle = "#84ffce80";
        for (const item of items) {
          const b = item.getBoundingClientRect();
          if (b.bottom < 0 || b.top >= innerHeight || !b.width) continue;
          const x = (b.x * w) / innerWidth,
            y = (b.y * h) / innerHeight;
          const width = (b.width * w) / innerWidth,
            height = (b.height * h) / innerHeight;
          if (hero && item.classList.contains("tunnel")) {
            ctx.fillStyle = "#04c89666";
            ctx.fillRect(w / 2, y, w / 2, height);
          } else if (item.tagName === "P" || item.tagName === "PRE") {
            for (let i = 0; i < height; i += 3)
              ctx.fillRect(x, y + i, width * (i % 5 === 1 ? 0.7 : 1), 1);
          } else ctx.fillRect(x, y, width, Math.max(1, height));
        }
      });
      const editorBox = editor.getBoundingClientRect();
      document.body.toggleAttribute(
        "data-editor",
        editorBox.top < innerHeight * 0.08 &&
          editorBox.bottom > innerHeight * 0.92,
      );
      links.forEach((link) => {
        if (active && link.hash === "#" + active) {
          if (!link.hasAttribute("aria-current"))
            link.setAttribute("aria-current", "location");
        } else link.removeAttribute("aria-current");
      });
    }
    function schedule() {
      if (!raf) raf = requestAnimationFrame(draw);
    }
    const observe = new ResizeObserver(schedule);
    sections.forEach((el) => observe.observe(el));
    window.addEventListener("scroll", schedule, { passive: true });
    window.addEventListener("resize", schedule);
    return () => {
      observe.disconnect();
      cancelAnimationFrame(raf);
      window.removeEventListener("scroll", schedule);
      window.removeEventListener("resize", schedule);
      document.body.removeAttribute("data-editor");
    };
  }, []);
  return (
    <div
      aria-hidden
      data-site-chrome
      className="fixed pointer-events-none top-8 right-8 z-30 aspect-video h-44 lg:top-16 lg:right-16 lg:h-54 overflow-hidden rounded-2"
    >
      <canvas ref={ref} width={192} height={108} className="size-full" />
      <div className="animate-minimap-scan absolute inset-0 border-b border-accent bg-linear-to-t from-accent/30 to-transparent" />
    </div>
  );
}
