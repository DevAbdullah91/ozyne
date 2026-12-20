"use client";

import { useRef } from "react";
import { OdometerText } from "./ui/OdometerText";

const notes = [
  [
    "Our studio",
    "Ozyne Solutions is an AI, software and design studio based at Kolachi IT Park in Karachi. We work with startups and enterprise teams in Pakistan, the US, the UK and the UAE.",
  ],
  [
    "How we work",
    "You meet directly with the team building your product. We map out the workflow, test a prototype and share working releases in two-week sprints.",
  ],
  [
    "Get in touch",
    "Send a project brief to contact@ozynesolutions.com or reach us on WhatsApp at +92 319 8491566. The first strategy call is free.",
  ],
];

export function FloatingChrome() {
  const panel = useRef<HTMLDialogElement>(null);
  return (
    <>
      <button
        className="learn"
        data-site-chrome
        onClick={() => panel.current?.showModal()}
      >
        <span>
          <OdometerText text="Learn more" />
        </span>
        <span>+</span>
      </button>
      <dialog
        className="notes"
        ref={panel}
        onClick={(e) => {
          if (e.target === panel.current) panel.current.close();
        }}
      >
        <nav>
          {notes.map(([title], i) => (
            <button
              key={title}
              onClick={() =>
                document.getElementById("note" + i)?.scrollIntoView()
              }
            >
              {"00" + (i + 1)} / {title}
            </button>
          ))}
        </nav>
        <div>
          <button
            className="close"
            onClick={() => panel.current?.close()}
            aria-label="Close notes"
          >
            ×
          </button>
          <h2>About / Ozyne Solutions</h2>
          <h3>AI automation & digital engineering</h3>
          {notes.map(([title, copy], i) => (
            <section id={"note" + i} key={title}>
              <h3>
                00{i + 1} / {title}
              </h3>
              <p>{copy}</p>
            </section>
          ))}
          <a href="https://ozynesolutions.com/about/">
            ozynesolutions.com/about ↗
          </a>
        </div>
      </dialog>
    </>
  );
}
