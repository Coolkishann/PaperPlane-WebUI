"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import { VButton } from "@/components/ui/v-button";

export function Hero() {
  return (
    <section className="relative overflow-hidden px-5 pt-24 pb-4 sm:px-8 sm:pt-32 sm:pb-8">
      <div
        aria-hidden
        className="pointer-events-none absolute inset-x-0 top-0 -z-10 h-[520px] bg-accent-soft/60 [mask-image:radial-gradient(ellipse_60%_50%_at_50%_0%,black,transparent)]"
      />

      <div className="mx-auto flex max-w-6xl flex-col items-center gap-10 text-center">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, ease: [0.25, 1, 0.5, 1] }}
          className="flex max-w-3xl flex-col items-center gap-6"
        >
          {/* <span className="inline-flex items-center gap-2 rounded-full border border-border bg-card px-3 py-1 text-xs font-medium text-text-2 shadow-brand">
            <span className="size-1.5 rounded-full bg-positive" />
            Built for one job hunt — yours
          </span> */}

          <h1 className="text-balance text-4xl font-semibold tracking-tight text-text-1 sm:text-5xl md:text-6xl">
            Your fastest path to{" "}
            <span className="text-primary">your next offer</span>
          </h1>

          {/* <p className="text-balance max-w-xl text-base text-text-2 sm:text-lg">
            Paperplane finds companies, writes context-aware outreach with
            Gemini, verifies every address, and drip-sends your applications
            30 seconds apart — so you can focus on interviews, not inboxes.
          </p> */}

          <div className="flex flex-col gap-3 sm:flex-row">
            <VButton href="mailto:kishanvishwakarma6414@gmail.com" size="lg" arrow>
              Start sending
            </VButton>
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.15, ease: [0.25, 1, 0.5, 1] }}
          className="relative w-full max-w-5xl pt-3"
        >
          {/* Back window depth layer */}
          <div
            aria-hidden
            className="pointer-events-none absolute inset-x-5 top-0 h-10 rounded-t-2xl border-t border-x border-white/10 bg-[#1d1914]/80 sm:inset-x-10"
          />

          {/* Main hero frame: top + side border that fades completely into the bottom */}
          <div className="relative overflow-hidden rounded-t-2xl border-x border-t border-border-strong bg-[#15130f]">
            <Image
              src="/assets/image.png"
              alt="Paperplane dashboard showing companies, queue stats, and outreach statuses"
              width={1918}
              height={958}
              preload
              className="block h-auto w-full -translate-y-1 scale-[1.02] [mask-image:linear-gradient(to_bottom,black_62%,transparent_100%)]"
            />
            <div
              aria-hidden
              className="pointer-events-none absolute inset-x-0 bottom-0 h-1/3 backdrop-blur-md [mask-image:linear-gradient(to_bottom,transparent_0%,black_78%)]"
            />
          </div>
          {/* Covers left/right borders near the bottom so zero border is visible at the bottom */}
          <div
            aria-hidden
            className="pointer-events-none absolute -inset-x-1 -bottom-px z-10 h-2/5 bg-gradient-to-t from-background from-20% via-background/90 to-transparent"
          />

       
        </motion.div>
      </div>
    </section>
  );
}
