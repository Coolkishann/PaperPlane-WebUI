import {
  Braces,
  Cloud,
  Database,
  Mail,
  Palette,
  Sparkles,
  SquareCode,
  Triangle,
} from "lucide-react";
import { Reveal } from "@/components/reveal";

const STACK = [
  { label: "Next.js 14", icon: Triangle },
  { label: "React 18", icon: Braces },
  { label: "TypeScript", icon: SquareCode },
  { label: "PostgreSQL + Prisma", icon: Database },
  { label: "Google Gemini", icon: Sparkles },
  { label: "Nodemailer", icon: Mail },
  { label: "Tailwind CSS", icon: Palette },
  { label: "Vercel", icon: Cloud },
];

const ROW = [...STACK, ...STACK];

export function StackRow() {
  return (
    <section id="stack" className="px-5 py-8 sm:px-8 sm:py-10">
      <div className="mx-auto max-w-6xl">
        <Reveal className="mx-auto mb-6 max-w-xl text-center">
          <p className="text-sm font-medium text-text-3">Built with a plain, boring stack</p>
        </Reveal>

        <div className="relative overflow-hidden [mask-image:linear-gradient(to_right,transparent,black_10%,black_90%,transparent)]">
          <div className="flex w-max animate-[marquee_28s_linear_infinite] gap-10">
            {ROW.map((item, i) => (
              <div
                key={`${item.label}-${i}`}
                className="flex shrink-0 items-center gap-2 text-text-2"
              >
                <item.icon className="size-4 text-text-3" />
                <span className="text-sm whitespace-nowrap">{item.label}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
