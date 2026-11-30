"use client";

import { useState, useRef, useEffect, useCallback } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { X, Send, Sparkles, ChevronDown } from "lucide-react";
import Image from "next/image";
import { IMAGES, ALT } from "@/lib/images";
import { SPRING_ORGANIC } from "@/lib/motion";

interface Message {
  id: string;
  sender: "user" | "bot";
  text: string;
  timestamp: string;
}

const FAQ_DATABASE = [
  {
    keywords: ["working", "currently", "now", "doing", "active", "latest"],
    answer:
      "Umer is an Associate Front-End Developer (Contract) at Alkhidmat Foundation Pakistan and works on freelance client projects. He is rebuilding and operating Bazaura.pk's web, mobile, and shared backend architecture; the rebuild is in progress.",
  },
  {
    keywords: ["stack", "tech", "technologies", "languages", "skills", "tools", "frameworks"],
    answer:
      "Umer works with JavaScript, TypeScript, React, Next.js, React Native, Tailwind CSS, Node.js, Express, MongoDB, Python, SQL, REST APIs, WordPress, and Git/GitHub. FastAPI, machine learning, and MLOps are learning tracks.",
  },
  {
    keywords: ["alkhidmat", "intern", "contract", "foundation", "charity", "philanthropy"],
    answer:
      "At Alkhidmat Foundation, Umer was promoted from Web Development Intern to Associate Front-End Developer (Contract) in September 2026. He delivered a production Next.js and Tailwind CSS fundraiser platform with an AI-assisted campaign-story refinement workflow. He also contributes to production Android/iOS applications, a 29-screen React Native app in active development, and API-driven web pages. The existing alkhidmat.org site is Next.js; its new redesign is React.",
  },
  {
    keywords: ["bazaura", "ecommerce", "e-commerce", "store", "client", "freelance"],
    answer:
      "Umer is rebuilding and operating Bazaura.pk's full-stack e-commerce architecture and workflows. The in-progress work includes a Next.js/TypeScript storefront, a React Native mobile app, and a shared Python/SQL backend, alongside order and PostEx courier workflows.",
  },
  {
    keywords: ["hire", "available", "contract", "remote", "job", "opportunity", "open", "work with"],
    answer:
      "Umer is available for remote roles and freelance projects from Lahore, Pakistan, including international opportunities. Contact him at m.umer394aziz@gmail.com or use the contact form.",
  },
  {
    keywords: ["education", "degree", "university", "college", "studies", "gcs", "vu"],
    answer:
      "Umer is pursuing a BS in Computer Science at Virtual University of Pakistan (Fall 2026–present). He completed FSc Pre-Engineering at Government College of Science, Lahore (2024–2026).",
  },
  {
    keywords: ["cv", "resume", "download", "pdf"],
    answer:
      "A resume PDF is available from the homepage and Contact section.",
  },
  {
    keywords: ["japanese", "languages", "duolingo", "streak", "polyglot", "english", "urdu"],
    answer:
      "Umer's listed languages are English (Professional Working), Urdu and Punjabi (Native), Japanese (Learning), and German and Arabic (Elementary).",
  },
  {
    keywords: ["views", "video", "reel", "breakout", "instagram", "content"],
    answer:
      "Umer lists photography, cricket, football, and Japanese language learning among his interests.",
  },
  {
    keywords: ["contact", "email", "reach", "message", "linkedin", "github"],
    answer:
      "Contact Umer at m.umer394aziz@gmail.com, connect on LinkedIn at linkedin.com/in/zestymec, or visit github.com/zestymec and kaggle.com/zestymec.",
  },
];

const PROMPT_PILLS = [
  "What is he working on right now?",
  "What is his core tech stack?",
  "Tell me about his Alkhidmat role",
  "What is the Bazaura.pk platform?",
  "Is he open for hire / remote?",
  "Education & languages",
];

function findAnswer(query: string): string {
  const lower = query.toLowerCase();
  for (const item of FAQ_DATABASE) {
    if (item.keywords.some((k) => lower.includes(k))) {
      return item.answer;
    }
  }
  return "That detail isn't specifically in Umer's verified knowledge base yet! Feel free to ask about his roles, projects, tech stack, or get in touch directly at m.umer394aziz@gmail.com.";
}

