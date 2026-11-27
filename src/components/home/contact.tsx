"use client";

import { AnimatePresence, motion } from "framer-motion";
import { ArrowUpRight, Check, Copy, Loader2, Mail, Send, Sparkles } from "lucide-react";
import { useState, type ChangeEvent, type FormEvent } from "react";
import { FaGithub, FaInstagram, FaLinkedin, FaYoutube } from "react-icons/fa6";

import { siteConfig } from "@/config/site";
import { profile } from "@/data/portfolio";
import { cn } from "@/lib/utils";

import { useSiteUI } from "../site/site-context";
import { Reveal, SectionHeader } from "../ui";

const inquiryTypes = ["Project collaboration", "Job opportunity", "Freelance or contract", "Technical question", "Other"] as const;

const emptyForm = {
  name: "",
  email: "",
  inquiryType: "",
  subject: "",
  message: "",
  organization: "",
  budgetRange: "",
  timeline: "",
};

type Status = { type: "idle" | "success" | "error"; message: string };

function ContactForm() {
  const [form, setForm] = useState(emptyForm);
  const [status, setStatus] = useState<Status>({ type: "idle", message: "" });
  const [isSubmitting, setIsSubmitting] = useState(false);

  const update = (field: keyof typeof emptyForm) => (event: ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) =>
    setForm((current) => ({ ...current, [field]: event.target.value }));

  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (!form.inquiryType) {
      setStatus({ type: "error", message: "Pick what you'd like to talk about." });
      return;
    }
    setIsSubmitting(true);
    setStatus({ type: "idle", message: "" });

    try {
      const response = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(form),
      });
      const data = (await response.json().catch(() => ({}))) as { error?: string };
      if (!response.ok) throw new Error(data.error ?? "Unable to send your message right now.");
      setStatus({ type: "success", message: "Message received. I'll get back to you soon." });
      setForm(emptyForm);
    } catch (error) {
      setStatus({ type: "error", message: error instanceof Error ? error.message : "Something went wrong." });
    } finally {
      setIsSubmitting(false);
    }
  };

  const messageLength = form.message.trim().length;

  return (
    <form onSubmit={handleSubmit} className="card p-6 sm:p-8" noValidate={false}>
      <fieldset>
        <legend className="mb-3 text-sm font-medium">
          What would you like to talk about? <span className="text-accent-text">*</span>
        </legend>
        <div className="flex flex-wrap gap-2">
          {inquiryTypes.map((type) => {
            const selected = form.inquiryType === type;
            return (
              <label
                key={type}
                className={cn(
                  "relative cursor-pointer rounded-full border px-3.5 py-2 text-sm transition-colors has-[:focus-visible]:outline has-[:focus-visible]:outline-2 has-[:focus-visible]:outline-offset-2 has-[:focus-visible]:outline-[var(--accent-text)]",
                  selected ? "border-transparent bg-fg text-bg" : "border-line text-muted hover:border-line-strong hover:text-fg",
                )}
              >
                <input
                  type="radio"
                  name="inquiryType"
                  value={type}
                  checked={selected}
                  onChange={update("inquiryType")}
                  className="sr-only"
                />
                {selected ? <Check className="-ml-0.5 mr-1.5 inline h-3.5 w-3.5" /> : null}
                {type}
              </label>
            );
          })}
        </div>
      </fieldset>

      <div className="mt-6 grid gap-4 sm:grid-cols-2">
        <label className="block text-sm">
          <span className="mb-2 block text-muted">
            Name <span className="text-accent-text">*</span>
          </span>
          <input required minLength={2} maxLength={100} value={form.name} onChange={update("name")} className="field" placeholder="Your name" autoComplete="name" />
        </label>
        <label className="block text-sm">
          <span className="mb-2 block text-muted">
            Email <span className="text-accent-text">*</span>
          </span>
          <input required type="email" maxLength={254} value={form.email} onChange={update("email")} className="field" placeholder="you@example.com" autoComplete="email" />
        </label>
        <label className="block text-sm">
          <span className="mb-2 block text-muted">
            Subject <span className="text-accent-text">*</span>
          </span>
          <input required minLength={3} maxLength={160} value={form.subject} onChange={update("subject")} className="field" placeholder="Internship, project idea, question…" />
        </label>
        <label className="block text-sm">
          <span className="mb-2 block text-muted">
            Organization <span className="text-subtle">· optional</span>
          </span>
          <input maxLength={120} value={form.organization} onChange={update("organization")} className="field" placeholder="Company, team or college" autoComplete="organization" />
        </label>
      </div>

      <label className="mt-4 block text-sm">
        <span className="mb-2 flex items-center justify-between text-muted">
          <span>
            Message <span className="text-accent-text">*</span>
          </span>
          <span className={cn("font-mono text-[0.7rem]", messageLength > 0 && messageLength < 20 ? "text-danger" : "text-subtle")}>
            {messageLength < 20 ? `${20 - messageLength} more characters` : `${messageLength}/5000`}
          </span>
        </span>
        <textarea
          required
          minLength={20}
          maxLength={5000}
          rows={5}
          value={form.message}
          onChange={update("message")}
          className="field resize-y"
          placeholder="Share the context, the goal and anything important."
        />
      </label>

      <details className="group mt-4 rounded-2xl border border-line px-4 py-3 text-sm">
        <summary className="cursor-pointer list-none text-muted marker:hidden hover:text-fg">
          <span className="inline-flex items-center gap-2">
            <span className="transition-transform group-open:rotate-90">›</span> Add budget and timeline (optional)
          </span>
        </summary>
        <div className="mt-4 grid gap-4 sm:grid-cols-2">
          <label className="block">
            <span className="mb-2 block text-muted">Budget range</span>
            <select value={form.budgetRange} onChange={update("budgetRange")} className="field">
              <option value="">Prefer not to say</option>
              <option>Under INR 50,000</option>
              <option>INR 50,000-250,000</option>
              <option>INR 250,000+</option>
              <option>Not sure</option>
            </select>
          </label>
          <label className="block">
            <span className="mb-2 block text-muted">Timeline</span>
            <select value={form.timeline} onChange={update("timeline")} className="field">
              <option value="">No fixed timeline</option>
              <option>As soon as possible</option>
              <option>Within 1 month</option>
              <option>Within 3 months</option>
              <option>Flexible</option>
            </select>
          </label>
        </div>
      </details>

      <AnimatePresence>
        {status.message ? (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            role={status.type === "error" ? "alert" : "status"}
            className={cn(
              "mt-4 overflow-hidden rounded-2xl border px-4 py-3 text-sm",
              status.type === "success" ? "border-success/40 bg-success/10 text-success" : "border-danger/40 bg-danger/10 text-danger",
            )}
          >
            {status.message}
          </motion.div>
        ) : null}
      </AnimatePresence>

      <button type="submit" disabled={isSubmitting} className="btn btn-primary mt-6 w-full disabled:cursor-not-allowed disabled:opacity-60">
        {isSubmitting ? (
          <>
            <Loader2 className="h-4 w-4 animate-spin" /> Sending…
          </>
        ) : (
          <>
            Send message <Send className="h-4 w-4" />
          </>
        )}
      </button>
    </form>
  );
}

