import { ArrowRight, Send, ShieldCheck, Sparkles } from "lucide-react";
import { Reveal } from "@/components/reveal";
import { Counter } from "@/components/counter";

const HIGHLIGHTS = [
  {
    name: "Auto-Send",
    icon: Send,
    value: 30,
    suffix: "s",
    subtitle: "Drip interval between every send",
    cta: "Explore auto-send queue",
    href: "#features",
    glowClass:
      "bg-[radial-gradient(ellipse_75%_65%_at_25%_15%,color-mix(in_oklab,var(--accent)_20%,transparent),transparent_72%)]",
  },
  {
    name: "MX Guard",
    icon: ShieldCheck,
    value: 100,
    suffix: "%",
    subtitle: "Domains verified before delivery",
    cta: "Read safety guardrails",
    href: "#security",
    glowClass:
      "bg-[radial-gradient(ellipse_75%_65%_at_80%_45%,color-mix(in_oklab,var(--accent)_20%,transparent),transparent_72%)]",
  },
  {
    name: "Gemini Writer",
    icon: Sparkles,
    value: 130,
    prefix: "<",
    suffix: "w",
    subtitle: "Plain-text drafts, zero tracking",
    cta: "See how it drafts",
    href: "#how-it-works",
    glowClass:
      "bg-[radial-gradient(ellipse_75%_65%_at_75%_88%,color-mix(in_oklab,var(--accent)_20%,transparent),transparent_72%)]",
  },
];

export function TrustStats() {
  return (
    <section className="px-5 py-12 sm:px-8 sm:py-14">
      <Reveal
        as="div"
        stagger
        className="mx-auto grid max-w-6xl grid-cols-1 gap-4 md:grid-cols-3"
      >
        {HIGHLIGHTS.map((item) => (
          <div
            key={item.name}
            className="group relative flex min-h-[290px] flex-col justify-between overflow-hidden rounded-xl border border-border p-7 transition-colors hover:border-border-strong sm:p-8"
          >
            <div
              aria-hidden
              className={`pointer-events-none absolute inset-0 -z-10 ${item.glowClass}`}
            />

            <div className="flex items-center gap-2 text-sm font-semibold tracking-tight text-text-1">
              <item.icon className="size-4 text-primary" />
              <span>{item.name}</span>
            </div>

            <div className="my-8">
              <Counter
                value={item.value}
                prefix={item.prefix}
                suffix={item.suffix}
                className="block font-sans text-4xl font-semibold tracking-tight text-text-1 sm:text-5xl"
              />
              <p className="mt-2.5 max-w-[18ch] text-lg font-medium leading-snug text-text-2 sm:text-xl">
                {item.subtitle}
              </p>
            </div>

            <a
              href={item.href}
              className="inline-flex w-fit items-center gap-1.5 text-sm font-medium text-primary transition-opacity hover:opacity-80"
            >
              {item.cta}
              <ArrowRight className="size-3.5 transition-transform group-hover:translate-x-0.5" />
            </a>
          </div>
        ))}
      </Reveal>
    </section>
  );
}
