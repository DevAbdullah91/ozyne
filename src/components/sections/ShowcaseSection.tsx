"use client";
import { useRef, useState } from "react";
import { projects } from "../studio";
import { DitheredImage } from "../ui/DitheredImage";

export function ShowcaseSection() {
  const [active, setActive] = useState(projects[0]);
  const panel = useRef<HTMLDialogElement>(null);

  return (
    <div
      id="portfolio"
      data-page-builder-section="showcaseSection"
      className="seam-room relative isolate overflow-x-clip bg-off-white px-16 py-72 text-ink lg:px-80 lg:py-112"
    >
      <div className="mx-auto max-w-1440 flex flex-col gap-64 lg:gap-88">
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
          {projects.map((project) => (
            <button
              type="button"
              key={project.title}
              onClick={() => {
                setActive(project);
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
                <span className="absolute top-12 right-12 rounded-6 bg-[#06130f]/90 border border-[#eab34b]/35 px-12 py-6 font-sans text-[13.5px] font-semibold text-accent backdrop-blur-xs">
                  {project.year} · {project.category}
                </span>
              </div>
              <h3>{project.title}</h3>
            </button>
          ))}
        </div>
        <dialog
          className="project-panel"
          aria-label={active.title}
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
            <p className="font-sans font-semibold text-accent mb-24">
              {active.category} · {active.year}
            </p>
            <h2 className="text-headline-10 mb-16">{active.title}</h2>
            <p className="text-ghost-grey">
              {active.client} · {active.location}
            </p>
            <p className="text-body-30 my-32">{active.body}</p>
            <p className="text-accent text-body-20 font-semibold">
              {active.result}
            </p>
            <p className="font-sans font-medium text-caption-20 mt-16 mb-32 text-ghost-grey">
              {active.stack}
            </p>
            <a
              href="#contact"
              className="underline"
              onClick={() => panel.current?.close()}
            >
              Discuss a similar project
            </a>
          </div>
        </dialog>
      </div>
    </div>
  );
}
