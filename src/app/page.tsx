import Link from "next/link";
import { Crown, Lock } from "lucide-react";
import { AppShell } from "@/components/AppShell";
import { TopAlert } from "@/components/TopAlert";
import { HomeHeader } from "@/components/HomeHeader";
import { SmsBanner } from "@/components/SmsBanner";
import { BottomNav } from "@/components/BottomNav";
import { StatCard } from "@/components/StatCard";
import { monthlyStats } from "@/data/history";

export default function SignalsPage() {
  return (
    <AppShell>
      <main className="flex-1 pb-24">
        <TopAlert />
        <HomeHeader />

        <div className="px-4">
          <SmsBanner />

          <section className="mt-6 flex flex-col gap-2.5">
            <div className="flex items-center justify-between font-semibold tracking-widest text-muted-foreground">
              <span className="text-[11px]">DECEMBER 2026 · PERFORMANCE</span>
              <span className="text-[10.5px]">MONTH TO DATE</span>
            </div>
            <div className="grid grid-cols-3 gap-2.5">
              <StatCard value={monthlyStats.winRate} label="WIN RATE" valueClassName="text-gold" />
              <StatCard value={monthlyStats.netPips} label="NET PIPS" valueClassName="text-buy" />
              <StatCard
                value={monthlyStats.signals}
                label="SIGNALS"
                valueSize="16px"
              />
            </div>
          </section>

          <section className="mt-4 flex flex-col gap-3 pb-2">
            <Link
              href="/profile"
              prefetch={false}
              className="shadow-card flex items-center gap-3 rounded-[24.48px] border border-gold/30 bg-gold/10 px-4 py-3 transition-colors hover:bg-gold/15"
            >
              <Crown className="h-5 w-5 shrink-0 text-gold" />
              <p className="text-[13px] leading-snug text-foreground">
                <span className="font-semibold">Subscribe to unlock live signals</span>{" "}
                <span className="text-muted-foreground">
                  $20/mo for the Wednesday signal · $50/mo for all →
                </span>
              </p>
            </Link>

            <p className="shadow-card rounded-[24.48px] border border-border bg-card py-8 text-center text-[13px] text-muted-foreground">
              No live signal right now — the next one lands here.
            </p>

            <Link
              href="/profile"
              prefetch={false}
              className="shadow-card group relative flex items-center gap-3.5 overflow-hidden rounded-[24.48px] border border-gold/25 bg-gold/5 p-4 transition-colors hover:bg-gold/10"
            >
              <Lock className="h-4 w-4 shrink-0 text-muted-foreground" />
              <div className="min-w-0 flex-1">
                <p className="flex items-center gap-2 text-[13px] font-semibold text-foreground">
                  Auto-Pilot
                  <span className="inline-flex items-center gap-1 rounded-[19.04px] bg-muted px-2 py-0.5 text-[9.5px] font-semibold tracking-wide text-muted-foreground">
                    <Lock className="h-2.5 w-2.5" />
                    LOCKED
                  </span>
                </p>
                <p className="mt-0.5 text-[12px] text-muted-foreground">
                  We place every signal on your MT5 for you — tap to unlock.
                </p>
              </div>
              <span className="shadow-glow shrink-0 rounded-[19.04px] bg-gradient-to-b from-gold-bright to-gold-deep px-4 py-2 text-[12px] font-semibold text-white">
                Unlock
              </span>
            </Link>
          </section>
        </div>
      </main>
      <BottomNav />
    </AppShell>
  );
}
