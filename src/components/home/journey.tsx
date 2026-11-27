"use client";

import { AnimatePresence, motion, useScroll, useSpring } from "framer-motion";
import { Award, Check, Maximize2, X } from "lucide-react";
import Image from "next/image";
import { useCallback, useEffect, useRef, useState } from "react";

import { certifications, experience } from "@/data/portfolio";
import type { CertificationType } from "@/types/certification";

import { Reveal, SectionHeader, SpotlightCard } from "../ui";

export function Journey() {
  const ref = useRef<HTMLOListElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start 75%", "end 55%"] });
  const scaleY = useSpring(scrollYProgress, { stiffness: 120, damping: 30 });

  return (
    <section id="journey" className="section">
      <div className="container-x">
        <SectionHeader
          index="05"
          eyebrow="Journey"
          title={
            <>
              From fundamentals to <em>shipped products</em>.
            </>
          }
          description="Three years of compounding: fundamentals first, then models, then full products that other people use."
        />

        <ol ref={ref} className="relative ml-3 space-y-10 sm:ml-4">
          <span aria-hidden className="absolute bottom-0 left-0 top-0 w-px bg-line" />
          <motion.span aria-hidden style={{ scaleY }} className="absolute bottom-0 left-0 top-0 w-px origin-top bg-accent" />

          {experience.map((item, index) => (
            <li key={item.period} className="relative pl-8 sm:pl-14">
              <motion.span
                initial={{ scale: 0 }}
                whileInView={{ scale: 1 }}
                viewport={{ once: true, amount: 0.8 }}
                transition={{ type: "spring", stiffness: 300, damping: 18 }}
                className="absolute -left-[7px] top-2 h-[15px] w-[15px] rounded-full border-[3px] border-[var(--bg)] bg-accent shadow-[0_0_0_1px_var(--line-strong)]"
              />
              <Reveal delay={index * 0.05}>
                <div className="grid gap-6 lg:grid-cols-[0.8fr_1.2fr]">
                  <div>
                    <div className="font-mono text-xs uppercase tracking-[0.14em] text-accent-text">{item.period}</div>
                    <h3 className="mt-3 text-2xl font-medium tracking-tight sm:text-3xl">{item.title}</h3>
                    <p className="mt-3 leading-relaxed text-muted">{item.description}</p>
                  </div>
                  <SpotlightCard className="p-6">
                    <ul className="space-y-3">
                      {item.highlights.map((highlight) => (
                        <li key={highlight} className="flex gap-3 text-sm leading-relaxed">
                          <span className="mt-0.5 grid h-5 w-5 shrink-0 place-items-center rounded-full bg-surface-2">
                            <Check className="h-3 w-3 text-accent-text" />
                          </span>
                          {highlight}
                        </li>
                      ))}
                    </ul>
                  </SpotlightCard>
                </div>
              </Reveal>
            </li>
          ))}

          <li className="relative pl-8 sm:pl-14">
            <span className="absolute -left-[7px] top-1.5 h-[15px] w-[15px] rounded-full border-[3px] border-[var(--bg)] bg-success">
              <span className="absolute inset-0 animate-ping rounded-full bg-success opacity-60" />
            </span>
            <Reveal>
              <div className="font-mono text-xs uppercase tracking-[0.14em] text-subtle">Next</div>
              <p className="display mt-2 text-3xl">
                Your team? <a href="#contact" className="italic text-accent-text underline decoration-1 underline-offset-[6px]">Let&apos;s talk.</a>
              </p>
            </Reveal>
          </li>
        </ol>
      </div>
    </section>
  );
}

