"use client";

import { useState } from "react";
import { Newspaper } from "lucide-react";
import Link from "next/link";

type TabId = "predictions" | "upcoming" | "history";

const tabs: { id: TabId; label: string }[] = [
  { id: "predictions", label: "Predictions" },
  { id: "upcoming", label: "Upcoming" },
  { id: "history", label: "History" },
];

const copy: Record<TabId, { title: string; body: React.ReactNode }> = {
  predictions: {
    title: "Live predictions are Pro",
    body: (
      <>
        Gold BUY / SELL calls for CPI, PPI, NFP and FOMC before each release.
        See our real results free in the{" "}
        <Link href="/history" prefetch={false} className="font-semibold text-gold-bright underline">
          History
        </Link>{" "}
        tab — then upgrade to trade the next one.
      </>
    ),
  },
  upcoming: {
    title: "Upcoming events are Pro",
    body: "The next high-impact releases on the calendar, with a gold call for each — unlock to see dates and times.",
  },
  history: {
    title: "Prediction history is Pro",
    body: "Every past call we made, and how it played out — upgrade to see the full record.",
  },
};

export function NewsTabs() {
  const [active, setActive] = useState<TabId>("predictions");
  const { title, body } = copy[active];

  return (
    <div className="mt-3">
      <div className="flex items-center gap-1.5 rounded-[13.6px] bg-muted p-[3px]">
        {tabs.map((tab) => (
          <button
            key={tab.id}
            type="button"
            onClick={() => setActive(tab.id)}
            className={`flex-1 rounded-[10.88px] py-2 text-[13px] font-medium transition-colors ${
              active === tab.id
                ? "bg-white text-foreground shadow-sm"
                : "text-muted-foreground"
            }`}
          >
            {tab.label}
          </button>
        ))}
      </div>

      <div className="shadow-card mt-3 flex flex-col items-center gap-3.5 rounded-[24.48px] border border-border bg-card px-6 py-10 text-center">
        <span className="flex h-12 w-12 items-center justify-center rounded-full bg-gold/10 text-gold">
          <Newspaper className="h-6 w-6" />
        </span>
        <h2 className="text-[20px] font-semibold text-foreground">{title}</h2>
        <p className="max-w-[320px] text-[13px] leading-relaxed text-muted-foreground">
          {body}
        </p>
        <Link
          href="/profile"
          prefetch={false}
          className="rounded-[19.04px] bg-primary px-6 py-2.5 text-[14px] font-semibold text-primary-foreground transition-colors hover:bg-gold-bright"
        >
          Upgrade to Pro
        </Link>
      </div>
    </div>
  );
}
