import Link from "next/link";
import { ChevronRight, Gift } from "lucide-react";
import { AppShell } from "@/components/AppShell";
import { TopAlert } from "@/components/TopAlert";
import { PageHeader } from "@/components/PageHeader";
import { ProfilePlans } from "@/components/ProfilePlans";
import { CurrentPlanCard, ProfileWelcome } from "@/components/ProfileSummary";
import { BottomNav } from "@/components/BottomNav";

export default function ProfilePage() {
  return (
    <AppShell>
      <main className="flex-1 pb-24">
        <TopAlert />
        <PageHeader title="Profile" />
        <div className="px-4">
          <ProfileWelcome />

          <Link
            href="/refer"
            prefetch={false}
            className="mt-3 flex w-full items-center gap-3 rounded-[24.48px] border border-gold/30 bg-gold/10 px-4 py-3.5 text-left transition-colors hover:bg-gold/15"
          >
            <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-gold/15 text-gold">
              <Gift className="h-5 w-5" />
            </span>
            <span className="min-w-0 flex-1">
              <span className="block text-[13px] font-semibold text-foreground">Refer &amp; Earn 20%</span>
              <span className="mt-0.5 block text-[12px] leading-snug text-muted-foreground">
                Invite friends — earn 20% of every payment they make.
              </span>
            </span>
            <ChevronRight className="h-4 w-4 shrink-0 text-muted-foreground" />
          </Link>

          <CurrentPlanCard />

          <ProfilePlans />
        </div>
      </main>
      <BottomNav />
    </AppShell>
  );
}
