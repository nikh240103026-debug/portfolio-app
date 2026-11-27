"use client";

import { AnimatePresence, motion } from "framer-motion";
import { ArrowRight, ArrowUpRight } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { useMemo, useState } from "react";
import { FaGithub } from "react-icons/fa6";

import { hasLink, projectDomains, projects, type Project, type ProjectDomain } from "@/data/portfolio";
import { cn } from "@/lib/utils";

import { ProjectCover } from "./project-cover";
import { trackSpotlight } from "./ui";

export function StatusBadge({ status }: { status: Project["status"] }) {
  const live = status === "Live";
  return (
    <span
      className={cn(
        "inline-flex items-center gap-1.5 rounded-full border px-2.5 py-1 font-mono text-[0.62rem] uppercase tracking-[0.12em] backdrop-blur-md",
        live ? "border-success/40 bg-black/40 text-[#7cf5bf]" : "border-white/15 bg-black/40 text-white/75",
      )}
    >
      {live ? <span className="status-dot !h-1.5 !w-1.5" /> : null}
      {status}
    </span>
  );
}

export function ProjectVisual({ project, sizes, priority }: { project: Project; sizes: string; priority?: boolean }) {
  if (project.imageUrl) {
    return (
      <Image
        src={project.imageUrl}
        alt={`${project.title} screenshot`}
        fill
        priority={priority}
        sizes={sizes}
        className={cn(
          "transition-transform duration-700 ease-out group-hover:scale-[1.04]",
          project.slug === "titanic-survival-predictor" ? "bg-[#101820] object-contain" : "object-cover object-left-top",
        )}
      />
    );
  }
  return (
    <ProjectCover
      slug={project.slug}
      title={project.title}
      motif={project.motif}
      hue={project.hue}
      className="absolute inset-0 h-full w-full transition-transform duration-700 ease-out group-hover:scale-[1.04]"
    />
  );
}

export function ProjectCard({ project, wide = false, priority }: { project: Project; wide?: boolean; priority?: boolean }) {
  const extraTech = project.technologies.length - 4;

  return (
    <article
      onMouseMove={trackSpotlight}
      className={cn("card spotlight group flex h-full flex-col transition-[border-color,transform] duration-300 hover:-translate-y-1 hover:border-line-strong", wide && "lg:flex-row")}
    >
      <Link href={`/projects/${project.slug}`} className="absolute inset-0 z-10" aria-label={`Read the ${project.title} case study`} />

      <div className={cn("relative aspect-[16/10] overflow-hidden border-b border-line bg-[#0b0d12]", wide && "lg:aspect-auto lg:w-[58%] lg:border-b-0 lg:border-r")}>
        <ProjectVisual project={project} sizes={wide ? "(max-width: 1024px) 100vw, 720px" : "(max-width: 768px) 100vw, (max-width: 1280px) 50vw, 420px"} priority={priority} />
        <div className="absolute inset-0 bg-gradient-to-t from-black/50 via-transparent to-transparent" />
        <div className="absolute left-4 top-4 flex gap-2">
          <StatusBadge status={project.status} />
        </div>
      </div>

      <div className={cn("flex flex-1 flex-col p-5 sm:p-6", wide && "lg:p-8")}>
        <div className="mb-3 flex items-center justify-between gap-3 font-mono text-[0.68rem] uppercase tracking-[0.14em] text-subtle">
          <span>{project.domain}</span>
          <span>{project.year}</span>
        </div>
        <h3 className={cn("font-medium tracking-tight", wide ? "text-3xl sm:text-4xl" : "text-2xl")}>{project.title}</h3>
        <p className={cn("mt-1 font-serif italic text-accent-text", wide ? "text-xl" : "text-lg")}>{project.tagline}</p>
        <p className="mt-3 text-sm leading-relaxed text-muted">{project.shortDescription}</p>

        {wide && project.metrics ? (
          <dl className="mt-6 grid grid-cols-3 gap-3 border-y border-line py-4">
            {project.metrics.map((metric) => (
              <div key={metric.label}>
                <dt className="sr-only">{metric.label}</dt>
                <dd className="text-xl font-semibold tracking-tight sm:text-2xl">{metric.value}</dd>
                <dd className="mt-0.5 text-[0.72rem] leading-snug text-subtle">{metric.label}</dd>
              </div>
            ))}
          </dl>
        ) : null}

        <ul className="mt-5 flex flex-wrap gap-1.5">
          {project.technologies.slice(0, 4).map((tech) => (
            <li key={tech} className="chip !py-0.5 !text-[0.72rem]">
              {tech}
            </li>
          ))}
          {extraTech > 0 ? <li className="chip !py-0.5 !text-[0.72rem]">+{extraTech}</li> : null}
        </ul>

        <div className="mt-auto flex items-center justify-between pt-6 text-sm">
          <span className="inline-flex items-center gap-1.5 font-medium text-fg">
            Case study <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
          </span>
          <div className="relative z-20 flex items-center gap-1">
            {hasLink(project.liveUrl) ? (
              <a
                href={project.liveUrl}
                target="_blank"
                rel="noreferrer"
                className="inline-flex h-8 items-center gap-1 rounded-full px-2.5 text-xs text-muted hover:bg-surface-2 hover:text-fg"
                aria-label={`Open ${project.title} live`}
              >
                Live <ArrowUpRight className="h-3.5 w-3.5" />
              </a>
            ) : null}
            {hasLink(project.githubUrl) ? (
              <a
                href={project.githubUrl}
                target="_blank"
                rel="noreferrer"
                className="grid h-8 w-8 place-items-center rounded-full text-muted hover:bg-surface-2 hover:text-fg"
                aria-label={`${project.title} source code on GitHub`}
              >
                <FaGithub className="h-4 w-4" />
              </a>
            ) : null}
          </div>
        </div>
      </div>
    </article>
  );
}

