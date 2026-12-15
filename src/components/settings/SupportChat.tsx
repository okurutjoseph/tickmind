"use client";

import { useEffect, useRef, useState, type FormEvent } from "react";
import { ArrowLeft, Bot, LifeBuoy, Send, User as UserIcon } from "lucide-react";
import { getSupabase } from "@/lib/supabase";
import type { ToastData } from "./Toast";

type Msg = { role: "user" | "assistant"; content: string };

const GREETING =
  "Hi! I'm Tickmind's assistant 👋 Ask me anything — plans, signals, payments, notifications or your account. If you'd rather reach a person, tap “Talk to a human”.";

async function askSupport(history: Msg[]): Promise<string> {
  const { data, error } = await getSupabase().functions.invoke("support-chat", {
    body: { messages: history },
  });
  if (error || !data?.reply) {
    throw new Error("The assistant isn't available right now. Tap “Talk to a human” instead.");
  }
  return data.reply as string;
}

export function SupportChat({
  onBack,
  onToast,
}: {
  onBack: () => void;
  onToast: (t: ToastData) => void;
}) {
  const [messages, setMessages] = useState<Msg[]>([]);
  const [text, setText] = useState("");
  const [thinking, setThinking] = useState(false);
  const endRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    endRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages, thinking]);

  async function onSend(e: FormEvent) {
    e.preventDefault();
    const q = text.trim();
    if (!q || thinking) return;
    const next: Msg[] = [...messages, { role: "user", content: q }];
    setMessages(next);
    setText("");
    setThinking(true);
    try {
      const reply = await askSupport(next);
      setMessages([...next, { role: "assistant", content: reply }]);
    } catch (err) {
      setMessages([
        ...next,
        { role: "assistant", content: err instanceof Error ? err.message : "Something went wrong." },
      ]);
    } finally {
      setThinking(false);
    }
  }

  function talkToHuman() {
    const email = process.env.NEXT_PUBLIC_SUPPORT_EMAIL;
    if (email) window.location.href = `mailto:${email}?subject=Tickmind%20AI%20support`;
    else onToast({ title: "Human support isn't set up yet", body: "Set NEXT_PUBLIC_SUPPORT_EMAIL to enable it." });
  }

  const bubble =
    "max-w-[85%] rounded-[24.48px] border border-border bg-card px-4 py-3 text-[13.5px] leading-relaxed text-foreground shadow-card";

  return (
    <div className="flex min-h-0 flex-1 flex-col">
      <header className="mt-3 flex items-center gap-3 border-b border-border px-4 pb-3">
        <button
          type="button"
          onClick={onBack}
          aria-label="Back"
          className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full border border-border bg-card text-foreground"
        >
          <ArrowLeft className="h-4 w-4" />
        </button>
        <div className="min-w-0 flex-1">
          <h1 className="text-[18px] font-semibold leading-tight text-foreground">Support</h1>
          <p className="text-[11px] text-muted-foreground">AI help — instant answers</p>
        </div>
        <LifeBuoy className="h-5 w-5 shrink-0 text-gold" />
      </header>

      <div className="flex-1 space-y-3 overflow-y-auto px-4 py-4">
        {[{ role: "assistant" as const, content: GREETING }, ...messages].map((m, i) => (
          <div key={i} className={`flex items-start gap-2 ${m.role === "user" ? "justify-end" : ""}`}>
            {m.role === "assistant" && (
              <span className="mt-1 flex h-7 w-7 shrink-0 items-center justify-center rounded-full border border-border bg-gold/5 text-gold">
                <Bot className="h-3.5 w-3.5" />
              </span>
            )}
            <div className={m.role === "user" ? `${bubble} border-transparent bg-gold/10` : bubble}>
              {m.content}
            </div>
          </div>
        ))}
        {thinking && (
          <div className="flex items-start gap-2">
            <span className="mt-1 flex h-7 w-7 shrink-0 items-center justify-center rounded-full border border-border bg-gold/5 text-gold">
              <Bot className="h-3.5 w-3.5" />
            </span>
            <div className={`${bubble} text-muted-foreground`}>Thinking…</div>
          </div>
        )}
        <div ref={endRef} />
      </div>

      <div className="border-t border-border px-4 pb-4 pt-3">
        <button
          type="button"
          onClick={talkToHuman}
          className="flex h-10 w-full items-center justify-center gap-2 rounded-full border border-border bg-gold/10 text-[13.5px] font-medium text-gold transition-colors hover:bg-gold/15"
        >
          <UserIcon className="h-4 w-4" />
          Talk to a human
        </button>
        <form onSubmit={onSend} className="mt-3 flex items-center gap-2">
          <input
            value={text}
            onChange={(e) => setText(e.target.value)}
            placeholder="Ask a question..."
            className="h-9 min-w-0 flex-1 rounded-full border border-input bg-card px-4 text-base outline-none placeholder:text-muted-foreground focus-visible:border-ring focus-visible:ring-3 focus-visible:ring-ring/50 md:text-sm"
          />
          <button
            type="submit"
            disabled={!text.trim() || thinking}
            aria-label="Send"
            className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-gold text-primary-foreground transition-opacity disabled:opacity-40"
          >
            <Send className="h-4 w-4" />
          </button>
        </form>
      </div>
    </div>
  );
}
