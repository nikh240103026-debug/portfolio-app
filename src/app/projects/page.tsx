import type { Metadata } from "next";

import { ProjectsExplorer } from "@/components/projects-explorer";
import { projects } from "@/data/portfolio";

export const metadata: Metadata = {
  title: "Projects",
  description: "Every project by Nikhil Raj: AI learning platforms, FinTech ML models, civic-tech agents, systems work and products.",
  alternates: { canonical: "/projects" },
};

export default function ProjectsPage() {
  const live = projects.filter((project) => project.status === "Live").length;

  return (
    <main className="section pt-32 sm:pt-40">
      <div className="container-x">
        <div className="mb-12 grid gap-8 md:grid-cols-[1fr_auto] md:items-end">
          <div>
            <span className="eyebrow">Archive</span>
            <h1 className="section-title mt-5 max-w-3xl">
              Everything I&apos;ve <em>built</em>, in one place.
            </h1>
            <p className="mt-5 max-w-2xl text-lg leading-relaxed text-muted">
              A complete index of my work across AI, data science, systems and product engineering.
            </p>
          </div>
          <dl className="flex gap-8">
            <div>
              <dd className="text-4xl font-semibold tracking-tight">{projects.length}</dd>
              <dt className="text-sm text-subtle">Projects</dt>
            </div>
            <div>
              <dd className="text-4xl font-semibold tracking-tight">{live}</dd>
              <dt className="text-sm text-subtle">Live now</dt>
            </div>
          </dl>
        </div>
        <ProjectsExplorer />
      </div>
    </main>
  );
}
