const LINES: { tone: "info" | "positive" | "negative" | "warning"; text: string }[] = [
  { tone: "info", text: "queued  Kestrel Systems  <hr@kestrel.io>" },
  { tone: "positive", text: "sent    Aurora Health   200 OK  0.8s" },
  { tone: "warning", text: "waiting next send in 30s" },
  { tone: "negative", text: "failed  no-mx-record    skipped" },
  { tone: "positive", text: "sent    Northwind Labs  200 OK  1.1s" },
];

const TONE_DOT: Record<string, string> = {
  info: "bg-info",
  positive: "bg-positive",
  negative: "bg-negative",
  warning: "bg-warning",
};

const TONE_TEXT: Record<string, string> = {
  info: "text-info",
  positive: "text-positive",
  negative: "text-negative",
  warning: "text-warning",
};

export function LogMockup() {
  return (
    <div className="w-full overflow-hidden rounded-xl border border-border bg-[var(--text-1)] shadow-brand-lg">
      <div className="flex items-center gap-1.5 border-b border-white/10 px-4 py-3">
        <span className="size-2 rounded-full bg-negative/70" />
        <span className="size-2 rounded-full bg-warning/70" />
        <span className="size-2 rounded-full bg-positive/70" />
        <span className="ml-2 text-[11px] text-white/40">auto-send — live</span>
      </div>
      <div className="space-y-1.5 px-4 py-4 font-mono text-[12px]">
        {LINES.map((line, i) => (
          <div key={i} className="flex items-center gap-2">
            <span className={`size-1.5 shrink-0 rounded-full ${TONE_DOT[line.tone]}`} />
            <span className={TONE_TEXT[line.tone]}>{line.text}</span>
          </div>
        ))}
      </div>
    </div>
  );
}
