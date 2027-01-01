"use client";

import React, { useEffect, useMemo, useRef, useState } from "react";

export interface StackTool {
  id: string;
  title: string;
  category:
    | "AI & Agents"
    | "Frontend & Web"
    | "Backend & Data"
    | "Mobile & Design"
    | "Cloud & DevOps"
    | "ERP & Commerce";
  description: string;
  tags: string[];
  url: string;
  featured?: boolean;
  core?: boolean;
  iconBg: string;
  iconFg: string;
  iconKind:
    | "openai"
    | "claude"
    | "gemini"
    | "langgraph"
    | "qdrant"
    | "whatsapp"
    | "nextjs"
    | "react"
    | "typescript"
    | "tailwind"
    | "go"
    | "python"
    | "postgres"
    | "clickhouse"
    | "redis"
    | "expo"
    | "swift"
    | "figma"
    | "aws"
    | "vercel"
    | "cloudflare"
    | "docker"
    | "vault"
    | "stripe";
}

const STACK_TOOLS: StackTool[] = [
  {
    id: "nextjs",
    title: "Next.js 16",
    category: "Frontend & Web",
    description:
      "App Router, Server Components, and Edge caching powering our flagship marketing sites, customer portals, and SaaS dashboards.",
    tags: ["React", "SSR", "SEO"],
    url: "https://nextjs.org",
    featured: true,
    core: true,
    iconBg: "#06130f",
    iconFg: "#ffffff",
    iconKind: "nextjs",
  },
  {
    id: "langgraph",
    title: "LangGraph",
    category: "AI & Agents",
    description:
      "Stateful multi-agent orchestration for OmniFlow dispatches, ticket routing, and human-in-the-loop approval pipelines.",
    tags: ["Agents", "Workflows", "Python"],
    url: "https://langchain-ai.github.io/langgraph/",
    featured: true,
    core: true,
    iconBg: "#0b241d",
    iconFg: "#eab34b",
    iconKind: "langgraph",
  },
  {
    id: "openai",
    title: "OpenAI GPT-4o",
    category: "AI & Agents",
    description:
      "Structured tool-calling, document extraction, and real-time voice/text reasoning embedded across enterprise automations.",
    tags: ["LLM", "Tool Calling", "Vision"],
    url: "https://openai.com",
    featured: true,
    core: true,
    iconBg: "#06130f",
    iconFg: "#ffffff",
    iconKind: "openai",
  },
  {
    id: "gemini",
    title: "Gemini 2.0",
    category: "AI & Agents",
    description:
      "Long-context multimodal understanding and fast structured generation for search indexing and knowledge base synthesis.",
    tags: ["Multimodal", "LLM", "Speed"],
    url: "https://ai.google.dev",
    featured: true,
    core: false,
    iconBg: "#0b241d",
    iconFg: "#f6d37a",
    iconKind: "gemini",
  },
  {
    id: "claude",
    title: "Claude Sonnet",
    category: "AI & Agents",
    description:
      "High-precision code generation, specification audits, and complex multi-step reasoning in our engineering workflows.",
    tags: ["Code", "Reasoning", "Agents"],
    url: "https://anthropic.com",
    featured: true,
    core: true,
    iconBg: "#1a2f27",
    iconFg: "#eab34b",
    iconKind: "claude",
  },
  {
    id: "typescript",
    title: "TypeScript",
    category: "Frontend & Web",
    description:
      "End-to-end strict type safety across frontend UI components, API contracts, and distributed event schemas.",
    tags: ["Frontend", "APIs", "Safety"],
    url: "https://www.typescriptlang.org",
    featured: true,
    core: true,
    iconBg: "#0b241d",
    iconFg: "#ffffff",
    iconKind: "typescript",
  },
  {
    id: "go",
    title: "Go (Golang)",
    category: "Backend & Data",
    description:
      "Low-latency concurrent microservices driving cross-border fintech settlement layers and real-time payment routing.",
    tags: ["Microservices", "FinTech", "Speed"],
    url: "https://go.dev",
    featured: true,
    core: true,
    iconBg: "#06130f",
    iconFg: "#eab34b",
    iconKind: "go",
  },
  {
    id: "postgres",
    title: "PostgreSQL",
    category: "Backend & Data",
    description:
      "Primary ACID transactional store backing Vault ERP ledgers, multi-tenant SaaS workspaces, and relational audit trails.",
    tags: ["SQL", "Ledger", "ACID"],
    url: "https://www.postgresql.org",
    featured: true,
    core: true,
    iconBg: "#0d2b22",
    iconFg: "#ffffff",
    iconKind: "postgres",
  },
  {
    id: "vault-erp",
    title: "Vault ERP Core",
    category: "ERP & Commerce",
    description:
      "Our proprietary unified inventory, multi-branch POS, payroll, and general ledger engine built for high-volume operators.",
    tags: ["Inventory", "Finance", "Proprietary"],
    url: "/services/erp-solutions",
    featured: true,
    core: true,
    iconBg: "#eab34b",
    iconFg: "#06130f",
    iconKind: "vault",
  },
  {
    id: "qdrant",
    title: "Qdrant Vector DB",
    category: "AI & Agents",
    description:
      "High-speed vector similarity retrieval indexing private company SOPs, product catalogs, and policy documents for RAG.",
    tags: ["RAG", "Embeddings", "Search"],
    url: "https://qdrant.tech",
    featured: false,
    core: true,
    iconBg: "#122921",
    iconFg: "#f6d37a",
    iconKind: "qdrant",
  },
  {
    id: "whatsapp-ai",
    title: "WhatsApp Cloud API",
    category: "AI & Agents",
    description:
      "Multilingual conversational commerce and support bots in English, Urdu, and Arabic with instant human escalation.",
    tags: ["Support", "Messaging", "Bots"],
    url: "/services/ai-automation",
    featured: false,
    core: true,
    iconBg: "#087b55",
    iconFg: "#ffffff",
    iconKind: "whatsapp",
  },
  {
    id: "react",
    title: "React 19",
    category: "Frontend & Web",
    description:
      "Composable interactive interfaces, canvas animations, and high-frame-rate client state powering every Ozyne web build.",
    tags: ["UI", "Interactive", "SPA"],
    url: "https://react.dev",
    featured: false,
    core: true,
    iconBg: "#06130f",
    iconFg: "#f6d37a",
    iconKind: "react",
  },
  {
    id: "tailwind",
    title: "Tailwind CSS v4",
    category: "Frontend & Web",
    description:
      "Design-token styling engine keeping typography, spacing rhythm, and multi-brand theming consistent across all products.",
    tags: ["Design System", "CSS", "Tokens"],
    url: "https://tailwindcss.com",
    featured: false,
    core: true,
    iconBg: "#0b241d",
    iconFg: "#ffffff",
    iconKind: "tailwind",
  },
  {
    id: "python-fastapi",
    title: "Python & FastAPI",
    category: "Backend & Data",
    description:
      "Async AI gateways, Pydantic validation pipelines, and high-throughput ML inference APIs deployed in containers.",
    tags: ["AI APIs", "Async", "Backend"],
    url: "https://fastapi.tiangolo.com",
    featured: false,
    core: true,
    iconBg: "#0d2b22",
    iconFg: "#eab34b",
    iconKind: "python",
  },
  {
    id: "clickhouse",
    title: "ClickHouse",
    category: "Backend & Data",
    description:
      "Columnar analytics datastore ingesting 250M+ monthly product events for live FlowMetrics cohort queries.",
    tags: ["Analytics", "Events", "Realtime"],
    url: "https://clickhouse.com",
    featured: false,
    core: false,
    iconBg: "#06130f",
    iconFg: "#eab34b",
    iconKind: "clickhouse",
  },
  {
    id: "redis",
    title: "Redis / Upstash",
    category: "Backend & Data",
    description:
      "Distributed caching, rate limiting, and low-latency job queues across serverless edge deployments.",
    tags: ["Cache", "Queues", "Edge"],
    url: "https://redis.io",
    featured: false,
    core: false,
    iconBg: "#122921",
    iconFg: "#ffffff",
    iconKind: "redis",
  },
  {
    id: "react-native",
    title: "React Native & Expo",
    category: "Mobile & Design",
    description:
      "Single-codebase iOS and Android applications featuring OTA updates, offline sync, and 60fps native navigation.",
    tags: ["iOS", "Android", "Mobile"],
    url: "https://expo.dev",
    featured: true,
    core: true,
    iconBg: "#06130f",
    iconFg: "#ffffff",
    iconKind: "expo",
  },
  {
    id: "swiftui",
    title: "SwiftUI & Native Modules",
    category: "Mobile & Design",
    description:
      "Custom native bridges for FaceID biometric checkout, spatial AR viewers, and hardware NFC integrations.",
    tags: ["iOS", "Biometrics", "AR"],
    url: "https://developer.apple.com/xcode/swiftui/",
    featured: false,
    core: false,
    iconBg: "#0b241d",
    iconFg: "#f6d37a",
    iconKind: "swift",
  },
  {
    id: "figma",
    title: "Figma & Motion Specs",
    category: "Mobile & Design",
    description:
      "Interactive component libraries, variable design systems, and micro-interaction prototypes shipped before code.",
    tags: ["UI/UX", "Prototyping", "Design"],
    url: "https://www.figma.com",
    featured: true,
    core: true,
    iconBg: "#1a2f27",
    iconFg: "#eab34b",
    iconKind: "figma",
  },
  {
    id: "aws",
    title: "AWS Cloud",
    category: "Cloud & DevOps",
    description:
      "Production VPCs, RDS Aurora clusters, S3 object pipelines, and ECS autoscaling for enterprise security guarantees.",
    tags: ["Infra", "Security", "Scaling"],
    url: "https://aws.amazon.com",
    featured: false,
    core: true,
    iconBg: "#06130f",
    iconFg: "#eab34b",
    iconKind: "aws",
  },
  {
    id: "vercel",
    title: "Vercel Edge",
    category: "Cloud & DevOps",
    description:
      "Zero-config preview environments, Fluid Compute functions, and global CDN distribution for sub-second TTFB.",
    tags: ["CDN", "Deployments", "Edge"],
    url: "https://vercel.com",
    featured: false,
    core: true,
    iconBg: "#06130f",
    iconFg: "#ffffff",
    iconKind: "vercel",
  },
  {
    id: "cloudflare",
    title: "Cloudflare Workers",
    category: "Cloud & DevOps",
    description:
      "WAF perimeter defense, DNS routing, R2 zero-egress storage, and edge workers close to global traffic.",
    tags: ["WAF", "Workers", "DNS"],
    url: "https://www.cloudflare.com",
    featured: false,
    core: false,
    iconBg: "#0d2b22",
    iconFg: "#eab34b",
    iconKind: "cloudflare",
  },
  {
    id: "docker",
    title: "Docker & CI/CD",
    category: "Cloud & DevOps",
    description:
      "Reproducible multi-stage containers, automated test pipelines, and zero-downtime blue/green production rollouts.",
    tags: ["Containers", "DevOps", "CI/CD"],
    url: "https://www.docker.com",
    featured: false,
    core: false,
    iconBg: "#122921",
    iconFg: "#ffffff",
    iconKind: "docker",
  },
  {
    id: "stripe",
    title: "Stripe & Global Billing",
    category: "ERP & Commerce",
    description:
      "Usage-metered subscriptions, marketplace payouts, and multi-currency tax automation wired into SaaS & ERP ledgers.",
    tags: ["Payments", "Billing", "SaaS"],
    url: "https://stripe.com",
    featured: false,
    core: true,
    iconBg: "#0b241d",
    iconFg: "#f6d37a",
    iconKind: "stripe",
  },
];