function Lightbox({ item, onClose }: { item: CertificationType; onClose: () => void }) {
  const closeRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    closeRef.current?.focus();
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") onClose();
    };
    window.addEventListener("keydown", onKeyDown);
    const overflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      window.removeEventListener("keydown", onKeyDown);
      document.body.style.overflow = overflow;
    };
  }, [onClose]);

  return (
    <motion.div
      className="fixed inset-0 z-[85] flex items-center justify-center bg-black/80 p-4 backdrop-blur-md"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      onClick={onClose}
    >
      <motion.figure
        role="dialog"
        aria-modal="true"
        aria-label={`${item.title} certificate`}
        initial={{ scale: 0.94, y: 16 }}
        animate={{ scale: 1, y: 0 }}
        exit={{ scale: 0.96, y: 8 }}
        transition={{ type: "spring", stiffness: 320, damping: 30 }}
        onClick={(event) => event.stopPropagation()}
        className="relative w-full max-w-4xl overflow-hidden rounded-3xl border border-white/10 bg-[#0e1015] text-white"
      >
        <button
          ref={closeRef}
          type="button"
          onClick={onClose}
          className="absolute right-3 top-3 z-10 grid h-10 w-10 place-items-center rounded-full bg-black/60 text-white backdrop-blur hover:bg-black/80"
          aria-label="Close certificate"
        >
          <X className="h-4 w-4" />
        </button>
        {item.certificateImage ? (
          <div className="relative aspect-[1.414/1] w-full bg-white">
            <Image src={item.certificateImage} alt={`${item.title} certificate`} fill sizes="(max-width: 900px) 100vw, 896px" className="object-contain" />
          </div>
        ) : null}
        <figcaption className="flex flex-wrap items-baseline justify-between gap-2 p-5">
          <div>
            <div className="font-medium">{item.title}</div>
            <div className="text-sm text-white/60">{item.issuer}</div>
          </div>
          {item.credentialId ? <div className="font-mono text-xs text-white/50">ID {item.credentialId}</div> : null}
        </figcaption>
      </motion.figure>
    </motion.div>
  );
}

export function Certifications() {
  const [open, setOpen] = useState<CertificationType | null>(null);
  const close = useCallback(() => setOpen(null), []);

  return (
    <section id="certifications" className="section pt-0">
      <div className="container-x">
        <SectionHeader
          index="06"
          eyebrow="Certificates"
          title={
            <>
              Programs, simulations and <em>challenges</em>.
            </>
          }
        />

        <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
          {certifications.map((item, index) => (
            <Reveal key={item.title} delay={index * 0.06}>
              <SpotlightCard as="article" className="group flex h-full flex-col">
                <button
                  type="button"
                  onClick={() => setOpen(item)}
                  className="relative aspect-[1.414/1] w-full overflow-hidden border-b border-line bg-white"
                  aria-label={`View ${item.title} certificate`}
                >
                  {item.certificateImage ? (
                    <Image
                      src={item.certificateImage}
                      alt=""
                      fill
                      sizes="(max-width: 640px) 100vw, (max-width: 1280px) 50vw, 300px"
                      className="object-contain p-2 transition-transform duration-500 group-hover:scale-[1.04]"
                    />
                  ) : null}
                  <span className="absolute right-3 top-3 grid h-8 w-8 place-items-center rounded-full bg-black/60 text-white opacity-0 backdrop-blur transition-opacity group-hover:opacity-100">
                    <Maximize2 className="h-3.5 w-3.5" />
                  </span>
                </button>
                <div className="flex flex-1 flex-col p-5">
                  <div className="flex items-center gap-2 font-mono text-[0.68rem] uppercase tracking-[0.12em] text-subtle">
                    <Award className="h-3.5 w-3.5 text-accent-text" />
                    {item.date || "Certificate"}
                  </div>
                  <h3 className="mt-3 font-medium leading-snug tracking-tight">{item.title}</h3>
                  <p className="mt-1 text-sm text-muted">{item.issuer}</p>
                  <p className="mt-3 text-sm leading-relaxed text-subtle">{item.description}</p>
                </div>
              </SpotlightCard>
            </Reveal>
          ))}
        </div>
      </div>

      <AnimatePresence>{open ? <Lightbox item={open} onClose={close} /> : null}</AnimatePresence>
    </section>
  );
}
