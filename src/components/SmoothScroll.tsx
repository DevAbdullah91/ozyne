"use client";

import { useEffect } from "react";

// Leave wheel input inside scrollable panels to the browser.
function canScrollInside(target: EventTarget | null, delta: number) {
  let node = target instanceof Element ? target : null;
  while (node && node !== document.body && node !== document.documentElement) {
    const max = node.scrollHeight - node.clientHeight;
    if (
      max > 0 &&
      (delta < 0 ? node.scrollTop > 0 : node.scrollTop < max - 1)
    ) {
      if (/^(auto|scroll)$/.test(getComputedStyle(node).overflowY)) return true;
    }
    node = node.parentElement;
  }
  return false;
}

export function SmoothScroll() {
  useEffect(() => {
    const reduced = matchMedia("(prefers-reduced-motion: reduce)");
    let frame = 0;
    let position = 0;
    let target = 0;
    let lastTime = 0;

    function stop() {
      cancelAnimationFrame(frame);
      frame = 0;
    }

    function advance(now: number) {
      const dt = Math.min(40, Math.max(0, now - lastTime));
      lastTime = now;
      const remaining = target - position;
      const done = Math.abs(remaining) < 0.75;
      // Time-based easing keeps the same feel across refresh rates.
      position = done
        ? target
        : position + remaining * (1 - Math.exp(-dt / 105));
      window.scrollTo({ top: position, behavior: "instant" });
      frame = done ? 0 : requestAnimationFrame(advance);
    }

    function wheel(event: WheelEvent) {
      if (
        reduced.matches ||
        !event.cancelable ||
        event.defaultPrevented ||
        event.ctrlKey ||
        event.metaKey ||
        event.shiftKey ||
        Math.abs(event.deltaX) >= Math.abs(event.deltaY) ||
        document.querySelector("dialog[open]") ||
        canScrollInside(event.target, event.deltaY)
      ) {
        stop();
        return;
      }

      const unit =
        event.deltaMode === 1 ? 16 : event.deltaMode === 2 ? innerHeight : 1;
      const delta = event.deltaY * unit * 0.65;
      const max = Math.max(
        0,
        document.documentElement.scrollHeight - innerHeight,
      );
      if (!frame) {
        position = target = window.scrollY;
        lastTime = performance.now();
      }
      // Drop leftover momentum immediately when the user turns back.
      if ((target - position) * delta < 0) target = position;
      const limit = innerHeight * 0.8;
      const next = Math.max(
        position - limit,
        Math.min(position + limit, target + delta),
      );
      target = Math.max(0, Math.min(max, next));
      event.preventDefault();
      if (!frame) frame = requestAnimationFrame(advance);
    }

    window.addEventListener("wheel", wheel, { passive: false });
    window.addEventListener("pointerdown", stop, true);
    window.addEventListener("keydown", stop, true);
    window.addEventListener("popstate", stop);
    reduced.addEventListener("change", stop);
    return () => {
      stop();
      window.removeEventListener("wheel", wheel);
      window.removeEventListener("pointerdown", stop, true);
      window.removeEventListener("keydown", stop, true);
      window.removeEventListener("popstate", stop);
      reduced.removeEventListener("change", stop);
    };
  }, []);

  return null;
}
