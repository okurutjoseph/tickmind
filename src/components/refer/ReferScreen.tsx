"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { Check, CircleDollarSign, Copy, Gift, Share2, Users, Wallet } from "lucide-react";
import { TopAlert } from "@/components/TopAlert";
import { BottomNav } from "@/components/BottomNav";
import { Modal } from "@/components/settings/Modal";
import { Toast, type ToastData } from "@/components/settings/Toast";
import {
  MIN_CASHOUT,
  getReferralStats,
  money,
  referralLink,
  requestCashout,
  type CashoutMethod,
  type ReferralStats,
} from "@/lib/referral";

const SHARE_TEXT = "I use Tickmind AI for gold & forex signals. Join with my link:";

const methods: { id: CashoutMethod; label: string; desc: string }[] = [
  { id: "mobile_money", label: "Mobile Money", desc: "Sent to your verified phone number" },
  { id: "usdt", label: "USDT", desc: "Crypto payout to your wallet" },
  { id: "free_months", label: "Free months", desc: "Credit towards your own plan" },
];

const steps = [
  "Share your link with friends, groups or your audience.",
  "They sign up and subscribe to Pro or Starter.",
  "You earn 20% of every payment they make — automatically tracked here.",
  "Cash out any time you’re above $10 — to Mobile Money, USDT, or free months on your own plan.",
];

