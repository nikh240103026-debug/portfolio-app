"use client";

import { AnimatePresence, motion } from "framer-motion";
import { ArrowUpRight } from "lucide-react";
import Link from "next/link";
import { useMemo, useState } from "react";

import { projects, skillGroups } from "@/data/portfolio";
import { cn } from "@/lib/utils";

import { Reveal, SectionHeader } from "../ui";

const normalize = (value: string) => value.toLowerCase().replace(/[^a-z0-9+#]/g, "");

/** Projects whose stack mentions the skill. */
function projectsUsing(skill: string) {
  const key = normalize(skill);
  return projects.filter((project) => project.technologies.some((tech) => normalize(tech) === key));
}

export function Skills() {
  const [groupIndex, setGroupIndex] = useState(0);
  const [skill, setSkill] = useState("Python");

  const usage = useMemo(() => {
    const map = new Map<string, number>();
    skillGroups.forEach((group) => group.items.forEach((item) => map.set(item, projectsUsing(item).length)));
    return map;
  }, []);

  const matches = useMemo(() => projectsUsing(skill), [skill]);
  const group = skillGroups[groupIndex];

  return (
    <section id="skills" className="section">
      <div className="container-x">
        <SectionHeader
          index="02"
          eyebrow="Skills"
          title={
            <>
              A toolkit, proven in <em>shipped</em> work.
            </>
          }
          description="Pick a skill to see exactly where I've used it. The counts come straight from the projects in this portfolio."
        />

        <Reveal className="grid gap-4 lg:grid-cols-[0.36fr_1fr]">
          <div role="tablist" aria-label="Skill groups" className="no-scrollbar flex gap-2 overflow-x-auto lg:flex-col">
            {skillGroups.map((item, index) => {
              const selected = index === groupIndex;
              return (
                <button
                  key={item.title}
                  role="tab"
                  type="button"
                  aria-selected={selected}
                  onClick={() => {
                    setGroupIndex(index);
                    setSkill(item.items[0]);
                  }}
                  className={cn(
                    "relative flex shrink-0 items-center justify-between gap-6 rounded-2xl border px-5 py-4 text-left transition-colors",
                    selected ? "border-line-strong bg-elev" : "border-line text-muted hover:border-line-strong hover:text-fg",
                  )}
                >
                  <span className="flex items-center gap-3">
                    <span className="font-mono text-[0.68rem] text-subtle">0{index + 1}</span>
                    <span className="font-medium">{item.title}</span>
                  </span>
                  <span className="font-mono text-xs text-subtle">{item.items.length}</span>
                  {selected ? <motion.span layoutId="skill-group" className="absolute inset-y-3 left-0 w-[3px] rounded-full bg-accent" /> : null}
                </button>
              );
            })}
          </div>

          <div className="card p-6 sm:p-8">
            <AnimatePresence mode="wait">
              <motion.ul
                key={group.title}
                initial={{ opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -8 }}
                transition={{ duration: 0.25 }}
                className="flex flex-wrap gap-2"
              >
                {group.items.map((item) => {
                  const selected = item === skill;
                  const count = usage.get(item) ?? 0;
                  return (
                    <li key={item}>
                      <button
                        type="button"
                        aria-pressed={selected}
                        onClick={() => setSkill(item)}
                        className={cn(
                          "inline-flex items-center gap-2 rounded-full border px-4 py-2 text-sm transition-all",
                          selected
                            ? "border-transparent bg-fg text-bg"
                            : "border-line bg-surface text-fg hover:-translate-y-0.5 hover:border-line-strong",
                        )}
                      >
                        {item}
                        {count > 0 ? (
                          <span className={cn("rounded-full px-1.5 font-mono text-[0.65rem]", selected ? "bg-accent text-accent-ink" : "bg-surface-2 text-subtle")}>
                            {count}
                          </span>
                        ) : null}
                      </button>
                    </li>
                  );
                })}
              </motion.ul>
            </AnimatePresence>

            <div className="mt-8 border-t border-line pt-6">
              <div className="flex flex-wrap items-baseline justify-between gap-2">
                <p className="text-sm text-muted">
                  <span className="font-medium text-fg">{skill}</span>{" "}
                  {matches.length > 0 ? `appears in ${matches.length} project${matches.length > 1 ? "s" : ""}` : "is part of my coursework, experiments and tooling"}
                </p>
                <span className="font-mono text-[0.68rem] uppercase tracking-[0.14em] text-subtle">Where it&apos;s used</span>
              </div>
              <AnimatePresence mode="popLayout">
                <motion.ul key={skill} className="mt-4 grid gap-2 sm:grid-cols-2">
                  {matches.map((project, index) => (
                    <motion.li
                      key={project.slug}
                      initial={{ opacity: 0, x: -8 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ delay: index * 0.04 }}
                    >
                      <Link
                        href={`/projects/${project.slug}`}
                        className="group flex items-center justify-between gap-3 rounded-2xl border border-line bg-surface px-4 py-3 transition-colors hover:border-line-strong hover:bg-surface-2"
                      >
                        <span>
                          <span className="block text-sm font-medium">{project.title}</span>
                          <span className="block text-xs text-subtle">{project.domain}</span>
                        </span>
                        <ArrowUpRight className="h-4 w-4 text-subtle transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-fg" />
                      </Link>
                    </motion.li>
                  ))}
                </motion.ul>
              </AnimatePresence>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
