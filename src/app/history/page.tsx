import { AppShell } from "@/components/AppShell";
import { TopAlert } from "@/components/TopAlert";
import { PageHeader } from "@/components/PageHeader";
import { HistoryContent } from "@/components/HistoryContent";
import { BottomNav } from "@/components/BottomNav";

const BELL_ICON =
  "data:image/svg+xml;utf8," +
  encodeURIComponent(
    `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="#7c3aed" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M6 8a6 6 0 0 1 12 0c0 7 3 9 3 9H3s3-2 3-9"/><path d="M10.3 21a1.94 1.94 0 0 0 3.4 0"/></svg>`
  );

export default function HistoryPage() {
  return (
    <AppShell>
      <main className="flex-1 pb-24">
        <TopAlert />
        <PageHeader
          title="History"
          description="Browse the record by month, week, or a custom range."
          action={
            <button
              type="button"
              aria-label="Notifications"
              className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full border border-border bg-white/40 text-gold"
            >
              <img src={BELL_ICON} alt="" className="h-4 w-4" />
            </button>
          }
        />
        <HistoryContent />
      </main>
      <BottomNav />
    </AppShell>
  );
}
