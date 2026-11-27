"use client";

import { animate, motion, useInView } from "framer-motion";
import { Clapperboard, GraduationCap } from "lucide-react";
import { useEffect, useRef, useState } from "react";
import { FaInstagram, FaYoutube } from "react-icons/fa6";

import { siteConfig } from "@/config/site";
import { educationCourses, profile, stats } from "@/data/portfolio";
import { cn } from "@/lib/utils";

import { Reveal, SectionHeader, SpotlightCard } from "../ui";

function Counter({ value, suffix }: { value: number; suffix: string }) {
  const ref = useRef<HTMLSpanElement>(null);
  const inView = useInView(ref, { once: true, amount: 0.6 });

  useEffect(() => {
    if (!inView || !ref.current) return;
    const node = ref.current;
    const controls = animate(0, value, {
      duration: 1.6,
      ease: [0.2, 0.8, 0.2, 1],
      onUpdate: (latest) => {
        node.textContent = `${Math.round(latest)}${suffix}`;
      },
    });
    return () => controls.stop();
  }, [inView, value, suffix]);

  return (
    <span ref={ref}>
      {value}
      {suffix}
    </span>
  );
}

export function Stats() {
  return (
    <section aria-label="At a glance" className="container-x">
      <div className="grid grid-cols-2 overflow-hidden rounded-3xl border border-line md:grid-cols-4">
        {stats.map((stat, index) => (
          <Reveal
            key={stat.label}
            delay={index * 0.06}
            className={cn("p-6 sm:p-8", index % 2 === 1 && "border-l border-line", index > 1 && "border-t border-line md:border-t-0", index === 2 && "md:border-l")}
          >
            <div className="text-5xl font-semibold tracking-[-0.05em] sm:text-6xl">
              <Counter value={stat.value} suffix={stat.suffix} />
            </div>
            <div className="mt-2 text-sm text-muted">{stat.label}</div>
          </Reveal>
        ))}
      </div>
    </section>
  );
}

const codeLines: { indent: number; tokens: [string, string][] }[] = [
  { indent: 0, tokens: [["kw", "class "], ["fn", "NikhilRaj"], ["pl", ":"]] },
  { indent: 1, tokens: [["pl", "education  = "], ["str", '"B.Tech CSE (AI & DS), IIIT Manipur"']] },
  { indent: 1, tokens: [["pl", "focus      = ["], ["str", '"ML"'], ["pl", ", "], ["str", '"Data Science"'], ["pl", ", "], ["str", '"GenAI"'], ["pl", "]"]] },
  { indent: 1, tokens: [["pl", "builds     = ["], ["str", '"EdTech"'], ["pl", ", "], ["str", '"FinTech"'], ["pl", ", "], ["str", '"Civic tech"'], ["pl", "]"]] },
  { indent: 1, tokens: [["pl", "roles      = ["], ["str", '"Builder"'], ["pl", ", "], ["str", '"Team lead"'], ["pl", "]"]] },
  { indent: 0, tokens: [] },
  { indent: 1, tokens: [["kw", "def "], ["fn", "motto"], ["pl", "(self):"]] },
  { indent: 2, tokens: [["kw", "return "], ["str", '"Learn → Build → Ship → Repeat"']] },
];

const tokenColor: Record<string, string> = {
  kw: "text-[#ff8fb1]",
  fn: "text-[#7cc8ff]",
  str: "text-[#c8ff4d]",
  pl: "text-white/80",
};

function CodeCard() {
  return (
    <div className="flex h-full flex-col overflow-hidden rounded-[1.5rem] border border-white/10 bg-[#0b0d12] text-white">
      <div className="flex items-center gap-2 border-b border-white/10 px-4 py-3">
        <span className="h-2.5 w-2.5 rounded-full bg-[#ff5f57]" />
        <span className="h-2.5 w-2.5 rounded-full bg-[#febc2e]" />
        <span className="h-2.5 w-2.5 rounded-full bg-[#28c840]" />
        <span className="ml-3 font-mono text-xs text-white/40">about_me.py</span>
      </div>
      <pre className="no-scrollbar flex-1 overflow-x-auto p-5 font-mono text-[0.8rem] leading-7">
        {codeLines.map((line, index) => (
          <div key={index} className="flex">
            <span className="mr-5 w-4 select-none text-right text-white/25">{index + 1}</span>
            <span style={{ paddingLeft: `${line.indent * 1.5}rem` }}>
              {line.tokens.map(([kind, text], tokenIndex) => (
                <span key={tokenIndex} className={tokenColor[kind]}>
                  {text}
                </span>
              ))}
            </span>
          </div>
        ))}
      </pre>
    </div>
  );
}

