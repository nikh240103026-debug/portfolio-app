import type { Metadata } from "next";

import { AboutPageSection } from "@/components/site-shell";

export const metadata: Metadata = {
  title: "About",
  description: "About Nikhil Raj: B.Tech CSE (AI & Data Science) at IIIT Manipur, full-stack AI product builder and team lead.",
  alternates: { canonical: "/about" },
};

export default function AboutPage() {
  return <AboutPageSection />;
}
