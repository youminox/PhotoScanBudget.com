"use client";

import { useEffect, useRef, useState } from "react";
import { CHAT_ENDPOINT, OPEN_CHAT_EVENT } from "@/lib/chat-constants";

interface ChatMessage {
  role: "user" | "assistant";
  content: string;
  suggestedOptions?: string[];
}

export default function ChatWidget() {
  const [open, setOpen] = useState(false);
  const [input, setInput] = useState("");
  const [loading, setLoading] = useState(false);
  const [sessionId, setSessionId] = useState<string | null>(null);
  const [messages, setMessages] = useState<ChatMessage[]>([
    {
      role: "assistant",
      content:
        "Hi! I am the PhotoScanBudget.com AI Advisor. Ask me whether a DIY photo scanner or a mail-in service saves more for your print count, or which flatbed or auto-feed scanner fits your photos.",
      suggestedOptions: [
        "I have 3,000 prints: DIY scanner or service?",
        "Epson FastFoto FF-680W vs Perfection V600?",
        "Best way to scan glued magnetic album pages?",
      ],
    },
  ]);

  const visitorIdRef = useRef<string>("psb-visitor");
  const listRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    try {
      const stored = localStorage.getItem("psb_visitor_id");
      if (stored) {
        visitorIdRef.current = stored;
      } else {
        const id = "psb-" + Math.random().toString(36).slice(2, 10);
        localStorage.setItem("psb_visitor_id", id);
        visitorIdRef.current = id;
      }
    } catch {
      // ignore storage errors
    }

    const onOpen = (e: Event) => {
      const custom = e as CustomEvent<{ prompt?: string }>;
      setOpen(true);
      if (custom.detail?.prompt) {
        setInput(custom.detail.prompt);
      }
    };

    window.addEventListener(OPEN_CHAT_EVENT, onOpen);
    return () => window.removeEventListener(OPEN_CHAT_EVENT, onOpen);
  }, []);

  useEffect(() => {
    if (listRef.current) {
      listRef.current.scrollTop = listRef.current.scrollHeight;
    }
  }, [messages, open]);

  async function sendMessage(text?: string) {
    const msg = (text ?? input).trim();
    if (!msg || loading) return;

    setInput("");
    setMessages((prev) => [...prev, { role: "user", content: msg }]);
    setLoading(true);

    try {
      const res = await fetch(CHAT_ENDPOINT, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          action: "chat",
          visitor_id: visitorIdRef.current,
          session_id: sessionId,
          page_url: typeof window !== "undefined" ? window.location.href : "",
          message: msg,
        }),
      });
      const data = await res.json();
      if (data.session_id && !sessionId) setSessionId(data.session_id);

      setMessages((prev) => [
        ...prev,
        {
          role: "assistant",
          content:
            data.reply ||
            "I can help you calculate your photo scanning break-even point and pick the right scanner. Try entering your photo count in our calculator above!",
          suggestedOptions: Array.isArray(data.suggested_options)
            ? data.suggested_options
            : [],
        },
      ]);
    } catch {
      setMessages((prev) => [
        ...prev,
        {
          role: "assistant",
          content:
            "Connection temporarily unavailable. Use our Break-Even Calculator on the page to compare DIY scanner vs. mail-in service costs right away.",
        },
      ]);
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="fixed bottom-5 right-5 z-50">
      {!open ? (
        <button
          type="button"
          onClick={() => setOpen(true)}
          aria-label="Open PhotoScanBudget AI Advisor"
          className="flex items-center gap-2.5 rounded-full bg-[#173a2c] px-4 py-3 text-sm font-semibold text-white shadow-xl transition-transform hover:scale-105 hover:bg-[#0f291e] cursor-pointer"
        >
          <span className="inline-flex h-2.5 w-2.5 rounded-full bg-emerald-400" />
          <span>Scan Advisor AI</span>
        </button>
      ) : (
        <div className="flex h-[480px] w-[350px] max-w-[92vw] flex-col overflow-hidden rounded-2xl border border-[#d6cfc2] bg-white shadow-2xl">
          <div className="flex items-center justify-between bg-[#173a2c] px-4 py-3 text-white">
            <div>
              <p className="text-sm font-bold">PhotoScanBudget AI</p>
              <p className="text-[11px] text-[#c6d1cb]">
                US Photo Digitizing &amp; Scanner Advisor
              </p>
            </div>
            <button
              type="button"
              onClick={() => setOpen(false)}
              aria-label="Close chat"
              className="rounded-lg p-1 text-white/80 hover:bg-white/10 hover:text-white cursor-pointer"
            >
              ✕
            </button>
          </div>

          <div
            ref={listRef}
            className="flex-1 space-y-3 overflow-y-auto bg-[#faf8f4] p-3.5 text-sm"
          >
            {messages.map((m, idx) => (
              <div
                key={idx}
                className={`flex flex-col ${
                  m.role === "user" ? "items-end" : "items-start"
                }`}
              >
                <div
                  className={`max-w-[85%] rounded-2xl px-3.5 py-2.5 leading-relaxed ${
                    m.role === "user"
                      ? "bg-[#173a2c] text-white"
                      : "border border-[#e5dfd3] bg-white text-[#171a1c]"
                  }`}
                >
                  {m.content}
                </div>
                {m.role === "assistant" &&
                  m.suggestedOptions &&
                  m.suggestedOptions.length > 0 && (
                    <div className="mt-2 flex flex-wrap gap-1.5">
                      {m.suggestedOptions.map((opt, oIdx) => (
                        <button
                          key={oIdx}
                          type="button"
                          onClick={() => sendMessage(opt)}
                          className="rounded-full border border-[#d6cfc2] bg-white px-2.5 py-1 text-[11px] font-medium text-[#173a2c] hover:border-[#c85a2b] hover:text-[#c85a2b] cursor-pointer"
                        >
                          {opt}
                        </button>
                      ))}
                    </div>
                  )}
              </div>
            ))}
            {loading && (
              <div className="text-xs italic text-[#52595f]">
                Calculating recommendation...
              </div>
            )}
          </div>

          <form
            onSubmit={(e) => {
              e.preventDefault();
              sendMessage();
            }}
            className="flex items-center gap-2 border-t border-[#e5dfd3] bg-white p-2.5"
          >
            <input
              type="text"
              value={input}
              onChange={(e) => setInput(e.target.value)}
              placeholder="Ask about scanners, DPI, or costs..."
              className="flex-1 rounded-xl border border-[#e5dfd3] px-3 py-2 text-xs text-[#171a1c] focus:border-[#173a2c] focus:outline-none"
            />
            <button
              type="submit"
              disabled={loading || !input.trim()}
              className="rounded-xl bg-[#c85a2b] px-3.5 py-2 text-xs font-semibold text-white hover:bg-[#b04a1e] disabled:opacity-50 cursor-pointer"
            >
              Send
            </button>
          </form>
        </div>
      )}
    </div>
  );
}
