"use client";

import React, { useEffect, useRef, useState } from "react";
import Link from "next/link";

export interface TeamCardItem {
  name: string;
  role: string;
  bio: string;
  image: string;
  href?: string;
}

interface TeamScrollCardsProps {
  id?: string;
  eyebrow?: string;
  heading?: string;
  members: TeamCardItem[];
}

const clamp = (val: number, min: number, max: number) =>
  Math.min(max, Math.max(min, val));

const smoothstep = (t: number) => t * t * (3 - 2 * t);

function cardWindow(index: number, count: number) {
  const span = 1 / (1 + Math.max(0, count - 1) * 0.8);
  const start = index * span * 0.8;
  return { start, end: Math.min(1, start + span) };
}

export function TeamScrollCards({
  id = "about-team",
  eyebrow = "Ozyne Leadership · People behind the systems",
  heading = "Meet the\nbuilders.",
  members,
}: TeamScrollCardsProps) {
  const cards = members.slice(0, 4);
  const count = Math.max(1, cards.length);

  const sectionRef = useRef<HTMLElement>(null);
  const stageRef = useRef<HTMLDivElement>(null);
  const cardRefs = useRef<(HTMLLIElement | null)[]>([]);
  const imgWrapRefs = useRef<(HTMLDivElement | null)[]>([]);
  const innerCardRefs = useRef<(HTMLDivElement | null)[]>([]);

  const progressRef = useRef(0);
  const pointerRef = useRef({ nx: 0, ny: 0, inside: false, hoveredIdx: -1 });
  const currentParallaxRef = useRef({ x: 0, y: 0 });
  const currentTiltRef = useRef(
    cards.map(() => ({ rx: 0, ry: 0, lift: 0 })),
  );

  const [stageMode, setStageMode] = useState<"row" | "deck" | "flow">("row");
  const [cardWidth, setCardWidth] = useState(310);

  const angle = 3;
  const gap = 20;
  const parallaxStrength = 28;

  // Responsive stage calculation matching Framer's CMS Parallax Card Stack thresholds
  useEffect(() => {
    const updateLayout = () => {
      const vw = sectionRef.current?.clientWidth || window.innerWidth;
      const vh = window.innerHeight || 900;
      const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

      if (reduced || vh < 640) {
        setStageMode("flow");
        return;
      }

      if (vw >= 1100) {
        const hPad = clamp(vw * 0.034, 24, 56);
        const availW = (vw - hPad * 2 - gap * (count - 1)) / count;
        const maxByHeight = (vh * 0.62 * 320) / 380;
        const computedW = Math.min(320, availW, maxByHeight);
        if (computedW >= 176) {
          setCardWidth(computedW);
          setStageMode("row");
          return;
        }
      }

      setCardWidth(Math.min(360, vw - 56));
      setStageMode("deck");
    };

    updateLayout();
    const ro = new ResizeObserver(updateLayout);
    if (sectionRef.current) ro.observe(sectionRef.current);
    window.addEventListener("resize", updateLayout, { passive: true });
    return () => {
      ro.disconnect();
      window.removeEventListener("resize", updateLayout);
    };
  }, [count]);

  // Combined 60fps scroll + spring-damped 3D hover tilt & photo parallax loop
  useEffect(() => {
    let rafId = 0;
    let isVisible = true;
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    const applyTransforms = () => {
      const section = sectionRef.current;
      const stage = stageRef.current;
      if (!section || !stage) return;

      // 1. Scroll progress [0, 1]
      if (reduced || stageMode === "flow") {
        progressRef.current = 1;
      } else {
        const rect = section.getBoundingClientRect();
        const scrollable = Math.max(1, section.offsetHeight - stage.offsetHeight);
        progressRef.current = clamp(-rect.top / scrollable, 0, 1);
      }

      const p = progressRef.current;

      // 2. Spring-ease shared pointer parallax (x, y in [-1, 1])
      const targetPx = pointerRef.current.inside ? pointerRef.current.nx : 0;
      const targetPy = pointerRef.current.inside ? pointerRef.current.ny : 0;
      currentParallaxRef.current.x +=
        (targetPx - currentParallaxRef.current.x) * 0.14;
      currentParallaxRef.current.y +=
        (targetPy - currentParallaxRef.current.y) * 0.14;

      const px = currentParallaxRef.current.x * parallaxStrength;
      const py = currentParallaxRef.current.y * parallaxStrength * 0.7;

      // 3. Apply transforms directly to DOM nodes (zero React re-renders during scroll)
      cards.forEach((_, idx) => {
        const li = cardRefs.current[idx];
        const imgWrap = imgWrapRefs.current[idx];
        const inner = innerCardRefs.current[idx];

        if (li) {
          if (stageMode === "row") {
            const { start, end } = cardWindow(idx, count);
            const localT = smoothstep(
              clamp((p - start) / Math.max(0.001, end - start), 0, 1),
            );
            const ySvh = (1 - localT) * 92;
            const rot = idx % 2 === 0 ? -angle : angle;
            li.style.transform = `translate3d(0, ${ySvh.toFixed(2)}svh, 0) rotate(${rot}deg)`;
            li.style.opacity = "1";
            li.style.pointerEvents = "auto";
            li.style.zIndex = String(idx + 1);
          } else if (stageMode === "deck") {
            const deckPos = idx + 1.15 - p * (Math.max(0, count - 1) + 1.15);
            const yPct =
              deckPos > 0
                ? Math.min(deckPos, 1) * 155
                : Math.max(deckPos, -3) * 3;
            const sc = 1 - clamp(-deckPos, 0, 3) * 0.035;
            const rot = (idx % 2 === 0 ? 1 : -1) * angle * clamp(deckPos, -1, 1);
            const op = clamp((1 - deckPos) * 4, 0, 1);
            li.style.transform = `translate3d(0, ${yPct.toFixed(2)}%, 0) rotate(${rot.toFixed(2)}deg) scale(${sc.toFixed(4)})`;
            li.style.opacity = op.toFixed(3);
            li.style.zIndex = String(idx + 1);
            li.style.pointerEvents =
              deckPos <= 0.02 && deckPos > -0.98 ? "auto" : "none";
          } else {
            li.style.transform = `rotate(${idx % 2 === 0 ? -1.5 : 1.5}deg)`;
            li.style.opacity = "1";
            li.style.pointerEvents = "auto";
          }
        }

        if (imgWrap) {
          imgWrap.style.transform = reduced
            ? "none"
            : `translate3d(${px.toFixed(2)}px, ${py.toFixed(2)}px, 0)`;
        }

        if (inner) {
          const isHovered = pointerRef.current.hoveredIdx === idx && !reduced;
          const tState = currentTiltRef.current[idx] || { rx: 0, ry: 0, lift: 0 };
          const goalRx = isHovered ? pointerRef.current.ny * 6 : 0;
          const goalRy = isHovered ? -pointerRef.current.nx * 6 : 0;
          const goalLift = isHovered ? -8 : 0;
          tState.rx += (goalRx - tState.rx) * 0.16;
          tState.ry += (goalRy - tState.ry) * 0.16;
          tState.lift += (goalLift - tState.lift) * 0.16;
          currentTiltRef.current[idx] = tState;

          inner.style.transform = reduced
            ? "none"
            : `perspective(900px) translate3d(0, ${tState.lift.toFixed(2)}px, 0) rotateX(${tState.rx.toFixed(2)}deg) rotateY(${tState.ry.toFixed(2)}deg)`;
        }
      });

      if (isVisible && !reduced) {
        rafId = requestAnimationFrame(applyTransforms);
      }
    };

    const io = new IntersectionObserver(
      ([entry]) => {
        isVisible = entry.isIntersecting;
        if (isVisible && !rafId && !reduced) {
          rafId = requestAnimationFrame(applyTransforms);
        } else if (!isVisible && rafId) {
          cancelAnimationFrame(rafId);
          rafId = 0;
        }
      },
      { rootMargin: "200px 0px" },
    );

    if (sectionRef.current) io.observe(sectionRef.current);
    applyTransforms();

    return () => {
      io.disconnect();
      if (rafId) cancelAnimationFrame(rafId);
    };
  }, [stageMode, count, cards]);

  const handleStagePointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    if (e.pointerType !== "mouse") return;
    const rect = e.currentTarget.getBoundingClientRect();
    if (!rect.width || !rect.height) return;
    pointerRef.current.nx = clamp(
      (2 * (e.clientX - rect.left)) / rect.width - 1,
      -1,
      1,
    );
    pointerRef.current.ny = clamp(
      (2 * (e.clientY - rect.top)) / rect.height - 1,
      -1,
      1,
    );
    pointerRef.current.inside = true;
  };

  const handleStagePointerLeave = () => {
    pointerRef.current.inside = false;
    pointerRef.current.hoveredIdx = -1;
  };

  const isSticky = stageMode === "row" || stageMode === "deck";
  const rowWidth =
    stageMode === "row"
      ? cardWidth * count + gap * (count - 1)
      : cardWidth;

  return (
    <section
      id={id}
      ref={sectionRef}
      aria-labelledby="team-scroll-heading"
      className="relative w-full overflow-visible"
      style={{ backgroundColor: "#ffffff", color: "#06130f" }}
    >
      {/* Sticky Stage */}
      <div
        ref={stageRef}
        onPointerMove={handleStagePointerMove}
        onPointerLeave={handleStagePointerLeave}
        className="relative isolate grid place-content-center place-items-center overflow-clip"
        style={{
          position: isSticky ? "sticky" : "relative",
          top: isSticky ? 0 : undefined,
          height: isSticky ? "100svh" : undefined,
          gridTemplateColumns: "minmax(0, 1fr)",
          paddingInline: "clamp(20px, 3.4vw, 56px)",
          paddingBlock: stageMode === "flow" ? "clamp(64px, 7vw, 112px)" : undefined,
          gap: stageMode === "flow" ? "clamp(40px, 5vw, 64px)" : undefined,
        }}
      >
        {/* Background Oversized Heading (visible behind revealed card stack) */}
        <div
          aria-hidden={!isSticky}
          className={
            isSticky
              ? "pointer-events-none absolute inset-0 flex flex-col items-center justify-center px-20 text-center"
              : "flex flex-col items-center justify-center px-20 text-center"
          }
        >
          <span className="mb-16 inline-flex items-center gap-8 rounded-full border border-[#06130f]/12 bg-[#f3ede0] px-14 py-5 font-sans text-[12px] font-semibold tracking-[0.06em] uppercase text-[#06130f]">
            <span className="size-6 rounded-full bg-[#eab34b]" />
            {eyebrow}
          </span>
          <h2
            id="team-scroll-heading"
            className="font-display font-semibold tracking-[-0.035em] text-[#06130f] whitespace-pre-line text-center"
            style={{
              fontSize: "min(176px, max(60px, 13.5vw))",
              lineHeight: 0.88,
            }}
          >
            {heading}
          </h2>
        </div>

        {/* Cards Row / Deck Grid */}
        <ul
          role="list"
          aria-label="Ozyne Leadership Team"
          className="relative z-10 m-0 list-none p-0 grid"
          style={{
            width: "100%",
            maxWidth: rowWidth,
            gridTemplateColumns:
              stageMode === "row"
                ? `repeat(${count}, minmax(0, 1fr))`
                : "minmax(0, 1fr)",
            gap: stageMode === "deck" ? 0 : `${gap}px`,
            maxHeight:
              stageMode === "deck" ? "calc(100svh - 120px)" : undefined,
          }}
        >
          {cards.map((member, idx) => (
            <li
              key={member.name}
              ref={(el) => {
                cardRefs.current[idx] = el;
              }}
              onPointerEnter={() => {
                pointerRef.current.hoveredIdx = idx;
              }}
              onPointerLeave={() => {
                if (pointerRef.current.hoveredIdx === idx) {
                  pointerRef.current.hoveredIdx = -1;
                }
              }}
              className="relative w-full min-w-0 will-change-transform"
              style={{
                aspectRatio: "320 / 380",
                gridArea: stageMode === "deck" ? "1 / 1" : undefined,
              }}
            >
              <Link
                href={member.href || "/contact"}
                aria-label={`${member.name} — ${member.role}. ${member.bio}`}
                className="group relative block size-full rounded-[32px] focus-visible:outline-3 focus-visible:outline-[#087b55] focus-visible:outline-offset-4"
              >
                <div
                  ref={(el) => {
                    innerCardRefs.current[idx] = el;
                  }}
                  className="relative isolate size-full overflow-hidden rounded-[32px] bg-[#031810] shadow-[0_20px_48px_-12px_rgba(6,19,15,0.32)] will-change-transform"
                >
                  {/* Parallax Portrait Container */}
                  <div
                    ref={(el) => {
                      imgWrapRefs.current[idx] = el;
                    }}
                    className="pointer-events-none absolute -inset-[36px] will-change-transform"
                  >
                    <img
                      src={member.image}
                      alt={member.name}
                      draggable={false}
                      className="block size-full select-none object-cover object-top"
                    />
                  </div>

                  {/* Top Scrim for High-Contrast Member Name */}
                  <div
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-x-0 top-0 h-[44%]"
                    style={{
                      background:
                        "linear-gradient(180deg, rgba(3,24,16,0.72) 0%, rgba(3,24,16,0.22) 55%, transparent 100%)",
                    }}
                  />

                  {/* Top Centered Member Name */}
                  <h3
                    className="pointer-events-none absolute inset-x-[6%] top-[10%] m-0 text-center font-display font-semibold leading-[1.02] tracking-[-0.02em] text-white drop-shadow-[0_2px_16px_rgba(3,24,16,0.45)]"
                    style={{
                      fontSize: "clamp(28px, 2.5vw, 40px)",
                    }}
                  >
                    {member.name}
                  </h3>

                  {/* Bottom Emerald Fade */}
                  <div
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-x-0 bottom-0 top-[44%]"
                    style={{
                      background:
                        "linear-gradient(to bottom, transparent 0%, rgba(3,24,16,0.88) 62%, #031810 100%)",
                    }}
                  />

                  {/* Bottom Role Badge + Divider + Concise Bio */}
                  <div className="pointer-events-none absolute inset-x-[8%] bottom-[9%] grid justify-items-center gap-6 text-center text-[#f3f7f5]">
                    <span
                      aria-hidden="true"
                      className="mb-4 h-[1px] w-[min(94px,45%)] opacity-35"
                      style={{
                        background:
                          "linear-gradient(90deg, transparent, currentColor, transparent)",
                      }}
                    />

                    <span className="inline-flex items-center gap-8 font-sans text-[13.5px] font-semibold tracking-[0.02em] text-[#f6d37a]">
                      <span
                        aria-hidden="true"
                        className="size-7 shrink-0 rounded-full bg-[#eab34b]"
                      />
                      <span>{member.role}</span>
                    </span>

                    <p className="m-0 max-w-[26ch] font-sans text-[14.5px] leading-[1.35] text-white/90 text-balance">
                      {member.bio}
                    </p>
                  </div>
                </div>
              </Link>
            </li>
          ))}
        </ul>
      </div>

      {/* Compact Scroll Runway for Sticky Reveal */}
      {isSticky && (
        <div
          aria-hidden="true"
          className="pointer-events-none"
          style={{ height: "90svh" }}
        />
      )}
    </section>
  );
}
