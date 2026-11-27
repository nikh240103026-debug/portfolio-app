import { ArrowLeft, ArrowRight, ArrowUpRight, Check } from "lucide-react";
import type { Metadata } from "next";
import type { ReactNode } from "react";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { FaGithub } from "react-icons/fa6";

import { ProjectCover } from "@/components/project-cover";
import { hasLink, projects } from "@/data/portfolio";

export function generateStaticParams() {
  return projects.map((project) => ({ slug: project.slug }));
}

export async function generateMetadata({ params }: PageProps<"/projects/[slug]">): Promise<Metadata> {
  const { slug } = await params;
  const project = projects.find((item) => item.slug === slug);
  if (!project) return {};
  return {
    title: project.title,
    description: project.shortDescription,
    alternates: { canonical: `/projects/${project.slug}` },
    openGraph: { title: `${project.title} · Nikhil Raj`, description: project.shortDescription },
  };
}

function Section({ index, title, children }: { index: string; title: string; children: ReactNode }) {
  return (
    <section className="grid gap-4 border-t border-line pt-8 sm:grid-cols-[10rem_1fr] sm:gap-8">
      <h2 className="flex items-baseline gap-3 font-mono text-xs uppercase tracking-[0.14em] text-subtle">
        <span className="text-accent-text">{index}</span>
        {title}
      </h2>
      <div className="leading-relaxed text-muted">{children}</div>
    </section>
  );
}

