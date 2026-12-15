"use client";

import { CheckCircle2, Loader2 } from "lucide-react";

export type ToastData = {
  title: string;
  body?: string;
  icon?: "spinner" | "check";
};

export function Toast({ toast }: { toast: ToastData | null }) {
  if (!toast) return null;
  return (
    <div
      role="status"
      className="fixed left-1/2 top-3 z-[70] flex w-[calc(100%-3rem)] max-w-[360px] -translate-x-1/2 animate-[fade-up_0.2s_ease-out_both] items-start gap-3 rounded-[19.04px] border border-border bg-card px-4 py-3 shadow-[0_10px_30px_-10px_rgba(25,20,39,0.35)]"
    >
      {toast.icon === "spinner" && (
        <Loader2 className="mt-0.5 h-4 w-4 shrink-0 animate-spin text-muted-foreground" />
      )}
      {toast.icon === "check" && <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-foreground" />}
      <div className="min-w-0">
        <p className="text-[13px] font-semibold leading-tight text-foreground">{toast.title}</p>
        {toast.body && <p className="mt-1 text-[13px] leading-snug text-muted-foreground">{toast.body}</p>}
      </div>
    </div>
  );
}
