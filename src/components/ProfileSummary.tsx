"use client";

import { Crown, TrendingUp } from "lucide-react";
import { useProfile } from "@/lib/useProfile";
import { planLabels } from "@/lib/profile";

/** First name from "Full name" (Settings → Account information); falls back to the email until a name is saved. */
function useDisplayName() {
  const { profile, loading } = useProfile();
  const first = profile?.full_name?.trim().split(/\s+/)[0];
  return { loading, name: first || profile?.email || "", plan: profile?.plan ?? "free" };
}

export function ProfileWelcome() {
  const { loading, name, plan } = useDisplayName();
  return (
    <div className="flex items-center justify-between gap-3 rounded-[19.04px] border border-border bg-card px-4 py-3.5">
      <div className="flex min-w-0 items-center gap-3">
        <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-gradient-to-br from-sky to-gold text-white">
          <TrendingUp className="h-[30px] w-[30px]" />
        </span>
        <p className="truncate text-[14px] font-semibold text-foreground">
          {loading || !name ? "Welcome" : `Welcome, ${name}`}
        </p>
      </div>
      <span className="shrink-0 rounded-[19.04px] bg-muted px-2.5 py-1 text-[10.5px] font-medium text-muted-foreground">
        {plan === "free" ? "No plan" : planLabels[plan]}
      </span>
    </div>
  );
}

export function CurrentPlanCard() {
  const { plan } = useDisplayName();
  const free = plan === "free";
  return (
    <div className="mt-3 flex items-center justify-between rounded-[19.04px] border border-border bg-card px-4 py-3.5">
      <p className="flex items-center gap-2 text-[13px] text-foreground">
        <Crown className="h-4 w-4 text-muted-foreground" />
        <span>
          <span className="block text-[10.5px] font-semibold tracking-widest text-muted-foreground">
            CURRENT PLAN
          </span>
          <span className="font-semibold">{free ? "Free plan" : `${planLabels[plan]} plan`}</span>
        </span>
      </p>
      <span className="text-[12.5px] text-muted-foreground">
        {free ? "No active subscription" : "Active subscription"}
      </span>
    </div>
  );
}
