import { Bell, ChevronRight, LogOut, Shield, Smartphone, User as UserIcon } from "lucide-react";
import { AppShell } from "@/components/AppShell";
import { TopAlert } from "@/components/TopAlert";
import { PageHeader } from "@/components/PageHeader";
import { BottomNav } from "@/components/BottomNav";

const rows = [
  { icon: UserIcon, label: "Account", desc: "Name, email and sign-in" },
  { icon: Smartphone, label: "SMS alerts", desc: "Add & verify your phone number" },
  { icon: Bell, label: "Push notifications", desc: "Choose what you get alerted for" },
  { icon: Shield, label: "Privacy & security", desc: "Manage your data and sessions" },
];

export default function SettingsPage() {
  return (
    <AppShell>
      <main className="flex-1 pb-24">
        <TopAlert />
        <PageHeader title="Settings" description="Manage your account and preferences." />
        <div className="px-4">
          <div className="mt-3 flex flex-col gap-2.5 pb-2">
            {rows.map((row) => (
              <button
                key={row.label}
                type="button"
                className="flex w-full items-center gap-3 rounded-[19.04px] border border-border bg-card px-4 py-3.5 text-left transition-colors hover:bg-muted"
              >
                <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-gold/10 text-gold">
                  <row.icon className="h-[18px] w-[18px]" />
                </span>
                <span className="min-w-0 flex-1">
                  <span className="block text-[13px] font-semibold text-foreground">{row.label}</span>
                  <span className="mt-0.5 block text-[11px] text-muted-foreground">{row.desc}</span>
                </span>
                <ChevronRight className="h-4 w-4 shrink-0 text-muted-foreground" />
              </button>
            ))}

            <button
              type="button"
              className="mt-2 flex w-full items-center justify-center gap-2 rounded-[19.04px] border border-border bg-white px-4 py-3 text-[13.5px] font-semibold text-sell transition-colors hover:bg-sell-soft"
            >
              <LogOut className="h-4 w-4" />
              Log out
            </button>
          </div>
        </div>
      </main>
      <BottomNav />
    </AppShell>
  );
}
