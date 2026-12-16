import { Send } from "lucide-react";
import { Reveal } from "@/components/reveal";

export function FounderNote() {
  return (
    <section className="px-5 py-16 sm:px-8 sm:py-20">
      <div className="mx-auto max-w-6xl">
        <Reveal className="mb-8 flex flex-col gap-2">
          <span className="text-xs font-medium uppercase tracking-wider text-primary">
            Why I built this
          </span>
          <h2 className="text-balance text-2xl font-semibold tracking-tight text-text-1 sm:text-3xl">
            Built from a real job hunt
          </h2>
        </Reveal>

        <Reveal stagger className="grid grid-cols-1 gap-4 lg:grid-cols-12">
          <div className="flex min-h-[320px] flex-col justify-between rounded-2xl border border-border bg-white p-8 text-[#221d16] sm:p-10 lg:col-span-5">
            <p className="text-balance text-xl leading-snug font-medium tracking-tight text-[#221d16] sm:text-2xl">
              &ldquo;I built Paperplane because I was tired of writing the same
              three paragraphs by hand, forty times a week. It&apos;s a
              single-user tool — no team bloat, just the exact pipeline I use
              to apply.&rdquo;
            </p>

            <div className="mt-8 flex items-center gap-4">
              <span className="flex size-9 shrink-0 items-center justify-center rounded-full bg-[#f6f3ec] text-[#c2410c]">
                <Send className="size-4" strokeWidth={2.2} />
              </span>
              <span aria-hidden className="h-8 w-px bg-[#221d16]/15" />
              <div>
                <p className="text-sm font-semibold text-[#221d16]">
                  Aditya Maurya
                </p>
                <p className="text-xs text-[#5d554a]">
                  Creator of Paperplane
                </p>
              </div>
            </div>
          </div>

          <div className="relative flex min-h-[320px] flex-col justify-between overflow-hidden rounded-2xl border border-border bg-[#fdf7f2] p-8 text-[#221d16] sm:p-10 lg:col-span-7">
            {/* Subtle concentric arc watermark matching reference right card */}
            <div
              aria-hidden
              className="pointer-events-none absolute -top-24 -right-28 size-[440px] rounded-full border-[56px] border-[#c2410c]/[0.06]"
            />
            <div
              aria-hidden
              className="pointer-events-none absolute -top-6 -right-10 size-[290px] rounded-full bg-[#c2410c]/[0.05]"
            />

            <p className="relative max-w-xl text-balance text-xl leading-snug font-medium tracking-tight text-[#221d16] sm:text-2xl">
              &ldquo;With Paperplane&apos;s context-aware AI drafts and
              MX-verified send queue, my daily outreach went from hours of
              manual copy-pasting to one reliable pipeline.&rdquo;
            </p>

            <div className="relative mt-8 flex items-center gap-4">
              <span className="flex size-9 shrink-0 items-center justify-center rounded-full bg-[#221d16] text-xs font-semibold text-[#f6f3ec]">
                KV
              </span>
              <span aria-hidden className="h-8 w-px bg-[#221d16]/15" />
              <div>
                <p className="text-sm font-semibold text-[#221d16]">
                  Kishan Vishwakarma
                </p>
                <p className="text-xs text-[#5d554a]">
                  Full-Stack Developer
                </p>
              </div>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