const CATEGORIES = [
  "All tools",
  "AI & Agents",
  "Frontend & Web",
  "Backend & Data",
  "Mobile & Design",
  "Cloud & DevOps",
  "ERP & Commerce",
] as const;

type SortMode = "Featured" | "Title (A–Z)" | "Core Stack";

function CategoryGlyph({ name }: { name: string }) {
  switch (name) {
    case "AI & Agents":
      return (
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round" className="size-14">
          <path d="M12 3v3M12 18v3M3 12h3M18 12h3M5.6 5.6l2.1 2.1M16.3 16.3l2.1 2.1M18.4 5.6l-2.1 2.1M7.7 16.3l-2.1 2.1" />
          <circle cx="12" cy="12" r="3" />
        </svg>
      );
    case "Frontend & Web":
      return (
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round" className="size-14">
          <rect x="3" y="4" width="18" height="16" rx="2" />
          <path d="M3 9h18M9 13l-2 2 2 2M15 13l2 2-2 2" />
        </svg>
      );
    case "Backend & Data":
      return (
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round" className="size-14">
          <ellipse cx="12" cy="5" rx="8" ry="3" />
          <path d="M4 5v14c0 1.66 3.58 3 8 3s8-1.34 8-3V5M4 12c0 1.66 3.58 3 8 3s8-1.34 8-3" />
        </svg>
      );
    case "Mobile & Design":
      return (
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round" className="size-14">
          <rect x="6" y="2" width="12" height="20" rx="2.5" />
          <path d="M10 18h4" />
        </svg>
      );
    case "Cloud & DevOps":
      return (
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round" className="size-14">
          <path d="M6.5 19h11a4.5 4.5 0 0 0 .9-8.9A6 6 0 0 0 6.8 9.2 4.5 4.5 0 0 0 6.5 19z" />
        </svg>
      );
    case "ERP & Commerce":
      return (
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round" className="size-14">
          <path d="M12 2L2 7l10 5 10-5-10-5zM2 17l10 5 10-5M2 12l10 5 10-5" />
        </svg>
      );
    default:
      return (
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round" className="size-14">
          <rect x="3" y="3" width="7" height="7" rx="1.5" />
          <rect x="14" y="3" width="7" height="7" rx="1.5" />
          <rect x="3" y="14" width="7" height="7" rx="1.5" />
          <rect x="14" y="14" width="7" height="7" rx="1.5" />
        </svg>
      );
  }
}

