"use client";
import { useRef, useState } from "react";
import { projects } from "../studio";
import { DitheredImage } from "../ui/DitheredImage";


export function ShowcaseSection() {
  const [slide, setSlide] = useState(0);
  const [active, setActive] = useState(projects[0]);
  const panel = useRef<HTMLDialogElement>(null);
  const prev = () =>
    setSlide((i) => (i + projects.length - 1) % projects.length);
  const next = () => setSlide((i) => (i + 1) % projects.length);
  return (
    <div
      id="portfolio"
      data-page-builder-section="showcaseSection"
      className="seam-room relative isolate overflow-x-clip bg-black px-16 py-72 text-white lg:px-80 lg:py-120"
    >
      <div className="mx-auto max-w-1440 flex flex-col gap-64 lg:gap-96">
        <div className="flex flex-col gap-24 max-w-760">
          <h2 className="text-headline-10 font-medium">
            Selected <span className="brand-gradient">projects.</span>
          </h2>
          <p className="text-body-20 text-ghost-grey max-w-600">
            Explore six projects, from cross-border payments to freight
            dispatch. Open a brief for the client, technology and results.
          </p>
        </div>
        <div className="grid grid-cols-1 gap-x-24 gap-y-64 md:grid-cols-2">
          {projects.map((project, i) => (
            <button
              type="button"
              key={project.title}
              onClick={() => {
                setActive(project);
                setSlide(i);
                panel.current?.showModal();
              }}
              className="group flex flex-col gap-12 text-left cursor-pointer"
            >
              <div className="relative aspect-video w-full overflow-hidden rounded-4 border border-white/10">
                <DitheredImage
                  src={project.img}
                  alt={project.title + " illustration"}
                  className="size-full"
                />
                <span className="absolute top-12 right-12 rounded-4 bg-black/85 px-8 py-4 font-mono text-caption-10 uppercase text-accent">
                  {project.year} / {project.category}
                </span>
              </div>
              <h3>{project.title} ↗</h3>
            </button>
          ))}
        </div>
        <dialog
          className="project-panel" aria-label={active.title}
          ref={panel}
          onClick={(e) => {
            if (e.target === panel.current) panel.current.close();
          }}
        >
          <div className="p-24 lg:p-48">
            <button
              aria-label="Close project"
              className="float-right text-headline-10 cursor-pointer"
              onClick={() => panel.current?.close()}
            >
              ×
            </button>
            <p className="font-mono text-accent uppercase mb-24">
              {active.category} / {active.year}
            </p>
            <h2 className="text-headline-10 mb-16">{active.title}</h2>
            <p className="text-ghost-grey">
              {active.client} · {active.location}
            </p>
            <p className="text-body-30 my-32">{active.body}</p>
            <p className="text-accent text-body-20">{active.result}</p>
            <p className="font-mono text-caption-20 mt-16 mb-32">
              {active.stack}
            </p>
            <a
              href="#contact"
              className="underline"
              onClick={() => panel.current?.close()}
            >
              Discuss a similar project ↗
            </a>
          </div>
        </dialog>
        <div className="border-t border-white/15 pt-48 flex flex-col gap-32">
          <div className="overflow-hidden">
            <div
              className="flex transition-transform duration-500 ease-out"
              style={{ transform: "translateX(-" + slide * 100 + "%)" }}
            >
              {projects.map((p) => (
                <div
                  key={p.title}
                  className="w-full shrink-0 flex flex-col gap-24 pr-16"
                >
                  <p className="text-headline-10 text-accent">{p.result}</p>
                  <p className="font-mono text-caption-20 uppercase">
                    {p.client} / {p.location}
                  </p>
                </div>
              ))}
            </div>
          </div>
          {/* Carousel Controls */}
          <div className="flex items-center justify-between font-mono text-caption-10 uppercase text-white/60">
            <div className="flex items-center gap-12">
              <button
                type="button"
                onClick={prev}
                aria-label="Previous project result"
                className="rounded-4 border border-white/15 px-10 py-6 text-white hover:bg-white/10 cursor-pointer"
              >
                [&lt;]
              </button>
              <span className="tabular-nums text-white">
                0{slide + 1} / 0{projects.length}
              </span>
              <button
                type="button"
                onClick={next}
                aria-label="Next project result"
                className="rounded-4 border border-white/15 px-10 py-6 text-white hover:bg-white/10 cursor-pointer"
              >
                [&gt;]
              </button>
            </div>
            <div className="flex items-center gap-8">
              {projects.map((_, idx) => (
                <button
                  key={idx}
                  type="button"
                  aria-label={`Slide ${idx + 1} of ${projects.length}`}
                  onClick={() => setSlide(idx)}
                  className={`size-8 rounded-full transition-opacity cursor-pointer ${
                    idx === slide
                      ? "bg-white opacity-100"
                      : "bg-white opacity-30 hover:opacity-60"
                  }`}
                />
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
