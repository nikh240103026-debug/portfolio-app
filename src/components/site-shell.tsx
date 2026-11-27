"use client";

import { About, Stats } from "./home/about";
import { Contact } from "./home/contact";
import { Hero } from "./home/hero";
import { Certifications, Journey } from "./home/journey";
import { Skills } from "./home/skills";
import { Terminal } from "./home/terminal";
import { Work } from "./home/work";

export function PortfolioHome() {
  return (
    <main>
      <Hero />
      <div className="pt-16 sm:pt-24">
        <Stats />
      </div>
      <About />
      <Skills />
      <Work />
      <Terminal />
      <Journey />
      <Certifications />
      <Contact />
    </main>
  );
}

export function AboutPageSection() {
  return (
    <main className="pt-20">
      <About />
      <Journey />
      <Certifications />
    </main>
  );
}

export function ContactPageSection() {
  return (
    <main className="pt-20">
      <Contact index="01" />
    </main>
  );
}
