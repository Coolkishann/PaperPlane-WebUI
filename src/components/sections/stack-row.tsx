import {
  SiGooglegemini,
  SiNextdotjs,
  SiNodedotjs,
  SiPostgresql,
  SiPrisma,
  SiReact,
  SiTailwindcss,
  SiTypescript,
  SiVercel,
} from "react-icons/si";
import { Reveal } from "@/components/reveal";

const STACK = [
  { label: "Next.js", icon: SiNextdotjs },
  { label: "React", icon: SiReact },
  { label: "TypeScript", icon: SiTypescript },
  { label: "PostgreSQL", icon: SiPostgresql },
  { label: "Prisma", icon: SiPrisma },
  { label: "Google Gemini", icon: SiGooglegemini },
  { label: "Nodemailer", icon: SiNodedotjs },
  { label: "Tailwind CSS", icon: SiTailwindcss },
  { label: "Vercel", icon: SiVercel },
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
                className="flex shrink-0 items-center gap-2.5 text-text-2"
              >
                <item.icon className="size-4 text-text-2" />
                <span className="text-sm whitespace-nowrap">{item.label}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
