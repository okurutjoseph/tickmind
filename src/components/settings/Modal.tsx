"use client";

import { useEffect, type ReactNode } from "react";
import { X } from "lucide-react";

export const fieldClass =
  "h-8 w-full min-w-0 rounded-full border border-input bg-card px-3 text-base outline-none transition-colors placeholder:text-muted-foreground focus-visible:border-ring focus-visible:ring-3 focus-visible:ring-ring/50 disabled:opacity-50 md:text-sm";

export const labelClass = "text-[12px] font-medium text-muted-foreground";

export const primaryButtonClass =
  "inline-flex h-9 w-full items-center justify-center rounded-full bg-[linear-gradient(to_bottom,color-mix(in_oklch,var(--primary),white_15%),var(--primary))] text-sm font-semibold text-primary-foreground shadow-[0_8px_18px_-8px_rgba(124,58,237,0.5),inset_0_1px_0_rgba(255,255,255,0.3)] transition-[transform,filter] hover:brightness-[1.05] active:scale-[0.97] disabled:pointer-events-none disabled:opacity-50";

export function Modal({
  title,
  description,
  onClose,
  children,
}: {
  title: string;
  description?: string;
  onClose: () => void;
  children: ReactNode;
}) {
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && onClose();
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [onClose]);

  return (
    <div
      className="fixed inset-0 z-[60] flex items-center justify-center bg-foreground/10 p-4 backdrop-blur-sm"
      onMouseDown={(e) => e.target === e.currentTarget && onClose()}
    >
      <div
        role="dialog"
        aria-modal="true"
        aria-label={title}
        className="relative w-full max-w-[384px] animate-[fade-up_0.2s_ease-out_both] rounded-[24.48px] border border-border bg-card p-5 shadow-[0_20px_50px_-15px_rgba(25,20,39,0.4)]"
      >
        <button
          type="button"
          onClick={onClose}
          aria-label="Close"
          className="absolute right-4 top-4 rounded-full p-1 text-foreground transition-colors hover:bg-muted"
        >
          <X className="h-4 w-4" />
        </button>
        <h2 className="pr-8 text-[20px] font-medium leading-tight text-foreground">{title}</h2>
        {description && <p className="mt-2 text-[13.5px] text-muted-foreground">{description}</p>}
        <div className="mt-4">{children}</div>
      </div>
    </div>
  );
}
