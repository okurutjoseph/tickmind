"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  Radio,
  ChartLine,
  Newspaper,
  RotateCcwClock,
  User,
  Settings as SettingsIcon,
  type LucideIcon,
} from "lucide-react";

const items: { href: string; label: string; icon: LucideIcon }[] = [
  { href: "/", label: "Signals", icon: Radio },
  { href: "/analyze", label: "Analyze", icon: ChartLine },
  { href: "/news", label: "News", icon: Newspaper },
  { href: "/history", label: "History", icon: RotateCcwClock },
  { href: "/profile", label: "Profile", icon: User },
  { href: "/settings", label: "Settings", icon: SettingsIcon },
];

export function BottomNav() {
  const pathname = usePathname();

  return (
    <nav className="fixed inset-x-0 bottom-0 z-50 mx-auto w-full max-w-[460px] border-t border-border bg-background/80 backdrop-blur-xl">
      <ul className="flex items-stretch justify-around px-2 pb-[max(0.5rem,env(safe-area-inset-bottom))] pt-2">
        {items.map(({ href, label, icon: Icon }) => {
          const active =
            href === "/" ? pathname === "/" : pathname?.startsWith(href);
          return (
            <li key={href} className="flex-1">
              <Link
                href={href}
                prefetch={false}
                className={`relative flex flex-col items-center gap-1 rounded-[19.04px] py-2 text-[11px] font-medium tracking-wide transition-colors ${
                  active ? "text-gold-bright" : "text-muted-foreground"
                }`}
              >
                <Icon
                  className={`h-[22px] w-[22px] ${active ? "opacity-100" : "opacity-60"}`}
                />
                {label}
              </Link>
            </li>
          );
        })}
      </ul>
    </nav>
  );
}
