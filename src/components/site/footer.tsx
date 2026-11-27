"use client";

import { ArrowUp } from "lucide-react";
import Link from "next/link";
import { FaGithub, FaInstagram, FaLinkedin, FaYoutube } from "react-icons/fa6";

import { siteConfig } from "@/config/site";
import { navItems, profile } from "@/data/portfolio";

import { useModKey } from "./command-palette";
import { useSiteUI } from "./site-context";

const socials = [
  { label: "GitHub", href: siteConfig.social.github, icon: FaGithub },
  { label: "LinkedIn", href: siteConfig.social.linkedin, icon: FaLinkedin },
  { label: "Instagram", href: siteConfig.social.instagram, icon: FaInstagram },
  { label: "YouTube", href: siteConfig.social.youtube, icon: FaYoutube },
];

export function Footer() {
  const { setPaletteOpen } = useSiteUI();
  const modKey = useModKey();

  return (
    <footer className="relative overflow-hidden border-t border-line">
      <div className="container-x pb-8 pt-16">
        <div className="grid gap-10 md:grid-cols-[1.4fr_1fr_1fr]">
          <div>
            <p className="display text-4xl sm:text-5xl">
              Always curious.
              <br />
              <span className="italic text-accent-text">Always building.</span>
            </p>
            <p className="mt-4 max-w-sm text-sm text-muted">
              {profile.degree} ({profile.specialization}) at {profile.institute}.
            </p>
          </div>

          <div>
            <div className="mb-4 font-mono text-[0.68rem] uppercase tracking-[0.16em] text-subtle">Navigate</div>
            <ul className="space-y-2.5 text-sm">
              {navItems.map((item) => (
                <li key={item.href}>
                  <a href={item.href} className="link-underline text-muted hover:text-fg">
                    {item.label}
                  </a>
                </li>
              ))}
              <li>
                <Link href="/projects" className="link-underline text-muted hover:text-fg">
                  Project archive
                </Link>
              </li>
            </ul>
          </div>

          <div>
            <div className="mb-4 font-mono text-[0.68rem] uppercase tracking-[0.16em] text-subtle">Elsewhere</div>
            <ul className="space-y-2.5 text-sm">
              {socials.map(({ label, href, icon: Icon }) => (
                <li key={label}>
                  <a href={href} target="_blank" rel="noreferrer" className="inline-flex items-center gap-2 text-muted hover:text-fg">
                    <Icon className="h-3.5 w-3.5" /> <span className="link-underline">{label}</span>
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div
          aria-hidden
          className="pointer-events-none mt-14 select-none pb-4 text-center text-[clamp(4rem,17vw,15rem)] font-semibold leading-[0.8] tracking-[-0.07em] text-transparent [-webkit-text-stroke:1px_var(--line-strong)]"
        >
          Nikhil Raj
        </div>

        <div className="mt-8 flex flex-col items-center justify-between gap-4 border-t border-line pt-6 text-xs text-subtle sm:flex-row">
          <p>© {new Date().getFullYear()} {siteConfig.name}. Designed and built with Next.js.</p>
          <div className="flex items-center gap-4">
            <button type="button" onClick={() => setPaletteOpen(true)} className="inline-flex items-center gap-1.5 hover:text-fg">
              Press <span className="kbd">{modKey} K</span> to explore
            </button>
            <button
              type="button"
              onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
              className="inline-flex items-center gap-1.5 hover:text-fg"
            >
              Back to top <ArrowUp className="h-3.5 w-3.5" />
            </button>
          </div>
        </div>
      </div>
    </footer>
  );
}
