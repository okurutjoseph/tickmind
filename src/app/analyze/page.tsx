import { Sparkles } from "lucide-react";
import { AppShell } from "@/components/AppShell";
import { TopAlert } from "@/components/TopAlert";
import { PageHeader } from "@/components/PageHeader";
import { BottomNav } from "@/components/BottomNav";

export default function AnalyzePage() {
  return (
    <AppShell>
      <main className="flex-1 pb-24">
        <TopAlert />
        <PageHeader
          title="Chart Analysis"
          description={
            "Our order-flow tools read your charts top-down for the real bias — a Pro feature. Here's a sample."
          }
        />
        <div className="px-4">
          <div className="mt-3 flex items-center gap-3.5 rounded-[24.48px] border border-gold/30 bg-gold/10 px-4 py-3">
            <Sparkles className="h-5 w-5 shrink-0 text-gold" />
            <p className="text-[13px] leading-snug text-foreground">
              <span className="text-[16px] font-semibold">Upgrade to Pro to analyze your charts</span>
              <br />
              <span className="text-[11.5px] text-foreground/60">
                Upload your own timeframes, Mon–Fri · $50/mo →
              </span>
            </p>
          </div>

          <button
            type="button"
            className="shadow-glow mt-3 flex w-full items-center justify-center gap-2.5 rounded-[13.6px] bg-gradient-to-b from-gold to-gold-bright px-4 py-2 text-[13.5px] font-semibold text-primary-foreground transition-opacity hover:opacity-90"
          >
            <Sparkles className="h-4 w-4" />
            Preview a sample analysis
          </button>
          <p className="mt-2 text-center text-[11px] text-muted-foreground">
            See the kind of top-down read Pro members get on their own charts.
          </p>
        </div>
      </main>
      <BottomNav />
    </AppShell>
  );
}
