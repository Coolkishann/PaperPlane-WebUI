"use client";

import Image from "next/image";
import { Check, Send, ShieldCheck, Sparkles } from "lucide-react";
import { Reveal } from "@/components/reveal";

function FadedScreenshot({
  src,
  alt,
  width,
  height,
  cropClass,
}: {
  src: string;
  alt: string;
  width: number;
  height: number;
  cropClass: string;
}) {
  return (
    <div className="relative flex h-48 w-full items-center justify-center overflow-hidden px-4 pt-4">
      <div className="relative h-full w-full overflow-hidden rounded-lg [mask-image:radial-gradient(ellipse_90%_86%_at_50%_46%,black_44%,transparent_96%)]">
        <Image
          src={src}
          alt={alt}
          width={width}
          height={height}
          className={`h-auto max-w-none ${cropClass}`}
        />
        <div
          aria-hidden
          className="pointer-events-none absolute inset-x-0 bottom-0 h-2/5 backdrop-blur-[2px] [mask-image:linear-gradient(to_bottom,transparent,black_85%)]"
        />
      </div>
    </div>
  );
}

function MxCheckVisual() {
  const checks = [
    { label: "Email syntax validated", done: true },
    { label: "DNS MX record resolved", done: true },
    { label: "Blacklist filter checked", done: true },
    { label: "Plain-text + PDF attached", done: false },
  ];

  return (
    <div className="relative flex h-48 w-full items-center justify-center overflow-hidden px-5 pt-4 [mask-image:radial-gradient(ellipse_88%_84%_at_50%_45%,black_42%,transparent_96%)]">
      <div className="w-full max-w-[240px] rounded-xl border border-border bg-surface-raised/35 p-3.5 backdrop-blur-xs">
        <div className="flex items-center justify-between border-b border-border/70 pb-2">
          <span className="flex items-center gap-1.5 text-xs font-medium text-text-1">
            <ShieldCheck className="size-3.5 text-primary" />
            MX Guard
          </span>
          <span className="h-4 w-7 rounded-full bg-primary p-0.5">
            <span className="ml-auto block size-3 rounded-full bg-primary-foreground" />
          </span>
        </div>
        <div className="mt-2.5 space-y-2">
          {checks.map((item) => (
            <div key={item.label} className="flex items-center gap-2 text-[11px]">
              <span
                className={`flex size-3.5 items-center justify-center rounded border ${
                  item.done
                    ? "border-primary/40 bg-accent-soft text-primary"
                    : "border-border text-transparent"
                }`}
              >
                <Check className="size-2.5" />
              </span>
              <span className={item.done ? "text-text-2" : "text-text-3"}>
                {item.label}
              </span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

function DripScheduleVisual() {
  return (
    <div className="relative flex h-48 w-full items-center justify-center overflow-hidden px-5 pt-4 [mask-image:radial-gradient(ellipse_88%_84%_at_50%_45%,black_42%,transparent_96%)]">
      <div className="w-full max-w-[250px] rounded-xl border border-border bg-surface-raised/35 p-4 backdrop-blur-xs">
        <p className="text-xs font-medium text-text-1">Auto-send pacing</p>
        <div className="mt-3 flex flex-wrap items-center gap-1.5 font-mono text-[11px] text-text-2">
          <span className="rounded-md border border-border px-2 py-0.5">Every</span>
          <span className="rounded-md border border-primary/35 bg-accent-soft px-2 py-0.5 text-primary">
            30
          </span>
          <span className="rounded-md border border-border px-2 py-0.5">seconds</span>
          <span className="rounded-md border border-border px-2 py-0.5">SSE</span>
        </div>
        <div className="mt-3.5 border-t border-border/70 pt-2.5 text-[11px] text-text-3">
          Streams sent, failed &amp; tick events live with instant abort.
        </div>
      </div>
    </div>
  );
}

function IngestVisual() {
  const sources = [
    { name: "Naukri", count: "Deduped" },
    { name: "Indeed", count: "Email extracted" },
    { name: "LinkedIn", count: "Role matched" },
  ];

  return (
    <div className="relative flex h-48 w-full items-center justify-center overflow-hidden px-5 pt-4 [mask-image:radial-gradient(ellipse_88%_84%_at_50%_45%,black_42%,transparent_96%)]">
      <div className="w-full max-w-[245px] space-y-2">
        <div className="flex items-center justify-between px-1 font-mono text-[10px] text-text-3">
          <span>POST /api/ingest/jobs</span>
          <span className="text-primary">Bearer</span>
        </div>
        {sources.map((s) => (
          <div
            key={s.name}
            className="flex items-center justify-between rounded-lg border border-border bg-surface-raised/30 px-3 py-2 text-xs"
          >
            <span className="font-medium text-text-1">{s.name}</span>
            <span className="font-mono text-[10px] text-text-3">{s.count}</span>
          </div>
        ))}
      </div>
    </div>
  );
}

function BlacklistVisual() {
  const blocked = ["Lorem", "noreply@", "linkedin.com"];

  return (
    <div className="relative flex h-48 w-full items-center justify-center overflow-hidden px-5 pt-4 [mask-image:radial-gradient(ellipse_88%_84%_at_50%_45%,black_42%,transparent_96%)]">
      <div className="w-full max-w-[240px] rounded-xl border border-border bg-surface-raised/30 p-3.5">
        <p className="font-mono text-[10px] uppercase tracking-wider text-text-3">
          Blocked patterns
        </p>
        <div className="mt-2.5 space-y-1.5">
          {blocked.map((rule) => (
            <div
              key={rule}
              className="flex items-center justify-between rounded-md border border-border/70 px-2.5 py-1.5 font-mono text-[11px] text-text-2"
            >
              <span>{rule}</span>
              <span className="text-[10px] text-negative">blocked</span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

function TemplateVisual() {
  return (
    <div className="relative flex h-48 w-full items-center justify-center overflow-hidden px-5 pt-4 [mask-image:radial-gradient(ellipse_88%_84%_at_50%_45%,black_42%,transparent_96%)]">
      <div className="w-full max-w-[250px] rounded-xl border border-border bg-surface-raised/30 p-3.5 font-mono text-[11px] leading-relaxed text-text-2">
        <p className="text-[10px] text-text-3">Template · Cold Outreach</p>
        <p className="mt-2">
          Hi team at{" "}
          <span className="rounded bg-accent-soft px-1 text-primary">
            {"{{company}}"}
          </span>
          ,
        </p>
        <p className="mt-1 text-text-3">
          Saw your opening in{" "}
          <span className="rounded bg-accent-soft px-1 text-primary">
            {"{{area}}"}
          </span>{" "}
          and attached my resume...
        </p>
      </div>
    </div>
  );
}

function AutoSendQueueVisual() {
  const rows = [
    { name: "Spectrum Optiks", status: "Sent", tone: "bg-positive-soft text-positive" },
    { name: "Kibo Solutions", status: "Sending", tone: "bg-accent-soft text-primary" },
    { name: "Yatzon", status: "Pending", tone: "bg-surface-raised text-text-3" },
  ];

  return (
    <div className="relative flex h-48 w-full items-center justify-center overflow-hidden px-5 pt-4 [mask-image:radial-gradient(ellipse_88%_84%_at_50%_45%,black_42%,transparent_96%)]">
      <div className="w-full max-w-[260px] rounded-xl border border-border bg-surface-raised/35 p-3.5 backdrop-blur-xs">
        <div className="flex items-center justify-between border-b border-border/70 pb-2">
          <span className="flex items-center gap-1.5 text-xs font-medium text-text-1">
            <Send className="size-3 text-primary" />
            Auto-send
          </span>
          <span className="rounded-md bg-primary px-2 py-0.5 font-mono text-[10px] font-medium text-primary-foreground">
            00:24
          </span>
        </div>
        <div className="mt-2.5 space-y-1.5">
          {rows.map((row) => (
            <div
              key={row.name}
              className="flex items-center justify-between rounded-md border border-border/60 px-2.5 py-1 text-[11px]"
            >
              <span className="truncate font-medium text-text-2">{row.name}</span>
              <span className={`rounded-full px-2 py-0.5 font-mono text-[9px] ${row.tone}`}>
                {row.status}
              </span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

function AiWriterVisual() {
  return (
    <div className="relative flex h-48 w-full items-center justify-center overflow-hidden px-5 pt-4 [mask-image:radial-gradient(ellipse_88%_84%_at_50%_45%,black_42%,transparent_96%)]">
      <div className="w-full max-w-[260px] rounded-xl border border-border bg-surface-raised/35 p-3.5 backdrop-blur-xs">
        <div className="flex items-center justify-between border-b border-border/70 pb-2">
          <span className="flex items-center gap-1.5 text-xs font-medium text-text-1">
            <Sparkles className="size-3.5 text-primary" />
            Gemini Writer
          </span>
          <span className="font-mono text-[10px] text-primary">118w</span>
        </div>
        <div className="mt-2 flex gap-1.5 font-mono text-[9px] text-text-3">
          <span className="rounded border border-border/70 px-1.5 py-0.5">site context</span>
          <span className="rounded border border-border/70 px-1.5 py-0.5">job posting</span>
        </div>
        <div className="mt-2.5 space-y-1 font-mono text-[10.5px] leading-relaxed text-text-2">
          <p className="text-text-1">Hi,</p>
          <p className="text-text-3">
            Your posting asks for React &amp; Node work — attached my resume for
            consideration.
          </p>
        </div>
      </div>
    </div>
  );
}

const FEATURES = [
  {
    title: "Auto-send queue",
    description:
      "Queues every ready company, verifies MX records, and drip-sends one every 30 seconds.",
    visual: <AutoSendQueueVisual />,
  },
  {
    title: "One dashboard for the hunt",
    description:
      "Live counts on ready-to-send, applied, and sent-this-week with instant search and filter pills.",
    visual: (
      <FadedScreenshot
        src="/assets/image.png"
        alt="Paperplane companies dashboard"
        width={1918}
        height={958}
        cropClass="w-[155%] -translate-x-[3%] -translate-y-[22%]"
      />
    ),
  },
  {
    title: "Context-aware AI writer",
    description:
      "Reads the company's site and actual job posting before drafting — under 130 words, zero fluff.",
    visual: <AiWriterVisual />,
  },
  {
    title: "Full sent history",
    description:
      "Every application you've sent, searchable and expandable with the exact email body delivered.",
    visual: (
      <FadedScreenshot
        src="/assets/history-list.png"
        alt="Paperplane sent history table"
        width={1024}
        height={521}
        cropClass="w-[142%] -translate-x-[4%] -translate-y-[15%]"
      />
    ),
  },
  {
    title: "MX & deliverability guard",
    description:
      "Resolves DNS MX records before every send and enforces plain-text-only delivery with no pixels.",
    visual: <MxCheckVisual />,
  },
  {
    title: "30-second SSE pacing",
    description:
      "Live Server-Sent Events stream with countdown ticks, rolling logs, and immediate stop control.",
    visual: <DripScheduleVisual />,
  },
  {
    title: "Scraper ingestion",
    description:
      "Bulk-ingest postings from Naukri, Indeed, and LinkedIn with automatic name normalization and dedupe.",
    visual: <IngestVisual />,
  },
  {
    title: "Standing blacklist",
    description:
      "Permanently block domains, emails, and company names across ingestion, queueing, and sends.",
    visual: <BlacklistVisual />,
  },
  {
    title: "Templates & manual compose",
    description:
      "Reusable variable templates and a manual compose flow for one-off outreach automation shouldn't touch.",
    visual: <TemplateVisual />,
  },
];

export function FeatureGrid() {
  return (
    <section id="features" className="px-5 py-16 sm:px-8 sm:py-20">
      <div className="mx-auto max-w-6xl">
        <Reveal className="mx-auto mb-10 max-w-2xl text-center sm:mb-12">
          <h2 className="text-balance text-3xl font-semibold tracking-tight text-text-1 sm:text-4xl">
            Everything the hunt needs, nothing it doesn&apos;t
          </h2>
          <p className="mt-3 text-text-2">
            Every view, guardrail, and automation loop built for one focused job
            search.
          </p>
        </Reveal>

        <Reveal
          stagger
          className="grid grid-cols-1 gap-px overflow-hidden rounded-xl border border-border bg-border md:grid-cols-3"
        >
          {FEATURES.map((feature) => (
            <div
              key={feature.title}
              className="flex flex-col justify-between bg-background"
            >
              {feature.visual}
              <div className="p-6 pt-2">
                <h3 className="text-base font-semibold text-text-1">
                  {feature.title}
                </h3>
                <p className="mt-1.5 text-sm leading-relaxed text-text-2">
                  {feature.description}
                </p>
              </div>
            </div>
          ))}
        </Reveal>
      </div>
    </section>
  );
}
