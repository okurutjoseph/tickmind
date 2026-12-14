import { Newspaper } from "lucide-react";
import { AppShell } from "@/components/AppShell";
import { TopAlert } from "@/components/TopAlert";
import { PageHeader } from "@/components/PageHeader";
import { NewsTabs } from "@/components/NewsTabs";
import { BottomNav } from "@/components/BottomNav";

export default function NewsPage() {
  return (
    <AppShell>
      <main className="flex-1 pb-24">
        <TopAlert />
        <PageHeader
          title="News"
          description="High-impact events, with a gold call on each."
          action={
            <button
              type="button"
              aria-label="Refresh"
              className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full border border-border bg-white/40 text-gold"
            >
              <Newspaper className="h-4 w-4" />
            </button>
          }
        />
        <div className="px-4">
          <NewsTabs />
        </div>
      </main>
      <BottomNav />
    </AppShell>
  );
}
