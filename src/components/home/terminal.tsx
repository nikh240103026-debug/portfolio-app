"use client";

import { useRouter } from "next/navigation";
import { useEffect, useRef, useState, type ReactNode } from "react";

import { siteConfig } from "@/config/site";
import { experience, profile, projects, skillGroups } from "@/data/portfolio";

import { goToSection, useSiteUI } from "../site/site-context";
import { useTheme } from "../site/use-theme";
import { Reveal, SectionHeader } from "../ui";

type Line = { id: number; kind: "input" | "output"; content: ReactNode };

const commandHelp: [string, string][] = [
  ["whoami", "who is Nikhil"],
  ["about", "a short bio"],
  ["projects", "list projects"],
  ["open <n|name>", "open a case study"],
  ["skills", "the toolkit"],
  ["journey", "year-by-year timeline"],
  ["contact", "ways to reach me"],
  ["resume", "open the résumé PDF"],
  ["ask <question>", "ask Nikhil AI"],
  ["theme", "toggle light/dark"],
  ["clear", "clear the screen"],
];

const commandNames = ["help", "whoami", "about", "projects", "ls", "open", "skills", "journey", "contact", "resume", "ask", "theme", "clear", "date", "echo", "sudo", "history"];

const Accent = ({ children }: { children: ReactNode }) => <span className="text-[#c8ff4d]">{children}</span>;
const Dim = ({ children }: { children: ReactNode }) => <span className="text-white/45">{children}</span>;

function Welcome() {
  return (
    <div>
      <div className="flex items-baseline gap-3">
        <span className="text-3xl font-semibold tracking-tight text-[#c8ff4d] sm:text-4xl">nikhil.sh</span>
        <Dim>AI · Data · Systems · Product</Dim>
      </div>
      <p className="mt-2">
        Welcome to <Accent>nikhil.sh</Accent> v2026.11. Type <Accent>help</Accent> to see what you can do.
      </p>
    </div>
  );
}

