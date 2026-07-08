"use client";

import { useState, useRef, useEffect, useCallback } from "react";
import Link from "next/link";
import { motion, AnimatePresence } from "framer-motion";
import { MessageCircle, X, Send, ExternalLink } from "lucide-react";
import { assistantConfig, suggestedPrompts } from "@/data/ai-assistant";
import { findAIResponse, generateMessageId, type ChatMessage } from "@/lib/ai-routing";
import { cn } from "@/lib/utils";

export function AIAssistant() {
  const [isOpen, setIsOpen] = useState(false);
  const [input, setInput] = useState("");
  const [messages, setMessages] = useState<ChatMessage[]>([
    {
      id: "welcome",
      role: "assistant",
      content: assistantConfig.greeting,
      timestamp: new Date(),
    },
  ]);
  const [showLeadCapture, setShowLeadCapture] = useState(false);
  const [leadEmail, setLeadEmail] = useState("");
  const panelRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);
  const messagesEndRef = useRef<HTMLDivElement>(null);

  const sendMessage = useCallback((text: string) => {
    if (!text.trim()) return;

    const userMsg: ChatMessage = {
      id: generateMessageId(),
      role: "user",
      content: text.trim(),
      timestamp: new Date(),
    };

    const response = findAIResponse(text);
    const assistantMsg: ChatMessage = {
      id: generateMessageId(),
      role: "assistant",
      ...response,
      timestamp: new Date(),
    };

    setMessages((prev) => [...prev, userMsg, assistantMsg]);
    setInput("");

    if (text.toLowerCase().includes("equipment") || text.toLowerCase().includes("interest")) {
      setShowLeadCapture(true);
    }
  }, []);

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages]);

  useEffect(() => {
    if (isOpen) {
      inputRef.current?.focus();
    }
  }, [isOpen]);

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape" && isOpen) setIsOpen(false);
    };
    document.addEventListener("keydown", handleKeyDown);
    return () => document.removeEventListener("keydown", handleKeyDown);
  }, [isOpen]);

  const handleLeadSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!leadEmail.trim()) return;
    setMessages((prev) => [
      ...prev,
      {
        id: generateMessageId(),
        role: "assistant",
        content: "Thank you! You've been added to our interest list. We'll notify you when TQL Equipment Sales launches.",
        routeTo: "/contact",
        routeLabel: "Complete Full Contact Form",
        timestamp: new Date(),
      },
    ]);
    setShowLeadCapture(false);
    setLeadEmail("");
  };

  return (
    <>
      <AnimatePresence>
        {isOpen && (
          <motion.div
            ref={panelRef}
            initial={{ opacity: 0, y: 20, scale: 0.95 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 20, scale: 0.95 }}
            transition={{ duration: 0.25 }}
            className="fixed bottom-24 right-4 sm:right-6 z-50 w-[calc(100vw-2rem)] sm:w-96 max-h-[70vh] flex flex-col rounded-2xl border border-card-border bg-card shadow-2xl overflow-hidden"
            role="dialog"
            aria-label={assistantConfig.name}
            aria-modal="true"
          >
            <div className="flex items-center justify-between px-4 py-3 bg-navy text-white">
              <div className="flex items-center gap-2">
                <MessageCircle className="w-5 h-5 text-tql-gold" />
                <span className="font-semibold text-sm">{assistantConfig.name}</span>
              </div>
              <button
                type="button"
                onClick={() => setIsOpen(false)}
                className="p-1 rounded hover:bg-white/10 focus:outline-none focus-visible:ring-2 focus-visible:ring-tql-gold"
                aria-label="Close assistant"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="flex-1 overflow-y-auto p-4 space-y-4 min-h-[200px] max-h-[400px]">
              {messages.map((msg) => (
                <div
                  key={msg.id}
                  className={cn(
                    "flex",
                    msg.role === "user" ? "justify-end" : "justify-start"
                  )}
                >
                  <div
                    className={cn(
                      "max-w-[85%] rounded-2xl px-4 py-2.5 text-sm leading-relaxed whitespace-pre-line",
                      msg.role === "user"
                        ? "bg-tql-gold text-navy rounded-br-md"
                        : "bg-navy/5 dark:bg-white/5 text-foreground rounded-bl-md"
                    )}
                  >
                    {msg.content}
                    {msg.routeTo && msg.routeLabel && (
                      msg.routeExternal ? (
                        <a
                          href={msg.routeExternal}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="mt-2 flex items-center gap-1 text-tql-gold font-medium text-xs hover:underline"
                        >
                          {msg.routeLabel}
                          <ExternalLink className="w-3 h-3" />
                        </a>
                      ) : (
                        <Link
                          href={msg.routeTo}
                          className="mt-2 flex items-center gap-1 text-tql-gold font-medium text-xs hover:underline"
                        >
                          {msg.routeLabel}
                        </Link>
                      )
                    )}
                  </div>
                </div>
              ))}
              <div ref={messagesEndRef} />
            </div>

            {messages.length <= 2 && (
              <div className="px-4 pb-2 flex flex-wrap gap-2">
                {suggestedPrompts.slice(0, 4).map((prompt) => (
                  <button
                    key={prompt}
                    type="button"
                    onClick={() => sendMessage(prompt)}
                    className="text-xs px-3 py-1.5 rounded-full border border-card-border text-muted hover:border-tql-gold hover:text-tql-gold transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-tql-gold"
                  >
                    {prompt}
                  </button>
                ))}
              </div>
            )}

            {showLeadCapture && (
              <form onSubmit={handleLeadSubmit} className="px-4 pb-2">
                <p className="text-xs text-muted mb-2">Join the equipment interest list:</p>
                <div className="flex gap-2">
                  <input
                    type="email"
                    required
                    placeholder="your@email.com"
                    value={leadEmail}
                    onChange={(e) => setLeadEmail(e.target.value)}
                    className="flex-1 px-3 py-1.5 text-sm rounded-lg border border-card-border bg-background focus:outline-none focus:ring-2 focus:ring-tql-gold"
                    aria-label="Email for interest list"
                  />
                  <button type="submit" className="px-3 py-1.5 text-sm bg-tql-gold text-navy rounded-lg font-medium">
                    Join
                  </button>
                </div>
              </form>
            )}

            <div className="p-3 border-t border-card-border">
              <form
                onSubmit={(e) => { e.preventDefault(); sendMessage(input); }}
                className="flex gap-2"
              >
                <input
                  ref={inputRef}
                  type="text"
                  value={input}
                  onChange={(e) => setInput(e.target.value)}
                  placeholder={assistantConfig.placeholder}
                  className="flex-1 px-3 py-2 text-sm rounded-lg border border-card-border bg-background focus:outline-none focus:ring-2 focus:ring-tql-gold"
                  aria-label="Message to TQL assistant"
                />
                <button
                  type="submit"
                  disabled={!input.trim()}
                  className="p-2 rounded-lg bg-tql-gold text-navy disabled:opacity-50 focus:outline-none focus-visible:ring-2 focus-visible:ring-tql-gold"
                  aria-label="Send message"
                >
                  <Send className="w-4 h-4" />
                </button>
              </form>
              <button
                type="button"
                onClick={() => sendMessage("How do I contact a human?")}
                className="mt-2 text-xs text-muted hover:text-tql-gold transition-colors"
              >
                Need human support?
              </button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      <motion.button
        type="button"
        onClick={() => setIsOpen(!isOpen)}
        className={cn(
          "fixed bottom-6 right-4 sm:right-6 z-50 w-14 h-14 rounded-full shadow-lg flex items-center justify-center transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-tql-gold focus-visible:ring-offset-2",
          isOpen ? "bg-charcoal-slate text-white" : "bg-tql-gold text-navy hover:bg-tql-gold/90"
        )}
        aria-label={isOpen ? "Close TQL assistant" : "Open TQL assistant"}
        aria-expanded={isOpen}
        whileHover={{ scale: 1.05 }}
        whileTap={{ scale: 0.95 }}
      >
        {isOpen ? <X className="w-6 h-6" /> : <MessageCircle className="w-6 h-6" />}
      </motion.button>
    </>
  );
}