"use client";

import { useState } from "react";
import { Target, XCircle } from "lucide-react";
import { StatCard } from "@/components/StatCard";
import { ProfitCurve } from "@/components/ProfitCurve";
import { decemberHistory, monthlyStats, months, profitCurve } from "@/data/history";

type RangeId = "months" | "weeks" | "custom";

const ranges: { id: RangeId; label: string }[] = [
  { id: "months", label: "Months" },
  { id: "weeks", label: "Weeks" },
  { id: "custom", label: "Custom" },
];

export function HistoryContent() {
  const [range, setRange] = useState<RangeId>("months");
  const [month, setMonth] = useState(months[0]);

  return (
    <div className="px-4">
      <section className="mt-3 flex items-center gap-1.5 rounded-[13.6px] bg-muted p-[3px]">
        {ranges.map((r) => (
          <button
            key={r.id}
            type="button"
            onClick={() => setRange(r.id)}
            className={`flex-1 rounded-[10.88px] py-2 text-[13px] font-medium transition-colors ${
              range === r.id
                ? "bg-white text-foreground shadow-sm"
                : "text-muted-foreground"
            }`}
          >
            {r.label}
          </button>
        ))}
      </section>

      {range === "months" ? (
        <>
          <div className="mt-3 flex gap-2 overflow-x-auto">
            {months.map((m) => (
              <button
                key={m}
                type="button"
                onClick={() => setMonth(m)}
                className={`shrink-0 rounded-xl border px-3 py-2 text-[12.5px] font-medium transition-colors ${
                  month === m
                    ? "border-gold/40 bg-gold/15 text-gold-bright"
                    : "border-border bg-card text-muted-foreground"
                }`}
              >
                {m}
              </button>
            ))}
          </div>

          <p className="mt-3 text-[11px] font-semibold tracking-widest text-muted-foreground">
            {month.toUpperCase()} 2026
          </p>

          <div className="mt-2 grid grid-cols-3 gap-2.5">
            <StatCard value={monthlyStats.winRate} label="WIN RATE" valueClassName="text-gold" />
            <StatCard value={monthlyStats.netPips} label="NET PIPS" valueClassName="text-buy" />
            <StatCard value={monthlyStats.signals} label="SIGNALS" />
          </div>

          <div className="shadow-card mt-3 rounded-[24.48px] border border-border bg-[#f0f0ff66] p-4">
            <div className="flex items-center justify-between text-[14px] font-semibold tracking-wide text-muted-foreground">
              <span className="text-[11px] font-semibold tracking-widest">PROFIT CURVE</span>
              <span className="text-[14px] text-buy">+2670 pips</span>
            </div>
            <ProfitCurve points={profitCurve} />
          </div>

          <div className="mt-3 flex flex-col gap-2.5 pb-2">
            {decemberHistory.map((entry) => (
              <div
                key={entry.id}
                className="shadow-card flex items-start gap-3.5 rounded-[19.04px] border border-border bg-card px-4 py-3"
              >
                <span
                  className={`mt-0.5 flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-[#f0f0ff66] ${
                    entry.kind === "tp" ? "text-buy" : "text-sell"
                  }`}
                >
                  {entry.kind === "tp" ? (
                    <Target className="h-4 w-4" />
                  ) : (
                    <XCircle className="h-4 w-4" />
                  )}
                </span>
                <div className="min-w-0 flex-1">
                  <div className="flex items-center justify-between gap-1.5">
                    <p className="text-[16px] font-semibold text-foreground">
                      {entry.kind === "tp" ? "TP hit" : "Stop loss"} — {entry.pair} {entry.direction}
                    </p>
                    <span className="shrink-0 text-[10.5px] text-muted-foreground/80">{entry.ago}</span>
                  </div>
                  <p className="mt-1 text-[12.5px] text-muted-foreground">{entry.summary}</p>
                  <p className="mt-1 font-mono text-[11px] text-muted-foreground/80">
                    {entry.direction} entry {entry.entry} · {entry.date}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </>
      ) : (
        <div className="mt-3 rounded-[24.48px] border border-border bg-card px-6 py-12 text-center">
          <p className="text-[13px] text-foreground/60">No {range} record to show yet.</p>
        </div>
      )}
    </div>
  );
}
