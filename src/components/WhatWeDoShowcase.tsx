import { Link } from "@tanstack/react-router";
import { useState } from "react";

interface PillarItem {
  index: string;
  tag: string;
  shortLabel: string;
  title: string;
  description: string;
  deliverables: string[];
  outcome: string;
}

const PILLARS: PillarItem[] = [
  {
    index: "01",
    tag: "SaaS & Software Development",
    shortLabel: "SaaS & Software",
    title: "Practical software built for everyday work.",
    description:
      "We build our own SaaS products, like Builders Base, and develop custom web applications and APIs that replace slow manual tasks with clean, dependable tools.",
    deliverables: ["SaaS Platforms", "Web & API Development", "System Modernization"],
    outcome: "Maintainable codebases engineered for real operational workflows.",
  },
  {
    index: "02",
    tag: "Cybersecurity",
    shortLabel: "Cybersecurity",
    title: "Keeping your applications and data safe.",
    description:
      "We test software for vulnerabilities, review code and cloud setups, tighten access controls, and help teams fix security gaps before they become real problems.",
    deliverables: ["Security Audits", "Penetration Testing", "Cloud & Access Security"],
    outcome: "Clear risk remediation without slowing down your engineering team.",
  },
  {
    index: "03",
    tag: "Data & AI",
    shortLabel: "Data & AI",
    title: "Clear data and useful automation.",
    description:
      "We bring scattered company data into clean pipelines, straightforward reporting, and private AI tools that help your team get work done faster.",
    deliverables: ["AI Workflows", "Data Pipelines", "Reporting & Analytics"],
    outcome: "Structured company data and private automation you actually control.",
  },
  {
    index: "04",
    tag: "Cloud & DevOps",
    shortLabel: "Cloud & DevOps",
    title: "Reliable cloud infrastructure.",
    description:
      "We set up and look after cloud environments, containers, and deployment pipelines so your systems stay fast, stable, and easy to maintain.",
    deliverables: ["Cloud Setup & Migration", "Containers & Kubernetes", "CI/CD Pipelines"],
    outcome: "Predictable deployments and resilient infrastructure under load.",
  },
];

const PROCESS_STEPS = [
  {
    step: "01",
    title: "Understand the problem",
    description: "Review your current tools, workflows, and security gaps.",
    output: "Audit & scope brief",
  },
  {
    step: "02",
    title: "Plan the architecture",
    description: "Design a clear system structure with strong security from day one.",
    output: "System & security blueprint",
  },
  {
    step: "03",
    title: "Build and test",
    description: "Develop the software, test thoroughly, and verify every integration.",
    output: "Verified production build",
  },
  {
    step: "04",
    title: "Launch and support",
    description: "Deploy smoothly and keep the system monitored, updated, and secure.",
    output: "Live monitoring & care",
  },
];

/**
 * Minimal architectural drafting schematics (1px technical line art)
 * No neon gradients or generic stock icons.
 */
