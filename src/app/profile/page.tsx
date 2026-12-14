import Link from "next/link";
import { ChevronRight, Crown, Gift, TrendingUp } from "lucide-react";
import { AppShell } from "@/components/AppShell";
import { TopAlert } from "@/components/TopAlert";
import { PageHeader } from "@/components/PageHeader";
import { ProfilePlans } from "@/components/ProfilePlans";
import { BottomNav } from "@/components/BottomNav";

export default function ProfilePage() {
  return (
    <AppShell>
      <main className="flex-1 pb-24">
        <TopAlert />
        <PageHeader title="Profile" />
        <div className="px-4">
          <div className="flex items-center justify-between rounded-[19.04px] border border-border bg-card px-4 py-3.5">
            <div className="flex items-center gap-3">
              <span className="flex h-11 w-11 items-center justify-center rounded-full bg-gradient-to-br from-sky to-gold text-white">
                <TrendingUp className="h-[30px] w-[30px]" />
              </span>
              <p className="text-[14px] font-semibold text-foreground">Welcome, Joseph</p>
            </div>
            <span className="rounded-[19.04px] bg-muted px-2.5 py-1 text-[10.5px] font-medium text-muted-foreground">
              No plan
            </span>
          </div>

          <Link
            href="/profile"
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

          <div className="mt-3 flex items-center justify-between rounded-[19.04px] border border-border bg-card px-4 py-3.5">
            <p className="flex items-center gap-2 text-[13px] text-foreground">
              <Crown className="h-4 w-4 text-muted-foreground" />
              <span>
                <span className="block text-[10.5px] font-semibold tracking-widest text-muted-foreground">
                  CURRENT PLAN
                </span>
                <span className="font-semibold">Free plan</span>
              </span>
            </p>
            <span className="text-[12.5px] text-muted-foreground">No active subscription</span>
          </div>

          <ProfilePlans />
        </div>
      </main>
      <BottomNav />
    </AppShell>
  );
}
