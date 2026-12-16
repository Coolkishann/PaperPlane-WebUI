import { Send } from "lucide-react";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";

const COLUMNS = [
  {
    heading: "Product",
    links: ["How it works", "Features", "Security", "Stack"],
  },
  {
    heading: "Automation",
    links: ["Auto-send queue", "Scraper ingestion", "Templates", "Manual compose"],
  },
  // {
  //   heading: "API",
  //   links: [
  //     "/api/companies",
  //     "/api/queue/auto-send",
  //     "/api/ingest/jobs",
  //     "/api/templates",
  //   ],
  // },
];

// const LIMITATIONS = [
//   "Auto-send state is in-memory and single-instance — stopping the queue only works against the process that started it.",
//   "The AI writer's persona (experience, skills, notice period) is hardcoded for one developer profile, not multi-tenant.",
//   "/templates and the manual compose modal still use an older UI theme than the rest of the app.",
// ];

export function SiteFooter() {
  return (
    <footer className="border-t border-border bg-surface-raised/60 px-5 py-14 sm:px-8">
      <div className="mx-auto max-w-6xl">
        <div className="grid grid-cols-2 gap-8 sm:grid-cols-4">
          <div className="col-span-2 sm:col-span-1">
            <div className="flex items-center gap-2 font-semibold text-text-1">
              <span className="flex size-7 items-center justify-center rounded-lg bg-primary text-primary-foreground">
                <Send className="size-3.5" strokeWidth={2.5} />
              </span>
              Paperplane
            </div>
            <p className="mt-3 max-w-[26ch] text-sm text-text-3">
              The autopilot for one job hunt — yours.
            </p>
          </div>

          {COLUMNS.map((col) => (
            <div key={col.heading}>
              <p className="text-sm font-medium text-text-1">{col.heading}</p>
              <ul className="mt-3 space-y-2">
                {col.links.map((link) => (
                  <li key={link} className="font-mono text-xs text-text-3">
                    {link}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
{/* 
        <div className="mt-12 rounded-xl border border-border px-5">
          <Accordion>
            <AccordionItem value="limitations" className="border-none">
              <AccordionTrigger className="py-4 text-sm font-medium text-text-2 hover:no-underline">
                Known limitations — read before you rely on this
              </AccordionTrigger>
              <AccordionContent>
                <ul className="space-y-2 text-sm text-text-3">
                  {LIMITATIONS.map((item) => (
                    <li key={item}>— {item}</li>
                  ))}
                </ul>
              </AccordionContent>
            </AccordionItem>
          </Accordion>
        </div> */}

        <div className="mt-8 flex flex-col items-center justify-between gap-3 border-t border-border pt-6 text-xs text-text-3 sm:flex-row">
          <p>© {new Date().getFullYear()} Paperplane. </p>
          {/* <a
            href="https://github.com"
            target="_blank"
            rel="noreferrer"
            className="transition-colors hover:text-text-1"
          >
            Source on GitHub
          </a> */}
        </div>
      </div>
    </footer>
  );
}