const socials = [
  { label: "GitHub", handle: "nikh240103026-debug", href: siteConfig.social.github, icon: FaGithub },
  { label: "LinkedIn", handle: "Nikhil Raj", href: siteConfig.social.linkedin, icon: FaLinkedin },
  { label: "Instagram", handle: "@nikhil_raj_058", href: siteConfig.social.instagram, icon: FaInstagram },
  { label: "YouTube", handle: "@thenikhilnarrative", href: siteConfig.social.youtube, icon: FaYoutube },
];

export function Contact({ index = "07" }: { index?: string }) {
  const { copyToClipboard, ask } = useSiteUI();

  return (
    <section id="contact" className="section">
      <div className="container-x">
        <SectionHeader
          index={index}
          eyebrow="Contact"
          title={
            <>
              Have an idea worth <em>shipping</em>?
            </>
          }
          description="I'm open to internships, hackathon teams and collaborations in AI/ML, data science and full-stack AI products."
        />

        <div className="grid gap-4 lg:grid-cols-[0.85fr_1.15fr]">
          <Reveal className="flex flex-col gap-4">
            <div className="card p-6 sm:p-8">
              <div className="flex items-center gap-2.5 text-sm text-muted">
                <span className="status-dot" /> {profile.availability}
              </div>
              <div className="mt-6 font-mono text-[0.68rem] uppercase tracking-[0.16em] text-subtle">Email</div>
              <div className="mt-2 flex flex-wrap items-center gap-2">
                <a href={`mailto:${siteConfig.email}`} className="link-underline break-all text-lg font-medium tracking-tight sm:text-xl">
                  {siteConfig.email}
                </a>
              </div>
              <div className="mt-4 flex flex-wrap gap-2">
                <button type="button" onClick={() => copyToClipboard(siteConfig.email, "Email copied")} className="btn btn-sm">
                  <Copy className="h-3.5 w-3.5" /> Copy
                </button>
                <a href={`mailto:${siteConfig.email}`} className="btn btn-sm">
                  <Mail className="h-3.5 w-3.5" /> Open mail app
                </a>
                <button type="button" onClick={() => ask("How can I contact Nikhil?")} className="btn btn-sm">
                  <Sparkles className="h-3.5 w-3.5" /> Ask the AI
                </button>
              </div>
            </div>

            <ul className="grid flex-1 grid-cols-2 gap-4">
              {socials.map(({ label, handle, href, icon: Icon }) => (
                <li key={label}>
                  <a
                    href={href}
                    target="_blank"
                    rel="noreferrer"
                    className="card group flex h-full flex-col justify-between gap-6 p-5 transition-colors hover:border-line-strong"
                  >
                    <div className="flex items-center justify-between">
                      <Icon className="h-5 w-5" />
                      <ArrowUpRight className="h-4 w-4 text-subtle transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-fg" />
                    </div>
                    <div>
                      <div className="font-medium">{label}</div>
                      <div className="truncate text-xs text-subtle">{handle}</div>
                    </div>
                  </a>
                </li>
              ))}
            </ul>
          </Reveal>

          <Reveal delay={0.08}>
            <ContactForm />
          </Reveal>
        </div>
      </div>
    </section>
  );
}