export function Terminal() {
  const router = useRouter();
  const { ask } = useSiteUI();
  const { toggleTheme } = useTheme();
  const [lines, setLines] = useState<Line[]>([{ id: 0, kind: "output", content: <Welcome /> }]);
  const [input, setInput] = useState("");
  const [history, setHistory] = useState<string[]>([]);
  const [historyIndex, setHistoryIndex] = useState(-1);
  const nextId = useRef(1);
  const bodyRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    const body = bodyRef.current;
    if (body) body.scrollTop = body.scrollHeight;
  }, [lines]);

  const print = (...content: ReactNode[]) => {
    setLines((current) => [...current, ...content.map((item) => ({ id: nextId.current++, kind: "output" as const, content: item }))]);
  };

  const findProject = (arg: string) => {
    const n = Number(arg);
    if (Number.isInteger(n) && n >= 1 && n <= projects.length) return projects[n - 1];
    const q = arg.toLowerCase().replace(/\s+/g, "");
    return projects.find((project) => project.slug.includes(q) || project.title.toLowerCase().replace(/\s+/g, "").includes(q));
  };

  const run = (raw: string) => {
    const text = raw.trim();
    setLines((current) => [...current, { id: nextId.current++, kind: "input", content: text }]);
    if (!text) return;
    setHistory((current) => [text, ...current].slice(0, 50));
    setHistoryIndex(-1);

    const [command, ...args] = text.split(/\s+/);
    const arg = args.join(" ");

    switch (command.toLowerCase()) {
      case "help":
        print(
          <div className="grid gap-x-6 sm:grid-cols-[auto_1fr]">
            {commandHelp.map(([name, description]) => (
              <div key={name} className="contents">
                <Accent>{name}</Accent>
                <Dim>{description}</Dim>
              </div>
            ))}
          </div>,
        );
        break;
      case "whoami":
        print(
          <span>
            <Accent>{profile.name}</Accent> · {profile.role}
            <br />
            <Dim>
              {profile.degree} ({profile.specialization}) @ {profile.institute}
            </Dim>
          </span>,
        );
        break;
      case "about":
        print(profile.about);
        break;
      case "ls":
      case "projects":
        print(
          <div>
            {projects.map((project, index) => (
              <div key={project.slug} className="flex gap-3">
                <Dim>{String(index + 1).padStart(2, "0")}</Dim>
                <span className="w-48 shrink-0 truncate sm:w-56">
                  <Accent>{project.title}</Accent>
                </span>
                <Dim>
                  <span className="hidden sm:inline">{project.domain} · </span>
                  {project.status}
                </Dim>
              </div>
            ))}
            <div className="mt-1">
              <Dim>Try </Dim>
              <Accent>open 2</Accent>
              <Dim> or </Dim>
              <Accent>open sahayak</Accent>
            </div>
          </div>,
        );
        break;
      case "open":
      case "cd": {
        const project = arg ? findProject(arg) : undefined;
        if (!project) {
          print(<span className="text-[#ff7a7a]">open: no project matches &ldquo;{arg || "(empty)"}&rdquo;. Run projects to list them.</span>);
        } else {
          print(<Dim>Opening {project.title}…</Dim>);
          setTimeout(() => router.push(`/projects/${project.slug}`), 350);
        }
        break;
      }
      case "skills":
        print(
          <div>
            {skillGroups.map((group) => (
              <div key={group.title}>
                <Accent>{group.title.padEnd(18, " ")}</Accent> <Dim>{group.items.join(", ")}</Dim>
              </div>
            ))}
          </div>,
        );
        break;
      case "journey":
        print(
          <div>
            {experience.map((item) => (
              <div key={item.period}>
                <Accent>{item.period}</Accent> {item.title}
              </div>
            ))}
          </div>,
        );
        break;
      case "contact":
        print(
          <div>
            <div>
              email    <a className="underline decoration-white/30 underline-offset-4 hover:text-[#c8ff4d]" href={`mailto:${siteConfig.email}`}>{siteConfig.email}</a>
            </div>
            <div>
              github   <a className="underline decoration-white/30 underline-offset-4 hover:text-[#c8ff4d]" href={siteConfig.social.github} target="_blank" rel="noreferrer">{siteConfig.social.github.replace("https://", "")}</a>
            </div>
            <div>
              linkedin <a className="underline decoration-white/30 underline-offset-4 hover:text-[#c8ff4d]" href={siteConfig.social.linkedin} target="_blank" rel="noreferrer">{siteConfig.social.linkedin.replace("https://www.", "")}</a>
            </div>
          </div>,
        );
        break;
      case "resume":
      case "cv":
        print(<Dim>Opening résumé…</Dim>);
        window.open("/resume/resume.pdf", "_blank", "noopener");
        break;
      case "ask":
        if (!arg) {
          print(<Dim>Usage: ask what is Sahayak?</Dim>);
        } else {
          print(<Dim>Passing your question to Nikhil AI →</Dim>);
          ask(arg);
        }
        break;
      case "theme":
        toggleTheme();
        print(<Dim>Theme toggled.</Dim>);
        break;
      case "clear":
        setLines([]);
        break;
      case "date":
        print(new Date().toString());
        break;
      case "echo":
        print(arg);
        break;
      case "history":
        print(
          <div>
            {[...history].reverse().map((item, index) => (
              <div key={index}>
                <Dim>{String(index + 1).padStart(3, " ")}</Dim> {item}
              </div>
            ))}
          </div>,
        );
        break;
      case "sudo":
        if (/hire/i.test(arg)) {
          print(
            <span>
              <Accent>[sudo]</Accent> Permission granted. Excellent decision. Taking you to the contact form…
            </span>,
          );
          setTimeout(() => goToSection("contact", router.push), 700);
        } else {
          print(<span className="text-[#ff7a7a]">Nice try. This incident will be reported. (Hint: sudo hire nikhil)</span>);
        }
        break;
      default:
        print(
          <span>
            <span className="text-[#ff7a7a]">command not found: {command}</span>
            <Dim> · type </Dim>
            <Accent>help</Accent>
          </span>,
        );
    }
  };

  const autocomplete = () => {
    const [command, ...rest] = input.split(" ");
    if (rest.length === 0) {
      const match = commandNames.find((name) => name.startsWith(command.toLowerCase()));
      if (match) setInput(`${match} `);
    } else if (command === "open") {
      const project = findProject(rest.join(" "));
      if (project) setInput(`open ${project.slug}`);
    }
  };

  return (
    <section id="terminal" className="section">
      <div className="container-x">
        <SectionHeader
          index="04"
          eyebrow="Shell"
          title={
            <>
              Prefer the <em>command line</em>?
            </>
          }
          description={
            <>
              Explore this portfolio from a real interactive shell. It supports history (↑/↓), tab completion and a few
              surprises. Start with <code className="rounded bg-surface-2 px-1.5 py-0.5 font-mono text-[0.85em] text-fg">help</code>.
            </>
          }
        />

        <Reveal>
          <div
            className="overflow-hidden rounded-3xl border border-white/10 bg-[#0a0c10] text-white/85 shadow-[0_50px_120px_-40px_rgba(0,0,0,0.8)]"
            onClick={() => inputRef.current?.focus({ preventScroll: true })}
          >
            <div className="flex items-center gap-2 border-b border-white/10 bg-white/[0.03] px-4 py-3">
              <span className="h-3 w-3 rounded-full bg-[#ff5f57]" />
              <span className="h-3 w-3 rounded-full bg-[#febc2e]" />
              <span className="h-3 w-3 rounded-full bg-[#28c840]" />
              <span className="mx-auto font-mono text-xs text-white/40">guest@nikhil: ~</span>
              <span className="w-12" />
            </div>

            <div className="flex flex-wrap gap-2 border-b border-white/10 px-4 py-2.5">
              {["help", "whoami", "projects", "open sahayak", "skills", "sudo hire nikhil"].map((suggestion) => (
                <button
                  key={suggestion}
                  type="button"
                  onClick={(event) => {
                    event.stopPropagation();
                    run(suggestion);
                  }}
                  className="rounded-full border border-white/10 px-2.5 py-1 font-mono text-[0.7rem] text-white/55 transition-colors hover:border-[#c8ff4d]/50 hover:text-[#c8ff4d]"
                >
                  {suggestion}
                </button>
              ))}
            </div>

            <div ref={bodyRef} className="terminal h-[26rem] overflow-y-auto px-4 py-4 sm:px-6" role="log" aria-live="polite">
              {lines.map((line) =>
                line.kind === "input" ? (
                  <div key={line.id} className="mt-2 flex gap-2">
                    <span className="text-[#7cc8ff]">guest@nikhil</span>
                    <span className="text-white/40">~$</span>
                    <span className="break-all">{line.content}</span>
                  </div>
                ) : (
                  <div key={line.id} className="whitespace-pre-wrap break-words text-white/80">
                    {line.content}
                  </div>
                ),
              )}

              <form
                className="mt-2 flex items-center gap-2"
                onSubmit={(event) => {
                  event.preventDefault();
                  run(input);
                  setInput("");
                }}
              >
                <label htmlFor="terminal-input" className="flex shrink-0 gap-2">
                  <span className="text-[#7cc8ff]">guest@nikhil</span>
                  <span className="text-white/40">~$</span>
                </label>
                <div className="relative flex-1">
                  <input
                    id="terminal-input"
                    ref={inputRef}
                    value={input}
                    onChange={(event) => setInput(event.target.value)}
                    onKeyDown={(event) => {
                      if (event.key === "Tab") {
                        event.preventDefault();
                        autocomplete();
                      } else if (event.key === "ArrowUp") {
                        event.preventDefault();
                        const next = Math.min(historyIndex + 1, history.length - 1);
                        if (history[next] !== undefined) {
                          setHistoryIndex(next);
                          setInput(history[next]);
                        }
                      } else if (event.key === "ArrowDown") {
                        event.preventDefault();
                        const next = historyIndex - 1;
                        setHistoryIndex(Math.max(next, -1));
                        setInput(next >= 0 ? history[next] : "");
                      } else if (event.key === "l" && event.ctrlKey) {
                        event.preventDefault();
                        setLines([]);
                      }
                    }}
                    autoComplete="off"
                    autoCapitalize="off"
                    spellCheck={false}
                    className="w-full bg-transparent text-white caret-transparent outline-none focus-visible:outline-none"
                    aria-label="Terminal command"
                  />
                  <span aria-hidden className="pointer-events-none absolute inset-y-0 left-0 flex items-center whitespace-pre text-transparent">
                    {input}
                    <span className="terminal-caret" />
                  </span>
                </div>
              </form>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