function MottoLoop() {
  const [step, setStep] = useState(0);
  useEffect(() => {
    const timer = setInterval(() => setStep((current) => (current + 1) % profile.motto.length), 1400);
    return () => clearInterval(timer);
  }, []);

  return (
    <div className="mt-6 grid grid-cols-2 gap-2">
      {profile.motto.map((word, index) => (
        <div key={word} className="relative overflow-hidden rounded-2xl border border-line px-4 py-4">
          {step === index ? (
            <motion.span layoutId="motto-active" className="absolute inset-0 bg-accent" transition={{ type: "spring", stiffness: 300, damping: 30 }} />
          ) : null}
          <span className={cn("relative font-mono text-[0.65rem]", step === index ? "text-accent-ink/70" : "text-subtle")}>0{index + 1}</span>
          <div className={cn("relative mt-1 text-xl font-medium tracking-tight", step === index ? "text-accent-ink" : "text-fg")}>{word}</div>
        </div>
      ))}
    </div>
  );
}

export function About() {
  return (
    <section id="about" className="section">
      <div className="container-x">
        <SectionHeader
          index="01"
          eyebrow="About"
          title={
            <>
              Engineer by training, <em>builder</em> by habit.
            </>
          }
        />

        <div className="grid gap-4 lg:grid-cols-12">
          <Reveal className="lg:col-span-7">
            <SpotlightCard className="h-full p-7 sm:p-10">
              <p className="display text-[1.9rem] leading-[1.15] sm:text-[2.6rem]">
                I ship full-stack AI products end to end: the <span className="italic text-accent-text">model</span>, the{" "}
                <span className="italic text-accent-text">API</span>, the <span className="italic text-accent-text">interface</span> and the{" "}
                <span className="italic text-accent-text">deployment</span>.
              </p>
              <p className="mt-6 max-w-2xl leading-relaxed text-muted">{profile.about}</p>
              <p className="mt-4 max-w-2xl leading-relaxed text-muted">{profile.currentFocus}</p>
              <div className="mt-7 flex flex-wrap gap-2">
                {profile.roles.map((role) => (
                  <span key={role} className="chip">
                    {role}
                  </span>
                ))}
              </div>
            </SpotlightCard>
          </Reveal>

          <Reveal delay={0.08} className="lg:col-span-5">
            <CodeCard />
          </Reveal>

          <Reveal delay={0.05} className="lg:col-span-5">
            <SpotlightCard className="h-full p-7">
              <div className="flex items-start justify-between gap-4">
                <div>
                  <span className="eyebrow">Education</span>
                  <h3 className="mt-4 text-2xl font-medium tracking-tight">{profile.institute}</h3>
                  <p className="mt-1 text-muted">{profile.degree}</p>
                  <p className="text-sm text-subtle">
                    {profile.specialization} · {profile.currentStatus}
                  </p>
                </div>
                <span className="grid h-11 w-11 shrink-0 place-items-center rounded-2xl border border-line bg-surface">
                  <GraduationCap className="h-5 w-5 text-accent-text" />
                </span>
              </div>
              <ul className="mt-6 flex flex-wrap gap-1.5">
                {educationCourses.map((course) => (
                  <li key={course} className="chip !text-[0.72rem]">
                    {course}
                  </li>
                ))}
              </ul>
            </SpotlightCard>
          </Reveal>

          <Reveal delay={0.1} className="sm:col-span-1 lg:col-span-3">
            <SpotlightCard className="h-full p-7">
              <span className="eyebrow">Operating loop</span>
              <MottoLoop />
            </SpotlightCard>
          </Reveal>

          <Reveal delay={0.15} className="lg:col-span-4">
            <SpotlightCard className="flex h-full flex-col p-7">
              <div className="flex items-center justify-between">
                <span className="eyebrow">Off-screen</span>
                <Clapperboard className="h-5 w-5 text-accent-text" />
              </div>
              <p className="display mt-5 text-3xl leading-tight">
                I also make <span className="italic text-accent-text">films</span>.
              </p>
              <p className="mt-3 text-sm leading-relaxed text-muted">{profile.offScreen}</p>
              <div className="mt-auto flex gap-2 pt-6">
                <a href={siteConfig.social.youtube} target="_blank" rel="noreferrer" className="btn btn-sm">
                  <FaYoutube className="h-4 w-4" /> YouTube
                </a>
                <a href={siteConfig.social.instagram} target="_blank" rel="noreferrer" className="btn btn-sm">
                  <FaInstagram className="h-4 w-4" /> Instagram
                </a>
              </div>
            </SpotlightCard>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
