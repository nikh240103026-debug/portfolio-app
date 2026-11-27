"use client";

import { AnimatePresence, motion, useMotionValue, useSpring, useTransform } from "framer-motion";
import { ArrowDownRight, FileDown, MapPin } from "lucide-react";
import Image from "next/image";
import { useEffect, useState, useSyncExternalStore, type PointerEvent } from "react";

import { marqueeTech, profile } from "@/data/portfolio";

import { useModKey } from "../site/command-palette";
import { useSiteUI } from "../site/site-context";
import { NeuralCanvas } from "./neural-canvas";

const timeFormatter = new Intl.DateTimeFormat("en-IN", {
  timeZone: "Asia/Kolkata",
  hour: "2-digit",
  minute: "2-digit",
  hour12: true,
});

function subscribeClock(callback: () => void) {
  const timer = setInterval(callback, 15_000);
  return () => clearInterval(timer);
}

function useLocalTime() {
  return useSyncExternalStore(subscribeClock, () => timeFormatter.format(new Date()), () => "");
}

function RotatingWord() {
  const [index, setIndex] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => setIndex((current) => (current + 1) % profile.rotatingWords.length), 2400);
    return () => clearInterval(timer);
  }, []);

  return (
    <AnimatePresence mode="wait" initial={false}>
      <motion.span
        key={profile.rotatingWords[index]}
        initial={{ y: "0.35em", opacity: 0, filter: "blur(6px)" }}
        animate={{ y: "0em", opacity: 1, filter: "blur(0px)" }}
        exit={{ y: "-0.35em", opacity: 0, filter: "blur(6px)" }}
        transition={{ duration: 0.4, ease: [0.2, 0.8, 0.2, 1] }}
        className="inline-block whitespace-nowrap pr-[0.1em] font-serif text-[1.15em] italic leading-none text-accent-text"
      >
        {profile.rotatingWords[index]}
      </motion.span>
    </AnimatePresence>
  );
}

function SplitWord({ text, delay, className }: { text: string; delay: number; className?: string }) {
  return (
    <span className={`inline-flex overflow-hidden ${className ?? ""}`} aria-hidden>
      {text.split("").map((letter, index) => (
        <motion.span
          key={`${letter}-${index}`}
          initial={{ y: "105%" }}
          animate={{ y: "0%" }}
          transition={{ duration: 0.9, delay: delay + index * 0.045, ease: [0.2, 0.9, 0.1, 1] }}
          className="inline-block"
        >
          {letter}
        </motion.span>
      ))}
    </span>
  );
}

function Portrait() {
  const x = useMotionValue(0);
  const y = useMotionValue(0);
  const rotateX = useSpring(useTransform(y, [-0.5, 0.5], [7, -7]), { stiffness: 150, damping: 18 });
  const rotateY = useSpring(useTransform(x, [-0.5, 0.5], [-9, 9]), { stiffness: 150, damping: 18 });

  const onMove = (event: PointerEvent<HTMLDivElement>) => {
    const rect = event.currentTarget.getBoundingClientRect();
    x.set((event.clientX - rect.left) / rect.width - 0.5);
    y.set((event.clientY - rect.top) / rect.height - 0.5);
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 40, rotate: 3 }}
      animate={{ opacity: 1, y: 0, rotate: 0 }}
      transition={{ duration: 1, delay: 0.5, ease: [0.2, 0.8, 0.2, 1] }}
      className="relative mx-auto w-full max-w-[22rem] [perspective:1200px] lg:mx-0 lg:ml-auto"
    >
      <motion.div
        onPointerMove={onMove}
        onPointerLeave={() => {
          x.set(0);
          y.set(0);
        }}
        style={{ rotateX, rotateY, transformStyle: "preserve-3d" }}
        className="relative"
      >
        <div className="relative aspect-[4/5] overflow-hidden rounded-[2rem] border border-line-strong bg-elev-2 shadow-[var(--shadow)]">
          <Image
            src="/images/profile-photo.jpg"
            alt="Portrait of Nikhil Raj"
            fill
            priority
            sizes="(max-width: 1024px) 80vw, 352px"
            className="object-cover object-center"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black/75 via-black/5 to-transparent" />
          <div className="absolute inset-x-4 bottom-4 rounded-2xl border border-white/15 bg-black/35 p-4 text-white backdrop-blur-md" style={{ transform: "translateZ(40px)" }}>
            <div className="font-mono text-[0.62rem] uppercase tracking-[0.16em] text-white/60">Currently building</div>
            <p className="mt-1.5 text-sm leading-snug">AI learning labs for hard CS subjects, and agents that keep humans in control.</p>
          </div>
        </div>

        <div
          className="absolute -left-6 top-10 hidden rounded-2xl border border-line-strong bg-elev px-3.5 py-2.5 shadow-[var(--shadow)] sm:block"
          style={{ transform: "translateZ(60px)" }}
        >
          <div className="font-mono text-[0.6rem] uppercase tracking-[0.14em] text-subtle">B.Tech CSE</div>
          <div className="text-sm font-medium">AI & Data Science</div>
        </div>
        <div
          className="absolute -right-4 top-1/2 hidden items-center gap-2 rounded-full border border-line-strong bg-elev px-3.5 py-2 text-sm shadow-[var(--shadow)] sm:flex"
          style={{ transform: "translateZ(80px)" }}
        >
          <span className="grid h-6 w-6 place-items-center rounded-full bg-accent text-[0.7rem] font-bold text-accent-ink">26</span>
          public repos
        </div>
      </motion.div>
    </motion.div>
  );
}