function PillarSchematic({ index }: { index: string }) {
  if (index === "01") {
    // Layered SaaS Application Blueprint
    return (
      <svg
        viewBox="0 0 320 128"
        fill="none"
        className="h-auto w-full max-w-[320px] text-foreground"
        aria-hidden="true"
      >
        <rect
          x="12"
          y="16"
          width="112"
          height="96"
          rx="8"
          className="stroke-border fill-background"
          strokeWidth="1.2"
        />
        <line x1="12" y1="36" x2="124" y2="36" className="stroke-border" strokeWidth="1" />
        <circle cx="24" cy="26" r="2.5" className="fill-primary/70" />
        <circle cx="33" cy="26" r="2.5" className="fill-border" />
        <circle cx="42" cy="26" r="2.5" className="fill-border" />
        <rect x="24" y="48" width="54" height="6" rx="3" className="fill-foreground/15" />
        <rect x="24" y="62" width="84" height="5" rx="2.5" className="fill-foreground/10" />
        <rect x="24" y="74" width="68" height="5" rx="2.5" className="fill-foreground/10" />
        <rect
          x="24"
          y="88"
          width="46"
          height="14"
          rx="4"
          className="fill-primary/10 stroke-primary/40"
          strokeWidth="1"
        />

        {/* Connector */}
        <line
          x1="124"
          y1="64"
          x2="176"
          y2="64"
          className="stroke-primary/60"
          strokeWidth="1.2"
          strokeDasharray="3 3"
        />
        <circle cx="150" cy="64" r="3" className="fill-primary" />

        {/* API & Data Stack */}
        <rect
          x="176"
          y="22"
          width="132"
          height="34"
          rx="6"
          className="stroke-foreground/25 fill-secondary/50"
          strokeWidth="1.2"
        />
        <text
          x="190"
          y="43"
          className="fill-foreground text-[10px] font-semibold"
          style={{ fontFamily: "Inter, sans-serif" }}
        >
          Application API
        </text>
        <circle cx="292" cy="39" r="3" className="fill-primary" />

        <line x1="242" y1="56" x2="242" y2="72" className="stroke-border" strokeWidth="1.2" />

        <rect
          x="176"
          y="72"
          width="132"
          height="34"
          rx="6"
          className="stroke-border fill-background"
          strokeWidth="1.2"
        />
        <text
          x="190"
          y="93"
          className="fill-muted-foreground text-[10px] font-medium"
          style={{ fontFamily: "Inter, sans-serif" }}
        >
          Core Data Layer
        </text>
        <rect x="278" y="85" width="18" height="8" rx="2" className="fill-foreground/10" />
      </svg>
    );
  }

  if (index === "02") {
    // Perimeter & Access Verification Schematic
    return (
      <svg
        viewBox="0 0 320 128"
        fill="none"
        className="h-auto w-full max-w-[320px] text-foreground"
        aria-hidden="true"
      >
        {/* Outer perimeter rings */}
        <circle
          cx="82"
          cy="64"
          r="46"
          className="stroke-border"
          strokeWidth="1"
          strokeDasharray="3 3"
        />
        <circle cx="82" cy="64" r="31" className="stroke-foreground/20" strokeWidth="1.2" />
        <circle
          cx="82"
          cy="64"
          r="16"
          className="fill-primary/10 stroke-primary"
          strokeWidth="1.4"
        />
        <path
          d="M76.5 64.2L80.2 67.8L87.8 60"
          className="stroke-primary"
          strokeWidth="1.6"
          strokeLinecap="round"
          strokeLinejoin="round"
        />

        {/* Connecting lines to verification rows */}
        <line x1="128" y1="64" x2="154" y2="64" className="stroke-border" strokeWidth="1.2" />
        <line x1="154" y1="30" x2="154" y2="98" className="stroke-border" strokeWidth="1.2" />
        <line x1="154" y1="30" x2="168" y2="30" className="stroke-border" strokeWidth="1.2" />
        <line x1="154" y1="64" x2="168" y2="64" className="stroke-primary/50" strokeWidth="1.2" />
        <line x1="154" y1="98" x2="168" y2="98" className="stroke-border" strokeWidth="1.2" />

        {[
          { y: 18, label: "Access Control", active: false },
          { y: 52, label: "Code & API Audit", active: true },
          { y: 86, label: "Cloud Hardening", active: false },
        ].map((row) => (
          <g key={row.label}>
            <rect
              x="168"
              y={row.y}
              width="138"
              height="24"
              rx="5"
              className={
                row.active
                  ? "fill-primary/[0.06] stroke-primary/45"
                  : "fill-background stroke-border"
              }
              strokeWidth="1.1"
            />
            <circle
              cx="181"
              cy={row.y + 12}
              r="2.5"
              className={row.active ? "fill-primary" : "fill-foreground/30"}
            />
            <text
              x="192"
              y={row.y + 15.5}
              className={
                row.active
                  ? "fill-foreground text-[10px] font-semibold"
                  : "fill-muted-foreground text-[10px] font-medium"
              }
              style={{ fontFamily: "Inter, sans-serif" }}
            >
              {row.label}
            </text>
          </g>
        ))}
      </svg>
    );
  }

  if (index === "03") {
    // Source-to-Pipeline-to-Insight Schematic
    return (
      <svg
        viewBox="0 0 320 128"
        fill="none"
        className="h-auto w-full max-w-[320px] text-foreground"
        aria-hidden="true"
      >
        {/* 3 scattered source nodes */}
        {[28, 64, 100].map((cy, i) => (
          <g key={cy}>
            <rect
              x="16"
              y={cy - 11}
              width="58"
              height="22"
              rx="5"
              className="fill-background stroke-border"
              strokeWidth="1.1"
            />
            <line
              x1="26"
              y1={cy}
              x2="62"
              y2={cy}
              className="stroke-foreground/20"
              strokeWidth="2"
              strokeLinecap="round"
            />
            <path
              d={`M74 ${cy} C 106 ${cy}, 110 64, 138 64`}
              className={i === 1 ? "stroke-primary/60" : "stroke-border"}
              strokeWidth="1.2"
            />
          </g>
        ))}

        {/* Pipeline hub */}
        <rect
          x="138"
          y="42"
          width="52"
          height="44"
          rx="8"
          className="fill-primary/[0.07] stroke-primary/50"
          strokeWidth="1.3"
        />
        <line x1="150" y1="58" x2="178" y2="58" className="stroke-primary" strokeWidth="1.5" />
        <line x1="150" y1="65" x2="172" y2="65" className="stroke-primary/60" strokeWidth="1.5" />
        <line x1="150" y1="72" x2="166" y2="72" className="stroke-primary/40" strokeWidth="1.5" />

        <line x1="190" y1="64" x2="218" y2="64" className="stroke-primary/60" strokeWidth="1.2" />

        {/* Structured output card */}
        <rect
          x="218"
          y="26"
          width="88"
          height="76"
          rx="8"
          className="fill-secondary/50 stroke-foreground/20"
          strokeWidth="1.2"
        />
        <rect x="230" y="40" width="38" height="5" rx="2.5" className="fill-foreground/25" />
        <rect x="230" y="54" width="64" height="4" rx="2" className="fill-foreground/10" />
        <rect x="230" y="64" width="52" height="4" rx="2" className="fill-foreground/10" />
        {/* Minimal bar chart */}
        <rect x="230" y="82" width="10" height="10" rx="1.5" className="fill-foreground/15" />
        <rect x="245" y="77" width="10" height="15" rx="1.5" className="fill-foreground/25" />
        <rect x="260" y="72" width="10" height="20" rx="1.5" className="fill-primary/70" />
        <rect x="275" y="79" width="10" height="13" rx="1.5" className="fill-foreground/20" />
      </svg>
    );
  }

  // 04: Cloud & DevOps Deployment Topology
  return (
    <svg
      viewBox="0 0 320 128"
      fill="none"
      className="h-auto w-full max-w-[320px] text-foreground"
      aria-hidden="true"
    >
      {/* Commit -> Build -> Deploy rail */}
      <line x1="36" y1="64" x2="174" y2="64" className="stroke-border" strokeWidth="1.2" />
      <circle cx="36" cy="64" r="6" className="fill-background stroke-foreground/40" strokeWidth="1.3" />
      <circle cx="105" cy="64" r="6" className="fill-primary/15 stroke-primary" strokeWidth="1.4" />
      <circle cx="105" cy="64" r="2.2" className="fill-primary" />
      <text
        x="20"
        y="86"
        className="fill-muted-foreground text-[9.5px] font-medium"
        style={{ fontFamily: "Inter, sans-serif" }}
      >
        Source
      </text>
      <text
        x="87"
        y="86"
        className="fill-foreground text-[9.5px] font-semibold"
        style={{ fontFamily: "Inter, sans-serif" }}
      >
        Pipeline
      </text>

      {/* Cluster Container Box */}
      <rect
        x="174"
        y="18"
        width="132"
        height="92"
        rx="8"
        className="fill-secondary/40 stroke-border"
        strokeWidth="1.2"
        strokeDasharray="4 3"
      />
      {[
        { x: 188, y: 32, active: true },
        { x: 244, y: 32, active: false },
        { x: 188, y: 68, active: false },
        { x: 244, y: 68, active: true },
      ].map((node, idx) => (
        <g key={idx}>
          <rect
            x={node.x}
            y={node.y}
            width="48"
            height="28"
            rx="5"
            className={
              node.active
                ? "fill-background stroke-primary/50"
                : "fill-background stroke-border"
            }
            strokeWidth="1.1"
          />
          <circle
            cx={node.x + 11}
            cy={node.y + 14}
            r="2.5"
            className={node.active ? "fill-primary" : "fill-foreground/25"}
          />
          <rect
            x={node.x + 19}
            y={node.y + 11.5}
            width="19"
            height="5"
            rx="2"
            className="fill-foreground/15"
          />
        </g>
      ))}
    </svg>
  );
}