export function ReferScreen() {
  const [stats, setStats] = useState<ReferralStats | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [link, setLink] = useState("");
  const [cashing, setCashing] = useState(false);
  const [busy, setBusy] = useState(false);
  const [copied, setCopied] = useState(false);
  const [toast, setToast] = useState<ToastData | null>(null);
  const timer = useRef<ReturnType<typeof setTimeout>>(undefined);

  const showToast = useCallback((t: ToastData) => {
    clearTimeout(timer.current);
    setToast(t);
    timer.current = setTimeout(() => setToast(null), 3500);
  }, []);
  useEffect(() => () => clearTimeout(timer.current), []);

  const load = useCallback(async () => {
    try {
      const s = await getReferralStats();
      setStats(s);
      setLink(referralLink(s.code));
      setError(null);
    } catch (e) {
      setError(e instanceof Error ? e.message : "Could not load your referral details.");
    }
  }, []);
  useEffect(() => {
    void load();
  }, [load]);

  async function copy() {
    if (!link) return;
    try {
      await navigator.clipboard.writeText(link);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
      showToast({ title: "Link copied", icon: "check" });
    } catch {
      showToast({ title: "Couldn't copy", body: "Select the link and copy it manually." });
    }
  }

  const share = (kind: "whatsapp" | "telegram" | "x") => {
    if (!link) return;
    const t = encodeURIComponent(SHARE_TEXT);
    const u = encodeURIComponent(link);
    const url = {
      whatsapp: `https://wa.me/?text=${t}%20${u}`,
      telegram: `https://t.me/share/url?url=${u}&text=${t}`,
      x: `https://twitter.com/intent/tweet?text=${t}&url=${u}`,
    }[kind];
    window.open(url, "_blank", "noopener,noreferrer");
  };

  function onCashout() {
    if (!stats) return;
    if (stats.available < MIN_CASHOUT) {
      return showToast({
        title: `Minimum cashout is $${MIN_CASHOUT}`,
        body: "Keep sharing to reach it.",
      });
    }
    setCashing(true);
  }

  async function chooseMethod(method: CashoutMethod) {
    setBusy(true);
    try {
      const amount = await requestCashout(method);
      setCashing(false);
      showToast({
        title: "Cash-out requested",
        body: `${money(amount)} — payouts are sent within a few days.`,
        icon: "check",
      });
      await load();
    } catch (e) {
      setCashing(false);
      showToast({ title: "Couldn't request cash-out", body: e instanceof Error ? e.message : "Try again." });
    } finally {
      setBusy(false);
    }
  }

  const shareBtn =
    "flex h-9 items-center gap-2 rounded-full border border-border bg-card px-4 text-[13px] text-foreground transition-colors hover:bg-muted disabled:opacity-50";

  const statCards = [
    { icon: <Users className="h-4 w-4 text-muted-foreground" />, value: stats?.referred ?? 0, label: "REFERRED" },
    { icon: <Check className="h-4 w-4 text-muted-foreground" />, value: stats?.subscribed ?? 0, label: "SUBSCRIBED" },
    {
      icon: <CircleDollarSign className="h-4 w-4 text-gold" />,
      value: money(stats?.earned ?? 0),
      label: "EARNED",
      accent: true,
    },
  ];

  return (
    <>
      <main className="flex-1 pb-24">
        <TopAlert />
        <div className="px-4">
          <header className="mt-8 flex flex-col items-center text-center">
            <span className="flex h-12 w-12 items-center justify-center rounded-full bg-gold/15 text-gold">
              <Gift className="h-6 w-6" />
            </span>
            <h1 className="mt-4 text-[28px] font-bold leading-tight text-foreground">Refer &amp; Earn</h1>
            <p className="mt-3 text-[13.5px] leading-relaxed text-muted-foreground">
              Share your link. When someone you refer subscribes, you earn{" "}
              <strong className="font-semibold text-gold-bright">20% of every payment they make</strong> — for as
              long as they stay. Cash out to Mobile Money, USDT, or free months.
            </p>
          </header>

          <section className="mt-6 rounded-[24.48px] border border-gold/30 bg-gold/5 p-4">
            <p className="text-[11px] font-medium tracking-widest text-muted-foreground">YOUR REFERRAL LINK</p>
            <div className="mt-3 flex items-center gap-2">
              <div className="flex h-10 min-w-0 flex-1 items-center rounded-full border border-border bg-card px-4 text-[13px] text-foreground">
                <span className="truncate">{link || (error ? "Unavailable" : "Loading…")}</span>
              </div>
              <button
                type="button"
                onClick={copy}
                disabled={!link}
                className="inline-flex h-9 shrink-0 items-center gap-1.5 rounded-full bg-[linear-gradient(to_bottom,color-mix(in_oklch,var(--primary),white_15%),var(--primary))] px-4 text-[13px] font-semibold text-primary-foreground shadow-[0_8px_18px_-8px_rgba(124,58,237,0.5),inset_0_1px_0_rgba(255,255,255,0.3)] transition-[transform,filter] hover:brightness-[1.05] active:scale-[0.97] disabled:opacity-50"
              >
                {copied ? <Check className="h-4 w-4" /> : <Copy className="h-4 w-4" />}
                {copied ? "Copied" : "Copy"}
              </button>
            </div>
            <div className="mt-3 flex flex-wrap gap-2">
              <button type="button" className={shareBtn} disabled={!link} onClick={() => share("whatsapp")}>
                <Share2 className="h-3.5 w-3.5" /> WhatsApp
              </button>
              <button type="button" className={shareBtn} disabled={!link} onClick={() => share("telegram")}>
                <Share2 className="h-3.5 w-3.5" /> Telegram
              </button>
              <button type="button" className={shareBtn} disabled={!link} onClick={() => share("x")}>
                <Share2 className="h-3.5 w-3.5" /> X
              </button>
            </div>
            {error && (
              <p role="alert" className="mt-3 text-[12px] text-destructive">
                {error}
              </p>
            )}
          </section>

          <section className="mt-4 grid grid-cols-3 gap-2.5">
            {statCards.map((c) => (
              <div
                key={c.label}
                className="flex flex-col items-center rounded-[24.48px] border border-border bg-card px-2 py-4"
              >
                {c.icon}
                <span className={`mt-2 text-[20px] font-bold ${c.accent ? "text-gold-bright" : "text-foreground"}`}>
                  {c.value}
                </span>
                <span className="mt-1 text-[10.5px] tracking-widest text-muted-foreground">{c.label}</span>
              </div>
            ))}
          </section>

          <section className="mt-4 rounded-[24.48px] border border-gold/30 bg-gold/5 p-4">
            <p className="text-[11px] font-medium tracking-widest text-muted-foreground">AVAILABLE TO CASH OUT</p>
            <div className="mt-1 flex items-center justify-between gap-3">
              <span className="text-[32px] font-bold leading-tight text-gold-bright">
                {money(stats?.available ?? 0)}
              </span>
              <button
                type="button"
                onClick={onCashout}
                className={`inline-flex h-9 items-center gap-1.5 rounded-full bg-[linear-gradient(to_bottom,color-mix(in_oklch,var(--primary),white_15%),var(--primary))] px-4 text-[13px] font-semibold text-primary-foreground shadow-[0_8px_18px_-8px_rgba(124,58,237,0.5)] transition-[transform,opacity] active:scale-[0.97] ${
                  (stats?.available ?? 0) < MIN_CASHOUT ? "opacity-50" : ""
                }`}
              >
                <Wallet className="h-4 w-4" />
                Cash out
              </button>
            </div>
            <p className="mt-3 text-[12px] text-muted-foreground">
              Minimum cashout is ${MIN_CASHOUT}. Keep sharing to reach it.
            </p>
          </section>

          <section className="mt-4 rounded-[24.48px] border border-border bg-card p-5">
            <h2 className="text-[14px] font-semibold text-foreground">How it works</h2>
            <ol className="mt-3 list-decimal space-y-1.5 pl-5 text-[13px] leading-snug text-muted-foreground">
              {steps.map((s) => (
                <li key={s}>{s}</li>
              ))}
            </ol>
            <p className="mt-4 text-[12px] leading-snug text-muted-foreground">
              Payouts are sent within a few days of your request. Educational service · not financial advice.
            </p>
          </section>
        </div>
      </main>
      <BottomNav />

      {cashing && (
        <Modal
          title="Cash out"
          description={`Choose how to receive ${money(stats?.available ?? 0)}.`}
          onClose={() => !busy && setCashing(false)}
        >
          <div className="flex flex-col gap-2">
            {methods.map((m) => (
              <button
                key={m.id}
                type="button"
                disabled={busy}
                onClick={() => chooseMethod(m.id)}
                className="rounded-[19.04px] border border-border bg-card px-4 py-3 text-left transition-colors hover:bg-muted disabled:opacity-50"
              >
                <span className="block text-[13.5px] font-medium text-foreground">{m.label}</span>
                <span className="block text-[11px] text-muted-foreground">{m.desc}</span>
              </button>
            ))}
          </div>
        </Modal>
      )}
      <Toast toast={toast} />
    </>
  );
}
