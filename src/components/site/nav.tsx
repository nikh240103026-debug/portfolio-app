"use client";

import { AnimatePresence, motion } from "framer-motion";
import { Menu, Moon, Search, Sun, X } from "lucide-react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";

import { navItems } from "@/data/portfolio";
import { cn } from "@/lib/utils";

import { useModKey } from "./command-palette";
import { useSiteUI } from "./site-context";
import { useTheme } from "./use-theme";

const sectionIds = navItems.map((item) => item.href.replace("/#", ""));

export function Nav() {
  const pathname = usePathname();
  const { setPaletteOpen } = useSiteUI();
  const { theme, toggleTheme } = useTheme();
  const [scrolled, setScrolled] = useState(false);
  const [active, setActive] = useState("");
  const [mobileOpen, setMobileOpen] = useState(false);
  const modKey = useModKey();
  const isHome = pathname === "/";

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    window.addEventListener("scroll", onScroll, { passive: true });
    const frame = requestAnimationFrame(onScroll);
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener("scroll", onScroll);
    };
  }, []);

  useEffect(() => {
    if (!isHome) return;
    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries.filter((entry) => entry.isIntersecting).sort((a, b) => b.intersectionRatio - a.intersectionRatio)[0];
        if (visible) setActive(visible.target.id);
      },
      { rootMargin: "-40% 0px -55% 0px", threshold: [0, 0.25, 0.5] },
    );
    sectionIds.forEach((id) => {
      const element = document.getElementById(id);
      if (element) observer.observe(element);
    });
    return () => observer.disconnect();
  }, [isHome]);

  const currentSection = isHome ? active : "";

  return (
    <header className="fixed inset-x-0 top-0 z-[60] px-3 pt-3 sm:px-5 sm:pt-4">
      <nav
        aria-label="Primary"
        className={cn(
          "mx-auto flex h-14 max-w-6xl items-center justify-between gap-3 rounded-full border px-2.5 pl-4 transition-all duration-500",
          scrolled || mobileOpen
            ? "border-line-strong bg-[color-mix(in_srgb,var(--bg-elev)_78%,transparent)] shadow-[var(--shadow)] backdrop-blur-xl"
            : "border-transparent bg-transparent",
        )}
      >
        <Link href="/" className="group flex items-center gap-2.5" aria-label="Nikhil Raj, home">
          <span className="relative grid h-8 w-8 place-items-center overflow-hidden rounded-full bg-fg text-[0.8rem] font-semibold tracking-tight text-bg">
            NR
            <span className="absolute inset-0 translate-y-full bg-accent transition-transform duration-300 group-hover:translate-y-0" />
            <span className="absolute inset-0 grid translate-y-full place-items-center text-accent-ink transition-transform duration-300 group-hover:translate-y-0">
              NR
            </span>
          </span>
          <span className="hidden text-[0.95rem] font-medium tracking-tight sm:inline">Nikhil Raj</span>
        </Link>

        <ul className="hidden items-center gap-1 md:flex">
          {navItems.map((item) => {
            const id = item.href.replace("/#", "");
            const isActive = currentSection === id;
            return (
              <li key={item.href}>
                <a
                  href={item.href}
                  className={cn(
                    "relative rounded-full px-3.5 py-2 text-sm transition-colors",
                    isActive ? "text-fg" : "text-muted hover:text-fg",
                  )}
                >
                  {isActive ? (
                    <motion.span
                      layoutId="nav-active"
                      className="absolute inset-0 -z-10 rounded-full bg-surface-2"
                      transition={{ type: "spring", stiffness: 380, damping: 32 }}
                    />
                  ) : null}
                  {item.label}
                </a>
              </li>
            );
          })}
        </ul>

        <div className="flex items-center gap-1.5">
          <button
            type="button"
            onClick={() => setPaletteOpen(true)}
            className="hidden h-9 items-center gap-2 rounded-full border border-line bg-surface pl-3 pr-1.5 text-sm text-muted transition-colors hover:border-line-strong hover:text-fg sm:flex"
            aria-label="Open command menu"
          >
            <Search className="h-3.5 w-3.5" />
            <span className="hidden lg:inline">Search</span>
            <span className="kbd">{modKey} K</span>
          </button>
          <button
            type="button"
            onClick={(event) => toggleTheme({ x: event.clientX, y: event.clientY })}
            className="grid h-9 w-9 place-items-center rounded-full border border-line bg-surface text-muted transition-colors hover:border-line-strong hover:text-fg"
            aria-label={theme === "dark" ? "Switch to light theme" : "Switch to dark theme"}
          >
            {theme === "dark" ? <Sun className="h-4 w-4" /> : <Moon className="h-4 w-4" />}
          </button>
          <Link href="/#contact" className="btn btn-primary btn-sm hidden sm:inline-flex">
            Let&apos;s talk
          </Link>
          <button
            type="button"
            onClick={() => setMobileOpen((open) => !open)}
            className="grid h-9 w-9 place-items-center rounded-full border border-line bg-surface md:hidden"
            aria-label={mobileOpen ? "Close menu" : "Open menu"}
            aria-expanded={mobileOpen}
          >
            {mobileOpen ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
          </button>
        </div>
      </nav>

      <AnimatePresence>
        {mobileOpen ? (
          <motion.div
            initial={{ opacity: 0, y: -8, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -8, scale: 0.98 }}
            transition={{ duration: 0.2 }}
            className="mx-auto mt-2 max-w-6xl overflow-hidden rounded-3xl border border-line-strong bg-elev p-2 shadow-[var(--shadow)] md:hidden"
          >
            {navItems.map((item, index) => (
              <motion.a
                key={item.href}
                href={item.href}
                onClick={() => setMobileOpen(false)}
                initial={{ opacity: 0, x: -10 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: index * 0.04 }}
                className="flex items-center justify-between rounded-2xl px-4 py-3.5 text-lg tracking-tight hover:bg-surface-2"
              >
                {item.label}
                <span className="font-mono text-xs text-subtle">0{index + 1}</span>
              </motion.a>
            ))}
            <button
              type="button"
              onClick={() => {
                setMobileOpen(false);
                setPaletteOpen(true);
              }}
              className="mt-1 flex w-full items-center gap-2 rounded-2xl px-4 py-3.5 text-left text-muted hover:bg-surface-2"
            >
              <Search className="h-4 w-4" /> Search & commands
            </button>
          </motion.div>
        ) : null}
      </AnimatePresence>
    </header>
  );
}
