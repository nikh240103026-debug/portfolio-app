"use client";

import { createContext, useCallback, useContext, useMemo, useRef, useState, type ReactNode } from "react";

import type { ChatMessage } from "@/types/chatbot";

export type ChatEntry = ChatMessage & { id: number; fresh?: boolean };

type Toast = { id: number; message: string };

type SiteUI = {
  paletteOpen: boolean;
  setPaletteOpen: (open: boolean | ((open: boolean) => boolean)) => void;
  chatOpen: boolean;
  setChatOpen: (open: boolean | ((open: boolean) => boolean)) => void;
  messages: ChatEntry[];
  isChatLoading: boolean;
  /** Opens the assistant and, when a prompt is given, asks it right away. */
  ask: (prompt?: string) => void;
  resetChat: () => void;
  toast: Toast | null;
  notify: (message: string) => void;
  copyToClipboard: (text: string, message?: string) => void;
};

const SiteUIContext = createContext<SiteUI | null>(null);

const greeting: ChatEntry = {
  id: 0,
  role: "assistant",
  text: "Hi, I'm Nikhil AI. Ask me about Nikhil's projects, skills, education or how to reach him.",
};

export function SiteUIProvider({ children }: { children: ReactNode }) {
  const [paletteOpen, setPaletteOpen] = useState(false);
  const [chatOpen, setChatOpen] = useState(false);
  const [messages, setMessages] = useState<ChatEntry[]>([greeting]);
  const [isChatLoading, setIsChatLoading] = useState(false);
  const [toast, setToast] = useState<Toast | null>(null);
  const nextId = useRef(1);
  const loadingRef = useRef(false);
  const toastTimer = useRef<ReturnType<typeof setTimeout> | null>(null);

  const notify = useCallback((message: string) => {
    if (toastTimer.current) clearTimeout(toastTimer.current);
    setToast({ id: Date.now(), message });
    toastTimer.current = setTimeout(() => setToast(null), 2600);
  }, []);

  const copyToClipboard = useCallback(
    (text: string, message = "Copied to clipboard") => {
      if (!navigator.clipboard) {
        notify("Copying is not available in this browser");
        return;
      }
      navigator.clipboard.writeText(text).then(
        () => notify(message),
        () => notify("Could not copy. Please copy it manually."),
      );
    },
    [notify],
  );

  const ask = useCallback((prompt?: string) => {
    setChatOpen(true);
    const text = prompt?.trim();
    if (!text || loadingRef.current) return;

    loadingRef.current = true;
    setIsChatLoading(true);
    setMessages((current) => [...current, { id: nextId.current++, role: "user", text }]);

    fetch("/api/chat", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ message: text }),
    })
      .then(async (response) => {
        const data = (await response.json().catch(() => ({}))) as { answer?: string; error?: string };
        if (!response.ok) throw new Error(data.error ?? "The assistant is temporarily unavailable.");
        return typeof data.answer === "string"
          ? data.answer
          : "I don't have that information yet. You can contact Nikhil directly.";
      })
      .catch(() => "The assistant is temporarily unavailable. Please try again in a moment.")
      .then((answer) => {
        setMessages((current) => [...current, { id: nextId.current++, role: "assistant", text: answer, fresh: true }]);
      })
      .finally(() => {
        loadingRef.current = false;
        setIsChatLoading(false);
      });
  }, []);

  const resetChat = useCallback(() => setMessages([greeting]), []);

  const value = useMemo<SiteUI>(
    () => ({
      paletteOpen,
      setPaletteOpen,
      chatOpen,
      setChatOpen,
      messages,
      isChatLoading,
      ask,
      resetChat,
      toast,
      notify,
      copyToClipboard,
    }),
    [paletteOpen, chatOpen, messages, isChatLoading, ask, resetChat, toast, notify, copyToClipboard],
  );

  return <SiteUIContext.Provider value={value}>{children}</SiteUIContext.Provider>;
}

export function useSiteUI() {
  const context = useContext(SiteUIContext);
  if (!context) throw new Error("useSiteUI must be used inside SiteUIProvider");
  return context;
}

/** Scrolls to a home-page section, or navigates home first when on another page. */
export function goToSection(id: string, push: (href: string) => void) {
  const element = typeof document !== "undefined" ? document.getElementById(id) : null;
  if (element && window.location.pathname === "/") {
    element.scrollIntoView({ behavior: "smooth", block: "start" });
    history.replaceState(null, "", `#${id}`);
  } else {
    push(`/#${id}`);
  }
}