export function Hero() {
  const time = useLocalTime();
  const modKey = useModKey();
  const { setPaletteOpen } = useSiteUI();

  return (
    <section id="home" className="relative isolate overflow-hidden pt-28 sm:pt-32">
      <div aria-hidden className="grid-bg absolute inset-0 -z-10" />
      <NeuralCanvas className="absolute inset-0 -z-10 h-full w-full opacity-80" />
      <div aria-hidden className="hero-glow -z-10 left-[-10%] top-[-10%] h-[28rem] w-[28rem] bg-[color-mix(in_srgb,var(--accent)_28%,transparent)]" />
      <div aria-hidden className="hero-glow -z-10 bottom-[10%] right-[-10%] h-[26rem] w-[26rem] bg-[color-mix(in_srgb,var(--accent-2)_22%,transparent)]" />

      <div className="container-x">
        <motion.div
          initial={{ opacity: 0, y: -8 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="flex flex-wrap items-center justify-between gap-3"
        >
          <span className="inline-flex items-center gap-2.5 rounded-full border border-line-strong bg-[color-mix(in_srgb,var(--bg-elev)_70%,transparent)] px-3.5 py-1.5 text-xs text-muted backdrop-blur-md sm:text-sm">
            <span className="status-dot" />
            {profile.availability}
          </span>
          <span className="inline-flex items-center gap-2 font-mono text-xs text-subtle">
            <MapPin className="h-3.5 w-3.5" />
            {profile.location}
            {time ? <span className="text-muted">· {time} IST</span> : null}
          </span>
        </motion.div>

        <div className="mt-10 grid items-end gap-12 pb-14 lg:mt-14 lg:grid-cols-[1.4fr_0.6fr] lg:gap-8">
          <div>
            <h1 className="hero-name" aria-label="Nikhil Raj">
              <SplitWord text="Nikhil" delay={0.1} />
              <br />
              <span className="inline-flex items-baseline">
                <SplitWord text="Raj" delay={0.4} className="serif pr-[0.06em]" />
                <motion.span
                  aria-hidden
                  initial={{ scale: 0 }}
                  animate={{ scale: 1 }}
                  transition={{ delay: 0.9, type: "spring", stiffness: 300, damping: 14 }}
                  className="ml-1 inline-block h-[0.14em] w-[0.14em] rounded-full bg-accent"
                />
              </span>
            </h1>

            <motion.div
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.7 }}
            >
              <p className="mt-8 text-[1.6rem] leading-tight tracking-tight sm:text-4xl">
                I build <RotatingWord />
                <br />
                <span className="text-muted">that people actually use.</span>
              </p>
              <p className="mt-5 max-w-xl text-base leading-relaxed text-muted sm:text-lg">{profile.intro}</p>

              <div className="mt-8 flex flex-wrap items-center gap-3">
                <a href="#projects" className="btn btn-primary group">
                  Explore my work
                  <ArrowDownRight className="h-4 w-4 transition-transform group-hover:rotate-[-45deg]" />
                </a>
                <a href="/resume/resume.pdf" target="_blank" rel="noreferrer" className="btn">
                  <FileDown className="h-4 w-4" /> Résumé
                </a>
                <button type="button" onClick={() => setPaletteOpen(true)} className="hidden items-center gap-2 px-2 text-sm text-subtle hover:text-fg sm:inline-flex">
                  or press <span className="kbd">{modKey}</span>
                  <span className="kbd">K</span>
                </button>
              </div>
            </motion.div>
          </div>

          <Portrait />
        </div>
      </div>

      <div className="border-y border-line bg-[color-mix(in_srgb,var(--bg)_70%,transparent)] py-4 backdrop-blur-sm">
        <div className="marquee" aria-label="Technologies I work with">
          {[0, 1].map((copy) => (
            <ul key={copy} className="marquee-track" aria-hidden={copy === 1}>
              {marqueeTech.map((tech) => (
                <li key={tech} className="flex items-center gap-2.5 whitespace-nowrap font-mono text-sm text-muted">
                  <span className="text-accent-text">✦</span>
                  {tech}
                </li>
              ))}
            </ul>
          ))}
        </div>
      </div>
    </section>
  );
}
