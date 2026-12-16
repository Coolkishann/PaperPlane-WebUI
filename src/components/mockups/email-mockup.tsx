import { Sparkles } from "lucide-react";

export function EmailMockup() {
  return (
    <div className="w-full overflow-hidden rounded-xl border border-border">
      <div className="flex items-center gap-2 border-b border-border px-4 py-3">
        <Sparkles className="size-3.5 text-primary" />
        <span className="text-xs font-medium text-text-2">Generated for Kestrel Systems</span>
      </div>
      <div className="space-y-2 px-4 py-4 font-mono text-[12.5px] leading-relaxed text-text-2">
        <p className="text-text-1">Hi,</p>
        <p>
          I came across Kestrel&apos;s posting for a Full-Stack Developer and
          noticed you&apos;re rebuilding the onboarding flow in React and Node.
        </p>
        <p>
          I&apos;ve spent the last year shipping full-stack features in
          React, Next.js, and Postgres, most recently a queue system handling
          live state over SSE.
        </p>
        <p>
          Resume attached — happy to walk through the codebase whenever
          works.
        </p>
        <p className="pt-1 text-text-3">— Sent automatically, MX-verified before delivery</p>
      </div>
    </div>
  );
}
