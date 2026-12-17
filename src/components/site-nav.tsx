"use client";

import { useState } from "react";
import Link from "next/link";
import { motion, useMotionValueEvent, useScroll } from "framer-motion";
import { Menu, Send } from "lucide-react";
import { Button } from "@/components/ui/button";
import { VButton } from "@/components/ui/v-button";
import {
  Sheet,
  SheetContent,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
  SheetClose,
} from "@/components/ui/sheet";

const NAV_LINKS = [
  { href: "#how-it-works", label: "How it works" },
  { href: "#features", label: "Features" },
  { href: "#security", label: "Security" },
  // { href: "#stack", label: "Stack" },
];

export function SiteNav() {
  const [scrolled, setScrolled] = useState(false);
  const { scrollY } = useScroll();

  useMotionValueEvent(scrollY, "change", (latest) => {
    setScrolled(latest > 8);
  });

  return (
    <motion.header
      initial={{ y: -24, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.6, ease: [0.25, 1, 0.5, 1] }}
      className={`fixed inset-x-0 top-0 z-50 w-full bg-transparent transition-all duration-300 ${
        scrolled
          ? "border-b border-transparent backdrop-blur-md"
          : "border-b border-transparent"
      }`}
    >
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between px-5 sm:px-8">
        <Link href="/" className="flex items-center gap-2 font-semibold tracking-tight">
          <span className="flex size-8 items-center justify-center rounded-lg bg-primary text-primary-foreground">
            <Send className="size-4" strokeWidth={2.5} />
          </span>
          <span className="text-base">Paperplane</span>
        </Link>

        <nav className="hidden items-center gap-8 md:flex">
          {NAV_LINKS.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="text-sm text-text-2 transition-colors hover:text-text-1"
            >
              {link.label}
            </a>
          ))}
        </nav>

        <div className="hidden items-center gap-2 md:flex">
          {/* <VButton href="https://github.com" external variant="ghost" size="sm">
            Source
          </VButton> */}
          <VButton href="mailto:kishanvishwakarma6414@gmail.com" size="sm" arrow>
            Start sending
          </VButton>
        </div>

        <Sheet>
          <SheetTrigger
            render={
              <Button
                variant="ghost"
                size="icon"
                className="md:hidden"
                aria-label="Open menu"
              />
            }
          >
            <Menu className="size-5" />
          </SheetTrigger>
          <SheetContent side="right" className="w-[280px]">
            <SheetHeader>
              <SheetTitle className="flex items-center gap-2 text-left">
                <span className="flex size-7 items-center justify-center rounded-lg bg-primary text-primary-foreground">
                  <Send className="size-3.5" strokeWidth={2.5} />
                </span>
                Paperplane
              </SheetTitle>
            </SheetHeader>
            <nav className="mt-6 flex flex-col gap-1 px-4">
              {NAV_LINKS.map((link) => (
                <SheetClose
                  key={link.href}
                  nativeButton={false}
                  render={
                    <a
                      href={link.href}
                      className="rounded-md px-2 py-2.5 text-sm text-text-2 transition-colors hover:bg-muted hover:text-text-1"
                    />
                  }
                >
                  {link.label}
                </SheetClose>
              ))}
            </nav>
            <div className="mt-4 flex flex-col gap-2 px-4">
              <SheetClose
                nativeButton={false}
                render={
                  <VButton
                    href="https://github.com"
                    external
                    variant="outline"
                    size="md"
                    className="w-full"
                  >
                    Source
                  </VButton>
                }
              />
              <SheetClose
                nativeButton={false}
                render={
                  <VButton
                    href="mailto:kishanvishwakarma6414@gmail.com"
                    size="md"
                    className="w-full"
                    arrow
                  >
                    Start sending
                  </VButton>
                }
              />
            </div>
          </SheetContent>
        </Sheet>
      </div>
    </motion.header>
  );
}
