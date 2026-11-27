"use client";

import { AnimatePresence, motion } from "framer-motion";
import {
  ArrowRight,
  AtSign,
  CornerDownLeft,
  FileDown,
  FolderGit2,
  Hash,
  Moon,
  Search,
  Sparkles,
  type LucideIcon,
} from "lucide-react";
import { useRouter } from "next/navigation";
import { useEffect, useMemo, useRef, useState, useSyncExternalStore } from "react";
import { FaGithub, FaLinkedin } from "react-icons/fa6";
import type { IconType } from "react-icons";

import { siteConfig } from "@/config/site";
import { navItems, projects } from "@/data/portfolio";
import { cn } from "@/lib/utils";

import { goToSection, useSiteUI } from "./site-context";
import { useTheme } from "./use-theme";

type Command = {
  id: string;
  group: "Navigate" | "Projects" | "Actions" | "Elsewhere";
  label: string;
  hint?: string;
  keywords?: string;
  icon: LucideIcon | IconType;
  run: () => void;
};

const noopSubscribe = () => () => undefined;

/** Shows the right modifier key for the visitor's platform without a hydration mismatch. */
export function useModKey() {
  return useSyncExternalStore(
    noopSubscribe,
    () => (/Mac|iPhone|iPad/.test(navigator.platform) ? "⌘" : "Ctrl"),
    () => "Ctrl",
  );
}

