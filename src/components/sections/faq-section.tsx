"use client";

import { Accordion as AccordionPrimitive } from "@base-ui/react/accordion";
import { Plus } from "lucide-react";
import { Reveal } from "@/components/reveal";

const FAQS = [
  {
    value: "mx-check",
    question: "How does Paperplane prevent bounced emails and spam flags?",
    answer:
      "Before sending any application, Paperplane validates email syntax and resolves the target domain's DNS MX records. Invalid or non-existent domains are blocked automatically, emails are sent as plain text without HTML or tracking pixels, and sends are spaced 30 seconds apart.",
  },
  {
    value: "ai-drafts",
    question: "How are the outreach emails written?",
    answer:
      "Gemini fetches the company's website and job posting before drafting each application — keeping every email under 130 words across three focused paragraphs with no buzzwords or generic fluff.",
  },
  {
    value: "ingestion",
    question: "Can I import companies from Naukri, Indeed, or LinkedIn?",
    answer:
      "Yes. You can add companies manually from the dashboard or bulk-ingest scraped postings via the Bearer-protected POST /api/ingest/jobs endpoint, which normalizes company names, filters out generic addresses, and deduplicates automatically.",
  },
  {
    value: "blacklist",
    question: "How does the standing blacklist work?",
    answer:
      "Blacklisted company names, domains, and email patterns are checked across job ingestion, manual queueing, auto-send, and SMTP delivery itself — ensuring blocked recipients are never contacted accidentally.",
  },
  {
    value: "queue-state",
    question: "What happens if I stop the auto-send queue mid-run?",
    answer:
      "Pressing Stop calls DELETE /api/queue/auto-send against the active process to halt the loop immediately. Applications already delivered remain logged in Sent History with the exact email body that went out.",
  },
];

export function FaqSection() {
  return (
    <section id="faq" className="px-5 py-16 sm:px-8 sm:py-20">
      <div className="mx-auto max-w-3xl">
        <Reveal className="mb-10 text-center sm:mb-12">
          <h2 className="text-balance text-3xl font-semibold tracking-tight text-text-1 sm:text-4xl">
            Paperplane FAQs
          </h2>
        </Reveal>

        <Reveal>
          <AccordionPrimitive.Root className="border-t border-border">
            {FAQS.map((item) => (
              <AccordionPrimitive.Item
                key={item.value}
                value={item.value}
                className="border-b border-border"
              >
                <AccordionPrimitive.Header className="flex">
                  <AccordionPrimitive.Trigger className="group flex flex-1 items-center justify-between gap-6 py-5 text-left text-base font-medium text-text-1 transition-colors hover:text-primary sm:py-6 sm:text-lg">
                    <span>{item.question}</span>
                    <span className="flex size-8 shrink-0 items-center justify-center rounded-full bg-text-1 text-background transition-transform duration-200 sm:size-9">
                      <Plus className="size-4 transition-transform duration-200 group-aria-expanded:rotate-45" />
                    </span>
                  </AccordionPrimitive.Trigger>
                </AccordionPrimitive.Header>
                <AccordionPrimitive.Panel className="overflow-hidden text-sm leading-relaxed text-text-2 data-open:animate-accordion-down data-closed:animate-accordion-up">
                  <div className="h-(--accordion-panel-height) pb-6 pr-12 data-ending-style:h-0 data-starting-style:h-0">
                    {item.answer}
                  </div>
                </AccordionPrimitive.Panel>
              </AccordionPrimitive.Item>
            ))}
          </AccordionPrimitive.Root>
        </Reveal>
      </div>
    </section>
  );
}
