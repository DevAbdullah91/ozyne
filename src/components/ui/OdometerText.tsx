"use client";

import React from "react";

const SCRAMBLE_CHARS = "ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789";

function getGlyphStack(char: string, index: number): string[] {
  if (char === " ") return [];
  // Deterministic 4 intermediate glyphs + original char at start and end
  const seed = char.charCodeAt(0) + index * 17;
  const g1 = SCRAMBLE_CHARS[(seed * 3 + 5) % SCRAMBLE_CHARS.length];
  const g2 = SCRAMBLE_CHARS[(seed * 7 + 11) % SCRAMBLE_CHARS.length];
  const g3 = SCRAMBLE_CHARS[(seed * 13 + 19) % SCRAMBLE_CHARS.length];
  const g4 = SCRAMBLE_CHARS[(seed * 23 + 29) % SCRAMBLE_CHARS.length];
  return [char, g1, g2, g3, g4, char];
}

export function OdometerText({
  text,
  className = "",
}: {
  text: string;
  className?: string;
}) {
  return (
    <>
      <span className="sr-only">{text}</span>
      <span aria-hidden="true" className={`flex items-center ${className}`}>
        {Array.from(text).map((char, idx) => {
          if (char === " ") {
            return (
              <span
                key={idx}
                aria-hidden="true"
                className="inline-block"
                style={{ height: "1em", lineHeight: "1em" }}
              >
                &nbsp;
              </span>
            );
          }
          const stack = getGlyphStack(char, idx);
          return (
            <span
              key={idx}
              aria-hidden="true"
              className="relative inline-block overflow-hidden align-baseline"
              style={{ height: "1em", lineHeight: "1em" }}
            >
              <span className="invisible">{char}</span>
              <span
                className="absolute inset-x-0 top-0 flex flex-col motion-safe:transition-transform"
                style={{
                  transform: "translateY(calc(var(--odometer-progress, 0) * -5em))",
                  transitionDuration: "520ms",
                  transitionDelay: `calc(var(--odometer-progress, 0) * ${idx * 28}ms)`,
                  transitionTimingFunction: "cubic-bezier(0.23, 1, 0.32, 1)",
                }}
              >
                {stack.map((glyph, gIdx) => (
                  <span
                    key={gIdx}
                    data-odometer-glyph={glyph}
                    className="block"
                    style={{ height: "1em", lineHeight: "1em" }}
                  />
                ))}
              </span>
            </span>
          );
        })}
      </span>
    </>
  );
}
