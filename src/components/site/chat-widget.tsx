"use client";

import { AnimatePresence, motion } from "framer-motion";
import { ArrowUp, RotateCcw, Sparkles, X } from "lucide-react";
import { useCallback, useEffect, useRef, useState } from "react";

import { suggestedPrompts } from "@/data/portfolio";
import { cn } from "@/lib/utils";

import { useSiteUI, type ChatEntry } from "./site-context";

/** Reveals a fresh answer word by word so replies feel conversational. */
function TypedText({ text, onProgress }: { text: string; onProgress: () => void }) {
  const words = text.split(/(\s+)/);
  const [count, setCount] = useState(0);

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      const frame = requestAnimationFrame(() => setCount(words.length));
      return () => cancelAnimationFrame(frame);
    }
    const timer = setInterval(() => {
      setCount((current) => {
        if (current >= words.length) {
          clearInterval(timer);
          return current;
        }
        return current + 2;
      });
    }, 28);
    return () => clearInterval(timer);
  }, [words.length]);

  useEffect(() => {
    onProgress();
  }, [count, onProgress]);

  return <>{words.slice(0, count).join("")}</>;
}

function Bubble({ message, onProgress }: { message: ChatEntry; onProgress: () => void }) {
  const isUser = message.role === "user";
  return (
    <motion.div
      initial={{ opacity: 0, y: 6 }}
      animate={{ opacity: 1, y: 0 }}
      className={cn("flex", isUser ? "justify-end" : "justify-start")}
    >
      <div
        className={cn(
          "max-w-[86%] whitespace-pre-wrap rounded-2xl px-3.5 py-2.5 text-[0.9rem] leading-relaxed",
          isUser ? "rounded-br-md bg-accent text-accent-ink" : "rounded-bl-md border border-line bg-surface-2 text-fg",
        )}
      >
        {message.fresh ? <TypedText text={message.text} onProgress={onProgress} /> : message.text}
      </div>
    </motion.div>
  );
}