export function WhatWeDoShowcase() {
  const [activeIndex, setActiveIndex] = useState(0);
  const [activeStep, setActiveStep] = useState(0);

  const handleKeyDown = (e: React.KeyboardEvent<HTMLDivElement>) => {
    if (e.key === "ArrowRight" || e.key === "ArrowDown") {
      e.preventDefault();
      setActiveIndex((prev) => (prev + 1) % PILLARS.length);
    } else if (e.key === "ArrowLeft" || e.key === "ArrowUp") {
      e.preventDefault();
      setActiveIndex((prev) => (prev - 1 + PILLARS.length) % PILLARS.length);
    }
  };

  return (
    <section id="overview" className="scroll-mt-28 border-y border-border bg-background">
      {/* Top Editorial Header */}
      <div className="mx-auto max-w-6xl px-5 pt-16 pb-10 sm:px-6 sm:pt-24 sm:pb-12">
        <div className="grid gap-8 md:grid-cols-[1.15fr_1fr] md:items-end">
          <div>
            <span className="eyebrow">What we do</span>
            <h2 className="mt-4 section-heading">Software built and secured properly.</h2>
          </div>
          <div className="space-y-4 text-base leading-relaxed text-muted-foreground">
            <p>
              As companies grow, their tools often get tangled: disconnected software, manual
              workarounds, and overlooked security gaps. That is where we step in. We build clean
              software and secure the infrastructure behind it.
            </p>
            <p>
              Alongside client systems, we develop and run our own SaaS products, including{" "}
              <span className="font-semibold text-foreground">Builders Base</span>.
            </p>
          </div>
        </div>

        {/* Quiet architectural index rail */}
        <div className="mt-10 flex items-center justify-between gap-4 border-t border-border pt-5 text-xs text-muted-foreground">
          <div className="flex items-center gap-3 font-medium">
            <span className="font-semibold text-foreground tabular-nums">
              {PILLARS[activeIndex].index} / 0{PILLARS.length}
            </span>
            <span className="h-3 w-px bg-border" />
            <span>{PILLARS[activeIndex].tag}</span>
          </div>

          <div
            className="hidden sm:flex items-center gap-1.5"
            aria-label="Discipline progress"
          >
            {PILLARS.map((pillar, idx) => (
              <button
                key={pillar.index}
                type="button"
                aria-label={`Show ${pillar.tag}`}
                onClick={() => setActiveIndex(idx)}
                className={`h-1 rounded-full transition-all duration-300 cursor-pointer ${
                  activeIndex === idx
                    ? "w-8 bg-primary"
                    : "w-3 bg-border hover:bg-foreground/35"
                }`}
              />
            ))}
          </div>
        </div>
      </div>

      {/* Desktop: Horizontal Expanding Architectural Deck */}
      <div className="mx-auto max-w-6xl px-5 pb-14 sm:px-6 sm:pb-20">
        <div
          role="tablist"
          aria-label="Core engineering disciplines"
          onKeyDown={handleKeyDown}
          className="hidden lg:flex min-h-[430px] w-full overflow-hidden rounded-2xl border border-border bg-background"
        >
          {PILLARS.map((pillar, idx) => {
            const isActive = activeIndex === idx;
            return (
              <div
                key={pillar.index}
                role="tab"
                tabIndex={isActive ? 0 : -1}
                aria-selected={isActive}
                onClick={() => setActiveIndex(idx)}
                className={`group relative flex flex-col justify-between overflow-hidden border-r border-border last:border-r-0 transition-[flex-grow,background-color] duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] ${
                  isActive
                    ? "flex-[4.5] bg-background cursor-default"
                    : "flex-[0.68] bg-secondary/35 hover:bg-secondary/70 cursor-pointer"
                }`}
              >
                {/* Collapsed Vertical Strip View */}
                {!isActive && (
                  <div className="relative flex h-full min-h-[430px] flex-col items-center justify-between py-7 px-3 select-none">
                    <span
                      aria-hidden="true"
                      className="absolute inset-x-0 top-0 h-0.5 origin-left scale-x-0 bg-primary transition-transform duration-300 group-hover:scale-x-100"
                    />
                    <span className="text-xs font-semibold tracking-wider text-primary tabular-nums transition-transform duration-200 group-hover:-translate-y-0.5">
                      {pillar.index}
                    </span>

                    <span
                      className="font-display text-sm font-semibold tracking-tight text-foreground/75 transition-colors duration-200 group-hover:text-foreground whitespace-nowrap"
                      style={{ writingMode: "vertical-rl", transform: "rotate(180deg)" }}
                    >
                      {pillar.tag}
                    </span>

                    <span
                      className="h-4 w-px bg-foreground/20 transition-all duration-200 group-hover:h-6 group-hover:bg-primary"
                      aria-hidden="true"
                    />
                  </div>
                )}

                {/* Expanded Editorial Panel View */}
                {isActive && (
                  <div
                    key={pillar.index}
                    style={{
                      animation: "stradmont-rise 320ms cubic-bezier(0.22, 1, 0.36, 1) both",
                    }}
                    className="relative flex h-full flex-col justify-between p-8 xl:p-10"
                  >
                    {/* Subtle editorial numeral watermark */}
                    <span
                      aria-hidden="true"
                      className="pointer-events-none absolute top-5 right-8 font-display text-[84px] font-bold leading-none tracking-tighter text-foreground/[0.04] select-none"
                    >
                      {pillar.index}
                    </span>

                    {/* Top: Label + Title + Description */}
                    <div className="relative z-10 max-w-xl">
                      <div className="flex items-center gap-2.5">
                        <span className="text-xs font-semibold text-primary tabular-nums">
                          {pillar.index}
                        </span>
                        <span className="h-1 w-1 rounded-full bg-border" />
                        <span className="text-xs font-semibold text-primary">{pillar.tag}</span>
                      </div>

                      <h3 className="mt-3.5 font-display text-2xl font-bold tracking-tight text-foreground">
                        {pillar.title}
                      </h3>

                      <p className="mt-3 text-sm leading-relaxed text-muted-foreground">
                        {pillar.description}
                      </p>
                    </div>

                    {/* Middle: Technical Blueprint + Outcome Note */}
                    <div className="relative z-10 my-6 grid grid-cols-1 xl:grid-cols-[1.15fr_0.85fr] items-center gap-5 rounded-xl border border-border/80 bg-secondary/25 px-5 py-4">
                      <PillarSchematic index={pillar.index} />
                      <div className="border-t border-border pt-4 xl:border-t-0 xl:border-l xl:pt-0 xl:pl-5">
                        <div className="text-[11px] font-semibold uppercase tracking-wider text-muted-foreground">
                          What you get
                        </div>
                        <p className="mt-1.5 text-xs leading-relaxed text-foreground/85 font-medium">
                          {pillar.outcome}
                        </p>
                      </div>
                    </div>

                    {/* Bottom: Crisp Typographic Deliverables + Action */}
                    <div className="relative z-10 flex flex-wrap items-center justify-between gap-4 border-t border-border pt-4">
                      <div className="flex flex-wrap items-center gap-x-4 gap-y-1.5 text-xs font-medium text-foreground">
                        {pillar.deliverables.map((item, i) => (
                          <span key={item} className="inline-flex items-center gap-4">
                            <span>{item}</span>
                            {i < pillar.deliverables.length - 1 && (
                              <span className="h-3 w-px bg-border" aria-hidden="true" />
                            )}
                          </span>
                        ))}
                      </div>

                      <Link
                        to="/contact"
                        className="group inline-flex shrink-0 items-center gap-1.5 text-xs font-semibold text-primary hover:text-foreground transition-colors"
                      >
                        Talk to us
                        <svg
                          width="13"
                          height="13"
                          viewBox="0 0 16 16"
                          fill="none"
                          stroke="currentColor"
                          strokeWidth="1.8"
                          className="transition-transform duration-200 group-hover:translate-x-0.5"
                        >
                          <path d="M3 8h10M9 4l4 4-4 4" />
                        </svg>
                      </Link>
                    </div>
                  </div>
                )}
              </div>
            );
          })}
        </div>

        {/* Mobile / Tablet: Clean Vertical Accordion Deck */}
        <div className="divide-y divide-border overflow-hidden rounded-2xl border border-border bg-background lg:hidden">
          {PILLARS.map((pillar, idx) => {
            const isActive = activeIndex === idx;
            return (
              <div key={pillar.index}>
                <button
                  type="button"
                  onClick={() => setActiveIndex(idx)}
                  aria-expanded={isActive}
                  className="flex w-full items-center justify-between gap-4 px-5 py-4 text-left transition-colors duration-200 hover:bg-secondary/35 cursor-pointer"
                >
                  <div className="flex items-center gap-3 min-w-0">
                    <span className="text-xs font-semibold text-primary tabular-nums shrink-0">
                      {pillar.index}
                    </span>
                    <span className="font-display text-sm sm:text-base font-bold text-foreground truncate">
                      {pillar.tag}
                    </span>
                  </div>
                  <div
                    className={`flex h-7 w-7 shrink-0 items-center justify-center rounded-full border transition-all duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] ${
                      isActive
                        ? "rotate-180 border-primary/40 bg-primary/10 text-primary"
                        : "border-border bg-background text-muted-foreground"
                    }`}
                  >
                    <svg
                      width="13"
                      height="13"
                      viewBox="0 0 16 16"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="1.8"
                    >
                      <path d="M3 6l5 5 5-5" strokeLinecap="round" strokeLinejoin="round" />
                    </svg>
                  </div>
                </button>

                <div
                  className={`grid transition-[grid-template-rows,opacity] duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] ${
                    isActive ? "grid-rows-[1fr] opacity-100" : "grid-rows-[0fr] opacity-0"
                  }`}
                >
                  <div className="overflow-hidden">
                    <div className="border-t border-border/60 bg-secondary/15 px-5 py-5 space-y-5">
                      <div>
                        <h3 className="font-display text-lg sm:text-xl font-bold text-foreground">
                          {pillar.title}
                        </h3>
                        <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
                          {pillar.description}
                        </p>
                      </div>

                      <div className="grid gap-4 rounded-xl border border-border bg-background p-4 sm:grid-cols-[1.15fr_0.85fr] sm:items-center">
                        <div className="flex justify-center">
                          <PillarSchematic index={pillar.index} />
                        </div>
                        <div className="border-t border-border pt-3.5 sm:border-t-0 sm:border-l sm:pt-0 sm:pl-4">
                          <div className="text-[11px] font-semibold uppercase tracking-wider text-muted-foreground">
                            What you get
                          </div>
                          <p className="mt-1 text-xs leading-relaxed font-medium text-foreground/85">
                            {pillar.outcome}
                          </p>
                        </div>
                      </div>

                      <div className="flex flex-wrap items-center justify-between gap-3 border-t border-border/70 pt-4">
                        <div className="flex flex-wrap gap-x-3 gap-y-1.5 text-xs font-medium text-foreground">
                          {pillar.deliverables.map((item, i) => (
                            <span key={item} className="inline-flex items-center gap-3">
                              <span>{item}</span>
                              {i < pillar.deliverables.length - 1 && (
                                <span className="h-3 w-px bg-border" aria-hidden="true" />
                              )}
                            </span>
                          ))}
                        </div>

                        <Link
                          to="/contact"
                          className="inline-flex items-center gap-1.5 text-xs font-semibold text-primary hover:text-foreground transition-colors"
                        >
                          Talk to us →
                        </Link>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            );
          })}
        </div>

        {/* Connected Delivery Progression Rail */}
        <div className="mt-12 border-t border-border pt-10">
          <div className="mb-6 flex items-center justify-between gap-4">
            <span className="text-xs font-semibold uppercase tracking-wider text-muted-foreground">
              How engagements run
            </span>
            <span className="hidden sm:inline text-xs font-medium text-primary">
              {PROCESS_STEPS[activeStep].output}
            </span>
          </div>

          <div className="relative grid grid-cols-1 gap-6 sm:grid-cols-2 md:grid-cols-4 md:gap-6">
            {/* Continuous vertical connecting line on mobile */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute top-3.5 bottom-3.5 left-3.5 w-px bg-border sm:hidden"
            />
            {/* Continuous horizontal connecting line on desktop */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute top-3.5 left-3.5 right-3.5 hidden h-px bg-border md:block"
            >
              <div
                className="h-full bg-primary transition-all duration-300 ease-out"
                style={{
                  width: `${(activeStep / (PROCESS_STEPS.length - 1)) * 100}%`,
                }}
              />
            </div>

            {PROCESS_STEPS.map((step, idx) => {
              const isReached = idx <= activeStep;
              const isCurrent = idx === activeStep;
              return (
                <div
                  key={step.step}
                  onMouseEnter={() => setActiveStep(idx)}
                  onClick={() => setActiveStep(idx)}
                  className="group relative flex items-start gap-4 sm:block cursor-pointer"
                >
                  <div
                    className={`relative z-10 flex h-7 w-7 shrink-0 items-center justify-center rounded-full border text-[11px] font-semibold tabular-nums transition-colors duration-200 ${
                      isCurrent
                        ? "border-primary bg-primary text-primary-foreground"
                        : isReached
                          ? "border-primary/50 bg-background text-primary"
                          : "border-border bg-background text-muted-foreground group-hover:border-foreground/40 group-hover:text-foreground"
                    }`}
                  >
                    {step.step}
                  </div>
                  <div className="sm:mt-4">
                    <div
                      className={`font-display text-base font-bold transition-colors ${
                        isCurrent ? "text-foreground" : "text-foreground/85 group-hover:text-foreground"
                      }`}
                    >
                      {step.title}
                    </div>
                    <p className="mt-1 text-xs leading-relaxed text-muted-foreground">
                      {step.description}
                    </p>
                    <div className="mt-2 text-[11px] font-medium text-primary/80 sm:hidden">
                      {step.output}
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
