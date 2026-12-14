"use client";

import { useState } from "react";
import { X } from "lucide-react";

export function TopAlert() {
  const [dismissed, setDismissed] = useState(false);

  if (dismissed) return null;

  return (
    <div className="shadow-card mx-4 mt-4 flex items-start gap-3 rounded-[24.48px] border border-gold/30 bg-gold/10 px-4 py-3">
      <span className="mt-0.5 shrink-0 text-[18px] leading-none" aria-hidden>
        📣
      </span>
      <div className="flex-1">
        <p className="text-[13px] font-semibold leading-tight text-foreground">
          SL &amp; TP for SELL STOP at 3581
        </p>
        <p className="mt-0.5 text-[12.5px] leading-snug text-muted-foreground">
          SL is 3595 TP is 3556
        </p>
      </div>
      <button
        type="button"
        onClick={() => setDismissed(true)}
        aria-label="Dismiss"
        className="-mr-1 -mt-1 shrink-0 rounded-[10.88px] p-1 text-muted-foreground transition-colors hover:text-foreground"
      >
        <X className="h-4 w-4" />
      </button>
    </div>
  );
}
