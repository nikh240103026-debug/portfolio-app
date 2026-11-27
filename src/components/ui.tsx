"use client";

import { motion, type HTMLMotionProps } from "framer-motion";
import type { MouseEvent, ReactNode } from "react";

import { cn } from "@/lib/utils";

/** Fades and lifts content into view once, as the visitor scrolls. */
export function Reveal({
  children,
  delay = 0,
  y = 24,
  className,
  ...rest
}: { children: ReactNode; delay?: number; y?: number; className?: string } & Omit<HTMLMotionProps<"div">, "children">) {
  return (
    <motion.div
      initial={{ opacity: 0, y }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: "some", margin: "0px 0px -60px 0px" }}
      transition={{ duration: 0.7, delay, ease: [0.2, 0.8, 0.2, 1] }}
      className={className}
      {...rest}
    >
      {children}
    </motion.div>
  );
}

export function SectionHeader({
  index,
  eyebrow,
  title,
  description,
  aside,
  className,
}: {
  index: string;
  eyebrow: string;
  title: ReactNode;
  description?: ReactNode;
  aside?: ReactNode;
  className?: string;
}) {
  return (
    <div className={cn("mb-12 grid gap-6 md:mb-16 md:grid-cols-[1fr_auto] md:items-end", className)}>
      <Reveal>
        <div className="mb-5 flex items-center gap-4">
          <span className="eyebrow">{eyebrow}</span>
          <span className="h-px w-12 bg-line-strong" />
          <span className="font-mono text-xs text-subtle">{index}</span>
        </div>
        <h2 className="section-title max-w-3xl">{title}</h2>
        {description ? <p className="mt-5 max-w-2xl text-base leading-relaxed text-muted sm:text-lg">{description}</p> : null}
      </Reveal>
      {aside ? <Reveal delay={0.1}>{aside}</Reveal> : null}
    </div>
  );
}

/** Tracks the pointer so `.spotlight` cards can paint a glow under the cursor. */
export function trackSpotlight(event: MouseEvent<HTMLElement>) {
  const target = event.currentTarget;
  const rect = target.getBoundingClientRect();
  target.style.setProperty("--mx", `${event.clientX - rect.left}px`);
  target.style.setProperty("--my", `${event.clientY - rect.top}px`);
}

export function SpotlightCard({
  children,
  className,
  as: Component = "div",
}: {
  children: ReactNode;
  className?: string;
  as?: "div" | "article" | "li";
}) {
  return (
    <Component onMouseMove={trackSpotlight} className={cn("card spotlight", className)}>
      {children}
    </Component>
  );
}
