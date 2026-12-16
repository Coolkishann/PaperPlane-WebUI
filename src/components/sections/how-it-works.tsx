import {
  ArrowRight,
  CheckCircle2,
  Database,
  FileText,
  Globe,
  Layers,
  Mail,
  Radar,
  Send,
  ShieldCheck,
  Sparkles,
  Terminal,
} from "lucide-react";
import { Reveal } from "@/components/reveal";

function IngestVisual() {
  const tiles = [
    Globe,
    Database,
    Radar,
    Layers,
    Mail,
    Terminal,
    Sparkles,
    null, // center hero tile
    ShieldCheck,
    FileText,
    Globe,
    Mail,
    Radar,
    Database,
    Layers,
  ];

  return (
    <div className="relative flex h-56 items-center justify-center overflow-hidden px-4 pt-6 [mask-image:linear-gradient(to_bottom,black_62%,transparent_100%)]">
      <span className="absolute top-4 left-5 rounded-md border border-primary/25 bg-accent-soft px-2 py-0.5 text-[10px] font-medium text-primary">
        Live
      </span>
      <div className="grid grid-cols-5 gap-2.5">
        {tiles.map((Icon, idx) =>
          Icon === null ? (
            <div
              key="center"
              className="flex size-12 items-center justify-center rounded-xl border border-primary/35 bg-accent-soft text-primary shadow-brand"
            >
              <Send className="size-5" strokeWidth={2.2} />
            </div>
          ) : (
            <div
              key={idx}
              className="flex size-12 items-center justify-center rounded-xl border border-border/80 bg-surface-raised/35 text-text-3/70"
            >
              <Icon className="size-4" />
            </div>
          )
        )}
      </div>
    </div>
  );
}

function DraftVisual() {
  return (
    <div className="relative flex h-56 items-end justify-center overflow-hidden px-6 pt-8 [mask-image:linear-gradient(to_bottom,black_62%,transparent_100%)]">
      <div className="relative w-full max-w-[270px]">
        <div className="mx-3 h-3 rounded-t-xl border border-b-0 border-border/60 bg-surface-raised/30" />
        <div className="rounded-t-xl border border-b-0 border-border bg-surface-raised/25 p-4 backdrop-blur-xs">
          <div className="mb-3 flex items-center justify-between">
            <span className="flex size-6 items-center justify-center rounded-md bg-accent-soft text-primary">
              <Sparkles className="size-3.5" />
            </span>
            <span className="font-mono text-[10px] text-text-3">118 words</span>
          </div>
          <p className="text-sm font-medium text-text-1">Gemini outreach draft</p>
          <p className="mt-0.5 text-[11px] text-text-3">MX verified · 1m ago</p>
          <div className="mt-3 space-y-1.5 border-t border-border/70 pt-3">
            <p className="text-[11px] font-medium text-text-2">Context</p>
            <p className="text-[11px] leading-relaxed text-text-3">
              Noticed Kestrel is rebuilding the onboarding flow in React and Node...
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}

function PipelineVisual() {
  const rows = [
    { label: "Aurora Health", meta: "200 OK · 0.8s", dot: "bg-positive" },
    { label: "Northwind Labs", meta: "Sending now", dot: "bg-warning" },
    { label: "Kestrel Systems", meta: "MX verified", dot: "bg-info" },
  ];

  return (
    <div className="relative flex h-56 items-center justify-center overflow-hidden px-6 pt-6 [mask-image:linear-gradient(to_bottom,black_65%,transparent_100%)]">
      <div className="w-full max-w-[275px] text-left">
        <div className="flex items-center gap-2 text-xs font-medium text-text-1">
          <CheckCircle2 className="size-3.5 text-primary" />
          <span>Auto-send queue</span>
        </div>
        <div className="mt-2.5 ml-1.5 border-l border-border pl-4">
          <div className="flex items-center gap-2 text-xs text-text-2">
            <Send className="size-3 text-text-3" />
            <span>Ready to send</span>
          </div>
          <div className="mt-2.5 space-y-2.5 pl-2">
            {rows.map((row) => (
              <div key={row.label} className="flex items-center justify-between gap-2 text-[11px]">
                <span className="flex items-center gap-2 font-medium text-text-2">
                  <span className={`size-2 rounded-full ${row.dot}`} />
                  {row.label}
                </span>
                <span className="font-mono text-[10px] text-text-3">{row.meta}</span>
              </div>
            ))}
            <p className="pt-0.5 font-mono text-[10px] text-text-3/80">
              + 30s drip interval
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}

const STEPS = [
  {
    title: "Ingest",
    description:
      "Bulk-add companies from Naukri, Indeed, and LinkedIn — deduped and filtered automatically.",
    href: "#features",
    visual: <IngestVisual />,
  },
  {
    title: "AI Drafts",
    description:
      "Turn each company's site and job post into sharp, MX-verified plain-text outreach.",
    href: "#security",
    visual: <DraftVisual />,
  },
  {
    title: "Queue, history, guardrails",
    description:
      "A clear pipeline from 30s drip delivery to full searchable sent history.",
    href: "#final-cta",
    visual: <PipelineVisual />,
  },
];

export function HowItWorks() {
  return (
    <section id="how-it-works" className="px-5 py-16 sm:px-8 sm:py-20">
      <div className="mx-auto max-w-6xl">
        <Reveal className="mx-auto mb-10 max-w-2xl text-center sm:mb-12">
          <h2 className="text-balance text-3xl font-semibold tracking-tight text-text-1 sm:text-4xl">
            Click, click, applied.
          </h2>
          <p className="mt-3 text-text-2">
            Three steps between a job posting and a sent application.
          </p>
        </Reveal>

        <Reveal
          stagger
          className="grid grid-cols-1 divide-y divide-border overflow-hidden rounded-xl border border-border lg:grid-cols-3 lg:divide-x lg:divide-y-0"
        >
          {STEPS.map((step) => (
            <div key={step.title} className="group flex flex-col justify-between">
              {step.visual}
              <div className="flex items-end justify-between gap-4 p-6 pt-2 sm:p-7 sm:pt-3">
                <p className="text-sm leading-relaxed text-text-2">
                  <span className="font-semibold text-text-1">{step.title}.</span>{" "}
                  {step.description}
                </p>
                <a
                  href={step.href}
                  aria-label={`Learn more about ${step.title}`}
                  className="flex size-8 shrink-0 items-center justify-center rounded-full border border-border text-text-2 transition-colors hover:border-border-strong hover:text-text-1"
                >
                  <ArrowRight className="size-3.5 transition-transform group-hover:translate-x-0.5" />
                </a>
              </div>
            </div>
          ))}
        </Reveal>
      </div>
    </section>
  );
}
