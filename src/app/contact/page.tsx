import type { Metadata } from "next";

import { ContactPageSection } from "@/components/site-shell";

export const metadata: Metadata = {
  title: "Contact",
  description: "Get in touch with Nikhil Raj about internships, hackathon teams and collaborations in AI/ML and full-stack AI products.",
  alternates: { canonical: "/contact" },
};

export default function ContactPage() {
  return <ContactPageSection />;
}