export function ChatWidget() {
  const { chatOpen, setChatOpen, messages, isChatLoading, ask, resetChat } = useSiteUI();
  const [input, setInput] = useState("");
  const scrollRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLTextAreaElement>(null);

  const scrollToEnd = useCallback(() => {
    const element = scrollRef.current;
    if (element) element.scrollTop = element.scrollHeight;
  }, []);

  useEffect(() => {
    scrollToEnd();
  }, [messages, isChatLoading, scrollToEnd]);

  useEffect(() => {
    if (!chatOpen) return;
    const timer = setTimeout(() => inputRef.current?.focus(), 150);
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") setChatOpen(false);
    };
    window.addEventListener("keydown", onKeyDown);
    return () => {
      clearTimeout(timer);
      window.removeEventListener("keydown", onKeyDown);
    };
  }, [chatOpen, setChatOpen]);

  const submit = () => {
    if (!input.trim() || isChatLoading) return;
    ask(input);
    setInput("");
  };

  return (
    <>
      <AnimatePresence>
        {!chatOpen ? (
          <motion.button
            type="button"
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.8 }}
            onClick={() => setChatOpen(true)}
            className="group fixed bottom-5 right-5 z-[75] flex h-12 items-center gap-2 rounded-full bg-fg pl-3.5 pr-4 text-sm font-medium text-bg shadow-[var(--shadow)] transition-transform hover:-translate-y-0.5 sm:bottom-6 sm:right-6"
            aria-label="Open Nikhil AI assistant"
          >
            <span className="relative grid h-7 w-7 place-items-center rounded-full bg-accent text-accent-ink">
              <Sparkles className="h-3.5 w-3.5" />
              <span className="absolute inset-0 animate-ping rounded-full bg-accent opacity-30" />
            </span>
            <span className="hidden sm:inline">Ask Nikhil AI</span>
          </motion.button>
        ) : null}
      </AnimatePresence>

      <AnimatePresence>
        {chatOpen ? (
          <motion.aside
            role="dialog"
            aria-label="Nikhil AI assistant"
            initial={{ opacity: 0, y: 24, scale: 0.96 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 24, scale: 0.96 }}
            transition={{ type: "spring", stiffness: 380, damping: 32 }}
            className="fixed bottom-3 right-3 z-[75] flex h-[min(36rem,calc(100dvh-1.5rem))] w-[min(25rem,calc(100vw-1.5rem))] origin-bottom-right flex-col overflow-hidden rounded-3xl border border-line-strong bg-elev shadow-[0_40px_120px_-20px_rgba(0,0,0,0.6)] sm:bottom-6 sm:right-6"
          >
            <header className="flex items-center gap-3 border-b border-line px-4 py-3">
              <span className="relative grid h-9 w-9 place-items-center rounded-full bg-accent text-accent-ink">
                <Sparkles className="h-4 w-4" />
                <span className="absolute -bottom-0.5 -right-0.5 h-3 w-3 rounded-full border-2 border-[var(--bg-elev)] bg-success" />
              </span>
              <div className="flex-1">
                <div className="text-sm font-semibold">Nikhil AI</div>
                <div className="text-xs text-subtle">Answers from Nikhil&apos;s portfolio</div>
              </div>
              <button
                type="button"
                onClick={resetChat}
                className="grid h-8 w-8 place-items-center rounded-full text-subtle hover:bg-surface-2 hover:text-fg"
                aria-label="Start a new conversation"
                title="New conversation"
              >
                <RotateCcw className="h-3.5 w-3.5" />
              </button>
              <button
                type="button"
                onClick={() => setChatOpen(false)}
                className="grid h-8 w-8 place-items-center rounded-full text-subtle hover:bg-surface-2 hover:text-fg"
                aria-label="Close assistant"
              >
                <X className="h-4 w-4" />
              </button>
            </header>

            <div ref={scrollRef} className="flex-1 space-y-3 overflow-y-auto px-4 py-4" aria-live="polite">
              {messages.map((message) => (
                <Bubble key={message.id} message={message} onProgress={scrollToEnd} />
              ))}
              {isChatLoading ? (
                <div className="flex gap-1 rounded-2xl rounded-bl-md border border-line bg-surface-2 px-3.5 py-3.5" style={{ width: "fit-content" }}>
                  {[0, 1, 2].map((dot) => (
                    <motion.span
                      key={dot}
                      className="h-1.5 w-1.5 rounded-full bg-muted"
                      animate={{ opacity: [0.3, 1, 0.3], y: [0, -3, 0] }}
                      transition={{ duration: 0.9, repeat: Infinity, delay: dot * 0.15 }}
                    />
                  ))}
                </div>
              ) : null}

              {messages.length === 1 ? (
                <div className="flex flex-wrap gap-2 pt-2">
                  {suggestedPrompts.map((prompt) => (
                    <button
                      key={prompt}
                      type="button"
                      onClick={() => ask(prompt)}
                      className="chip transition-colors hover:border-line-strong hover:text-fg"
                    >
                      {prompt}
                    </button>
                  ))}
                </div>
              ) : null}
            </div>

            <form
              className="border-t border-line p-3"
              onSubmit={(event) => {
                event.preventDefault();
                submit();
              }}
            >
              <div className="flex items-end gap-2 rounded-2xl border border-line bg-surface p-1.5 pl-3 focus-within:border-line-strong">
                <textarea
                  ref={inputRef}
                  rows={1}
                  value={input}
                  maxLength={1000}
                  onChange={(event) => setInput(event.target.value)}
                  onKeyDown={(event) => {
                    if (event.key === "Enter" && !event.shiftKey) {
                      event.preventDefault();
                      submit();
                    }
                  }}
                  placeholder="Ask about projects, skills, contact…"
                  className="max-h-28 min-h-[2.25rem] flex-1 resize-none bg-transparent py-1.5 text-sm outline-none focus-visible:outline-none placeholder:text-subtle"
                  aria-label="Message"
                />
                <button
                  type="submit"
                  disabled={!input.trim() || isChatLoading}
                  className="grid h-9 w-9 shrink-0 place-items-center rounded-xl bg-accent text-accent-ink transition-opacity disabled:opacity-35"
                  aria-label="Send message"
                >
                  <ArrowUp className="h-4 w-4" />
                </button>
              </div>
            </form>
          </motion.aside>
        ) : null}
      </AnimatePresence>
    </>
  );
}
