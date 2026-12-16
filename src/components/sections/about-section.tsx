import { Send } from "lucide-react";
import { Reveal } from "@/components/reveal";

export function AboutSection() {
  return (
    <section id="about" className="px-5 py-16 sm:px-8 sm:py-20">
      <Reveal className="mx-auto flex max-w-3xl flex-col items-center text-center">
        <div className="flex items-center gap-2 text-base font-semibold tracking-tight text-text-1">
          <span className="flex size-7 items-center justify-center rounded-lg bg-primary text-primary-foreground">
            <Send className="size-3.5" strokeWidth={2.4} />
          </span>
          <span>Paperplane</span>
        </div>

        <p className="mt-7 text-balance text-xl leading-snug font-normal tracking-tight text-text-1 sm:text-2xl md:text-[26px]">
          At its core, Paperplane is built for one focused job hunt. It reads
          each company and posting, verifies every MX record, and sends
          plain-text outreach 30 seconds apart — without manual copy-pasting.
        </p>

        <p className="mt-7 text-[11px] font-medium uppercase tracking-[0.14em] text-text-3">
          Single-user outreach pipeline · Next.js, Prisma, Gemini &amp; Nodemailer
        </p>
      </Reveal>
    </section>
  );
}