type Filter = "All" | ProjectDomain;

export function ProjectsExplorer({ limit }: { limit?: number }) {
  const [filter, setFilter] = useState<Filter>("All");

  const counts = useMemo(() => {
    const map = new Map<Filter, number>([["All", projects.length]]);
    projectDomains.forEach((domain) => map.set(domain, projects.filter((p) => p.domain === domain).length));
    return map;
  }, []);

  const visible = useMemo(() => {
    const list = filter === "All" ? projects : projects.filter((project) => project.domain === filter);
    return filter === "All" && limit ? list.slice(0, limit) : list;
  }, [filter, limit]);

  const wideSlugs = filter === "All" ? new Set(["quantum-learning-ai", "quant-x"]) : new Set<string>();
  const hidden = filter === "All" && limit ? projects.length - visible.length : 0;

  return (
    <div>
      <div role="tablist" aria-label="Filter projects by domain" className="no-scrollbar -mx-1 mb-8 flex gap-2 overflow-x-auto px-1 pb-1">
        {(["All", ...projectDomains] as Filter[]).map((option) => {
          const selected = option === filter;
          return (
            <button
              key={option}
              role="tab"
              type="button"
              aria-selected={selected}
              onClick={() => setFilter(option)}
              className={cn(
                "relative inline-flex shrink-0 items-center gap-2 rounded-full border px-4 py-2 text-sm transition-colors",
                selected ? "border-transparent text-accent-ink" : "border-line text-muted hover:border-line-strong hover:text-fg",
              )}
            >
              {selected ? (
                <motion.span layoutId="filter-pill" className="absolute inset-0 -z-10 rounded-full bg-accent" transition={{ type: "spring", stiffness: 400, damping: 34 }} />
              ) : null}
              {option}
              <span className={cn("font-mono text-[0.68rem]", selected ? "text-accent-ink/70" : "text-subtle")}>{counts.get(option)}</span>
            </button>
          );
        })}
      </div>

      <motion.div layout className="grid grid-flow-dense gap-5 md:grid-cols-2 lg:grid-cols-3">
        <AnimatePresence mode="popLayout" initial={false}>
          {visible.map((project, index) => {
            const wide = wideSlugs.has(project.slug);
            return (
              <motion.div
                key={project.slug}
                layout
                initial={{ opacity: 0, scale: 0.96, y: 12 }}
                animate={{ opacity: 1, scale: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.96 }}
                transition={{ duration: 0.4, delay: Math.min(index, 6) * 0.03, ease: [0.2, 0.8, 0.2, 1] }}
                className={cn(wide && "md:col-span-2")}
              >
                <ProjectCard project={project} wide={wide} priority={index < 2} />
              </motion.div>
            );
          })}
        </AnimatePresence>
      </motion.div>

      {hidden > 0 ? (
        <div className="mt-10 flex justify-center">
          <Link href="/projects" className="btn group">
            Browse all {projects.length} projects
            <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
          </Link>
        </div>
      ) : null}
    </div>
  );
}