export function CommandPalette() {
  const router = useRouter();
  const { paletteOpen, setPaletteOpen, ask, copyToClipboard } = useSiteUI();
  const { toggleTheme } = useTheme();
  const [query, setQuery] = useState("");
  const [cursor, setCursor] = useState(0);
  const listRef = useRef<HTMLDivElement>(null);

  // Global shortcuts: Ctrl/Cmd + K toggles; "/" opens when not typing.
  useEffect(() => {
    const onKeyDown = (event: KeyboardEvent) => {
      const target = event.target as HTMLElement | null;
      const typing = target && (target.tagName === "INPUT" || target.tagName === "TEXTAREA" || target.isContentEditable);
      if ((event.metaKey || event.ctrlKey) && event.key.toLowerCase() === "k") {
        event.preventDefault();
        setPaletteOpen((open) => !open);
      } else if (event.key === "/" && !typing) {
        event.preventDefault();
        setPaletteOpen(true);
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [setPaletteOpen]);

  const close = () => {
    setPaletteOpen(false);
    setQuery("");
    setCursor(0);
  };

  const commands = useMemo<Command[]>(
    () => [
      ...navItems.map((item) => ({
        id: `nav-${item.href}`,
        group: "Navigate" as const,
        label: item.label,
        hint: "Section",
        icon: Hash,
        run: () => goToSection(item.href.replace("/#", ""), router.push),
      })),
      { id: "nav-all-projects", group: "Navigate", label: "Project archive", hint: "Page", icon: Hash, run: () => router.push("/projects") },
      ...projects.map((project) => ({
        id: `project-${project.slug}`,
        group: "Projects" as const,
        label: project.title,
        hint: project.domain,
        keywords: `${project.tagline} ${project.technologies.join(" ")} ${project.category}`,
        icon: FolderGit2,
        run: () => router.push(`/projects/${project.slug}`),
      })),
      { id: "ask", group: "Actions", label: "Ask Nikhil AI", hint: "Assistant", keywords: "chat bot question", icon: Sparkles, run: () => ask() },
      { id: "theme", group: "Actions", label: "Toggle light / dark theme", hint: "Theme", keywords: "mode appearance", icon: Moon, run: () => toggleTheme() },
      {
        id: "email",
        group: "Actions",
        label: "Copy email address",
        hint: siteConfig.email,
        keywords: "contact mail",
        icon: AtSign,
        run: () => copyToClipboard(siteConfig.email, "Email copied"),
      },
      {
        id: "resume",
        group: "Actions",
        label: "Download résumé",
        hint: "PDF",
        keywords: "cv resume",
        icon: FileDown,
        run: () => window.open("/resume/resume.pdf", "_blank", "noopener"),
      },
      { id: "github", group: "Elsewhere", label: "GitHub", hint: "26 repositories", icon: FaGithub, run: () => window.open(siteConfig.social.github, "_blank", "noopener") },
      { id: "linkedin", group: "Elsewhere", label: "LinkedIn", icon: FaLinkedin, run: () => window.open(siteConfig.social.linkedin, "_blank", "noopener") },
    ],
    [router, ask, toggleTheme, copyToClipboard],
  );

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return commands;
    const terms = q.split(/\s+/);
    return commands.filter((command) => {
      const haystack = `${command.label} ${command.hint ?? ""} ${command.keywords ?? ""} ${command.group}`.toLowerCase();
      return terms.every((term) => haystack.includes(term));
    });
  }, [commands, query]);

  const askFallback = query.trim().length > 2;
  const total = filtered.length + (askFallback ? 1 : 0);
  const activeIndex = Math.min(cursor, Math.max(0, total - 1));

  const runAt = (index: number) => {
    const command = filtered[index];
    const text = query.trim();
    close();
    if (command) command.run();
    else if (askFallback) ask(text);
  };

  useEffect(() => {
    const active = listRef.current?.querySelector<HTMLElement>(`[data-index="${activeIndex}"]`);
    active?.scrollIntoView({ block: "nearest" });
  }, [activeIndex]);

  const groups = filtered.reduce<Record<string, { command: Command; index: number }[]>>((acc, command, index) => {
    (acc[command.group] ??= []).push({ command, index });
    return acc;
  }, {});

  return (
    <AnimatePresence>
      {paletteOpen ? (
        <motion.div
          className="fixed inset-0 z-[80] flex items-start justify-center bg-black/50 px-3 pt-[12vh] backdrop-blur-sm"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onMouseDown={(event) => {
            if (event.target === event.currentTarget) close();
          }}
        >
          <motion.div
            role="dialog"
            aria-modal="true"
            aria-label="Command menu"
            initial={{ opacity: 0, y: -12, scale: 0.97 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -8, scale: 0.98 }}
            transition={{ type: "spring", stiffness: 420, damping: 34 }}
            className="w-full max-w-xl overflow-hidden rounded-3xl border border-line-strong bg-elev shadow-[0_40px_120px_-20px_rgba(0,0,0,0.65)]"
          >
            <div className="flex items-center gap-3 border-b border-line px-4">
              <Search className="h-4 w-4 shrink-0 text-subtle" />
              <input
                autoFocus
                value={query}
                onChange={(event) => {
                  setQuery(event.target.value);
                  setCursor(0);
                }}
                onKeyDown={(event) => {
                  if (event.key === "ArrowDown") {
                    event.preventDefault();
                    setCursor((activeIndex + 1) % Math.max(total, 1));
                  } else if (event.key === "ArrowUp") {
                    event.preventDefault();
                    setCursor((activeIndex - 1 + total) % Math.max(total, 1));
                  } else if (event.key === "Enter") {
                    event.preventDefault();
                    runAt(activeIndex);
                  } else if (event.key === "Escape") {
                    close();
                  }
                }}
                placeholder="Search projects, sections, actions… or ask a question"
                className="h-14 w-full bg-transparent text-[0.95rem] outline-none focus-visible:outline-none placeholder:text-subtle"
                aria-label="Search commands"
              />
              <span className="kbd">Esc</span>
            </div>

            <div ref={listRef} className="no-scrollbar max-h-[52vh] overflow-y-auto p-2">
              {Object.entries(groups).map(([group, items]) => (
                <div key={group} className="mb-1">
                  <div className="px-3 pb-1 pt-2 font-mono text-[0.65rem] uppercase tracking-[0.16em] text-subtle">{group}</div>
                  {items.map(({ command, index }) => {
                    const Icon = command.icon;
                    const selected = index === activeIndex;
                    return (
                      <button
                        key={command.id}
                        type="button"
                        data-index={index}
                        onMouseMove={() => setCursor(index)}
                        onClick={() => runAt(index)}
                        className={cn(
                          "flex w-full items-center gap-3 rounded-2xl px-3 py-2.5 text-left text-sm transition-colors",
                          selected ? "bg-surface-2 text-fg" : "text-muted",
                        )}
                      >
                        <span
                          className={cn(
                            "grid h-8 w-8 shrink-0 place-items-center rounded-xl border border-line",
                            selected ? "bg-accent text-accent-ink" : "bg-surface",
                          )}
                        >
                          <Icon className="h-4 w-4" />
                        </span>
                        <span className="flex-1 truncate text-fg">{command.label}</span>
                        {command.hint ? <span className="hidden truncate text-xs text-subtle sm:inline">{command.hint}</span> : null}
                        {selected ? <CornerDownLeft className="h-3.5 w-3.5 text-subtle" /> : null}
                      </button>
                    );
                  })}
                </div>
              ))}

              {askFallback ? (
                <button
                  type="button"
                  data-index={filtered.length}
                  onMouseMove={() => setCursor(filtered.length)}
                  onClick={() => runAt(filtered.length)}
                  className={cn(
                    "mt-1 flex w-full items-center gap-3 rounded-2xl px-3 py-2.5 text-left text-sm",
                    activeIndex === filtered.length ? "bg-surface-2" : "",
                  )}
                >
                  <span className="grid h-8 w-8 place-items-center rounded-xl bg-accent text-accent-ink">
                    <Sparkles className="h-4 w-4" />
                  </span>
                  <span className="flex-1 truncate">
                    Ask Nikhil AI: <span className="text-muted">&ldquo;{query.trim()}&rdquo;</span>
                  </span>
                  <ArrowRight className="h-3.5 w-3.5 text-subtle" />
                </button>
              ) : null}

              {total === 0 ? <p className="px-3 py-8 text-center text-sm text-subtle">No matches. Try a project name or a technology.</p> : null}
            </div>

            <div className="flex items-center justify-between border-t border-line px-4 py-2.5 text-[0.7rem] text-subtle">
              <span className="flex items-center gap-1.5">
                <span className="kbd">↑</span>
                <span className="kbd">↓</span> to move <span className="kbd ml-2">↵</span> to select
              </span>
              <span>Nikhil Raj · portfolio</span>
            </div>
          </motion.div>
        </motion.div>
      ) : null}
    </AnimatePresence>
  );
}
