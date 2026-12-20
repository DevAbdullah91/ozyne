"use client";

import React, { useEffect, useState } from "react";

import { services, projects } from "../studio";
function directory(edition: "services" | "work") {
  const items =
    edition === "services"
      ? services.map((s) => ({
          path: s.slug + ".md",
          name: s.slug + ".md",
          folder: "",
          code: [
            "# " + s.title,
            "",
            s.body,
            "",
            "## More information",
            "https://ozynesolutions.com/services/" + s.slug,
            "",
            "## Talk to the team",
            "contact@ozynesolutions.com",
          ].join("\n"),
        }))
      : projects.map((p) => ({
          path: p.title.split(" ")[0] + ".md",
          name: p.title.split(" ")[0] + ".md",
          folder: "",
          code: [
            "# " + p.title,
            "",
            p.client + " / " + p.location,
            p.year + " / " + p.category,
            "",
            p.body,
            "",
            "## Technology",
            p.stack,
            "",
            "## Outcome",
            p.result,
          ].join("\n"),
        }));
  return [
    {
      path: "README.md",
      name: "README.md",
      folder: "",
      code: [
        "# Ozyne Solutions / " +
          (edition === "services" ? "Services" : "Portfolio"),
        "",
        "Karachi, Pakistan  ·  US  /  UK  /  UAE",
        "",
        "Open a file to read the brief or use Ctrl K to search.",
        "",
        ...items.map((i) => "- " + i.name),
        "",
        "contact@ozynesolutions.com",
      ].join("\n"),
    },
    ...items,
  ];
}
export function IdeSection() {
  const [edition, setEdition] = useState<"services" | "work">("services");
  const files = directory(edition);
  const [terminal, setTerminal] = useState(true);
  const [output, setOutput] = useState(
    "Try ls, tree, cat README.md or contact",
  );
  const [activePath, setActivePath] = useState(files[0].path);
  const [sidebarOpen, setSidebarOpen] = useState(true);
  const [paletteOpen, setPaletteOpen] = useState(false);
  const [query, setQuery] = useState("");

  const activeFile = files.find((f) => f.path === activePath) || files[0];
  const lines = activeFile.code.split("\n");

  useEffect(() => {
    const shell = document.getElementById("studio")!;
    const resize = () => {
      const y = -shell.getBoundingClientRect().top;
      const amount = Math.min(
        1,
        Math.max(
          0,
          Math.min(y, shell.offsetHeight - innerHeight - y) /
            (innerHeight * 0.25),
        ),
      );
      shell.style.setProperty(
        "--inset",
        (1 - amount) * Math.min(80, innerWidth * 0.06) + "px",
      );
    };
    resize();
    window.addEventListener("scroll", resize, { passive: true });
    window.addEventListener("resize", resize);
    const onKeyDown = (e: KeyboardEvent) => {
      if (
        !document.querySelector("#studio")?.matches(":focus-within") &&
        !document.body.hasAttribute("data-editor")
      )
        return;
      if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === "k") {
        e.preventDefault();
        setPaletteOpen((v) => !v);
      } else if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === "j") {
        e.preventDefault();
        setTerminal((v) => !v);
      } else if (e.key === "Escape") {
        setPaletteOpen(false);
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => {
      window.removeEventListener("keydown", onKeyDown);
      window.removeEventListener("scroll", resize);
      window.removeEventListener("resize", resize);
    };
  }, []);

  const handleEditionSwitch = (nextEd: "services" | "work") => {
    setEdition(nextEd);
    setActivePath("README.md");
  };

  return (
    <div
      id="studio"
      data-page-builder-section="ideSection"
      className="bg-off-white px-16 py-72 text-black lg:px-80 lg:py-120"
    >
      <div className="editor" data-terminal={terminal}>
        {/* Top Controls */}
        <div className="flex flex-col gap-16 sm:flex-row sm:items-center sm:justify-between">
          <div className="flex items-center gap-8 rounded-8 bg-black/5 p-4 w-fit font-mono text-caption-10 uppercase">
            <button
              type="button"
              onClick={() => handleEditionSwitch("services")}
              className={`rounded-4 px-12 py-6 transition-colors cursor-pointer ${
                edition === "services"
                  ? "bg-black text-white"
                  : "text-dark-grey hover:text-black"
              }`}
            >
              Services
            </button>
            <button
              type="button"
              onClick={() => handleEditionSwitch("work")}
              className={`rounded-4 px-12 py-6 transition-colors cursor-pointer ${
                edition === "work"
                  ? "bg-black text-white"
                  : "text-dark-grey hover:text-black"
              }`}
            >
              Projects
            </button>
          </div>

          <h2 className="text-body-20 font-medium text-black">Ozyne studio</h2>

          <div className="hidden sm:flex items-center gap-12 font-mono text-caption-10 text-dark-grey">
            <button
              type="button"
              onClick={() => setTerminal((v) => !v)}
              className="flex items-center gap-4 rounded-4 border border-black/15 px-8 py-4 hover:border-black/40 cursor-pointer"
            >
              <kbd className="font-mono">Ctrl</kbd>
              <kbd className="font-mono">J</kbd>
            </button>
            <button
              type="button"
              onClick={() => setPaletteOpen(true)}
              className="flex items-center gap-4 rounded-4 border border-black/15 px-8 py-4 hover:border-black/40 cursor-pointer"
            >
              <kbd className="font-mono">Ctrl</kbd>
              <kbd className="font-mono">K</kbd>
            </button>
          </div>
        </div>

        {/* IDE Window */}
        <div
          className="rounded-8 bg-black-deep p-6 lg:p-8 shadow-2xl"
          style={{
            backgroundImage:
              "repeating-conic-gradient(rgba(255,255,255,0.22) 0% 25%, transparent 0% 50%)",
            backgroundSize: "4px 4px",
          }}
        >
          <div className="rounded-4 overflow-hidden bg-[#141414] text-white ring-1 ring-white/10">
            {/* Title Bar */}
            <div className="flex h-40 items-center justify-between border-b border-white/10 px-16 font-mono text-caption-10 text-white/60">
              <div className="flex items-center gap-8">
                <button
                  className="cursor-pointer"
                  aria-label="Toggle files"
                  onClick={() => setSidebarOpen(!sidebarOpen)}
                >
                  ☰
                </button>
                <span className="size-8 rounded-full bg-white/20" />
                <span className="size-8 rounded-full bg-white/20" />
                <span className="ml-8 text-white/80">
                  ozyne-
                  {edition === "services" ? "services" : "work"}
                </span>
              </div>
              <span className="text-white/40">{activeFile.path}</span>
            </div>

            {/* Body */}
            <div className="editor-body grid grid-cols-1 lg:grid-cols-12">
              {sidebarOpen && (
                <aside className="lg:col-span-3 border-b lg:border-b-0 lg:border-r border-white/10 bg-[#111111] p-12 font-mono text-caption-10">
                  <div className="mb-12 flex items-center justify-between px-8 text-white/40 uppercase">
                    <span>Files</span>
                    <span>{files.length}</span>
                  </div>
                  <ul className="flex flex-col gap-2">
                    {files.map((f) => {
                      const isActive = f.path === activeFile.path;
                      return (
                        <li key={f.path}>
                          <button
                            type="button"
                            onClick={() => setActivePath(f.path)}
                            className={`w-full text-left rounded-4 px-8 py-6 transition-colors truncate cursor-pointer ${
                              isActive
                                ? "bg-white/10 text-white"
                                : "text-white/55 hover:bg-white/5 hover:text-white/90"
                            }`}
                          >
                            {f.folder ? (
                              <span className="text-white/35">{f.folder}/</span>
                            ) : null}
                            {f.name}
                          </button>
                        </li>
                      );
                    })}
                  </ul>
                </aside>
              )}

              {/* Code Viewer */}
              <div
                className={`${
                  sidebarOpen ? "lg:col-span-9" : "lg:col-span-12"
                } overflow-auto bg-[#141414] p-16 font-mono text-caption-10 leading-relaxed`}
              >
                <pre className="m-0">
                  <code>
                    {lines.map((line, idx) => (
                      <div
                        key={idx}
                        className="flex gap-16 hover:bg-white/[0.03] px-4"
                      >
                        <span className="w-28 shrink-0 select-none text-right text-white/25 tabular-nums">
                          {idx + 1}
                        </span>
                        <span className="whitespace-pre-wrap break-words text-ghost-grey">
                          {line.startsWith("https://") ? (
                            <a className="text-accent underline" href={line}>
                              {line}
                            </a>
                          ) : (
                            line || " "
                          )}
                        </span>
                      </div>
                    ))}
                  </code>
                </pre>
              </div>
            </div>
            {terminal && (
              <form
                className="terminal"
                onSubmit={(e) => {
                  e.preventDefault();
                  const input = e.currentTarget.elements.namedItem(
                    "command",
                  ) as HTMLInputElement;
                  const cmd = input.value.trim();
                  const file = files.find((f) => cmd === "cat " + f.path);
                  if (file) setActivePath(file.path);
                  if (cmd === "contact") location.hash = "contact";
                  setOutput(
                    file
                      ? "Opened " + file.path
                      : ["ls", "tree"].includes(cmd)
                        ? files.map((f) => f.path).join("   ")
                        : cmd === "clear"
                          ? ""
                          : "Try ls, tree, cat README.md or contact",
                  );
                  input.value = "";
                }}
              >
                <button type="button" onClick={() => setTerminal(false)}>
                  TERMINAL ×
                </button>
                <p>
                  ~/ozyne-{edition} &gt; <a href="#contact">contact</a> · Free
                  strategy call
                </p>
                <output>{output}</output>
                <label>
                  {" "}
                  &gt;{" "}
                  <input
                    name="command"
                    aria-label="Terminal command"
                    autoComplete="off"
                  />
                </label>
              </form>
            )}
            <button className="status" onClick={() => setTerminal(!terminal)}>
              ⑂ MAIN · {activeFile.path} / Toggle terminal
            </button>
          </div>
        </div>
      </div>

      {/* Ctrl+K Quick Open Modal */}
      {paletteOpen && (
        <div
          className="fixed inset-0 z-50 flex items-start justify-center bg-black-deep/70 pt-120 px-16 backdrop-blur-xs"
          onClick={() => setPaletteOpen(false)}
        >
          <div
            className="w-full max-w-520 rounded-8 border border-white/15 bg-[#161616] p-12 text-white shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <input
              type="text"
              autoFocus
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Search studio files..."
              className="w-full rounded-4 border border-white/15 bg-black px-12 py-10 font-mono text-caption-10 text-white placeholder:text-white/40 focus:border-accent focus:outline-none"
            />
            <ul className="mt-8 flex max-h-280 flex-col gap-2 overflow-y-auto font-mono text-caption-10">
              {files
                .filter((f) =>
                  f.path.toLowerCase().includes(query.toLowerCase()),
                )
                .map((f) => (
                  <li key={f.path}>
                    <button
                      type="button"
                      onClick={() => {
                        setActivePath(f.path);
                        setPaletteOpen(false);
                        setQuery("");
                      }}
                      className="w-full text-left rounded-4 px-10 py-8 text-white/80 hover:bg-white/10 hover:text-white cursor-pointer"
                    >
                      {f.path}
                    </button>
                  </li>
                ))}
            </ul>
          </div>
        </div>
      )}
    </div>
  );
}
