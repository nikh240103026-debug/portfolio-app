"use client";

import { FaGithub } from "react-icons/fa6";

import { siteConfig } from "@/config/site";

import { ProjectsExplorer } from "../projects-explorer";
import { Reveal, SectionHeader } from "../ui";

export function Work() {
  return (
    <section id="projects" className="section">
      <div className="container-x">
        <SectionHeader
          index="03"
          eyebrow="Selected work"
          title={
            <>
              Products, models and systems, <em>built to be used</em>.
            </>
          }
          description="AI learning platforms, FinTech risk models, civic-tech agents, a C++ matching engine and software for a real business. Filter by domain, or open any card for the full case study."
          aside={
            <a href={siteConfig.social.github} target="_blank" rel="noreferrer" className="btn">
              <FaGithub className="h-4 w-4" /> All repositories
            </a>
          }
        />
        <Reveal>
          <ProjectsExplorer limit={10} />
        </Reveal>
      </div>
    </section>
  );
}
