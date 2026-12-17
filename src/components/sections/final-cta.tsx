import { VButton } from "@/components/ui/v-button";
import { Reveal } from "@/components/reveal";

export function FinalCta() {
  return (
    <section id="final-cta" className="px-5 pb-16 sm:px-8 sm:pb-20">
      <Reveal className="relative mx-auto max-w-6xl overflow-hidden rounded-3xl border border-border bg-[#15130f] px-6 py-24 text-center shadow-brand-lg sm:px-12 sm:py-32">
        {/* Sweeping theme accent glow wave */}
        <div
          aria-hidden
          className="pointer-events-none absolute -bottom-28 -left-20 h-72 w-[125%] -rotate-6 rounded-[100%] bg-[radial-gradient(ellipse_65%_80%_at_28%_75%,rgba(255,139,77,0.72),rgba(194,65,12,0.45)_45%,transparent_75%)] blur-2xl"
        />
        <div
          aria-hidden
          className="pointer-events-none absolute -bottom-16 -left-10 h-48 w-3/4 rounded-[100%] bg-[radial-gradient(ellipse_at_center,rgba(255,160,107,0.55),transparent_72%)] blur-xl"
        />

        <div className="relative flex flex-col items-center">
          <h2 className="text-balance max-w-2xl text-3xl font-semibold tracking-tight text-[#f3ede3] sm:text-5xl sm:leading-[1.12]">
            Built for the future.
            <br />
            Available today.
          </h2>
          <p className="mt-5 max-w-md text-sm leading-relaxed text-[#b9b0a1] sm:text-base">
            You pick the companies.
            <br />
            Paperplane handles the research, writing, and sending.
          </p>
          <div className="mt-9">
            <VButton
              href="mailto:kishanvishwakarma6414@gmail.com"
              variant="contrast"
              size="lg"
              arrow
            >
              Start sending
            </VButton>
          </div>
        </div>
      </Reveal>
    </section>
  );
}
