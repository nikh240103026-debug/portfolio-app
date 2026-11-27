"use client";

import { AnimatePresence, motion, MotionConfig, useScroll, useSpring } from "framer-motion";
import { usePathname } from "next/navigation";
import type { ReactNode } from "react";

import { ChatWidget } from "./chat-widget";
import { CommandPalette } from "./command-palette";
import { Footer } from "./footer";
import { Nav } from "./nav";
import { SiteUIProvider, useSiteUI } from "./site-context";

function ScrollProgress() {
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, { stiffness: 140, damping: 30, mass: 0.3 });
  return (
    <motion.div
      aria-hidden
      className="fixed inset-x-0 top-0 z-[70] h-[2px] origin-left bg-accent"
      style={{ scaleX }}
    />
  );
}

function ToastHost() {
  const { toast } = useSiteUI();
  return (
    <div aria-live="polite" className="pointer-events-none fixed inset-x-0 bottom-24 z-[90] flex justify-center px-4">
      <AnimatePresence>
        {toast ? (
          <motion.div
            key={toast.id}
            initial={{ opacity: 0, y: 12, scale: 0.96 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 8, scale: 0.98 }}
            className="rounded-full border border-line-strong bg-elev px-4 py-2 text-sm text-fg shadow-[var(--shadow)]"
          >
            {toast.message}
          </motion.div>
        ) : null}
      </AnimatePresence>
    </div>
  );
}

export function SiteChrome({ children }: { children: ReactNode }) {
  const pathname = usePathname();

  // The private inbox keeps its own minimal workspace layout.
  if (pathname?.startsWith("/admin")) return <>{children}</>;

  return (
    <MotionConfig reducedMotion="user">
      <SiteUIProvider>
        <a href="#main" className="skip-link">
          Skip to content
        </a>
        <ScrollProgress />
        <Nav />
        <div id="main">{children}</div>
        <Footer />
        <CommandPalette />
        <ChatWidget />
        <ToastHost />
      </SiteUIProvider>
    </MotionConfig>
  );
}
