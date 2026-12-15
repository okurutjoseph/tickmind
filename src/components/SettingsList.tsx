"use client";

import { useEffect, useState } from "react";
import {
  Bell,
  ChevronRight,
  KeyRound,
  LifeBuoy,
  LogOut,
  PhoneCall,
  Shield,
  Sun,
  Moon,
  User as UserIcon,
  type LucideIcon,
} from "lucide-react";
import { getSupabase } from "@/lib/supabase";

function Row({
  icon: Icon,
  label,
  desc,
  onClick,
}: {
  icon: LucideIcon;
  label: string;
  desc: string;
  onClick?: () => void;
}) {
  return (
    <button
      type="button"
      onClick={onClick}
      className="shadow-card flex w-full items-center gap-3 rounded-[24.48px] border border-border bg-card px-4 py-3.5 text-left transition-colors hover:bg-muted"
    >
      <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full border border-border bg-gold/5 text-gold">
        <Icon className="h-[17px] w-[17px]" />
      </span>
      <span className="min-w-0 flex-1">
        <span className="block text-[13.5px] font-medium text-foreground">{label}</span>
        <span className="mt-0.5 block text-[11px] text-muted-foreground">{desc}</span>
      </span>
      <ChevronRight className="h-4 w-4 shrink-0 text-muted-foreground" />
    </button>
  );
}

export function SettingsList({
  onAccount,
  onVerify,
  onPassword,
  onPush,
  onSupport,
  onRisk,
}: {
  onAccount: () => void;
  onVerify: () => void;
  onPassword: () => void;
  onPush: () => void;
  onSupport: () => void;
  onRisk: () => void;
}) {
  const [dark, setDark] = useState(false);

  useEffect(() => {
    setDark(document.documentElement.classList.contains("dark"));
  }, []);

  function toggleTheme() {
    const next = !dark;
    document.documentElement.classList.toggle("dark", next);
    localStorage.setItem("theme", next ? "dark" : "light");
    setDark(next);
  }

  return (
    <div className="px-4">
      <div className="mt-3 flex flex-col gap-3">
        <Row icon={UserIcon} label="Account information" desc="Your name, phone and email" onClick={onAccount} />
        <Row icon={PhoneCall} label="Verify your number" desc="Confirm your number by SMS" onClick={onVerify} />
        <Row icon={KeyRound} label="Password" desc="Change your account password" onClick={onPassword} />
        <Row
          icon={dark ? Moon : Sun}
          label="Appearance"
          desc={dark ? "Dark mode — tap for light" : "Light mode — tap for dark"}
          onClick={toggleTheme}
        />
        <Row icon={Bell} label="Push notifications" desc="Get signals on your lock screen" onClick={onPush} />
        <Row icon={LifeBuoy} label="Help & support" desc="Ask our AI or open a ticket" onClick={onSupport} />
        <Row icon={Shield} label="Risk disclaimer" desc="Trading involves risk" onClick={onRisk} />
        <Row
          icon={LogOut}
          label="Log out"
          desc="Sign out of your account"
          onClick={() => getSupabase().auth.signOut()}
        />
      </div>

      <div className="mt-6 pb-2 text-center">
        <a href="#" className="text-[12px] text-gold">
          Terms, Refund Policy &amp; Risk Disclaimer
        </a>
        <p className="mt-1 text-[12px] text-muted-foreground">
          Tickmind AI · all sales final, non-refundable
        </p>
      </div>
    </div>
  );
}