function ToolBrandMark({ kind }: { kind: StackTool["iconKind"] }) {
  if (kind === "vault") {
    return (
      <img
        src="/images/ozyne-logo-mark.png"
        alt=""
        aria-hidden="true"
        className="size-full object-contain"
      />
    );
  }
  return (
    <img
      src={`/icons/stack/${kind}.svg`}
      alt=""
      aria-hidden="true"
      className="size-full object-contain"
    />
  );
}

export function TechStackHub() {
  const [search, setSearch] = useState("");
  const [selectedCategory, setSelectedCategory] = useState<string>("All tools");
  const [selectedTags, setSelectedTags] = useState<string[]>([]);
  const [tagsOpen, setTagsOpen] = useState(false);
  const [sortMode, setSortMode] = useState<SortMode>("Featured");
  const [sortOpen, setSortOpen] = useState(false);
  const [visibleCount, setVisibleCount] = useState(9);

  const sortMenuRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!sortOpen) return;
    const onPointerDown = (e: PointerEvent) => {
      if (!sortMenuRef.current?.contains(e.target as Node)) {
        setSortOpen(false);
      }
    };
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setSortOpen(false);
    };
    document.addEventListener("pointerdown", onPointerDown);
    document.addEventListener("keydown", onKeyDown);
    return () => {
      document.removeEventListener("pointerdown", onPointerDown);
      document.removeEventListener("keydown", onKeyDown);
    };
  }, [sortOpen]);

  const allTags = useMemo(
    () => Array.from(new Set(STACK_TOOLS.flatMap((t) => t.tags))).sort(),
    [],
  );

  const categoryCounts = useMemo(() => {
    const map: Record<string, number> = { "All tools": STACK_TOOLS.length };
    for (const cat of CATEGORIES) {
      if (cat !== "All tools") {
        map[cat] = STACK_TOOLS.filter((t) => t.category === cat).length;
      }
    }
    return map;
  }, []);

  const filteredTools = useMemo(() => {
    const q = search.trim().toLowerCase();
    return STACK_TOOLS.filter((tool) => {
      if (selectedCategory !== "All tools" && tool.category !== selectedCategory) {
        return false;
      }
      if (
        selectedTags.length > 0 &&
        !tool.tags.some((t) => selectedTags.includes(t))
      ) {
        return false;
      }
      if (q) {
        const hay = [tool.title, tool.category, tool.description, ...tool.tags]
          .join(" ")
          .toLowerCase();
        if (!hay.includes(q)) return false;
      }
      return true;
    }).sort((a, b) => {
      if (sortMode === "Title (A–Z)") {
        return a.title.localeCompare(b.title);
      }
      if (sortMode === "Core Stack") {
        return Number(!!b.core) - Number(!!a.core) || a.title.localeCompare(b.title);
      }
      return Number(!!b.featured) - Number(!!a.featured);
    });
  }, [search, selectedCategory, selectedTags, sortMode]);

  const displayedTools = filteredTools.slice(0, visibleCount);
  const hasFilters =
    search.trim().length > 0 ||
    selectedCategory !== "All tools" ||
    selectedTags.length > 0;

  const resetAll = () => {
    setSearch("");
    setSelectedCategory("All tools");
    setSelectedTags([]);
    setVisibleCount(9);
  };

  const toggleTag = (tag: string) => {
    setSelectedTags((prev) =>
      prev.includes(tag) ? prev.filter((t) => t !== tag) : [...prev, tag],
    );
    setVisibleCount(9);
  };

  return (
    <section
      id="about-tech-stack"
      className="relative px-16 py-72 lg:px-80 lg:py-112"
      style={{ backgroundColor: "#ffffff", color: "#06130f" }}
    >
      <div className="mx-auto max-w-1440 flex flex-col gap-40 lg:gap-52">
        {/* Header: Super Resource Hub Editorial Split */}
        <header className="flex flex-col gap-20 lg:flex-row lg:items-end lg:justify-between border-b border-[#06130f]/10 pb-32">
          <div className="flex flex-col gap-14">
            <span className="inline-flex w-fit items-center gap-8 rounded-full border border-[#06130f]/12 bg-[#f3ede0] px-14 py-5 font-sans text-[12.5px] font-semibold tracking-[0.05em] uppercase text-[#06130f]">
              <span className="size-6 rounded-full bg-[#eab34b]" />
              06 · Tech Stack &amp; AI Infrastructure
            </span>
            <h2 className="font-display text-[40px] sm:text-[54px] lg:text-[68px] font-semibold leading-[0.98] tracking-[-0.035em] text-[#06130f]">
              Tools &amp; stack
              <span className="block text-[#087b55]">for modern systems.</span>
            </h2>
          </div>

          <p className="max-w-[36ch] font-sans text-[16px] sm:text-[18px] leading-[1.55] text-[#31564b]">
            Every AI model, framework, database, and cloud tool our team uses in
            production to engineer reliable software and autonomous workflows.
          </p>
        </header>

        {/* Directory Body: Sidebar + Filterable Resource Grid */}
        <div className="grid grid-cols-1 gap-32 lg:grid-cols-[240px_minmax(0,1fr)] lg:gap-44">
          {/* Left Category Sidebar */}
          <aside aria-label="Tool categories" className="flex flex-col gap-6">
            {CATEGORIES.map((cat) => {
              const active = selectedCategory === cat;
              return (
                <button
                  key={cat}
                  type="button"
                  aria-pressed={active}
                  onClick={() => {
                    setSelectedCategory(cat);
                    setVisibleCount(9);
                  }}
                  className={`flex items-center gap-10 rounded-[10px] border px-12 py-10 text-left font-sans text-[14.5px] font-medium transition-all cursor-pointer ${
                    active
                      ? "border-[#eab34b] bg-[#f6e7c1] font-semibold text-[#06130f] shadow-[0_6px_18px_rgba(234,179,75,0.18)]"
                      : "border-transparent bg-transparent text-[#31564b] hover:bg-[#f4f7f5] hover:text-[#06130f]"
                  }`}
                >
                  <span
                    aria-hidden="true"
                    className={`flex size-26 shrink-0 items-center justify-center rounded-[6px] ${
                      active
                        ? "bg-[#06130f] text-[#eab34b]"
                        : "bg-[#ebf2ee] text-[#087b55]"
                    }`}
                  >
                    <CategoryGlyph name={cat} />
                  </span>
                  <span className="truncate">{cat}</span>
                  <span
                    className={`ml-auto inline-grid min-w-26 h-22 place-items-center rounded-[6px] px-6 text-[12px] font-semibold tabular-nums ${
                      active
                        ? "bg-[#06130f] text-white"
                        : "bg-[#ebf2ee] text-[#31564b]"
                    }`}
                  >
                    {categoryCounts[cat] ?? 0}
                  </span>
                </button>
              );
            })}
          </aside>

          {/* Right Directory Results Pane */}
          <div className="flex min-w-0 flex-col gap-16">
            {/* Search & Sort Controls */}
            <div className="flex flex-wrap items-center gap-12">
              <label className="flex min-h-46 flex-1 min-w-220 items-center gap-10 rounded-[10px] border border-[#06130f]/15 bg-[#f8faf9] px-14 focus-within:border-[#06130f] focus-within:bg-white transition-colors">
                <svg
                  viewBox="0 0 20 20"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.8"
                  className="size-16 shrink-0 text-[#31564b]"
                  aria-hidden="true"
                >
                  <circle cx="9" cy="9" r="5.8" />
                  <path d="M13.5 13.5L17 17" strokeLinecap="round" />
                </svg>
                <input
                  type="search"
                  value={search}
                  onChange={(e) => {
                    setSearch(e.target.value);
                    setVisibleCount(9);
                  }}
                  placeholder="Search AI tools, frameworks, or tags..."
                  aria-label="Search tech stack and AI tools"
                  className="w-full bg-transparent py-10 font-sans text-[15px] text-[#06130f] placeholder:text-[#31564b]/65 focus:outline-none"
                />
              </label>

              {/* Sort Dropdown */}
              <div ref={sortMenuRef} className="relative">
                <button
                  type="button"
                  aria-haspopup="menu"
                  aria-expanded={sortOpen}
                  onClick={() => setSortOpen((v) => !v)}
                  className="inline-flex min-h-46 items-center gap-10 rounded-[10px] border border-[#06130f]/15 bg-[#f8faf9] px-16 font-sans text-[14.5px] font-semibold text-[#06130f] hover:border-[#06130f]/35 hover:bg-white transition-colors cursor-pointer"
                >
                  <span className="text-[#31564b] font-medium">Sort:</span>
                  <span>{sortMode}</span>
                  <svg
                    viewBox="0 0 20 20"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="1.8"
                    className={`size-14 transition-transform ${sortOpen ? "rotate-180" : ""}`}
                    aria-hidden="true"
                  >
                    <path d="m5 7.5 5 5 5-5" strokeLinecap="round" strokeLinejoin="round" />
                  </svg>
                </button>

                {sortOpen && (
                  <div
                    role="menu"
                    className="absolute right-0 z-20 mt-8 w-176 rounded-[12px] border border-[#06130f]/15 bg-white p-6 shadow-[0_18px_40px_rgba(6,19,15,0.14)]"
                  >
                    {(["Featured", "Title (A–Z)", "Core Stack"] as SortMode[]).map(
                      (mode) => (
                        <button
                          key={mode}
                          type="button"
                          role="menuitemradio"
                          aria-checked={sortMode === mode}
                          onClick={() => {
                            setSortMode(mode);
                            setSortOpen(false);
                          }}
                          className={`flex w-full items-center justify-between rounded-[8px] px-12 py-9 font-sans text-[14px] text-left cursor-pointer transition-colors ${
                            sortMode === mode
                              ? "bg-[#f6e7c1] font-semibold text-[#06130f]"
                              : "text-[#31564b] hover:bg-[#f4f7f5]"
                          }`}
                        >
                          <span>{mode}</span>
                          {sortMode === mode && (
                            <span className="text-[#087b55] font-bold">✓</span>
                          )}
                        </button>
                      ),
                    )}
                  </div>
                )}
              </div>
            </div>

            {/* Meta Count + Tag Accordion Toggle */}
            <div className="flex flex-wrap items-center gap-16 text-[13.5px] font-sans">
              <span role="status" className="font-semibold text-[#06130f]">
                {filteredTools.length}{" "}
                {filteredTools.length === 1 ? "tool" : "tools"}
              </span>

              <button
                type="button"
                aria-expanded={tagsOpen}
                onClick={() => setTagsOpen((v) => !v)}
                className="inline-flex items-center gap-6 font-medium text-[#31564b] hover:text-[#06130f] transition-colors cursor-pointer"
              >
                <span>Filter by tag</span>
                {selectedTags.length > 0 && (
                  <span className="inline-grid min-w-20 h-20 place-items-center rounded-full bg-[#eab34b] px-5 text-[11px] font-bold text-[#06130f]">
                    {selectedTags.length}
                  </span>
                )}
                <svg
                  viewBox="0 0 20 20"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.8"
                  className={`size-14 transition-transform duration-200 ${
                    tagsOpen ? "rotate-180" : ""
                  }`}
                  aria-hidden="true"
                >
                  <path d="m5 7.5 5 5 5-5" strokeLinecap="round" strokeLinejoin="round" />
                </svg>
              </button>

              {hasFilters && (
                <button
                  type="button"
                  onClick={resetAll}
                  className="font-semibold text-[#087b55] underline underline-offset-4 hover:text-[#06130f] cursor-pointer"
                >
                  Clear filters
                </button>
              )}
            </div>

            {/* Animated Tag Panel */}
            <div
              className={`grid transition-[grid-template-rows,opacity] duration-300 ease-out ${
                tagsOpen
                  ? "grid-rows-[1fr] opacity-100"
                  : "grid-rows-[0fr] opacity-0 pointer-events-none"
              }`}
              aria-hidden={!tagsOpen}
            >
              <div className="overflow-hidden">
                <div className="flex flex-wrap gap-8 pb-8 pt-2">
                  {allTags.map((tag) => {
                    const active = selectedTags.includes(tag);
                    return (
                      <button
                        key={tag}
                        type="button"
                        aria-pressed={active}
                        onClick={() => toggleTag(tag)}
                        className={`rounded-[7px] border px-10 py-6 font-sans text-[12.5px] font-medium transition-colors cursor-pointer ${
                          active
                            ? "border-[#eab34b] bg-[#eab34b] font-semibold text-[#06130f]"
                            : "border-[#06130f]/15 bg-white text-[#31564b] hover:border-[#06130f] hover:text-[#06130f]"
                        }`}
                      >
                        {tag}
                      </button>
                    );
                  })}
                </div>
              </div>
            </div>

            {/* 3-Column Resource Cards Grid */}
            {displayedTools.length > 0 ? (
              <div className="grid grid-cols-1 gap-16 sm:grid-cols-2 xl:grid-cols-3 pt-4">
                {displayedTools.map((tool) => {
                  const isExternal = tool.url.startsWith("http");
                  return (
                    <a
                      key={tool.id}
                      href={tool.url}
                      target={isExternal ? "_blank" : undefined}
                      rel={isExternal ? "noopener noreferrer" : undefined}
                      className="group relative flex flex-col rounded-[16px] border border-[#06130f]/10 bg-[#f5f7f6] p-22 transition-all duration-200 hover:-translate-y-1 hover:border-[#eab34b]/60 hover:bg-[#f8faf9] hover:shadow-[0_18px_36px_rgba(6,19,15,0.08)]"
                    >
                      {/* Top Eyebrow Row */}
                      <div className="flex items-center justify-between gap-8">
                        <span className="font-sans text-[12px] font-semibold tracking-[0.04em] uppercase text-[#087b55]">
                          {tool.category}
                        </span>
                        {tool.core && (
                          <span className="inline-flex items-center gap-5 rounded-full bg-[#f6e7c1] px-8 py-2 font-sans text-[11px] font-semibold text-[#06130f]">
                            <span className="size-5 rounded-full bg-[#eab34b]" />
                            Core Stack
                          </span>
                        )}
                      </div>

                      {/* Brand Mark Tile */}
                      <div
                        className="my-20 flex size-60 items-center justify-center rounded-[14px] border border-[#06130f]/10 p-11 shadow-[0_6px_16px_rgba(6,19,15,0.06)] transition-transform duration-200 group-hover:scale-105"
                        style={{
                          backgroundColor: tool.iconKind === "clickhouse" ? "#06130f" : "#ffffff",
                        }}
                      >
                        <ToolBrandMark kind={tool.iconKind} />
                      </div>

                      {/* Tool Name & Description */}
                      <h3 className="font-display text-[23px] font-semibold leading-[1.15] tracking-[-0.025em] text-[#06130f]">
                        {tool.title}
                      </h3>

                      <p className="mt-10 font-sans text-[14.5px] leading-[1.52] text-[#31564b]">
                        {tool.description}
                      </p>

                      {/* Bottom Tags + Circular Arrow Pill */}
                      <div className="mt-auto flex items-end justify-between gap-12 pt-20">
                        <div className="flex flex-wrap gap-6">
                          {tool.tags.map((tag) => (
                            <span
                              key={tag}
                              className="rounded-[5px] border border-[#06130f]/15 bg-white px-7 py-3 font-sans text-[11.5px] font-medium text-[#31564b]"
                            >
                              {tag}
                            </span>
                          ))}
                        </div>

                        <span
                          aria-hidden="true"
                          className="flex size-38 shrink-0 items-center justify-center rounded-full border border-[#06130f] bg-[#06130f] text-white transition-colors duration-200 group-hover:border-[#eab34b] group-hover:bg-[#eab34b] group-hover:text-[#06130f]"
                        >
                          <svg
                            width="16"
                            height="16"
                            viewBox="0 0 24 24"
                            fill="none"
                            stroke="currentColor"
                            strokeWidth="2.2"
                            strokeLinecap="round"
                            strokeLinejoin="round"
                          >
                            <path d="M7 17L17 7M17 7H7M17 7V17" />
                          </svg>
                        </span>
                      </div>
                    </a>
                  );
                })}
              </div>
            ) : (
              <div className="flex flex-col items-center justify-center gap-12 rounded-[16px] border border-[#06130f]/10 bg-[#f8faf9] py-48 text-center">
                <p className="font-sans text-[16px] text-[#31564b]">
                  No matching tools or frameworks found.
                </p>
                <button
                  type="button"
                  onClick={resetAll}
                  className="rounded-[8px] bg-[#06130f] px-18 py-9 font-sans text-[14px] font-semibold text-white hover:bg-[#087b55] transition-colors cursor-pointer"
                >
                  Show all {STACK_TOOLS.length} tools
                </button>
              </div>
            )}

            {/* Pagination Footer */}
            {filteredTools.length > 9 && (
              <div className="flex justify-center pt-16">
                {visibleCount < filteredTools.length ? (
                  <button
                    type="button"
                    onClick={() => setVisibleCount(filteredTools.length)}
                    className="inline-flex items-center gap-8 rounded-[10px] border border-[#06130f]/20 bg-white px-24 py-12 font-sans text-[14.5px] font-semibold text-[#06130f] shadow-sm transition-all hover:border-[#06130f] hover:bg-[#f6e7c1] cursor-pointer"
                  >
                    <span>
                      Load all tools ({filteredTools.length - visibleCount} more)
                    </span>
                    <svg
                      width="14"
                      height="14"
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="2.2"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      aria-hidden="true"
                    >
                      <path d="M6 9l6 6 6-6" />
                    </svg>
                  </button>
                ) : (
                  <button
                    type="button"
                    onClick={() => setVisibleCount(9)}
                    className="inline-flex items-center gap-8 rounded-[10px] border border-[#06130f]/15 bg-[#f8faf9] px-20 py-10 font-sans text-[13.5px] font-semibold text-[#31564b] hover:text-[#06130f] transition-colors cursor-pointer"
                  >
                    Show fewer tools
                  </button>
                )}
              </div>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