export default async function ProjectDetailPage({ params }: PageProps<"/projects/[slug]">) {
  const { slug } = await params;
  const index = projects.findIndex((item) => item.slug === slug);
  if (index === -1) notFound();

  const project = projects[index];
  const previous = projects[(index - 1 + projects.length) % projects.length];
  const next = projects[(index + 1) % projects.length];

  return (
    <main className="pb-24 pt-28 sm:pt-32">
      <div className="container-x">
        <Link href="/projects" className="inline-flex items-center gap-2 text-sm text-muted hover:text-fg">
          <ArrowLeft className="h-4 w-4" /> All projects
        </Link>

        <header className="mt-8 grid gap-8 lg:grid-cols-[1.3fr_0.7fr] lg:items-end">
          <div>
            <div className="flex flex-wrap items-center gap-3 font-mono text-xs uppercase tracking-[0.14em] text-subtle">
              <span className="text-accent-text">{project.domain}</span>
              <span>·</span>
              <span>{project.category}</span>
              <span>·</span>
              <span>{project.year}</span>
            </div>
            <h1 className="mt-5 text-[clamp(2.8rem,7vw,6rem)] font-semibold leading-[0.92] tracking-[-0.05em]">{project.title}</h1>
            <p className="display mt-4 text-2xl italic text-accent-text sm:text-3xl">{project.tagline}</p>
          </div>
          <div className="flex flex-wrap gap-3 lg:justify-end">
            {hasLink(project.liveUrl) ? (
              <a href={project.liveUrl} target="_blank" rel="noreferrer" className="btn btn-primary">
                Visit live site <ArrowUpRight className="h-4 w-4" />
              </a>
            ) : null}
            {hasLink(project.githubUrl) ? (
              <a href={project.githubUrl} target="_blank" rel="noreferrer" className="btn">
                <FaGithub className="h-4 w-4" /> Source code
              </a>
            ) : null}
          </div>
        </header>

        <div className="relative mt-10 aspect-[16/9] overflow-hidden rounded-[2rem] border border-line bg-[#0b0d12] sm:aspect-[21/9]">
          {project.imageUrl ? (
            <Image
              src={project.imageUrl}
              alt={`${project.title} screenshot`}
              fill
              priority
              quality={100}
              sizes="(max-width: 1280px) 100vw, 1200px"
              className={project.slug === "titanic-survival-predictor" ? "object-contain" : "object-cover object-top"}
            />
          ) : (
            <ProjectCover slug={project.slug} title={project.title} motif={project.motif} hue={project.hue} className="absolute inset-0 h-full w-full" />
          )}
        </div>

        <dl className="mt-6 grid grid-cols-2 overflow-hidden rounded-3xl border border-line md:grid-cols-4">
          {[
            { label: "Status", value: project.status },
            { label: "Domain", value: project.domain },
            { label: "Year", value: project.year },
            { label: "Stack", value: `${project.technologies.length} technologies` },
          ].map((item, itemIndex) => (
            <div key={item.label} className={`p-5 ${itemIndex % 2 === 1 ? "border-l border-line" : ""} ${itemIndex > 1 ? "border-t border-line md:border-t-0" : ""} ${itemIndex === 2 ? "md:border-l" : ""}`}>
              <dt className="font-mono text-[0.68rem] uppercase tracking-[0.14em] text-subtle">{item.label}</dt>
              <dd className="mt-1.5 font-medium">{item.value}</dd>
            </div>
          ))}
        </dl>

        {project.metrics ? (
          <div className="mt-4 grid gap-4 sm:grid-cols-3">
            {project.metrics.map((metric) => (
              <div key={metric.label} className="card p-6">
                <div className="text-4xl font-semibold tracking-[-0.04em]">{metric.value}</div>
                <div className="mt-1 text-sm text-muted">{metric.label}</div>
              </div>
            ))}
          </div>
        ) : null}

        <div className="mt-16 grid gap-12 lg:grid-cols-[1fr_20rem]">
          <div className="space-y-10">
            <p className="display text-[1.7rem] leading-snug sm:text-[2.1rem]">{project.description}</p>
            <Section index="01" title="Problem">
              <p>{project.problem}</p>
            </Section>
            <Section index="02" title="Approach">
              <p>{project.solution}</p>
            </Section>
            <Section index="03" title="Architecture">
              <p>{project.architecture}</p>
            </Section>
            <Section index="04" title="Capabilities">
              <ul className="grid gap-3">
                {project.features.map((feature) => (
                  <li key={feature} className="flex gap-3">
                    <span className="mt-1 grid h-5 w-5 shrink-0 place-items-center rounded-full bg-surface-2">
                      <Check className="h-3 w-3 text-accent-text" />
                    </span>
                    <span className="text-fg/90">{feature}</span>
                  </li>
                ))}
              </ul>
            </Section>
            <Section index="05" title="Challenges">
              <ul className="list-disc space-y-2 pl-5 marker:text-subtle">
                {project.challenges.map((challenge) => (
                  <li key={challenge}>{challenge}</li>
                ))}
              </ul>
            </Section>
          </div>

          <aside className="space-y-4 lg:sticky lg:top-28 lg:self-start">
            <div className="card p-6">
              <h2 className="font-mono text-[0.68rem] uppercase tracking-[0.14em] text-subtle">Technology</h2>
              <ul className="mt-4 flex flex-wrap gap-1.5">
                {project.technologies.map((tech) => (
                  <li key={tech} className="chip">
                    {tech}
                  </li>
                ))}
              </ul>
            </div>
            <div className="card p-6">
              <h2 className="font-mono text-[0.68rem] uppercase tracking-[0.14em] text-subtle">What it demonstrates</h2>
              <ul className="mt-4 space-y-3 text-sm leading-relaxed">
                {project.whatILearned.map((point) => (
                  <li key={point} className="border-l-2 border-accent pl-3">
                    {point}
                  </li>
                ))}
              </ul>
            </div>
          </aside>
        </div>

        <nav aria-label="More projects" className="mt-20 grid gap-4 sm:grid-cols-2">
          {[
            { label: "Previous", item: previous, align: "" },
            { label: "Next", item: next, align: "sm:text-right" },
          ].map(({ label, item, align }) => (
            <Link key={label} href={`/projects/${item.slug}`} className={`card group p-6 transition-colors hover:border-line-strong sm:p-8 ${align}`}>
              <span className={`flex items-center gap-2 font-mono text-xs uppercase tracking-[0.14em] text-subtle ${label === "Next" ? "sm:justify-end" : ""}`}>
                {label === "Previous" ? <ArrowLeft className="h-3.5 w-3.5 transition-transform group-hover:-translate-x-1" /> : null}
                {label} project
                {label === "Next" ? <ArrowRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-1" /> : null}
              </span>
              <span className="mt-3 block text-2xl font-medium tracking-tight sm:text-3xl">{item.title}</span>
              <span className="mt-1 block font-serif text-lg italic text-accent-text">{item.tagline}</span>
            </Link>
          ))}
        </nav>
      </div>
    </main>
  );
}