export function AskUmerWidget() {
  const [isOpen, setIsOpen] = useState(false);
  const [isDismissed, setIsDismissed] = useState(false);
  const [input, setInput] = useState("");
  const [messages, setMessages] = useState<Message[]>([
    {
      id: "intro",
      sender: "bot",
      text: "Hi! I'm Umer's verified assistant. Ask me anything about his full-stack work, Alkhidmat contract role, Bazaura.pk, or tech stack.",
      timestamp: "Just now",
    },
  ]);
  const messagesEndRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (isOpen) {
      messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
    }
  }, [messages, isOpen]);

  const handleSend = useCallback(
    (textToSend?: string) => {
      const q = (textToSend ?? input).trim();
      if (!q) return;

      const userMsg: Message = {
        id: Date.now().toString(),
        sender: "user",
        text: q,
        timestamp: new Date().toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" }),
      };

      const ans = findAnswer(q);
      const botMsg: Message = {
        id: (Date.now() + 1).toString(),
        sender: "bot",
        text: ans,
        timestamp: new Date().toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" }),
      };

      setMessages((prev) => [...prev, userMsg, botMsg]);
      setInput("");
    },
    [input]
  );

  if (isDismissed) {
    return (
      <button
        onClick={() => setIsDismissed(false)}
        className="fixed bottom-4 right-4 z-50 flex h-9 w-9 items-center justify-center rounded-full border border-white/10 bg-[#14142a]/90 text-xs text-[#C4F042] shadow-lg backdrop-blur-md transition-transform hover:scale-105"
        title="Re-open Ask about Umer"
        aria-label="Re-open Ask about Umer widget"
      >
        <Sparkles className="h-4 w-4" />
      </button>
    );
  }

  return (
    <div className="fixed bottom-4 right-4 z-50 sm:bottom-6 sm:right-6">
      <AnimatePresence>
        {!isOpen && (
          <motion.div
            initial={{ scale: 0.8, opacity: 0, y: 20 }}
            animate={{ scale: 1, opacity: 1, y: 0 }}
            exit={{ scale: 0.8, opacity: 0, y: 20 }}
            transition={SPRING_ORGANIC}
            className="flex items-center gap-2"
          >
            <button
              onClick={() => setIsOpen(true)}
              className="group flex cursor-pointer items-center gap-2.5 rounded-full border-2 border-[#C4F042]/30 bg-[#0B0B1A]/95 px-3.5 py-2 shadow-glow backdrop-blur-xl transition-all hover:border-[#C4F042] hover:scale-105"
              aria-label="Open Ask about Umer chat widget"
            >
              <div className="relative h-7 w-7 overflow-hidden rounded-full border border-[#C4F042]">
                <Image
                  src={IMAGES.avatar}
                  alt={ALT.avatar}
                  fill
                  className="object-cover"
                  sizes="28px"
                />
                <span className="absolute bottom-0 right-0 h-2 w-2 rounded-full bg-[#C4F042] ring-1 ring-black" />
              </div>
              <span className="text-xs font-bold tracking-tight text-foreground group-hover:text-[#C4F042]">
                Ask about Umer
              </span>
              <Sparkles className="h-3.5 w-3.5 text-[#C4F042] animate-pulse" />
            </button>

            <button
              onClick={() => setIsDismissed(true)}
              className="flex h-7 w-7 items-center justify-center rounded-full border border-white/10 bg-white/5 text-muted hover:text-foreground hover:bg-white/10"
              title="Dismiss widget"
              aria-label="Dismiss widget"
            >
              <X className="h-3.5 w-3.5" />
            </button>
          </motion.div>
        )}

        {isOpen && (
          <motion.div
            initial={{ scale: 0.9, opacity: 0, y: 30 }}
            animate={{ scale: 1, opacity: 1, y: 0 }}
            exit={{ scale: 0.9, opacity: 0, y: 30 }}
            transition={SPRING_ORGANIC}
            className="flex flex-col overflow-hidden rounded-3xl border-2 border-[#C4F042]/30 bg-[#0B0B1A]/95 shadow-2xl backdrop-blur-2xl w-[calc(100vw-2rem)] sm:w-96 max-h-[540px] h-[500px]"
            role="dialog"
            aria-label="Ask about Umer Interactive Assistant"
          >
            {/* Header */}
            <div className="flex items-center justify-between border-b border-white/10 bg-white/[0.03] px-4 py-3">
              <div className="flex items-center gap-2.5">
                <div className="relative h-8 w-8 overflow-hidden rounded-full border border-[#C4F042]">
                  <Image
                    src={IMAGES.avatar}
                    alt={ALT.avatar}
                    fill
                    className="object-cover"
                    sizes="32px"
                  />
                </div>
                <div>
                  <div className="flex items-center gap-1.5">
                    <span className="text-xs font-bold text-foreground">Ask about Umer</span>
                    <span className="h-1.5 w-1.5 rounded-full bg-[#C4F042] animate-pulse" />
                  </div>
                  <span className="text-[10px] text-muted">Grounded in verified data</span>
                </div>
              </div>

              <div className="flex items-center gap-1">
                <button
                  onClick={() => setIsOpen(false)}
                  className="rounded-lg p-1.5 text-muted hover:bg-white/10 hover:text-foreground"
                  aria-label="Minimize assistant"
                >
                  <ChevronDown className="h-4 w-4" />
                </button>
                <button
                  onClick={() => setIsDismissed(true)}
                  className="rounded-lg p-1.5 text-muted hover:bg-white/10 hover:text-foreground"
                  aria-label="Close assistant"
                >
                  <X className="h-4 w-4" />
                </button>
              </div>
            </div>

            {/* Quick Prompt Pills */}
            <div className="flex gap-1.5 overflow-x-auto p-2.5 border-b border-white/5 bg-white/[0.01] scrollbar-none">
              {PROMPT_PILLS.map((pill) => (
                <button
                  key={pill}
                  onClick={() => handleSend(pill)}
                  className="whitespace-nowrap rounded-full border border-white/10 bg-white/5 px-2.5 py-1 text-[10px] font-medium text-muted hover:border-[#C4F042]/50 hover:bg-[#C4F042]/10 hover:text-[#C4F042] transition-colors"
                >
                  {pill}
                </button>
              ))}
            </div>

            {/* Chat Messages */}
            <div className="flex-1 overflow-y-auto p-4 space-y-3">
              {messages.map((m) => (
                <div
                  key={m.id}
                  className={`flex flex-col ${m.sender === "user" ? "items-end" : "items-start"}`}
                >
                  <div
                    className={`max-w-[85%] rounded-2xl px-3.5 py-2.5 text-xs leading-relaxed ${
                      m.sender === "user"
                        ? "bg-[#C4F042] text-[#0B0B1A] font-medium rounded-tr-none"
                        : "border border-white/10 bg-white/[0.06] text-foreground/90 rounded-tl-none"
                    }`}
                  >
                    {m.text}
                  </div>
                  <span className="mt-1 text-[9px] text-muted px-1">{m.timestamp}</span>
                </div>
              ))}
              <div ref={messagesEndRef} />
            </div>

            {/* Input Footer */}
            <form
              onSubmit={(e) => {
                e.preventDefault();
                handleSend();
              }}
              className="border-t border-white/10 bg-white/[0.02] p-3 flex items-center gap-2"
            >
              <input
                type="text"
                value={input}
                onChange={(e) => setInput(e.target.value)}
                placeholder="Ask about stack, role, projects..."
                className="flex-1 rounded-xl border border-white/10 bg-white/5 px-3 py-2 text-xs text-foreground placeholder:text-muted/60 focus:border-[#C4F042] focus:outline-none"
              />
              <button
                type="submit"
                disabled={!input.trim()}
                className="flex h-8 w-8 items-center justify-center rounded-xl bg-[#C4F042] text-[#0B0B1A] disabled:opacity-40 transition-opacity"
                aria-label="Send query"
              >
                <Send className="h-3.5 w-3.5" />
              </button>
            </form>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
