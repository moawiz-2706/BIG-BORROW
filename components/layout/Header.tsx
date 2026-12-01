"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useId, useRef, useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { Logo } from "@/components/brand/Logo";
import { mainNav } from "@/content/site";
import { cn } from "@/lib/cn";

export function Header() {
  const [open, setOpen] = useState<number | null>(null);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const pathname = usePathname();
  const navRef = useRef<HTMLElement>(null);
  const closeTimer = useRef<ReturnType<typeof setTimeout> | null>(null);
  const reduce = useReducedMotion();
  const baseId = useId();

  useEffect(() => {
    setOpen(null);
    setMobileOpen(false);
  }, [pathname]);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setOpen(null);
        setMobileOpen(false);
      }
    };
    const onClick = (e: MouseEvent) => {
      if (navRef.current && !navRef.current.contains(e.target as Node)) setOpen(null);
    };
    document.addEventListener("keydown", onKey);
    document.addEventListener("mousedown", onClick);
    return () => {
      document.removeEventListener("keydown", onKey);
      document.removeEventListener("mousedown", onClick);
    };
  }, []);

  useEffect(() => {
    document.documentElement.style.overflow = mobileOpen ? "hidden" : "";
  }, [mobileOpen]);

  const hoverOpen = (i: number) => {
    if (closeTimer.current) clearTimeout(closeTimer.current);
    setOpen(i);
  };
  const hoverClose = () => {
    closeTimer.current = setTimeout(() => setOpen(null), 160);
  };

  return (
    <header
      className={cn(
        "sticky top-0 z-50 border-b transition-colors duration-300",
        scrolled || open !== null || mobileOpen ? "border-rule" : "border-transparent",
      )}
    >
      {/*
        Background + blur live on their own layer. A backdrop-filter on <header> itself
        would make it the containing block for the position:fixed mobile menu, collapsing
        the menu to the header's height.
      */}
      <div
        aria-hidden="true"
        className={cn(
          "pointer-events-none absolute inset-0 -z-10 transition-colors duration-300",
          scrolled || open !== null || mobileOpen ? "bg-ink/95 backdrop-blur-md" : "bg-ink",
        )}
      />
      <div className="container-page flex h-16 items-center justify-between gap-3 md:h-20 md:gap-6">
        <Link href="/" className="min-w-0 shrink" aria-label="The Big Borrow — home">
          <Logo className="block w-[140px] max-w-full sm:w-[160px] md:w-[180px]" title="The Big Borrow" />
        </Link>

        <nav ref={navRef} aria-label="Main" className="hidden lg:block" onMouseLeave={hoverClose}>
          <ul className="flex items-center gap-1">
            {mainNav.map((group, i) => {
              const panelId = `${baseId}-panel-${i}`;
              const isOpen = open === i;
              return (
                <li key={group.label} className="relative" onMouseEnter={() => hoverOpen(i)}>
                  <button
                    type="button"
                    aria-expanded={isOpen}
                    aria-controls={panelId}
                    onClick={() => setOpen(isOpen ? null : i)}
                    className={cn(
                      "flex h-11 items-center gap-1.5 px-3 text-sm font-semibold transition-colors",
                      isOpen ? "text-off-white" : "text-off-white/80 hover:text-off-white",
                    )}
                  >
                    {group.label}
                    <svg aria-hidden="true" viewBox="0 0 10 6" className={cn("w-2.5 transition-transform", isOpen && "rotate-180")}>
                      <path d="M1 1l4 4 4-4" fill="none" stroke="currentColor" strokeWidth="1.5" />
                    </svg>
                  </button>
                  <AnimatePresence>
                    {isOpen && (
                      <motion.div
                        id={panelId}
                        initial={reduce ? false : { opacity: 0, y: -6 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={reduce ? { opacity: 0 } : { opacity: 0, y: -6 }}
                        transition={{ duration: 0.2, ease: [0.22, 1, 0.36, 1] }}
                        className="absolute top-full left-1/2 z-50 w-[30rem] -translate-x-1/2 pt-3"
                      >
                        <div className="border border-rule bg-ink-2 p-3 shadow-2xl shadow-black/40">
                          <ul>
                            {group.links.map((link, j) => (
                              <li key={link.href}>
                                <Link
                                  href={link.href}
                                  className="group/item grid grid-cols-[2.25rem_1fr] items-baseline gap-x-2 px-3 py-3 transition-colors hover:bg-slate"
                                >
                                  <span className="font-mono text-xs text-muted">{String(j + 1).padStart(2, "0")}</span>
                                  <span>
                                    <span className="block font-semibold text-off-white">{link.label}</span>
                                    {link.note && <span className="block text-sm text-muted">{link.note}</span>}
                                  </span>
                                </Link>
                              </li>
                            ))}
                          </ul>
                          <Link
                            href={group.href}
                            className="mt-1 flex items-center justify-between border-t border-rule px-3 pt-3 pb-1 text-sm text-off-white/80 hover:text-off-white"
                          >
                            <span>All of {group.label.toLowerCase().replace("?", "")}</span>
                            <span aria-hidden="true">→</span>
                          </Link>
                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </li>
              );
            })}
          </ul>
        </nav>

        <div className="flex shrink-0 items-center gap-1 sm:gap-2">
          <Link
            href="/enquire"
            className="inline-flex h-11 items-center bg-lime px-4 sm:px-5 font-[family-name:var(--font-display)] text-sm font-extrabold tracking-[0.04em] text-ink uppercase transition-colors hover:bg-off-white"
          >
            Enquire
          </Link>
          <button
            type="button"
            className="flex size-11 items-center justify-center lg:hidden"
            aria-expanded={mobileOpen}
            aria-controls={`${baseId}-mobile`}
            aria-label={mobileOpen ? "Close menu" : "Open menu"}
            onClick={() => setMobileOpen((v) => !v)}
          >
            <span className="relative block h-3 w-6">
              <span className={cn("absolute left-0 block h-0.5 w-6 bg-off-white transition-all", mobileOpen ? "top-1.5 rotate-45" : "top-0")} />
              <span className={cn("absolute left-0 block h-0.5 w-6 bg-off-white transition-all", mobileOpen ? "top-1.5 -rotate-45" : "top-3")} />
            </span>
          </button>
        </div>
      </div>

      <AnimatePresence>
        {mobileOpen && (
          <motion.nav
            id={`${baseId}-mobile`}
            aria-label="Main"
            initial={reduce ? false : { opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            className="fixed inset-x-0 top-16 bottom-0 overflow-y-auto overscroll-contain bg-ink md:top-20 lg:hidden"
          >
            <div className="container-page pt-4 pb-16">
              {mainNav.map((group, i) => (
                <details key={group.label} className="group border-b border-rule" open={i === 0}>
                  <summary className="flex cursor-pointer list-none items-center justify-between py-5 [&::-webkit-details-marker]:hidden">
                    <span className="display text-3xl">{group.label}</span>
                    <span aria-hidden="true" className="font-mono text-lg text-muted transition-transform group-open:rotate-45">+</span>
                  </summary>
                  <ul className="pb-5">
                    {group.links.map((link) => (
                      <li key={link.href}>
                        <Link href={link.href} className="block py-2.5 text-lg text-off-white/85 hover:text-off-white">
                          {link.label}
                        </Link>
                      </li>
                    ))}
                  </ul>
                </details>
              ))}
              <Link
                href="/enquire"
                className="mt-8 flex h-14 items-center justify-center bg-lime font-[family-name:var(--font-display)] font-extrabold tracking-[0.04em] text-ink uppercase"
              >
                Start your enquiry →
              </Link>
            </div>
          </motion.nav>
        )}
      </AnimatePresence>
    </header>
  );
}
