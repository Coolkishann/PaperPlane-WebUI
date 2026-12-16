"use client";

import { useState } from "react";
import Image from "next/image";
import { Ban, CheckCircle2, KeyRound, Lock, Mail, ShieldCheck } from "lucide-react";
import { Reveal } from "@/components/reveal";

const POINTS = [
  {
    id: "mx",
    icon: ShieldCheck,
    title: "MX verification on every send",
    description:
      "Before anything goes out, Paperplane resolves the domain's DNS MX records and blocks sends to addresses that don't exist.",
  },
  {
    id: "blacklist",
    icon: Ban,
    title: "Standing blacklist",
    description:
      "Company names, emails, and websites can be permanently blocked across ingestion, queueing, and auto-send — no accidental re-sends.",
  },
  {
    id: "plaintext",
    icon: Mail,
    title: "Plain text, no tracking",
    description:
      "Every email sends as plain text with a resume attachment — no HTML, no pixels, nothing that trips a spam filter.",
  },
  {
    id: "secrets",
    icon: KeyRound,
    title: "Secrets stay in the environment",
    description:
      "SMTP credentials, the Gemini key, and the ingestion token all live in environment variables — bearer-protected endpoints, nothing hardcoded.",
  },
] as const;

function MxVisual() {
  const lookups = [
    { domain: "kestrel.io", mx: "10 aspmx.l.google.com", status: "MX valid", ok: true },
    { domain: "svaaya.com", mx: "10 mx.zoho.in", status: "MX valid", ok: true },
    { domain: "invalid-co.xyz", mx: "ENOTFOUND / ENODATA", status: "Blocked", ok: false },
  ];

  return (
    <div className="flex h-full w-full flex-col justify-center p-6 sm:p-8 [mask-image:radial-gradient(ellipse_92%_88%_at_50%_50%,black_55%,transparent_100%)]">
      <div className="rounded-xl border border-border bg-surface-raised/35 p-5">
        <div className="flex items-center justify-between border-b border-border pb-3">
          <div className="flex items-center gap-2 text-xs font-medium text-text-1">
            <ShieldCheck className="size-4 text-primary" />
            <span>dns.resolveMx() pre-flight</span>
          </div>
          <span className="font-mono text-[11px] text-positive">Active</span>
        </div>
        <div className="mt-4 space-y-3">
          {lookups.map((row) => (
            <div
              key={row.domain}
              className="flex items-center justify-between gap-3 rounded-lg border border-border/80 px-3.5 py-2.5 text-xs"
            >
              <div>
                <p className="font-mono font-medium text-text-1">{row.domain}</p>
                <p className="mt-0.5 font-mono text-[11px] text-text-3">{row.mx}</p>
              </div>
              <span
                className={`rounded-full px-2.5 py-0.5 font-mono text-[11px] ${
                  row.ok
                    ? "bg-positive-soft text-positive"
                    : "bg-negative-soft text-negative"
                }`}
              >
                {row.status}
              </span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

function BlacklistVisual() {
  const rules = [
    { scope: "Company", value: "shvx", hit: "Blocked at /api/ingest/jobs" },
    { scope: "Generic", value: "noreply@ / info@ / sales@", hit: "Filtered before queue" },
    { scope: "Board URL", value: "linkedin.com / naukri.com", hit: "Excluded from website field" },
  ];

  return (
    <div className="flex h-full w-full flex-col justify-center p-6 sm:p-8 [mask-image:radial-gradient(ellipse_92%_88%_at_50%_50%,black_55%,transparent_100%)]">
      <div className="rounded-xl border border-border bg-surface-raised/35 p-5">
        <div className="flex items-center justify-between border-b border-border pb-3">
          <div className="flex items-center gap-2 text-xs font-medium text-text-1">
            <Ban className="size-4 text-negative" />
            <span>Standing Blacklist Guard</span>
          </div>
          <span className="font-mono text-[11px] text-text-3">4 checkpoints</span>
        </div>
        <div className="mt-4 space-y-3">
          {rules.map((r) => (
            <div
              key={r.scope}
              className="flex items-center justify-between gap-3 rounded-lg border border-border/80 px-3.5 py-2.5 text-xs"
            >
              <div>
                <p className="font-mono font-medium text-text-1">{r.value}</p>
                <p className="mt-0.5 text-[11px] text-text-3">{r.hit}</p>
              </div>
              <span className="rounded-md border border-border px-2 py-0.5 font-mono text-[10px] text-text-2">
                {r.scope}
              </span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

function PlainTextVisual() {
  return (
    <div className="relative flex h-full w-full items-center justify-center overflow-hidden p-5 sm:p-7">
      <div className="relative h-64 w-full overflow-hidden rounded-xl [mask-image:radial-gradient(ellipse_92%_88%_at_50%_46%,black_48%,transparent_98%)] sm:h-72">
        <Image
          src="/assets/history-email.png"
          alt="Plain-text email body sent by Paperplane"
          width={1024}
          height={521}
          className="h-auto w-[155%] max-w-none -translate-x-[5%] -translate-y-[42%]"
        />
        <div
          aria-hidden
          className="pointer-events-none absolute inset-x-0 bottom-0 h-1/3 backdrop-blur-[2px] [mask-image:linear-gradient(to_bottom,transparent,black_85%)]"
        />
      </div>
    </div>
  );
}

function SecretsVisual() {
  const vars = [
    { key: "GEMINI_API_KEY", val: "••••••••••••••••••••" },
    { key: "EMAIL_PASS", val: "••••••••••••••••••••" },
    { key: "INGEST_SECRET", val: "Bearer •••••••••••••" },
    { key: "DATABASE_URL", val: "postgres://••••••••••" },
  ];

  return (
    <div className="flex h-full w-full flex-col justify-center p-6 sm:p-8 [mask-image:radial-gradient(ellipse_92%_88%_at_50%_50%,black_55%,transparent_100%)]">
      <div className="rounded-xl border border-border bg-surface-raised/35 p-5">
        <div className="flex items-center justify-between border-b border-border pb-3">
          <div className="flex items-center gap-2 text-xs font-medium text-text-1">
            <Lock className="size-4 text-primary" />
            <span>Environment isolation</span>
          </div>
          <span className="flex items-center gap-1 font-mono text-[11px] text-positive">
            <CheckCircle2 className="size-3" /> Server-only
          </span>
        </div>
        <div className="mt-4 space-y-2.5 font-mono text-xs">
          {vars.map((v) => (
            <div
              key={v.key}
              className="flex items-center justify-between rounded-lg border border-border/80 px-3.5 py-2"
            >
              <span className="text-text-1">{v.key}</span>
              <span className="text-text-3">{v.val}</span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

const VISUALS: Record<(typeof POINTS)[number]["id"], React.ReactNode> = {
  mx: <MxVisual />,
  blacklist: <BlacklistVisual />,
  plaintext: <PlainTextVisual />,
  secrets: <SecretsVisual />,
};

export function Security() {
  const [active, setActive] = useState<(typeof POINTS)[number]["id"]>("mx");

  return (
    <section id="security" className="bg-surface-raised/60 px-5 py-16 sm:px-8 sm:py-20">
      <div className="mx-auto max-w-6xl">
        <Reveal className="mx-auto mb-10 max-w-2xl text-center sm:mb-12">
          <h2 className="text-balance text-3xl font-semibold tracking-tight text-text-1 sm:text-4xl">
            Built to not get you blocked
          </h2>
          <p className="mt-3 text-text-2">
            Outreach automation only works if it stays trustworthy — to
            mail servers and to the people reading it.
          </p>
        </Reveal>

        <Reveal className="grid grid-cols-1 items-stretch gap-8 lg:grid-cols-12">
          {/* Left: 4 rows */}
          <div className="flex flex-col divide-y divide-border border-y border-border lg:col-span-5">
            {POINTS.map((point) => {
              const isActive = active === point.id;
              return (
                <button
                  key={point.id}
                  type="button"
                  onClick={() => setActive(point.id)}
                  onMouseEnter={() => setActive(point.id)}
                  className={`flex flex-1 items-start gap-4 border-l-2 px-4 py-5 text-left transition-colors ${
                    isActive
                      ? "border-l-primary bg-accent-soft/35"
                      : "border-l-transparent hover:bg-surface-raised/50"
                  }`}
                >
                  <span
                    className={`mt-0.5 flex size-9 shrink-0 items-center justify-center rounded-lg transition-colors ${
                      isActive
                        ? "bg-primary text-primary-foreground"
                        : "bg-accent-soft text-primary"
                    }`}
                  >
                    <point.icon className="size-4.5" />
                  </span>
                  <div>
                    <h3 className="text-base font-semibold text-text-1">
                      {point.title}
                    </h3>
                    <p className="mt-1 text-sm leading-relaxed text-text-2">
                      {point.description}
                    </p>
                  </div>
                </button>
              );
            })}
          </div>

          {/* Right: Big related visual */}
          <div className="relative flex min-h-[340px] items-center justify-center overflow-hidden rounded-2xl border border-border lg:col-span-7">
            <div
              aria-hidden
              className="pointer-events-none absolute inset-0 -z-10 bg-[radial-gradient(ellipse_70%_70%_at_50%_50%,color-mix(in_oklab,var(--accent)_14%,transparent),transparent_75%)]"
            />
            {VISUALS[active]}
          </div>
        </Reveal>
      </div>
    </section>
  );
}
