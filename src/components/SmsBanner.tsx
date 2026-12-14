"use client";

import { useState } from "react";
import { Smartphone, X } from "lucide-react";

export function SmsBanner() {
  const [dismissed, setDismissed] = useState(false);

  if (dismissed) return null;

  return (
    <div className="mt-4 flex items-center gap-3 rounded-[24.48px] border border-border bg-card px-4 py-3.5 shadow-card">
      <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-gold/10 text-gold">
        <Smartphone className="h-[18px] w-[18px]" />
      </span>
      <div className="min-w-0 flex-1">
        <p className="truncate text-[13.5px] font-medium leading-tight text-foreground">
          Get your signals &amp; offers by SMS
        </p>
        <p className="truncate text-[11px] text-muted-foreground">
          Add &amp; verify your number — never miss a signal.
        </p>
      </div>
      <button
        type="button"
        className="shrink-0 rounded-[13.6px] bg-gradient-to-b from-gold to-gold-bright px-4 py-2 text-[12.8px] font-semibold text-primary-foreground transition-opacity hover:opacity-90"
      >
        Add number
      </button>
      <button
        type="button"
        onClick={() => setDismissed(true)}
        aria-label="Dismiss"
        className="shrink-0 text-muted-foreground transition-colors hover:text-foreground"
      >
        <X className="h-4 w-4" />
      </button>
    </div>
  );
}
