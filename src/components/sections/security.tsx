import {
  ArrowRight,
  Ban,
  Check,
  FileText,
  Filter,
  Globe,
  Mail,
  Paperclip,
  ShieldAlert,
  ShieldCheck,
  X,
} from "lucide-react";
import { Reveal } from "@/components/reveal";

function MxHubVisual() {
  const leftEmails = ["hr@kestrel.io", "jobs@svaaya.com", "team@northwind.dev"];
  const rightResults = [
    { label: "aspmx.google", ok: true },
    { label: "mx.zoho.in", ok: true },
    { label: "ENOTFOUND", ok: false },
  ];

  return (
    <div className="relative overflow-hidden rounded-2xl border border-white/10 bg-[#191612] p-6 text-[#f3ede3] shadow-brand sm:p-9">
      <div className="relative mx-auto flex max-w-[440px] items-center justify-between gap-2 sm:gap-4">
        <svg
          aria-hidden
          viewBox="0 0 440 240"
          className="pointer-events-none absolute inset-0 h-full w-full"
          fill="none"
        >
          <path d="M 64 42 H 168 V 72" stroke="#ff8b4d" strokeOpacity="0.45" strokeWidth="1.25" strokeDasharray="3 3" />
          <path d="M 64 120 H 146" stroke="#ff8b4d" strokeOpacity="0.45" strokeWidth="1.25" strokeDasharray="3 3" />
          <path d="M 64 198 H 168 V 168" stroke="#ff8b4d" strokeOpacity="0.45" strokeWidth="1.25" strokeDasharray="3 3" />
          <path d="M 376 42 H 272 V 72" stroke="#5fd27a" strokeOpacity="0.45" strokeWidth="1.25" strokeDasharray="3 3" />
          <path d="M 376 120 H 294" stroke="#5fd27a" strokeOpacity="0.45" strokeWidth="1.25" strokeDasharray="3 3" />
          <path d="M 376 198 H 272 V 168" stroke="#ff7b7b" strokeOpacity="0.45" strokeWidth="1.25" strokeDasharray="3 3" />
          <circle cx="168" cy="72" r="3" fill="#ff8b4d" />
          <circle cx="146" cy="120" r="3" fill="#ff8b4d" />
          <circle cx="168" cy="168" r="3" fill="#ff8b4d" />
          <circle cx="272" cy="72" r="3" fill="#5fd27a" />
          <circle cx="294" cy="120" r="3" fill="#5fd27a" />
          <circle cx="272" cy="168" r="3" fill="#ff7b7b" />
        </svg>

        <div className="relative z-10 flex flex-col gap-4">
          {leftEmails.map((email) => (
            <div
              key={email}
              className="flex flex-col items-center gap-1.5 rounded-full border border-white/10 bg-[#221e19] px-2 py-2 shadow-[0_6px_18px_rgba(0,0,0,0.35)]"
              title={email}
            >
              <span className="flex size-7 items-center justify-center rounded-full bg-[#2b251f] text-[#f3ede3]">
                <Mail className="size-3.5" />
              </span>
              <span className="px-1 font-mono text-[9px] font-medium text-[#b9b0a1]">
                {email.split("@")[1]}
              </span>
            </div>
          ))}
        </div>

        <div className="relative z-10 w-36 rounded-xl border border-[#ff8b4d]/30 bg-[#211d18] shadow-[0_14px_34px_rgba(0,0,0,0.45)] sm:w-40">
          <div className="flex items-center gap-1 border-b border-white/10 px-3 py-2">
            <span className="size-2 rounded-full bg-[#ff5f56]" />
            <span className="size-2 rounded-full bg-[#ffbd2e]" />
            <span className="size-2 rounded-full bg-[#27c93f]" />
            <span className="ml-1.5 font-mono text-[9px] text-[#847b6d]">resolveMx</span>
          </div>
          <div className="flex h-24 flex-col items-center justify-center gap-1.5 px-3 text-center">
            <span className="flex size-10 items-center justify-center rounded-xl bg-[#ff8b4d] text-[#1d1106]">
              <ShieldCheck className="size-5" />
            </span>
            <span className="font-mono text-[10px] font-medium text-[#f3ede3]">
              DNS MX Check
            </span>
          </div>
        </div>

        <div className="relative z-10 flex flex-col gap-4">
          {rightResults.map((res) => (
            <div
              key={res.label}
              className="flex flex-col items-center gap-1.5 rounded-full border border-white/10 bg-[#221e19] px-2 py-2 shadow-[0_6px_18px_rgba(0,0,0,0.35)]"
            >
              <span
                className={`flex size-7 items-center justify-center rounded-full ${
                  res.ok
                    ? "bg-[#5fd27a]/15 text-[#5fd27a]"
                    : "bg-[#ff7b7b]/15 text-[#ff7b7b]"
                }`}
              >
                {res.ok ? (
                  <Check className="size-3.5" strokeWidth={2.5} />
                ) : (
                  <X className="size-3.5" strokeWidth={2.5} />
                )}
              </span>
              <span className="px-1 font-mono text-[9px] font-medium text-[#b9b0a1]">
                {res.label}
              </span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

function BlacklistGateVisual() {
  const blockedItems = [
    { label: "Lorem", tag: "Company" },
    { label: "noreply@acme.io", tag: "Generic" },
    { label: "linkedin.com/jobs", tag: "Job board" },
  ];

  return (
    <div className="relative overflow-hidden rounded-2xl border border-white/10 bg-[#191612] p-6 text-[#f3ede3] shadow-brand sm:p-9">
      <div className="mx-auto max-w-[440px] space-y-4">
        <div className="flex items-center justify-between border-b border-white/10 pb-3">
          <div className="flex items-center gap-2 text-xs font-semibold text-[#f3ede3]">
            <Filter className="size-4 text-[#ff8b4d]" />
            <span>4-Stage Blacklist Filter</span>
          </div>
          <span className="rounded-full border border-white/10 bg-[#24201a] px-2.5 py-0.5 font-mono text-[10px] text-[#b9b0a1]">
            Ingest → Queue → Send
          </span>
        </div>

        <div className="grid grid-cols-1 gap-2.5 sm:grid-cols-12 sm:items-center">
          <div className="space-y-2 sm:col-span-7">
            {blockedItems.map((item) => (
              <div
                key={item.label}
                className="flex items-center justify-between rounded-lg border border-[#ff7b7b]/25 bg-[#ff7b7b]/10 px-3 py-2"
              >
                <div className="flex items-center gap-2">
                  <Ban className="size-3.5 text-[#ff7b7b]" />
                  <span className="font-mono text-[11px] font-medium text-[#f3ede3]">
                    {item.label}
                  </span>
                </div>
                <span className="rounded bg-[#191612]/80 px-1.5 py-0.5 font-mono text-[9px] text-[#ff7b7b]">
                  {item.tag}
                </span>
              </div>
            ))}
          </div>

          <div className="hidden items-center justify-center sm:col-span-1 sm:flex">
            <ArrowRight className="size-4 text-[#847b6d]" />
          </div>

          <div className="flex flex-col justify-between gap-2.5 rounded-xl border border-[#5fd27a]/25 bg-[#5fd27a]/10 p-3.5 sm:col-span-4">
            <div className="flex items-center gap-1.5 text-[11px] font-semibold text-[#5fd27a]">
              <ShieldAlert className="size-3.5" />
              <span>Blocked</span>
            </div>
            <p className="font-mono text-xl font-semibold text-[#f3ede3]">3 caught</p>
            <div className="border-t border-[#5fd27a]/20 pt-2">
              <p className="text-[10px] text-[#b9b0a1]">Clean HR lead:</p>
              <p className="mt-0.5 truncate font-mono text-[10px] font-medium text-[#5fd27a]">
                hr@kestrel.io ✓
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

function PlainTextVisual() {
  const stripped = ["No HTML markup", "No 1×1 tracking pixels", "No redirect links"];

  return (
    <div className="relative overflow-hidden rounded-2xl border border-white/10 bg-[#191612] p-6 text-[#f3ede3] shadow-brand sm:p-9">
      <div className="mx-auto max-w-[440px]">
        <div className="mb-3 flex flex-wrap gap-2">
          {stripped.map((tag) => (
            <span
              key={tag}
              className="inline-flex items-center gap-1 rounded-full border border-[#5fd27a]/25 bg-[#5fd27a]/12 px-2.5 py-0.5 text-[10px] font-medium text-[#5fd27a]"
            >
              <Check className="size-2.5" strokeWidth={2.5} />
              {tag}
            </span>
          ))}
        </div>

        <div className="rounded-xl border border-white/10 bg-[#211d18] p-4">
          <div className="flex items-center justify-between border-b border-white/10 pb-2.5 font-mono text-[10px] text-[#b9b0a1]">
            <span>Content-Type: text/plain</span>
            <span className="inline-flex items-center gap-1 text-[#ff8b4d]">
              <Globe className="size-3" />
              SMTP Direct
            </span>
          </div>

          <div className="mt-3 space-y-1.5 font-mono text-[11px] leading-relaxed text-[#f3ede3]">
            <p>Hi,</p>
            <p className="text-[#b9b0a1]">
              I&apos;m writing to apply for the Full-Stack Developer role after
              seeing your React and Node stack...
            </p>
          </div>

          <div className="mt-3.5 flex items-center justify-between rounded-lg border border-white/10 bg-[#191612] px-3 py-2">
            <div className="flex items-center gap-2">
              <FileText className="size-3.5 text-[#ff8b4d]" />
              <span className="font-mono text-[11px] font-medium text-[#f3ede3]">
                Aditya_Maurya_Resume.pdf
              </span>
            </div>
            <span className="inline-flex items-center gap-1 font-mono text-[10px] text-[#5fd27a]">
              <Paperclip className="size-3" />
              Attached
            </span>
          </div>
        </div>
      </div>
    </div>
  );
}

const BLOCKS = [
  {
    title: "MX verification on every send",
    description:
      "Before anything goes out, Paperplane resolves the domain's DNS MX records and blocks sends to addresses that don't exist — keeping bounce rates near zero.",
    visual: <MxHubVisual />,
    reverse: false,
  },
  {
    title: "Standing blacklist",
    description:
      "Company names, emails, and job-board websites can be permanently blocked across ingestion, queueing, and auto-send so you never accidentally re-send.",
    visual: <BlacklistGateVisual />,
    reverse: true,
  },
  {
    title: "Plain text, no tracking",
    description:
      "Every email sends as clean plain text with your PDF resume attached — no HTML templates, no tracking pixels, and nothing that trips a spam filter.",
    visual: <PlainTextVisual />,
    reverse: false,
  },
];

export function Security() {
  return (
    <section id="security" className="px-5 py-16 sm:px-8 sm:py-20">
      <div className="mx-auto max-w-6xl">
        <Reveal className="mx-auto mb-14 max-w-2xl text-center">
          <h2 className="text-balance text-3xl font-semibold tracking-tight text-text-1 sm:text-4xl">
            Built to not get you blocked
          </h2>
          <p className="mt-3 text-text-2">
            Outreach automation only works if it stays trustworthy — to mail
            servers and to the people reading it.
          </p>
        </Reveal>

        <div className="space-y-16 sm:space-y-20">
          {BLOCKS.map((block) => (
            <Reveal
              key={block.title}
              className="grid grid-cols-1 items-center gap-10 lg:grid-cols-12 lg:gap-14"
            >
              <div
                className={`lg:col-span-6 ${
                  block.reverse ? "lg:order-2" : "lg:order-1"
                }`}
              >
                {block.visual}
              </div>

              <div
                className={`lg:col-span-6 ${
                  block.reverse ? "lg:order-1" : "lg:order-2"
                }`}
              >
                <h3 className="text-balance text-2xl font-semibold tracking-tight text-text-1 sm:text-3xl">
                  {block.title}
                </h3>
                <p className="mt-4 max-w-lg text-base leading-relaxed text-text-2">
                  {block.description}
                </p>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
